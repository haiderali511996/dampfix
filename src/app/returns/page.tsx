import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { getSettings } from "@/lib/db";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Return policy" };

export default async function Returns() {
  const s = await getSettings();
  return (
    <Legal title="Return policy" updated="13 December 2026">
      <p>We want you to get the right product in good condition. This is how returns work at {site.company}.</p>

      <h2>Check the order when it arrives</h2>
      <p>
        Please check your order in front of the rider before you pay. If a can is dented, leaking, has a broken
        seal, or is not what you ordered, you can refuse it and pay nothing.
      </p>

      <h2>Damaged, leaking or wrong items</h2>
      <p>
        If you notice a problem after the rider has left, message us on WhatsApp within <b>48 hours</b> of delivery
        with your order number and clear photos. We will replace the item or refund it, and we pay the cost of
        collecting it.
      </p>

      <h2>Changed your mind</h2>
      <p>
        You can return cans that are <b>unopened, sealed and undamaged</b> within <b>7 days</b> of delivery. You
        arrange and pay for the return delivery. Once we receive and check the cans, we refund the product price.
        The original delivery fee is not refunded.
      </p>

      <h2>What we cannot take back</h2>
      <ul>
        <li>Cans that have been opened, used or had the seal broken.</li>
        <li>Product that was diluted, mixed with anything, or stored badly after delivery.</li>
        <li>Returns requested more than 7 days after delivery.</li>
      </ul>
      <p>
        Damp-Fix is a flammable chemical coating. We cannot resell an opened can, which is why opened cans are not
        returnable unless the product itself is faulty.
      </p>

      <h2>Faulty product</h2>
      <p>
        If you believe the product itself is faulty, contact us before you use the rest of it. Send your order
        number, photos, and a short description of the surface and how it was applied. If the product is faulty we
        will replace or refund it.
      </p>

      <h2>Cancelling an order</h2>
      <p>You can cancel free of charge any time before the order is dispatched. Message us with your order number.</p>

      <h2>How refunds are paid</h2>
      <p>
        Refunds are sent by bank transfer, JazzCash or Easypaisa to an account in the name of the person who placed
        the order, within <b>7 working days</b> of us approving the return.
      </p>

      <h2>Start a return</h2>
      <p>
        Message us on WhatsApp at{" "}
        <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener">+{s.whatsapp}</a> with your order
        number. Please do not send anything back before we confirm the return.
      </p>
    </Legal>
  );
}
