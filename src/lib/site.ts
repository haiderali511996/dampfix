/**
 * Everything a shop owner is likely to change lives in this file.
 * Values marked PLACEHOLDER must be replaced before going live.
 */
export const site = {
  brand: "Purex",
  company: "Purex Industries Private Limited, Karachi",
  productName: "Damp-Fix",
  tagline: "Water Proofing Liquid Rubber",
  /** PLACEHOLDER — WhatsApp number in international format, digits only. */
  whatsapp: "923000000000",
  /** PLACEHOLDER — flat delivery fee in rupees, and the order value above which delivery is free. */
  delivery: { fee: 250, freeOver: 5000 },
  /** Flip to true once a card gateway is connected in src/lib/payments.ts. */
  cardEnabled: false,
  /**
   * Optional: a URL that receives each order as JSON (Google Sheets script,
   * Formspree, your own API). Set NEXT_PUBLIC_ORDER_WEBHOOK at build time.
   */
  orderWebhook: process.env.NEXT_PUBLIC_ORDER_WEBHOOK ?? "",
  cities: [
    "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan",
    "Peshawar", "Quetta", "Hyderabad", "Sialkot", "Gujranwala", "Other",
  ],
};

export const COLOURS = [
  { id: "TR", name: "Transparent", note: "Keeps the look of the surface" },
  { id: "BW", name: "Bone White", note: "A clean, light finish" },
] as const;
export type ColourId = (typeof COLOURS)[number]["id"];

/** PLACEHOLDER prices — rupees per pack. Sizes are from the technical data sheet. */
export const PACKS = [
  { litres: 1, price: 1450, label: "1 L can" },
  { litres: 4, price: 5400, label: "4 L gallon" },
  { litres: 16, price: 20000, label: "16 L drum" },
] as const;
/** Sold by quote on WhatsApp only. */
export const BULK_DRUM_LITRES = 210;

export const product = {
  slug: "damp-fix",
  name: "Purex Damp-Fix",
  maxQty: 99,
  /** Sq ft covered by one litre in one coat. */
  coverage: { min: 70, max: 100 },
  minCoats: 2,
  touchDry: "2 to 4 hours",
  recoat: "4 to 6 hours",
  fullCure: "5 to 7 days",
};

export const skuOf = (colour: ColourId, litres: number) => `DF-${colour}-${litres}L`;

export function parseSku(sku: string) {
  const m = /^DF-(TR|BW)-(\d+)L$/.exec(sku);
  if (!m) return null;
  const colour = COLOURS.find((c) => c.id === m[1])!;
  const pack = PACKS.find((p) => p.litres === Number(m[2]));
  return pack ? { sku, colour, pack } : null;
}

export const rs = (n: number) =>
  "Rs " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const deliveryFor = (subtotal: number) =>
  subtotal === 0 || subtotal >= site.delivery.freeOver ? 0 : site.delivery.fee;

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Litres needed to cover an area. */
export function litresFor(areaSqFt: number, coats: number, ratePerLitre: number) {
  return areaSqFt > 0 ? (areaSqFt * coats) / ratePerLitre : 0;
}

export type Mix = { packs: { litres: number; count: number }[]; litres: number; price: number };

/** Cheapest set of packs that holds at least `litres`. Ties go to fewer containers. */
export function bestMix(litres: number): Mix | null {
  const need = Math.ceil(litres - 1e-9);
  if (need <= 0) return null;
  const [p1, p4, p16] = PACKS;
  let best: { n: number[]; price: number; count: number } | null = null;
  for (let c = 0; c <= Math.ceil(need / 16); c++) {
    for (let b = 0; b <= Math.ceil(Math.max(0, need - c * 16) / 4); b++) {
      const a = Math.max(0, need - c * 16 - b * 4);
      const price = a * p1.price + b * p4.price + c * p16.price;
      const count = a + b + c;
      if (!best || price < best.price || (price === best.price && count < best.count)) best = { n: [a, b, c], price, count };
    }
  }
  const packs = PACKS.map((p, i) => ({ litres: p.litres, count: best!.n[i] })).filter((p) => p.count > 0);
  return { packs, litres: packs.reduce((s, p) => s + p.litres * p.count, 0), price: best!.price };
}
