import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import LenisProvider from "@/components/providers/LenisProvider";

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
  "FrostedFilms | Sun Protection Films, Frosted & Decorative Glass Screens in Bengaluru";

const siteDescription =
  "Premium glass privacy screens, sun protection films, and window tinting for offices, homes & apartments in Bengaluru. Frosted Film ₹100/sqft, Sun Protection Film ₹105/sqft, Decorative Screens ₹125/sqft. Professional installation.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.frostedfilms.in"),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "sun protection films bangalore",
    "sun control screens",
    "frosted film bangalore",
    "glass privacy screens bengaluru",
    "window tinting hbr layout",
    "decorative glass film",
    "heat rejection window films",
    "office glass frosting",
    "residential window tinting",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://www.frostedfilms.in",
    siteName: "FrostedFilms",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <LenisProvider>
          {children}
          <ScrollToTop />
          <CustomCursor />
        </LenisProvider>
      </body>
    </html>
  );
}
