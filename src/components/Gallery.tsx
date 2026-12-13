"use client";

import { useState } from "react";

const SHOTS = [
  { src: "/media/can.png", alt: "Purex Damp-Fix can", can: true },
  { src: "/media/clean.jpg", alt: "Brushing loose plaster off a wall before coating" },
  { src: "/media/before-wall.jpg", alt: "A damp wall before treatment" },
  { src: "/media/before-roof.jpg", alt: "A cracked, leaking roof before treatment" },
];

export function Gallery() {
  const [i, setI] = useState(0);
  const s = SHOTS[i];
  return (
    <div className="gallery">
      <div className={"stage" + (s.can ? " stage-can" : "")}>
        <img src={s.src} alt={s.alt} />
      </div>
      <div className="thumbs">
        {SHOTS.map((t, k) => (
          <button type="button" key={t.src} className={(k === i ? "on " : "") + (t.can ? "stage-can" : "")} onClick={() => setI(k)} aria-label={t.alt} aria-pressed={k === i}>
            <img src={t.src} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
