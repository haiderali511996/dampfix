import type { Metadata } from "next";
import { BuyBox } from "@/components/BuyBox";
import { Calculator } from "@/components/Calculator";
import { Gallery } from "@/components/Gallery";
import { Guides } from "@/components/Guides";
import { Faq, Safety } from "@/components/Sections";
import { PACKS, product } from "@/lib/site";

export const metadata: Metadata = { title: "Damp-Fix Water Proofing Liquid Rubber" };

const SPECS = [
  ["Type", "Oil-based chlorine rubber (CR) liquid waterproofing membrane"],
  ["Colours", "Transparent, Bone White"],
  ["Packs", PACKS.map((p) => `${p.litres} L`).join(", ")],
  ["Coverage", `${product.coverage.min} to ${product.coverage.max} sq ft per litre, per coat`],
  ["Coats", `Minimum ${product.minCoats}`],
  ["Dry to touch", `${product.touchDry} at 25°C`],
  ["Between coats", product.recoat],
  ["Full cure", `${product.fullCure} at 25°C`],
  ["Apply with", "Brush or roller"],
  ["Finish", "Semi-gloss membrane"],
  ["Elongation", "Up to 600% with 95% recovery"],
  ["Tensile strength", "830 kPa"],
  ["Adhesion", "700 kPa"],
  ["Temperature resistance", "−30°C to +105°C"],
  ["Solids content", "63–70%"],
  ["Shelf life", "5–6 years sealed, stored cool and dry at 5–35°C"],
  ["Surface", "Clean, dry and free from contaminants"],
];

export default function ProductPage() {
  return (
    <>
      <section className="pdp">
        <Gallery />
        <div className="pdp-info">
          <p className="eyebrow">Purex · Water proofing liquid rubber</p>
          <h1>Damp-Fix</h1>
          <p className="lede">
            A seamless, flexible rubber membrane that stops seepage and nami at the surface. For walls, roofs,
            bathrooms, tanks, floors and sheds, inside and out.
          </p>
          <BuyBox />
          <Safety />
          <h2 className="h3">Technical data</h2>
          <table className="spec-table">
            <tbody>
              {SPECS.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="block calc-block">
        <p className="eyebrow">How much do I need</p>
        <h2>Measure the surface. We count the litres.</h2>
        <Calculator />
      </section>

      <section className="block">
        <p className="eyebrow">Laganay ka tareeqa</p>
        <h2>Where is the damp? Pick the surface.</h2>
        <Guides />
      </section>

      <section className="block">
        <p className="eyebrow">Questions</p>
        <h2>Asked before buying.</h2>
        <Faq />
      </section>
    </>
  );
}
