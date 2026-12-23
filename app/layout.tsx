import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";
import { Announcement } from "@/components/layout/Announcement";
import { Header, type NavCollection } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { getCollections } from "@/lib/shopify";
import { collectionArt, fallbackArt, site, stripCollectionHandles, stripHiddenHandles } from "@/lib/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: "/media/hero-living-room-poster.jpg", width: 1920, height: 1102, alt: "A sunlit living room with a caramel leather sofa and cream knit throw" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
  // The site has its own warm palette; ask the Dark Reader extension not to recolor it.
  other: { "darkreader-lock": "true" },
};

export const viewport: Viewport = {
  themeColor: "#302016",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const collections = await getCollections();
  const nav: NavCollection[] = collections.map((c) => ({
    handle: c.handle,
    title: c.title,
    photo: collectionArt[c.handle]?.photo ?? fallbackArt.photo,
    imageUrl: collectionArt[c.handle] ? null : (c.image?.url ?? null),
  }));
  const rank = (h: string) => {
    const i = stripCollectionHandles.indexOf(h);
    return i === -1 ? stripCollectionHandles.length : i;
  };
  const strip = collections
    .filter((c) => c.hasProducts !== false && !stripHiddenHandles.includes(c.handle))
    .sort((a, b) => rank(a.handle) - rank(b.handle))
    .map((c) => nav.find((n) => n.handle === c.handle)!);

  return (
    <html lang="en" className={`${newsreader.variable} ${hanken.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ivory focus:px-4 focus:py-2">
          Skip to content
        </a>
        <CartProvider>
          <Announcement />
          <Header collections={nav} strip={strip} />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
