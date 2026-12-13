import Link from "next/link";

/** Shared frame for the policy pages. */
export function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <section className="block legal">
      <p className="eyebrow">Policies</p>
      <h1 className="h2">{title}</h1>
      <p className="muted small">Last updated: {updated}</p>
      <div className="legal-body">{children}</div>
      <nav className="legal-nav" aria-label="Policies">
        <Link href="/terms/">Terms and conditions</Link>
        <Link href="/returns/">Return policy</Link>
        <Link href="/privacy/">Privacy policy</Link>
      </nav>
    </section>
  );
}
