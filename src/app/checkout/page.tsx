"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CartLines, Totals, useCart } from "@/components/Cart";
import { lineName, newOrderId, postOrder, saveOrder, type Order, type PaymentMethod } from "@/lib/orders";
import { startCardPayment } from "@/lib/payments";
import { rs, site } from "@/lib/site";

type Errors = Partial<Record<"name" | "phone" | "city" | "address", string>>;

export default function CheckoutPage() {
  const cart = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", notes: "" });
  const [payment, setPayment] = useState<PaymentMethod>("cod");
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
    if (!/^(\+92|0092|92|0)3\d{9}$/.test(phone)) errs.phone = "Enter a mobile number like 0300 1234567.";
    if (!form.city) errs.city = "Choose your city.";
    if (form.address.trim().length < 8) errs.address = "Enter the full delivery address.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const order: Order = {
      id: newOrderId(),
      placedAt: new Date().toISOString(),
      lines: cart.lines.map((l) => ({ sku: l.sku, name: lineName(l.sku), qty: l.qty, amount: l.amount })),
      subtotal: cart.subtotal,
      delivery: cart.delivery,
      total: cart.total,
      payment,
      customer: { ...form, phone, name: form.name.trim(), address: form.address.trim(), notes: form.notes.trim() },
    };

    setBusy(true);
    setFailure("");
    try {
      if (payment === "card") {
        window.location.href = await startCardPayment(order);
        return;
      }
      saveOrder(order);
      await postOrder(order);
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

          <fieldset className="pay">
            <legend>Payment</legend>
            <label className={payment === "cod" ? "on" : ""}>
              <input type="radio" name="pay" checked={payment === "cod"} onChange={() => setPayment("cod")} />
              <span><b>Cash on delivery</b><small>Pay the rider when your order arrives.</small></span>
            </label>
            <label className={(payment === "card" ? "on" : "") + (site.cardEnabled ? "" : " off")}>
              <input type="radio" name="pay" disabled={!site.cardEnabled} checked={payment === "card"} onChange={() => setPayment("card")} />
              <span><b>Debit or credit card</b><small>{site.cardEnabled ? "You will pay on our secure payment page." : "Coming soon."}</small></span>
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
          <p className="small muted center">Next, you send the order to us on WhatsApp so we can confirm delivery.</p>
        </div>
      </form>
    </section>
  );
}
