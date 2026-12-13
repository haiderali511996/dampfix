"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CartLines, Totals, useCart } from "@/components/Cart";
import { useSettings } from "@/components/Settings";
import { PHONE_RE, orderMessage, saveOrder, type Order } from "@/lib/orders";
import { rs, site, waLink } from "@/lib/site";

type Field = "name" | "phone" | "city" | "address";
type Errors = Partial<Record<Field, string>>;

export default function CheckoutPage() {
  const cart = useCart();
  const settings = useSettings();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", notes: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");

  const field = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [k]: e.target.value }));
      setErrors((er) => ({ ...er, [k]: undefined }));
    },
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const phone = form.phone.replace(/[\s-]/g, "");
    const errs: Errors = {};
    if (form.name.trim().length < 2) errs.name = "Enter your full name.";
    if (!PHONE_RE.test(phone)) errs.phone = "Enter a mobile number like 0300 1234567.";
    if (!form.city) errs.city = "Choose your city.";
    if (form.address.trim().length < 8) errs.address = "Enter the full delivery address.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    setFailure("");
    try {
      const res = await fetch("/api/orders/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: cart.lines.map((l) => ({ sku: l.sku, qty: l.qty })),
          payment: "cod",
          website: form.website,
          customer: { name: form.name, phone, city: form.city, address: form.address, notes: form.notes },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.order) throw new Error(data.error || "We could not place your order. Please try again.");
      saveOrder(data.order as Order);
      // Best effort: open WhatsApp with the order ready to send to the shop. Browsers may block this;
      // the confirmation page has the same button.
      window.open(waLink(settings.whatsapp, orderMessage(data.order as Order)), "_blank", "noopener");
      cart.clear();
      router.push("/order-confirmed/");
    } catch (err) {
      setFailure(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  if (cart.ready && cart.count === 0 && !busy) {
    return (
      <section className="block narrow">
        <h1 className="h2">Checkout</h1>
        <div className="empty">
          <p>Your cart is empty.</p>
          <Link className="btn btn-yolk" href="/damp-fix/">Shop Damp-Fix</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="block narrow">
      <p className="eyebrow">Checkout</p>
      <h1 className="h2">Where should we deliver?</h1>
      <form className="cart-grid" onSubmit={submit} noValidate>
        <div className="panel form">
          <label>Full name
            <input autoComplete="name" {...field("name")} aria-invalid={!!errors.name} />
            {errors.name && <span className="err">{errors.name}</span>}
          </label>
          <label>Mobile number
            <input type="tel" autoComplete="tel" placeholder="0300 1234567" {...field("phone")} aria-invalid={!!errors.phone} />
            {errors.phone && <span className="err">{errors.phone}</span>}
          </label>
          <label>City
            <select {...field("city")} aria-invalid={!!errors.city}>
              <option value="">Choose a city</option>
              {site.cities.map((c) => <option key={c}>{c}</option>)}
            </select>
            {errors.city && <span className="err">{errors.city}</span>}
          </label>
          <label>Delivery address
            <textarea rows={3} autoComplete="street-address" {...field("address")} aria-invalid={!!errors.address} />
            {errors.address && <span className="err">{errors.address}</span>}
          </label>
          <label>Notes for the rider <span className="muted">(optional)</span>
            <input {...field("notes")} />
          </label>
          <label className="hp" aria-hidden>Website
            <input tabIndex={-1} autoComplete="off" {...field("website")} />
          </label>

          <fieldset className="pay">
            <legend>Payment</legend>
            <label className="on">
              <input type="radio" name="pay" checked readOnly />
              <span><b>Cash on delivery</b><small>Pay the rider when your order arrives.</small></span>
            </label>
            <label className="off">
              <input type="radio" name="pay" disabled />
              <span><b>Debit or credit card</b><small>Coming soon.</small></span>
            </label>
          </fieldset>
        </div>

        <div className="panel">
          <CartLines />
          <Totals />
          {failure && <p className="err" role="alert">{failure}</p>}
          <button className="btn btn-yolk wide" disabled={busy || !cart.ready}>
            {busy ? "Placing order…" : `Place order · ${rs(cart.total)}`}
          </button>
          <p className="small muted center">
            By placing the order you agree to our <Link href="/terms/">terms</Link>, <Link href="/returns/">return policy</Link> and{" "}
            <Link href="/privacy/">privacy policy</Link>.
          </p>
        </div>
      </form>
    </section>
  );
}
