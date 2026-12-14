import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found | FrostedFilms Bengaluru",
  robots: { index: false, follow: true },
};

// Old or mistyped links land here. Instead of a dead end, send the visitor to the
// pages most people are looking for, and to the phone number.
const popular = [
  { href: "/frosted-film-bengaluru", label: "Frosted Window Film" },
  { href: "/sun-control-film-bengaluru", label: "Sun Control Film" },
  { href: "/heat-rejection-film-bengaluru", label: "Heat Rejection Film" },
  { href: "/office-glass-film-bengaluru", label: "Office Glass Film" },
  { href: "/decorative-glass-film-bengaluru", label: "Decorative Glass Film" },
  { href: "/one-way-vision-film-bengaluru", label: "One Way Vision Film" },
  { href: "/areas-we-serve", label: "Areas We Serve" },
  { href: "/blog/glass-film-price-bangalore-2026", label: "Glass Film Prices 2026" },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="container mx-auto max-w-3xl px-4 pb-20 pt-32 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.15em] text-mint-dark">404</p>
        <h1 className="mt-3 font-serif text-4xl text-charcoal md:text-5xl">This page has moved or doesn&apos;t exist</h1>
        <p className="mt-4 text-lg text-gray-600">
          Looking for glass film in Bengaluru? Start with one of these, or call us for a free site visit.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
          {popular.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-xl border border-gray-100 bg-white px-5 py-4 font-medium text-charcoal transition-colors hover:border-mint"
            >
              {p.label}
            </Link>
          ))}
        </div>
        <a
          href={BUSINESS.phoneHref}
          className="mt-10 inline-flex items-center gap-2 rounded-xl bg-charcoal px-6 py-4 font-semibold text-white"
        >
          <Phone className="h-5 w-5" /> Call {BUSINESS.phoneDisplay}
        </a>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
