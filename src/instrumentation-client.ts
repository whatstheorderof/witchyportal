import { initBotId } from "botid/client/core";

/**
 * Vercel BotID (invisible bot check). Every form on the site is a server action that POSTs
 * to the page it is on, so all same-site POSTs carry the BotID challenge. The server side is
 * in src/lib/bot.ts.
 *
 * Safety net: BotID holds each POST until its challenge script has run. If that script can't
 * load (an ad-blocker, a flaky connection, or local development off Vercel) the form would
 * wait forever, so after a few seconds the request is sent without the challenge instead.
 * The server lets those through (the hidden honeypot field still catches simple bots).
 */
const WAIT_MS = 4000;
const native = window.fetch.bind(window);
const dispatched = new WeakSet<AbortSignal>();

// BotID wraps whatever window.fetch is when it starts; this inner layer records when it
// actually sends a request, so a request that is already on its way is never cancelled.
window.fetch = (input, init) => {
  if (init?.signal) dispatched.add(init.signal);
  return native(input, init);
};

initBotId({ protect: [{ path: "/*", method: "POST" }] });

const withBotId = window.fetch;

window.fetch = (input, init) => {
  const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
  const url = new URL(input instanceof Request ? input.url : String(input), location.href);
  if (method !== "POST" || url.origin !== location.origin || input instanceof Request) return withBotId(input, init);

  const ac = new AbortController();
  init?.signal?.addEventListener("abort", () => ac.abort(init.signal?.reason), { once: true });
  return new Promise<Response>((resolve, reject) => {
    let fellBack = false;
    const fallBack = () => {
      if (fellBack || dispatched.has(ac.signal)) return false;
      fellBack = true;
      ac.abort(); // stops BotID sending a second copy later
      native(input, init).then(resolve, reject);
      return true;
    };
    const timer = setTimeout(fallBack, WAIT_MS);
    withBotId(input, { ...init, signal: ac.signal }).then(
      (res) => { clearTimeout(timer); if (!fellBack) resolve(res); },
      (err) => { clearTimeout(timer); if (!fallBack() && !fellBack) reject(err); },
    );
  });
};
