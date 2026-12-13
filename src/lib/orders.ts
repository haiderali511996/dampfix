import { rs } from "./site";

export type PaymentMethod = "cod" | "card";
export type OrderLine = { sku: string; name: string; qty: number; amount: number };
export const STATUSES = ["new", "confirmed", "dispatched", "delivered", "cancelled"] as const;
export type OrderStatus = (typeof STATUSES)[number];
export type Customer = { name: string; phone: string; city: string; address: string; notes: string };

export type Order = {
  id: string;
  /** Storage key; set by the server. */
  key?: string;
  placedAt: string;
  status: OrderStatus;
  lines: OrderLine[];
  subtotal: number;
  delivery: number;
  total: number;
  payment: PaymentMethod;
  customer: Customer;
};

const KEY = "dampfix.lastOrder";

export const saveOrder = (o: Order) => localStorage.setItem(KEY, JSON.stringify(o));

export function loadOrder(): Order | null {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return o && Array.isArray(o.lines) ? o : null;
  } catch {
    return null;
  }
}

export const PHONE_RE = /^(\+92|0092|92|0)3\d{9}$/;

/** Customer phone as a wa.me number (92XXXXXXXXXX). */
export const phoneToWa = (phone: string) => phone.replace(/\D/g, "").replace(/^(0092|92|0)/, "92");

export function orderMessage(o: Order) {
  const lines = [
    `Order ${o.id}`,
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
