"use client";

import { PACKS, product, rs } from "@/lib/site";
import { useSettings } from "./Settings";

export function SpecStrip() {
  return (
    <dl className="specs">
      <div><dt>Coverage</dt><dd>{product.coverage.min}–{product.coverage.max}<small>sq ft per litre, per coat</small></dd></div>
      <div><dt>Coats</dt><dd>2<small>minimum</small></dd></div>
      <div><dt>Between coats</dt><dd>4–6<small>hours</small></dd></div>
      <div><dt>Stretch</dt><dd>600%<small>elongation, 95% recovery</small></dd></div>
    </dl>
  );
}

export function Safety() {
  return (
    <aside className="safety">
      <span className="hazard" aria-hidden>!</span>
      <div>
        <h3>Flammable. Handle with care.</h3>
        <p>Keep away from heat and flames. Wear gloves, goggles and a mask. Do not dilute or mix with water.</p>
      </div>
    </aside>
  );
}

const faqs = (deliveryFee: number, freeOver: number) => [
  { q: "How much do I need?", a: `One litre covers ${product.coverage.min} to ${product.coverage.max} sq ft in one coat, and you need at least two coats. A 10 × 12 ft wall is 120 sq ft, so plan on about 3 litres for an average wall. The calculator does the sum for your surface and picks the cheapest mix of packs.` },
  { q: "What is Damp-Fix made of?", a: "It is an oil-based chlorine rubber (CR) liquid waterproofing membrane. It is not water based and not polyurethane. It cures to a seamless, flexible, semi-gloss membrane." },
  { q: "Which colours and sizes are there?", a: `Two colours: Transparent and Bone White. Packs of ${PACKS.map((p) => p.litres + " L").join(", ")}.` },
  { q: "Where can I use it?", a: "Inside and outside: walls, roofs, bathrooms, water tanks, floors and raft pads, exposed side walls, and tin or fiber sheds. Each has its own steps in the guide above." },
  { q: "How long does it take to dry?", a: `It is dry to touch in ${product.touchDry} at 25°C. Leave ${product.recoat} between coats. Full cure takes ${product.fullCure}.` },
  { q: "Can I paint over it?", a: "Yes. On walls, apply two coats of Damp-Fix, then wall putty, then the paint you want. In bathrooms you can tile or paint on top." },
  { q: "Can I thin it with water?", a: "No. Do not dilute or mix it with water. It is oil based, so use only compatible oil-based solvents." },
  { q: "How do I pay?", a: `Cash on delivery. Check out on this site or send your order on WhatsApp. Delivery is ${rs(deliveryFee)}, and free on orders over ${rs(freeOver)}.` },
];

export function Faq() {
  const s = useSettings();
  return (
    <div className="faq">
      {faqs(s.deliveryFee, s.freeOver).map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
