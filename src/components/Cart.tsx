"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { deliveryFor, listPriceOf, parseSku, priceOf, product, rs } from "@/lib/site";
import { useSettings } from "./Settings";

type Lines = Record<string, number>;
export type CartLineInfo = NonNullable<ReturnType<typeof parseSku>> & { qty: number; amount: number; was: number };

type CartCtx = {
  lines: CartLineInfo[];
  count: number;
  litres: number;
  ready: boolean;
  subtotal: number;
  delivery: number;
  total: number;
  add: (items: { sku: string; qty: number }[]) => void;
  set: (sku: string, qty: number) => void;
  clear: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "dampfix.cart.v2";
const clamp = (n: number) => Math.max(0, Math.min(product.maxQty, Math.floor(n) || 0));

function read(): Lines {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    const out: Lines = {};
    for (const [sku, q] of Object.entries(raw ?? {})) {
      const qty = clamp(Number(q));
      if (parseSku(sku) && qty > 0) out[sku] = qty;
    }
    return out;
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const settings = useSettings();
  const [raw, setRaw] = useState<Lines>({});
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setRaw(read());
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(raw));
  }, [raw, ready]);

  const add = useCallback((items: { sku: string; qty: number }[]) => {
    setRaw((r) => {
      const next = { ...r };
      for (const { sku, qty } of items) if (parseSku(sku)) next[sku] = clamp((next[sku] ?? 0) + qty);
      return next;
    });
    setDrawerOpen(true);
  }, []);
  const set = useCallback((sku: string, qty: number) => {
    setRaw((r) => {
      const next = { ...r };
      if (clamp(qty) > 0) next[sku] = clamp(qty);
      else delete next[sku];
      return next;
    });
  }, []);
  const clear = useCallback(() => setRaw({}), []);

  const value = useMemo(() => {
    const lines = Object.entries(raw).flatMap(([sku, qty]) => {
      const p = parseSku(sku);
      return p ? [{ ...p, qty, amount: qty * priceOf(settings, p.pack.litres), was: qty * listPriceOf(settings, p.pack.litres) }] : [];
    });
    const subtotal = lines.reduce((s, l) => s + l.amount, 0);
    const delivery = deliveryFor(settings, subtotal);
    return {
      lines, ready, subtotal, delivery, total: subtotal + delivery,
      count: lines.reduce((s, l) => s + l.qty, 0),
      litres: lines.reduce((s, l) => s + l.qty * l.pack.litres, 0),
      add, set, clear, drawerOpen, setDrawerOpen,
    };
  }, [raw, ready, add, set, clear, drawerOpen, settings]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

export function Stepper({ value, onChange, min = 1, label = "Quantity" }: { value: number; onChange: (n: number) => void; min?: number; label?: string }) {
  return (
    <div className="stepper">
      <button type="button" aria-label="One fewer" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>−</button>
      <input
        aria-label={label}
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(Math.max(min, Math.min(product.maxQty, parseInt(e.target.value.replace(/\D/g, "")) || min)))}
      />
      <button type="button" aria-label="One more" onClick={() => onChange(Math.min(product.maxQty, value + 1))}>+</button>
    </div>
  );
}

export function CartLines() {
  const { lines, set } = useCart();
  return (
    <ul className="lines">
      {lines.map((l) => (
        <li className="line" key={l.sku}>
          <div className="line-img"><img src={`/media/pack-${l.pack.litres}.png`} alt="" /><span>{l.pack.litres} L</span></div>
          <div className="line-body">
            <strong>{product.name}</strong>
            <span className="muted">{l.colour.name} · {l.pack.label}</span>
            <div className="line-row">
              <Stepper value={l.qty} onChange={(n) => set(l.sku, n)} label={`Quantity, ${l.colour.name} ${l.pack.label}`} />
              <button type="button" className="link" onClick={() => set(l.sku, 0)}>Remove</button>
            </div>
          </div>
          <div className="line-price">{l.was > l.amount && <s>{rs(l.was)}</s>}{rs(l.amount)}</div>
        </li>
      ))}
    </ul>
  );
}

export function Totals() {
  const { litres, subtotal, delivery, total } = useCart();
  return (
    <dl className="totals">
      <div><dt>Subtotal</dt><dd>{rs(subtotal)}</dd></div>
      <div><dt>Delivery</dt><dd>{delivery ? rs(delivery) : "Free"}</dd></div>
      <div className="grand"><dt>Total</dt><dd>{rs(total)}</dd></div>
      <p className="muted small">
        {litres} L covers about {litres * product.coverage.min}–{litres * product.coverage.max} sq ft in one coat.
      </p>
    </dl>
  );
}

function CartDrawer() {
  const { count, drawerOpen, setDrawerOpen } = useCart();
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, setDrawerOpen]);

  return (
    <div className={"drawer-wrap" + (drawerOpen ? " open" : "")} aria-hidden={!drawerOpen}>
      <div className="scrim" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer" role="dialog" aria-label="Your cart" inert={!drawerOpen}>
        <header>
          <h2>Your cart</h2>
          <button type="button" className="link" onClick={() => setDrawerOpen(false)}>Close</button>
        </header>
        {count === 0 ? (
          <p className="muted">Nothing in here yet.</p>
        ) : (
          <>
            <CartLines />
            <Totals />
            <Link className="btn btn-yolk wide" href="/checkout/" onClick={() => setDrawerOpen(false)}>Checkout</Link>
            <Link className="link center" href="/cart/" onClick={() => setDrawerOpen(false)}>View cart</Link>
          </>
        )}
      </aside>
    </div>
  );
}
