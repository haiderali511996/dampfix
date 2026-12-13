"use client";

import { useState } from "react";
import { useCart } from "./Cart";
import { useSettings } from "./Settings";
import { BULK_QUOTE_LITRES, COLOURS, bestMix, litresFor, product, rs, skuOf, waLink, type ColourId } from "@/lib/site";

const SURFACES = [
  { id: "smooth", label: "Smooth plaster", rate: 100 },
  { id: "average", label: "Average surface", rate: 85 },
  { id: "rough", label: "Rough or porous", rate: 70 },
];

const num = (s: string) => {
  const n = parseFloat(s);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function Calculator() {
  const { add } = useCart();
  const settings = useSettings();
  const [mode, setMode] = useState<"size" | "area">("size");
  const [len, setLen] = useState("12");
  const [height, setHeight] = useState("10");
  const [areaIn, setAreaIn] = useState("120");
  const [surface, setSurface] = useState("average");
  const [coats, setCoats] = useState(product.minCoats);
  const [colour, setColour] = useState<ColourId>("TR");

  const area = mode === "size" ? num(len) * num(height) : num(areaIn);
  const rate = SURFACES.find((s) => s.id === surface)!.rate;
  const litres = litresFor(area, coats, rate);
  const bulk = litres > BULK_QUOTE_LITRES;
  const mix = bulk ? null : bestMix(litres, settings);

  return (
    <div className="calc">
      <div className="calc-in">
        <div className="seg" role="tablist" aria-label="How to enter the size">
          <button type="button" role="tab" aria-selected={mode === "size"} onClick={() => setMode("size")}>Length × height</button>
          <button type="button" role="tab" aria-selected={mode === "area"} onClick={() => setMode("area")}>I know the area</button>
        </div>

        {mode === "size" ? (
          <div className="pair">
            <label>Length <span className="unit"><input inputMode="decimal" value={len} onChange={(e) => setLen(e.target.value)} /> ft</span></label>
            <i aria-hidden>×</i>
            <label>Height or width <span className="unit"><input inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} /> ft</span></label>
          </div>
        ) : (
          <label>Total area <span className="unit"><input inputMode="decimal" value={areaIn} onChange={(e) => setAreaIn(e.target.value)} /> sq ft</span></label>
        )}

        <fieldset>
          <legend>Surface</legend>
          <div className="chips">
            {SURFACES.map((s) => (
              <label key={s.id} className={surface === s.id ? "on" : ""}>
                <input type="radio" name="surface" checked={surface === s.id} onChange={() => setSurface(s.id)} />
                {s.label}<small>{s.rate} sq ft / L</small>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Coats</legend>
          <div className="chips">
            {[2, 3].map((c) => (
              <label key={c} className={coats === c ? "on" : ""}>
                <input type="radio" name="coats" checked={coats === c} onChange={() => setCoats(c)} />
                {c} coats<small>{c === 2 ? "minimum" : "extra protection"}</small>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Colour</legend>
          <div className="chips">
            {COLOURS.map((c) => (
              <label key={c.id} className={colour === c.id ? "on" : ""}>
                <input type="radio" name="calc-colour" checked={colour === c.id} onChange={() => setColour(c.id)} />
                <i className={"swatch sw-" + c.id} aria-hidden /> {c.name}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="calc-out" aria-live="polite">
        <div className="tape" aria-hidden />
        {litres === 0 ? (
          <p className="calc-empty">Enter the size of the surface to see how much to order.</p>
        ) : (
          <>
            <p className="calc-label">You need</p>
            <p className="calc-big">{Math.ceil(litres - 1e-9)}<span> {Math.ceil(litres - 1e-9) === 1 ? "litre" : "litres"}</span></p>
            <p className="calc-math">
              {Math.round(area)} sq ft × {coats} coats ÷ {rate} sq ft per litre = {litres.toFixed(1)} L
            </p>
            {mix ? (
              <>
                <ul className="mix">
                  {mix.packs.map((p) => (
                    <li key={p.litres}><b>{p.count} ×</b> {p.litres} L</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn-yolk wide"
                  onClick={() => add(mix.packs.map((p) => ({ sku: skuOf(colour, p.litres), qty: p.count })))}
                >
                  Add to cart · {rs(mix.price)}
                </button>
              </>
            ) : (
              <>
                <p className="calc-math">That is a big job. Ask us for a bulk price.</p>
                <a className="btn btn-wa wide" target="_blank" rel="noopener" href={waLink(settings.whatsapp, `Hi, I need about ${Math.ceil(litres)} litres of Purex Damp-Fix for ${Math.round(area)} sq ft. Please send a bulk quote.`)}>
                  Get a bulk quote on WhatsApp
                </a>
              </>
            )}
            <p className="small dim">Based on {product.coverage.min}–{product.coverage.max} sq ft per litre, per coat. Rough surfaces take more.</p>
          </>
        )}
      </div>
    </div>
  );
}
