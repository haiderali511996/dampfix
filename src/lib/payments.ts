import type { Order } from "./orders";

/**
 * Card gateway hook. Not connected yet.
 *
 * To take cards: create a checkout session with your gateway (Stripe,
 * PayFast, Safepay, JazzCash ...) from a server you control, return its
 * hosted payment URL here, then set `cardEnabled: true` in site.ts.
 * Never collect card numbers in this site's own forms.
 */
export async function startCardPayment(_order: Order): Promise<string> {
  throw new Error("Card gateway is not connected yet.");
}
