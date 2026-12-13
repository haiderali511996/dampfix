"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadOrder, orderMessage, type Order } from "@/lib/orders";
import { rs, waLink } from "@/lib/site";

export default function OrderConfirmed() {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  useEffect(() => setOrder(loadOrder()), []);

  if (order === undefined) return <section className="block narrow" />;
  if (order === null) {
    return (
      <section className="block narrow">
        <h1 className="h2">No order found</h1>
        <div className="empty">
          <p>We could not find an order on this device.</p>
          <Link className="btn btn-yolk" href="/damp-fix/">Shop Damp-Fix</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="block narrow">
      <p className="eyebrow">Order {order.id}</p>
      <h1 className="h2">One last step, {order.customer.name.split(" ")[0]}.</h1>
      <div className="cart-grid">
        <div className="panel confirm">
          <p>Send this order to us on WhatsApp. We reply to confirm your delivery time.</p>
          <a className="btn btn-wa wide" href={waLink(orderMessage(order))} target="_blank" rel="noopener">Send order on WhatsApp</a>
          <pre>{orderMessage(order)}</pre>
        </div>
        <div className="panel">
          <dl className="totals">
            {order.lines.map((l) => (
              <div key={l.sku}><dt>{l.qty} × {l.name}</dt><dd>{rs(l.amount)}</dd></div>
            ))}
            <div><dt>Delivery</dt><dd>{order.delivery ? rs(order.delivery) : "Free"}</dd></div>
            <div className="grand"><dt>Pay on delivery</dt><dd>{rs(order.total)}</dd></div>
          </dl>
          <p className="small muted">Before your order arrives: clean the surface and let it dry completely.</p>
          <Link className="link" href="/#guide">Read the application steps</Link>
        </div>
      </div>
    </section>
  );
}
