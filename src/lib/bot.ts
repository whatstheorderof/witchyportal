import "server-only";
import { checkBotId } from "botid/server";
import { headers } from "next/headers";

/**
 * Vercel BotID check for form submissions (server actions).
 * The browser side is set up in src/instrumentation-client.ts, which adds the
 * BotID challenge to every same-site POST (all forms post to their own page).
 *
 * Only enforced on Vercel: locally there is no BotID service to ask. If the check
 * itself fails, or the browser couldn't run the challenge, the visitor is let through,
 * so a BotID outage or an ad-blocker never blocks real people.
 */
export async function isAutomated(): Promise<boolean> {
  if (process.env.VERCEL !== "1") return false;
  // No challenge attached: the BotID script couldn't load in this browser (see
  // src/instrumentation-client.ts). Let it through rather than lose a real enquiry.
  if (!(await headers()).get("x-is-human")) return false;
  try {
    const v = await checkBotId();
    return v.isBot && !v.isVerifiedBot;
  } catch (err) {
    console.error("BotID check failed, allowing the request:", err instanceof Error ? err.message : err);
    return false;
  }
}
