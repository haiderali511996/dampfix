import { parseSku, rs, site } from "./site";

export type PaymentMethod = "cod" | "card";
export type OrderLine = { sku: string; name: string; qty: number; amount: number };

export type Order = {
  id: string;
  placedAt: string;
  lines: OrderLine[];
  subtotal: number;
  delivery: number;
  total: number;
  payment: PaymentMethod;
  customer: { name: string; phone: string; city: string; address: string; notes: string };
};

const KEY = "dampfix.lastOrder";

export const lineName = (sku: string) => {
  const p = parseSku(sku);
  return p ? `Purex Damp-Fix ${p.colour.name} ${p.pack.litres} L` : sku;
};

export const newOrderId = () =>
  "DF-" + Date.now().toString(36).toUpperCase().slice(-6) +
  Math.floor(Math.random() * 36).toString(36).toUpperCase();

export const saveOrder = (o: Order) => localStorage.setItem(KEY, JSON.stringify(o));

export function loadOrder(): Order | null {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return o && Array.isArray(o.lines) ? o : null;
  } catch {
    return null;
  }
}

export function orderMessage(o: Order) {
  const lines = [
    `New order ${o.id}`,
    ...o.lines.map((l) => `${l.qty} x ${l.name} = ${rs(l.amount)}`),
    `Delivery: ${o.delivery ? rs(o.delivery) : "Free"}`,
    `Total: ${rs(o.total)} (${o.payment === "cod" ? "Cash on delivery" : "Card"})`,
    "",
    `Name: ${o.customer.name}`,
    `Phone: ${o.customer.phone}`,
    `City: ${o.customer.city}`,
    `Address: ${o.customer.address}`,
  ];
  if (o.customer.notes) lines.push(`Notes: ${o.customer.notes}`);
  return lines.join("\n");
}

/** Sends the order to the optional webhook. Returns true if it was accepted. */
export async function postOrder(o: Order) {
  if (!site.orderWebhook) return false;
  try {
    const res = await fetch(site.orderWebhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(o),
    });
    return res.ok;
  } catch {
    return false;
  }
}
