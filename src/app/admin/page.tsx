"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { STATUSES, orderMessage, phoneToWa, type Order, type OrderStatus } from "@/lib/orders";
import { PACKS, rs, waLink, type Settings } from "@/lib/site";

type View = "loading" | "login" | "ready";
const LABEL: Record<OrderStatus, string> = {
  new: "New", confirmed: "Confirmed", dispatched: "Dispatched", delivered: "Delivered", cancelled: "Cancelled",
};

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

async function api<T>(url: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: T & { error?: string } }> {
  const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json" } });
  return { ok: res.ok, status: res.status, data: await res.json().catch(() => ({})) };
}

export default function AdminPage() {
  const [view, setView] = useState<View>("loading");
  const [tab, setTab] = useState<"orders" | "settings">("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    const r = await api<{ orders: Order[] }>("/api/admin/orders/");
    if (r.status === 401) return setView("login");
    if (r.ok) setOrders(r.data.orders);
    else setNotice(r.data.error || "Could not load orders.");
    setView("ready");
  }, []);
  useEffect(() => { load(); }, [load]);

  async function changeStatus(o: Order, status: OrderStatus) {
    const before = orders;
    setOrders((list) => list.map((x) => (x.id === o.id ? { ...x, status } : x)));
    const r = await api("/api/admin/orders/", { method: "PATCH", body: JSON.stringify({ key: o.key, status }) });
    if (r.status === 401) return setView("login");
    if (!r.ok) {
      setOrders(before);
      setNotice(r.data.error || "Could not update the order.");
    }
  }

  const stats = useMemo(() => {
    const live = orders.filter((o) => o.status !== "cancelled");
    return {
      fresh: orders.filter((o) => o.status === "new").length,
      open: orders.filter((o) => o.status === "confirmed" || o.status === "dispatched").length,
      total: orders.length,
      sales: live.reduce((s, o) => s + o.total, 0),
    };
  }, [orders]);

  if (view === "loading") return <section className="block narrow" />;
  if (view === "login") return <Login onDone={() => { setView("loading"); load(); }} />;

  const shown = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <section className="block admin">
      <div className="admin-head">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="h2">Shop desk</h1>
        </div>
        <div className="admin-actions">
          <div className="seg" role="tablist">
            <button type="button" role="tab" aria-selected={tab === "orders"} onClick={() => setTab("orders")}>Orders</button>
            <button type="button" role="tab" aria-selected={tab === "settings"} onClick={() => setTab("settings")}>Prices and settings</button>
          </div>
          <button type="button" className="link" onClick={async () => { await api("/api/admin/login/", { method: "DELETE" }); setView("login"); }}>Sign out</button>
        </div>
      </div>

      {notice && <p className="err" role="alert">{notice} <button type="button" className="link" onClick={() => setNotice("")}>Dismiss</button></p>}

      {tab === "settings" ? <SettingsForm onExpired={() => setView("login")} /> : (
        <>
          <dl className="specs admin-stats">
            <div><dt>New orders</dt><dd>{stats.fresh}</dd></div>
            <div><dt>In progress</dt><dd>{stats.open}</dd></div>
            <div><dt>All orders</dt><dd>{stats.total}</dd></div>
            <div><dt>Sales</dt><dd>{rs(stats.sales)}<small>excluding cancelled</small></dd></div>
          </dl>

          <div className="admin-bar">
            <div className="chips">
              {(["all", ...STATUSES] as const).map((s) => (
                <label key={s} className={filter === s ? "on" : ""}>
                  <input type="radio" name="filter" checked={filter === s} onChange={() => setFilter(s)} />
                  {s === "all" ? "All" : LABEL[s]}
                </label>
              ))}
            </div>
            <button type="button" className="link" onClick={load}>Refresh</button>
          </div>

          {shown.length === 0 ? (
            <p className="panel">{orders.length === 0 ? "No orders yet. They will appear here as soon as a customer checks out." : "No orders with this status."}</p>
          ) : (
            <ul className="orders">
              {shown.map((o) => (
                <li key={o.id} className={"panel order st-" + o.status}>
                  <header>
                    <div>
                      <b className="mono">{o.id}</b>
                      <span className="muted small">{when(o.placedAt)}</span>
                    </div>
                    <label className="status">
                      <span className="sr">Status</span>
                      <select value={o.status} onChange={(e) => changeStatus(o, e.target.value as OrderStatus)}>
                        {STATUSES.map((s) => <option key={s} value={s}>{LABEL[s]}</option>)}
                      </select>
                    </label>
                  </header>
                  <div className="order-body">
                    <div>
                      <strong>{o.customer.name}</strong>
                      <span>{o.customer.address}, {o.customer.city}</span>
                      {o.customer.notes && <span className="muted">Note: {o.customer.notes}</span>}
                      <span className="order-links">
                        <a href={`tel:${o.customer.phone}`}>{o.customer.phone}</a>
                        <a
                          href={waLink(phoneToWa(o.customer.phone), `Assalam o alaikum ${o.customer.name}, this is Purex about your Damp-Fix order ${o.id}.\n\n${orderMessage(o)}`)}
                          target="_blank" rel="noopener"
                        >
                          WhatsApp customer
                        </a>
                      </span>
                    </div>
                    <dl className="totals">
                      {o.lines.map((l) => <div key={l.sku}><dt>{l.qty} × {l.name.replace("Purex Damp-Fix ", "")}</dt><dd>{rs(l.amount)}</dd></div>)}
                      <div><dt>Delivery</dt><dd>{o.delivery ? rs(o.delivery) : "Free"}</dd></div>
                      <div className="grand"><dt>Collect (COD)</dt><dd>{rs(o.total)}</dd></div>
                    </dl>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <section className="block narrow">
      <p className="eyebrow">Admin</p>
      <h1 className="h2">Sign in</h1>
      <form
        className="panel form login"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          const r = await api("/api/admin/login/", { method: "POST", body: JSON.stringify({ password }) });
          setBusy(false);
          if (r.ok) onDone();
          else setError(r.data.error || "Could not sign in.");
        }}
      >
        <label>Password
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />
        </label>
        {error && <p className="err" role="alert">{error}</p>}
        <button className="btn btn-yolk" disabled={busy || !password}>{busy ? "Checking…" : "Sign in"}</button>
      </form>
    </section>
  );
}

function SettingsForm({ onExpired }: { onExpired: () => void }) {
  const [s, setS] = useState<Settings | null>(null);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ settings: Settings }>("/api/admin/settings/").then((r) => (r.status === 401 ? onExpired() : r.ok && setS(r.data.settings)));
  }, [onExpired]);

  if (!s) return <p className="panel">Loading…</p>;
  const num = (v: string) => Math.max(0, parseInt(v.replace(/\D/g, "")) || 0);
  const edit = (patch: Partial<Settings>) => { setS({ ...s, ...patch }); setState("idle"); };

  return (
    <form
      className="panel form settings"
      onSubmit={async (e) => {
        e.preventDefault();
        setState("saving");
        const r = await api<{ settings: Settings }>("/api/admin/settings/", { method: "PUT", body: JSON.stringify(s) });
        if (r.status === 401) return onExpired();
        if (r.ok) { setS(r.data.settings); setState("saved"); }
        else { setError(r.data.error || "Could not save."); setState("error"); }
      }}
    >
      <fieldset>
        <legend>Prices before discount (rupees per pack)</legend>
        <div className="row3">
          {PACKS.map((p) => (
            <label key={p.litres}>{p.label}
              <input inputMode="numeric" value={s.prices[p.litres]} onChange={(e) => edit({ prices: { ...s.prices, [p.litres]: num(e.target.value) } })} />
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Discount</legend>
        <label>Percent off every pack (0 for no discount). The old price is shown crossed out.
          <input inputMode="numeric" value={s.discountPercent} onChange={(e) => edit({ discountPercent: Math.min(90, num(e.target.value)) })} />
        </label>
      </fieldset>
      <fieldset>
        <legend>Delivery</legend>
        <div className="row3">
          <label>Delivery fee
            <input inputMode="numeric" value={s.deliveryFee} onChange={(e) => edit({ deliveryFee: num(e.target.value) })} />
          </label>
          <label>Free delivery on orders over
            <input inputMode="numeric" value={s.freeOver} onChange={(e) => edit({ freeOver: num(e.target.value) })} />
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>WhatsApp</legend>
        <label>Number that receives orders, with country code (for example 923001234567)
          <input inputMode="numeric" value={s.whatsapp} onChange={(e) => edit({ whatsapp: e.target.value.replace(/\D/g, "") })} />
        </label>
      </fieldset>
      <div className="save-row">
        <button className="btn btn-yolk" disabled={state === "saving"}>{state === "saving" ? "Saving…" : "Save changes"}</button>
        {state === "saved" && <span role="status">Saved. The shop shows the new values now.</span>}
        {state === "error" && <span className="err" role="alert">{error}</span>}
      </div>
    </form>
  );
}
