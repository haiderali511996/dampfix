"use client";

import { useState } from "react";
import { Stepper, useCart } from "./Cart";
import { COLOURS, PACKS, listPriceOf, priceOf, product, rs, skuOf, waLink, type ColourId } from "@/lib/site";
import { useSettings } from "./Settings";

export function BuyBox() {
  const { add } = useCart();
  const settings = useSettings();
  const [colour, setColour] = useState<ColourId>("TR");
  const [litres, setLitres] = useState<number>(1);
  const [n, setN] = useState(1);
  const pack = PACKS.find((p) => p.litres === litres)!;
  const colourName = COLOURS.find((c) => c.id === colour)!.name;
  const price = priceOf(settings, litres);
  const total = n * price;
  const off = settings.discountPercent;

  return (
    <div className="buy">
      <div className="price">
        {off > 0 && (
          <p className="was"><s>{rs(listPriceOf(settings, litres))}</s> <em>{off}% off</em></p>
        )}
        <p className="now">{rs(price)}</p>
        <span>{pack.label} · {rs(price / pack.litres)} per litre</span>
      </div>

      <fieldset>
        <legend>Colour: <b>{colourName}</b></legend>
        <div className="chips">
          {COLOURS.map((c) => (
            <label key={c.id} className={colour === c.id ? "on" : ""}>
              <input type="radio" name="buy-colour" checked={colour === c.id} onChange={() => setColour(c.id)} />
              <i className={"swatch sw-" + c.id} aria-hidden /> {c.name}<small>{c.note}</small>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Size</legend>
        <div className="chips sizes">
          {PACKS.map((p) => (
            <label key={p.litres} className={litres === p.litres ? "on" : ""}>
              <input type="radio" name="buy-size" checked={litres === p.litres} onChange={() => setLitres(p.litres)} />
              <img src={`/media/pack-${p.litres}.png`} alt="" />
              {p.litres} L
              {off > 0 && <small><s>{rs(listPriceOf(settings, p.litres))}</s></small>}
              <small className="now">{rs(priceOf(settings, p.litres))}</small>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="buy-row">
        <Stepper value={n} onChange={setN} />
        <button type="button" className="btn btn-yolk grow" onClick={() => add([{ sku: skuOf(colour, litres), qty: n }])}>
          Add to cart · {rs(total)}
        </button>
      </div>
      <a
        className="btn btn-wa wide"
        target="_blank"
        rel="noopener"
        href={waLink(settings.whatsapp, `Hi, I want to order ${n} x ${product.name} ${colourName} ${pack.litres} L (${rs(total)}).`)}
      >
        Order on WhatsApp
      </a>
      <ul className="assure">
        <li>Cash on delivery</li>
        <li>{n * litres} L covers {n * litres * product.coverage.min}–{n * litres * product.coverage.max} sq ft in one coat</li>
        <li>Free delivery over {rs(settings.freeOver)}</li>
      </ul>
    </div>
  );
}

export function QuickAdd() {
  const { add } = useCart();
  const settings = useSettings();
  return (
    <button type="button" className="btn btn-yolk" onClick={() => add([{ sku: skuOf("TR", 1), qty: 1 }])}>
      Add 1 L to cart · {rs(priceOf(settings, 1))}
    </button>
  );
}

export function FromPrice() {
  const s = useSettings();
  return (
    <>
      {s.discountPercent > 0 && <s>{rs(listPriceOf(s, 1))}</s>}
      <b>{rs(priceOf(s, 1))}</b>
    </>
  );
}

export function OffBadge() {
  const { discountPercent } = useSettings();
  return discountPercent > 0 ? <em className="off-badge">{discountPercent}% off</em> : null;
}
