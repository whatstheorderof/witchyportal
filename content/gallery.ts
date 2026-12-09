/**
 * Photos for the Gallery page (/gallery) and the live-event section on Services.
 * Event photos: Yulia's tarot stall at her last live event (Dec 2026 upload).
 * Files are in public/images/events, resized to 2000px with location data removed.
 */

export interface Photo { src: string; alt: string; width: number; height: number }

const P = (name: string, alt: string, portrait = true): Photo => ({ src: `/images/events/${name}.jpg`, alt, width: portrait ? 1336 : 2000, height: portrait ? 2000 : 1336 });

/** Yulia on her own at the event: also used as page photos around the site. */
export const eventPortraits: Photo[] = [
  P("candle-window", "Yulia in a red cape, lace mask and golden crown, holding a lit red candle beside a tall stained-glass window"),
  P("candle-closeup", "Yulia in a lace mask and golden crown, holding out a lit red candle, one hand raised"),
  P("beckoning", "Yulia in a red cape and lace mask beckoning with both hands in front of a row of stained-glass windows"),
  P("veil-twirl", "Yulia laughing as she swirls a sheer red veil, long red hair falling over a black dress"),
  P("portrait-hip", "Yulia in a lace mask and crown, one hand on her hip, long red hair over a black dress"),
  P("tarot-fan", "Yulia smiling in her lace mask and crown, holding a fan of tarot cards beside her Witchy Portal banner"),
];

/** Yulia at her stall, reading for guests. Used on Services. */
export const eventStall: Photo[] = [
  P("stall-smile", "Yulia laughing at her candlelit tarot stall as guests gather in front of her banner", false),
  P("stall-guest-hat-2", "Yulia smiling as she talks with a guest at her stall, candles burning on the table", false),
  P("stall-cards", "Tarot cards laid out on Yulia's table among candles, with her live readings and payment sheets", false),
  P("stall-wide", "Yulia laying out tarot cards for a guest at her stall while visitors browse the event", false),
  P("stall-guest-fur", "Yulia listening to a guest at her stall, cards and candles spread across the table", false),
  P("stall-listening", "Yulia leaning in to listen to a guest during a reading at her stall", false),
  P("stall-guests", "Guests at Yulia's stall as she looks over the cards beneath the stained-glass windows"),
  P("stall-guest-hat", "Yulia chatting with a guest at her stall, her Witchy Portal banner behind her", false),
  P("stall-red-hat", "A guest in a red hat talking with Yulia across her candlelit table"),
];

export const eventPhotos: Photo[] = [...eventPortraits, ...eventStall];
