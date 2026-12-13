import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { CartProvider } from "@/components/Cart";
import { Footer, Header } from "@/components/Chrome";
import { SettingsProvider } from "@/components/Settings";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = {
  title: { default: "Purex Damp-Fix | Water Proofing Liquid Rubber", template: "%s | Purex Damp-Fix" },
  description:
    "Purex Damp-Fix is a premium oil-based liquid rubber that waterproofs walls against dampness and peeling paint. Touch dry in 20 to 30 minutes. Cash on delivery across Pakistan.",
};
export const viewport: Viewport = { themeColor: "#f8f6f0" };

// Prices and contact details come from the admin panel, so pages render per request.
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en">
      <body>
        <SettingsProvider value={settings}>
          <CartProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
