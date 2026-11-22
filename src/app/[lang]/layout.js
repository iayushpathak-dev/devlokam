import { notFound } from "next/navigation";
import { lang as langParam } from "next/root-params";
import { Cormorant_Garamond, Inter, Tiro_Devanagari_Sanskrit } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSite, getUi } from "@/lib/content";
import { LOCALE_CODES, getLocaleInfo, hasLocale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const tiro = Tiro_Devanagari_Sanskrit({
  variable: "--font-tiro",
  subsets: ["devanagari", "latin"],
  weight: "400",
});

// Pre-render every page in every language listed in src/content/locales.json.
export function generateStaticParams() {
  return LOCALE_CODES.map((lang) => ({ lang }));
}

export async function generateMetadata() {
  const site = await getSite();
  return {
    metadataBase: new URL(site.url),
    title: { default: site.seo.title, template: "%s" },
    description: site.seo.description,
    alternates: await pageAlternates("/"),
    openGraph: { siteName: site.name, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children }) {
  const lang = await langParam();
  if (!hasLocale(lang)) notFound();
  const { dir } = getLocaleInfo(lang);
  const [site, ui] = await Promise.all([getSite(), getUi()]);

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${inter.variable} ${cormorant.variable} ${tiro.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar site={site} ui={ui} />
        {children}
        <Footer site={site} ui={ui} />
      </body>
    </html>
  );
}
