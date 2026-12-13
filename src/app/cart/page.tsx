"use client";

import Link from "next/link";
import { CartLines, Totals, useCart } from "@/components/Cart";

export default function CartPage() {
  const { count, ready } = useCart();
  return (
    <section className="block narrow">
      <p className="eyebrow">Cart</p>
      <h1 className="h2">Your order</h1>
      {!ready ? null : count === 0 ? (
        <div className="empty">
          <p>Your cart is empty.</p>
          <Link className="btn btn-yolk" href="/damp-fix/">Shop Damp-Fix</Link>
        </div>
      ) : (
        <div className="cart-grid">
          <div className="panel"><CartLines /></div>
          <div className="panel">
            <Totals />
            <Link className="btn btn-yolk wide" href="/checkout/">Checkout</Link>
            <Link className="link center" href="/#calculator">Not sure it is enough? Check the calculator</Link>
          </div>
        </div>
      )}
    </section>
  );
}
