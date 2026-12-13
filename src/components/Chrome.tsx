"use client";

import Link from "next/link";
import { useCart } from "./Cart";
import { site, waLink } from "@/lib/site";
import { useSettings } from "./Settings";

export function Wordmark() {
  return (
    <span className="wordmark">
      <small>{site.brand}</small>
      <b>DAMP-FIX</b>
    </span>
  );
}

export function Header() {
  const { count, ready, setDrawerOpen } = useCart();
  return (
    <header className="top">
      <Link href="/" aria-label="Purex Damp-Fix home"><Wordmark /></Link>
      <nav aria-label="Main">
        <Link href="/#guide">Where to use it</Link>
        <Link href="/#calculator">How much do I need</Link>
        <Link href="/#faq">Questions</Link>
        <Link href="/damp-fix/">Shop</Link>
      </nav>
      <button type="button" className="cart-btn" onClick={() => setDrawerOpen(true)} aria-label={`Open cart, ${count} items`}>
        Cart <span className="count">{ready ? count : 0}</span>
      </button>
    </header>
  );
}

export function Footer() {
  const settings = useSettings();
  return (
    <footer className="foot">
      <div className="foot-main">
        <Wordmark />
        <p>{site.tagline}. Oil-based chlorine rubber membrane for walls, roofs, bathrooms and tanks.</p>
        <a className="btn btn-wa" href={waLink(settings.whatsapp, "Hi, I want to order Purex Damp-Fix.")} target="_blank" rel="noopener">Order on WhatsApp</a>
      </div>
      <nav aria-label="Footer">
        <Link href="/damp-fix/">Shop Damp-Fix</Link>
        <Link href="/#guide">How to apply</Link>
        <Link href="/#calculator">Coverage calculator</Link>
        <Link href="/#faq">Questions</Link>
        <Link href="/cart/">Cart</Link>
      </nav>
      <nav aria-label="Policies">
        <Link href="/terms/">Terms and conditions</Link>
        <Link href="/returns/">Return policy</Link>
        <Link href="/privacy/">Privacy policy</Link>
      </nav>
      <p className="foot-warn">
        <b>Flammable.</b> Keep away from heat and flames. Wear gloves, goggles and a mask. · {site.company}, {site.city}
      </p>
    </footer>
  );
}
