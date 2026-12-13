import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { getSettings } from "@/lib/db";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

export default async function Privacy() {
  const s = await getSettings();
  return (
    <Legal title="Privacy policy" updated="13 December 2026">
      <p>
        This policy explains what {site.company}, {site.city} collects when you use this website, and what we do
        with it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><b>When you place an order:</b> your name, mobile number, city, delivery address, any note you add, and what you ordered.</li>
        <li><b>When you message us on WhatsApp:</b> your WhatsApp number and whatever you send us.</li>
        <li><b>In your browser:</b> your cart and your most recent order are saved on your own device so the site remembers them. This is not sent to us until you place an order.</li>
      </ul>
      <p>We do not take card details on this website, and we do not ask for your CNIC.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To confirm, deliver and collect payment for your order.</li>
        <li>To contact you about that order, a return, or a question you asked.</li>
        <li>To keep sales records that the law requires.</li>
      </ul>
      <p>We do not sell your information, and we do not use it for advertising by other companies.</p>

      <h2>Who we share it with</h2>
      <ul>
        <li><b>Delivery riders and courier companies</b> get your name, number and address so they can deliver.</li>
        <li><b>Our website host</b> stores order records on our behalf.</li>
        <li><b>WhatsApp</b> handles messages you choose to send us there, under its own privacy policy.</li>
        <li>Authorities, if the law requires us to.</li>
      </ul>

      <h2>Cookies and tracking</h2>
      <p>
        This site does not use advertising or tracking cookies. It uses your browser’s local storage for the cart.
        A sign-in cookie is used only for staff who manage the shop.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep order records for as long as needed for delivery, returns and our accounting and tax obligations.
        You can clear the cart and last order saved on your device at any time by clearing this site’s data in
        your browser.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what we hold about you, ask us to correct it, or ask us to delete it. We will do so unless
        we are required to keep the record. Message us on WhatsApp at{" "}
        <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener">+{s.whatsapp}</a>.
      </p>

      <h2>Changes</h2>
      <p>If we change this policy, we will post the new version on this page with a new date.</p>
    </Legal>
  );
}
