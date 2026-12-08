import type { SVGTemplateResult } from 'lit';
import { bell } from './svg/bell.js';
import { calendar } from './svg/calendar.js';
import { cart } from './svg/cart.js';
import { coins } from './svg/coins.js';
import { compass } from './svg/compass.js';
import { email } from './svg/email.js';
import { feedback } from './svg/feedback.js';
import { gift } from './svg/gift.js';
import { heart } from './svg/heart.js';
import { heartBlue } from './svg/heart-blue.js';
import { lightbulb } from './svg/lightbulb.js';
import { lock } from './svg/lock.js';
import { map } from './svg/map.js';
import { noInternet } from './svg/no-internet.js';
import { rateApp } from './svg/rate-app.js';
import { suitcase } from './svg/suitcase.js';

export type IllustrationName =
  | 'bell' | 'calendar' | 'cart' | 'coins' | 'compass' | 'email' | 'feedback' | 'gift'
  | 'heart' | 'heart-blue' | 'lightbulb' | 'lock' | 'map' | 'no-internet' | 'rate-app' | 'suitcase';

/** Cog tint = the -95 step of the object's main colour. */
export type IllustrationCogTint = 'yellow' | 'blue' | 'red' | 'green';

export interface IllustrationEntry {
  /** The drawing, in a 400 × 400 frame (may overflow it slightly, like in Figma). */
  drawing: SVGTemplateResult;
  tint: IllustrationCogTint;
  /** x of the 360 px cog in the 400 × 457 cog-on-top frame (20, lock 12). */
  topCogX: number;
}

/** The 16 pieces of the Slevomat illustration library (Figma: MiniS DS, page 6486:3063 "↳ Illustrations"). */
export const illustrations: Record<IllustrationName, IllustrationEntry> = {
  lightbulb: { drawing: lightbulb, tint: 'yellow', topCogX: 20 },
  map: { drawing: map, tint: 'green', topCogX: 20 },
  compass: { drawing: compass, tint: 'yellow', topCogX: 20 },
  heart: { drawing: heart, tint: 'red', topCogX: 20 },
  'heart-blue': { drawing: heartBlue, tint: 'blue', topCogX: 20 },
  coins: { drawing: coins, tint: 'yellow', topCogX: 20 },
  suitcase: { drawing: suitcase, tint: 'blue', topCogX: 20 },
  bell: { drawing: bell, tint: 'yellow', topCogX: 20 },
  calendar: { drawing: calendar, tint: 'blue', topCogX: 20 },
  gift: { drawing: gift, tint: 'red', topCogX: 20 },
  lock: { drawing: lock, tint: 'yellow', topCogX: 12 },
  'no-internet': { drawing: noInternet, tint: 'blue', topCogX: 20 },
  feedback: { drawing: feedback, tint: 'blue', topCogX: 20 },
  cart: { drawing: cart, tint: 'blue', topCogX: 20 },
  email: { drawing: email, tint: 'yellow', topCogX: 20 },
  'rate-app': { drawing: rateApp, tint: 'blue', topCogX: 20 },
};

export const illustrationNames = Object.keys(illustrations) as IllustrationName[];
