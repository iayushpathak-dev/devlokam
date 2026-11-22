import { Outfit, Playfair_Display } from "next/font/google";
import strings from "@/content/en/dashboard.json";
import "../globals.css";

// The theme's font-sans / font-display utilities read --font-inter and
// --font-cormorant. The dashboard fills those variables with Outfit and
// Playfair Display (the data-forge look) without touching the public site.
const outfit = Outfit({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600", "700", "800"] });

// Separate root layout: the dashboard is English-only and not part of the
// localized public site. Never indexed by search engines.
export const metadata = {
  title: strings.meta.title,
  robots: { index: false, follow: false },
};

export default function DashboardRootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background">{children}</body>
    </html>
  );
}
