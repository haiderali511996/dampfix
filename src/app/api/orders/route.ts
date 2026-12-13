import { NextResponse } from "next/server";
import { createOrder, getSettings } from "@/lib/db";
import { PHONE_RE, type Order } from "@/lib/orders";
import { deliveryFor, lineName, parseSku, priceOf, product, site } from "@/lib/site";

const text = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const bad = (error: string) => NextResponse.json({ error }, { status: 400 });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid request.");
  }
  // Honeypot: real customers never fill this hidden field.
  if (body.website) return bad("Invalid request.");

  const c = (body.customer ?? {}) as Record<string, unknown>;
  const customer = {
    name: text(c.name, 80),
    phone: text(c.phone, 20).replace(/[\s-]/g, ""),
    city: text(c.city, 40),
    address: text(c.address, 300),
    notes: text(c.notes, 300),
  };
  if (customer.name.length < 2) return bad("Enter your full name.");
  if (!PHONE_RE.test(customer.phone)) return bad("Enter a valid mobile number.");
  if (!site.cities.includes(customer.city)) return bad("Choose your city.");
  if (customer.address.length < 8) return bad("Enter the full delivery address.");
  if (body.payment !== "cod") return bad("Only cash on delivery is available right now.");

  // Prices always come from the server, never from the browser.
  const settings = await getSettings();
  const qtyBySku = new Map<string, number>();
  for (const raw of Array.isArray(body.lines) ? body.lines.slice(0, 20) : []) {
    const sku = text(raw?.sku, 20);
    const qty = Math.floor(Number(raw?.qty));
    if (!parseSku(sku) || !(qty >= 1 && qty <= product.maxQty)) return bad("Your cart has an item we cannot sell.");
    qtyBySku.set(sku, Math.min(product.maxQty, (qtyBySku.get(sku) ?? 0) + qty));
  }
  if (qtyBySku.size === 0) return bad("Your cart is empty.");

  const lines = [...qtyBySku].map(([sku, qty]) => ({
    sku, name: lineName(sku), qty, amount: qty * priceOf(settings, parseSku(sku)!.pack.litres),
  }));
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const delivery = deliveryFor(settings, subtotal);
  const now = Date.now();
  const order: Order = {
    id: "DF-" + now.toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, "0"),
    placedAt: new Date(now).toISOString(),
    status: "new",
    lines, subtotal, delivery, total: subtotal + delivery,
    payment: "cod",
    customer,
  };

  try {
    const saved = await createOrder(order);
    return NextResponse.json({ order: { ...saved, key: undefined } });
  } catch (err) {
    console.error("order save failed", err);
    return NextResponse.json({ error: "We could not save your order. Please try again or order on WhatsApp." }, { status: 500 });
  }
}
