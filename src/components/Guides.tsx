"use client";

import { useState } from "react";
import { GUIDES } from "@/lib/guides";
import { product } from "@/lib/site";

export function Guides() {
  const [id, setId] = useState(GUIDES[0].id);
  const g = GUIDES.find((x) => x.id === id)!;
  return (
    <div className="guides">
      <div className="guide-tabs" role="tablist" aria-label="Where is the damp?">
        {GUIDES.map((x, i) => (
          <button type="button" role="tab" key={x.id} aria-selected={x.id === id} onClick={() => setId(x.id)}>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>
            <b>{x.name}</b>
            <small>{x.english}</small>
          </button>
        ))}
      </div>
      <div className="guide" role="tabpanel">
        <figure>
          <img src={`/media/${g.img}.jpg`} alt={g.alt} loading="lazy" />
          <figcaption><span className="mono">Before</span>{g.problem}</figcaption>
        </figure>
        <div>
          <h3>{g.name} par laganay ka tareeqa</h3>
          <ol>
            {g.steps.map((s, i) => (
              <li key={i}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <p><b>{s.ur}</b>{s.en}</p>
              </li>
            ))}
          </ol>
          <p className="tip">
            <b>Tip:</b> Har coat ke darmiyan 4-6 ghantay khushk honay dein. Allow {product.recoat} of drying between coats.
          </p>
          {g.note && <p className="tip tip-warn">{g.note}</p>}
        </div>
      </div>
    </div>
  );
}
