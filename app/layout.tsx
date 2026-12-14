import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import LenisProvider from "@/components/providers/LenisProvider";
import Schema from "@/components/seo/Schema";
import MobileCallBar from "@/components/layout/MobileCallBar";
import Analytics from "@/components/seo/Analytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const siteTitle =
  "Frosted Film, Sun Control Film & Glass Film Installation in Bengaluru | FrostedFilms";

const siteDescription =
  "Bengaluru's glass film specialists since 2018. Frosted film ₹100/sqft, sun control & heat rejection film ₹105/sqft, decorative & office cabin film, one way vision and vinyl printing. Free site visit across Bangalore — call +91 80883 20993.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.frostedfilms.in"),
  title: siteTitle,
  description: siteDescription,
  applicationName: "FrostedFilms",
  keywords: [
    "frosted film bangalore",
    "frosted glass film bangalore",
    "glass film installation bangalore",
    "sun control film bangalore",
    "sun control film for windows bangalore",
    "heat rejection film bangalore",
    "window tinting bangalore",
    "glass frosting bangalore",
    "office glass frosting bengaluru",
    "decorative glass film bangalore",
    "one way vision film bangalore",
    "glass sticker bangalore",
    "window film near me",
    "garware sun control film bangalore",
    "3m window film bangalore",
    "3m sun control film bangalore",
    "frosted film near me",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "FrostedFilms",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
    "geo.position": "13.0279;77.6271",
    ICBM: "13.0279, 77.6271",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Schema type="LocalBusiness" data={{}} />
        {/* Tells Google the site's name, shown above the URL in search results. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://www.frostedfilms.in/#website",
              name: "FrostedFilms",
              alternateName: ["Frosted Films", "frostedfilms.in"],
              url: "https://www.frostedfilms.in/",
              inLanguage: ["en-IN", "kn-IN"],
              publisher: { "@id": "https://www.frostedfilms.in/#business" },
            }),
          }}
        />
        <Analytics />
        <LenisProvider>
          {children}
          <ScrollToTop />
          <CustomCursor />
          <MobileCallBar />
        </LenisProvider>
      </body>
    </html>
  );
}
