import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";
import { CartProvider } from "@/components/Cart";
import { Footer, Header } from "@/components/Chrome";

export const metadata: Metadata = {
  title: { default: "Purex Damp-Fix | Water Proofing Liquid Rubber", template: "%s | Purex Damp-Fix" },
  description:
    "Purex Damp-Fix is a premium oil-based liquid rubber that waterproofs walls against dampness and peeling paint. Touch dry in 20 to 30 minutes. Cash on delivery across Pakistan.",
};
export const viewport: Viewport = { themeColor: "#121311" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
