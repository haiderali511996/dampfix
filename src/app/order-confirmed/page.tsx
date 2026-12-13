"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSettings } from "@/components/Settings";
import { loadOrder, orderMessage, type Order } from "@/lib/orders";
import { rs, waLink } from "@/lib/site";

export default function OrderConfirmed() {
  const settings = useSettings();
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
      <h1 className="h2">Order received. Shukriya, {order.customer.name.split(" ")[0]}.</h1>
      <div className="cart-grid">
        <div className="panel confirm">
          <p>We have your order. We will call or message {order.customer.phone} to confirm the delivery time.</p>
          <p><b>Please also send the order to us on WhatsApp</b> so we can confirm it faster.</p>
          <a className="btn btn-wa wide" href={waLink(settings.whatsapp, orderMessage(order))} target="_blank" rel="noopener">Send order on WhatsApp</a>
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
