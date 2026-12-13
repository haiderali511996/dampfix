/**
 * Fixed facts about the shop and product.
 * Prices, delivery charges and the WhatsApp number are edited in the admin
 * panel (/admin); the values in DEFAULT_SETTINGS are only the starting point.
 */
export const site = {
  brand: "Purex",
  company: "Purex Industries Private Limited",
  city: "Karachi",
  productName: "Damp-Fix",
  tagline: "Water Proofing Liquid Rubber",
  cities: [
    "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan",
    "Peshawar", "Quetta", "Hyderabad", "Sialkot", "Gujranwala", "Other",
  ],
};

export type Settings = {
  /** WhatsApp number in international format, digits only. */
  whatsapp: string;
  deliveryFee: number;
  /** Orders at or above this value are delivered free. */
  freeOver: number;
  /** List price in rupees per pack, keyed by litres. */
  prices: Record<string, number>;
  /** Percent taken off every list price. 0 means no discount. */
  discountPercent: number;
};

/** Starting values (Rs 3,000 per litre). The delivery charges are PLACEHOLDERS until saved in the admin panel. */
export const DEFAULT_SETTINGS: Settings = {
  whatsapp: "923315177941",
  deliveryFee: 250,
  freeOver: 5000,
  prices: { "1": 3000, "4": 12000, "50": 150000, "100": 300000 },
  discountPercent: 10,
};

export const COLOURS = [
  { id: "TR", name: "Transparent", note: "Keeps the look of the surface" },
  { id: "BW", name: "Bone White", note: "A clean, light finish" },
] as const;
export type ColourId = (typeof COLOURS)[number]["id"];

export const PACKS = [
  { litres: 1, label: "1 L can" },
  { litres: 4, label: "4 L can" },
  { litres: 50, label: "50 L drum" },
  { litres: 100, label: "100 L drum" },
] as const;
/** Jobs above this many litres are quoted on WhatsApp instead of added to the cart. */
export const BULK_QUOTE_LITRES = 1000;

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

const money = (v: unknown, fallback: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 && n <= 10_000_000 ? n : fallback;
};

/** Returns a complete, valid Settings object from untrusted input. */
export function sanitizeSettings(input: unknown, base: Settings = DEFAULT_SETTINGS): Settings {
  const i = (input ?? {}) as Partial<Settings>;
  const digits = String(i.whatsapp ?? "").replace(/\D/g, "");
  const prices: Record<string, number> = {};
  for (const p of PACKS) prices[p.litres] = money(i.prices?.[String(p.litres)], base.prices[p.litres]);
  return {
    whatsapp: digits.length >= 10 && digits.length <= 15 ? digits : base.whatsapp,
    deliveryFee: money(i.deliveryFee, base.deliveryFee),
    freeOver: money(i.freeOver, base.freeOver),
    prices,
    discountPercent: Math.min(90, money(i.discountPercent, base.discountPercent)),
  };
}

/** Price before any discount. */
export const listPriceOf = (s: Settings, litres: number) => s.prices[String(litres)] ?? 0;

/** Price the customer pays, after the discount. */
export const priceOf = (s: Settings, litres: number) =>
  Math.round((listPriceOf(s, litres) * (100 - s.discountPercent)) / 100);

export const skuOf = (colour: ColourId, litres: number) => `DF-${colour}-${litres}L`;

export function parseSku(sku: string) {
  const m = /^DF-(TR|BW)-(\d+)L$/.exec(sku);
  if (!m) return null;
  const colour = COLOURS.find((c) => c.id === m[1])!;
  const pack = PACKS.find((p) => p.litres === Number(m[2]));
  return pack ? { sku, colour, pack } : null;
}

export const lineName = (sku: string) => {
  const p = parseSku(sku);
  return p ? `Purex Damp-Fix ${p.colour.name} ${p.pack.litres} L` : sku;
};

export const rs = (n: number) =>
  "Rs " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const deliveryFor = (s: Settings, subtotal: number) =>
  subtotal === 0 || subtotal >= s.freeOver ? 0 : s.deliveryFee;

export const waLink = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

/** Litres needed to cover an area. */
export function litresFor(areaSqFt: number, coats: number, ratePerLitre: number) {
  return areaSqFt > 0 ? (areaSqFt * coats) / ratePerLitre : 0;
}

export type Mix = { packs: { litres: number; count: number }[]; litres: number; price: number };

/** Cheapest set of packs that holds at least `litres`. Ties go to fewer containers. */
export function bestMix(litres: number, s: Settings): Mix | null {
  const need = Math.ceil(litres - 1e-9);
  if (need <= 0) return null;
  const packs = PACKS.map((p) => ({ litres: p.litres, price: priceOf(s, p.litres) }));
  const cap = need + Math.max(...packs.map((p) => p.litres));
  // best[c] = cheapest way to buy exactly c litres
  const best: ({ price: number; count: number; last: number } | null)[] = [{ price: 0, count: 0, last: 0 }];
  for (let c = 1; c <= cap; c++) {
    best[c] = null;
    for (const p of packs) {
      const prev = c >= p.litres ? best[c - p.litres] : null;
      if (!prev) continue;
      const cand = { price: prev.price + p.price, count: prev.count + 1, last: p.litres };
      const cur = best[c];
      if (!cur || cand.price < cur.price || (cand.price === cur.price && cand.count < cur.count)) best[c] = cand;
    }
  }
  let pick = -1;
  for (let c = need; c <= cap; c++) {
    const b = best[c];
    const cur = pick >= 0 ? best[pick]! : null;
    if (b && (!cur || b.price < cur.price || (b.price === cur.price && b.count < cur.count))) pick = c;
  }
  if (pick < 0) return null;
  const counts = new Map<number, number>();
  for (let c = pick; c > 0; c -= best[c]!.last) counts.set(best[c]!.last, (counts.get(best[c]!.last) ?? 0) + 1);
  const out = PACKS.map((p) => ({ litres: p.litres, count: counts.get(p.litres) ?? 0 })).filter((p) => p.count > 0);
  return { packs: out, litres: pick, price: best[pick]!.price };
}
