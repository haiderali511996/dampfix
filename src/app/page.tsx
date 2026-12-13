import Link from "next/link";
import { BuyBox, FromPrice, OffBadge, QuickAdd } from "@/components/BuyBox";
import { Calculator } from "@/components/Calculator";
import { Guides } from "@/components/Guides";
import { Faq, Safety, SpecStrip } from "@/components/Sections";

const SIGNS = [
  { img: "before-wall", label: "Damp wall with seepage" },
  { img: "before-wall-peel", label: "Peeling paint" },
  { img: "before-wall-mould", label: "Black fungus in the corner" },
  { img: "before-wall-stain", label: "Water stains inside" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Water proofing liquid rubber</p>
          <h1>Every monsoon, your walls <em>pay the price.</em></h1>
          <p className="lede">
            Seepage, nami and peeling paint ruin a wall from the inside. Purex Damp-Fix seals it under a
            seamless, flexible membrane of oil-based chlorine rubber.
          </p>
          <div className="hero-cta">
            <QuickAdd />
            <Link className="btn btn-ghost" href="#calculator">How much do I need?</Link>
          </div>
          <ul className="trust">
            <li>Cash on delivery</li>
            <li>Transparent or Bone White</li>
            <li>1 L to 100 L packs</li>
          </ul>
        </div>
        <div className="hero-art">
          <div className="rain-frame">
            <img src="/media/rain.jpg" alt="Rainwater running down the outside wall of a house" />
                      </div>
          <img className="hero-can" src="/media/can.png" alt="A can of Purex Damp-Fix water proofing liquid rubber" />
          <Link href="/damp-fix/" className="sticker"><span>1 L can <OffBadge /></span><FromPrice /></Link>
        </div>
      </section>

      <SpecStrip />

      <section className="block problem">
        <div className="problem-head">
          <p className="eyebrow">Deewar ki nami</p>
          <h2>Kya aap ki deewar bhi aisi hai?</h2>
          <p>
            Does your wall look like this? Water gets in every rainy season. Paint blisters, then flakes,
            then the plaster behind it goes soft. Fresh paint only hides it until the next rain.
          </p>
        </div>
        <ul className="signs">
          {SIGNS.map((s, i) => (
            <li key={s.img}>
              <img src={`/media/${s.img}.jpg`} alt="" loading="lazy" />
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <b>{s.label}</b>
            </li>
          ))}
        </ul>
      </section>

      <section className="coat">
        <div className="coat-inner">
          <p className="eyebrow">The fix</p>
          <h2>A rubber membrane between your wall and the water.</h2>
          <p>
            Damp-Fix brushes or rolls on like paint and cures to a seamless, semi-gloss membrane. It stretches
            up to 600% and springs back, so it moves with the surface and resists cracking.
          </p>
          <ul className="facts">
            <li><b>Oil based</b>Chlorine rubber (CR). Not water based, not polyurethane.</li>
            <li><b>Two colours</b>Transparent or Bone White.</li>
            <li><b>Built for outdoors</b>UV resistant, from −30°C to +105°C.</li>
            <li><b>Holds on</b>700 kPa adhesion. Resists alkalis, salts and mild chemicals.</li>
          </ul>
        </div>
        <img src="/media/clean.jpg" alt="Gloved hands brushing loose plaster off a wall" loading="lazy" />
      </section>

      <section id="guide" className="block">
        <p className="eyebrow">Laganay ka tareeqa</p>
        <h2>Where is the damp? Pick the surface.</h2>
        <Guides />
        <Safety />
      </section>

      <section id="calculator" className="block calc-block">
        <p className="eyebrow">How much do I need</p>
        <h2>Measure the surface. We count the litres.</h2>
        <Calculator />
      </section>

      <section className="buy-band">
        <img src="/media/lineup.png" alt="Purex Damp-Fix in 1 L, 4 L, 50 L and 100 L packs" loading="lazy" />
        <div>
          <h2>Seal it before the next rain.</h2>
          <BuyBox />
        </div>
      </section>

      <section id="faq" className="block">
        <p className="eyebrow">Questions</p>
        <h2>Asked before buying.</h2>
        <Faq />
      </section>
    </>
  );
}
