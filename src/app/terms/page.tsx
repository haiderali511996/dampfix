import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";
import { getSettings } from "@/lib/db";
import { product, rs, site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms and conditions" };

export default async function Terms() {
  const s = await getSettings();
  return (
    <Legal title="Terms and conditions" updated="13 December 2026">
      <p>
        This website is run by {site.company}, {site.city} (“Purex”, “we”, “us”). By placing an order you agree to
        these terms.
      </p>

      <h2>1. Orders</h2>
      <p>
        An order is a request to buy. It becomes a confirmed sale when we contact you by phone or WhatsApp to confirm
        it. We may decline or cancel an order, for example if an item is out of stock, the address cannot be served,
        or we cannot reach you on the number you gave.
      </p>

      <h2>2. Prices and payment</h2>
      <p>
        Prices are in Pakistani rupees and are the prices shown at the time you place the order. Payment is cash on
        delivery: you pay the rider the full order total when the goods arrive. If a price on the site is clearly
        wrong, we will tell you the correct price before confirming and you can cancel.
      </p>

      <h2>3. Delivery</h2>
      <p>
        Delivery costs {rs(s.deliveryFee)} per order and is free on orders of {rs(s.freeOver)} or more. We give a
        delivery time when we confirm your order. Delivery times are estimates and can be affected by weather,
        couriers and stock. Please make sure someone is available to receive and pay for the order.
      </p>

      <h2>4. Using the product</h2>
      <p>
        {product.name} is a flammable, oil-based coating. Use it only as described in the application steps and
        technical data on this site and on the can. Keep it away from heat and flames, wear gloves, goggles and a
        mask, and do not dilute it with water. The surface must be clean and dry before application.
      </p>
      <p>
        Coverage figures and the calculator are estimates. The amount you need depends on the surface, its
        condition and how the product is applied. Results depend on correct surface preparation and application,
        which are outside our control.
      </p>

      <h2>5. Returns and refunds</h2>
      <p>Returns, replacements and refunds are covered by our <Link href="/returns/">return policy</Link>.</p>

      <h2>6. Our liability</h2>
      <p>
        If a product is faulty, we will replace it or refund what you paid for it. To the extent the law allows, we
        are not liable for indirect losses, or for damage caused by using the product in a way that does not follow
        the instructions. Nothing in these terms removes rights you have under Pakistani consumer protection law.
      </p>

      <h2>7. Website content</h2>
      <p>
        The text, photos and brand names on this site belong to {site.company}. Please do not copy them for
        commercial use without our written permission.
      </p>

      <h2>8. Changes and governing law</h2>
      <p>
        We may update these terms. The version on this page on the day you order applies to that order. These
        terms are governed by the laws of Pakistan, and the courts of Karachi have jurisdiction.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions about an order or these terms: message us on WhatsApp at{" "}
        <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener">+{s.whatsapp}</a>.
      </p>
    </Legal>
  );
}
