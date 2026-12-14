import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Glass Film Contractor for Builders, Architects & Interior Designers in Bangalore",
  description:
    "Trade glass film installation for builders, architects and interior designers in Bangalore: frosted, sun control, decorative and printed films for apartments, villas and offices. Trade pricing, GST invoices, on-schedule installs.",
  alternates: { canonical: "/glass-film-for-builders-interior-designers-bengaluru" },
});

export default function TradePage() {
  const faqs = [
    {
      question: "Do you offer trade pricing for designers and builders?",
      answer: "Yes. Interior designers, architects, builders and facility managers with repeat work get trade rates. Call or WhatsApp us with your firm name and a current project.",
    },
    {
      question: "Can you work to our site schedule?",
      answer: "Yes. We plan installation for after the dusty work is done and before final cleaning, and we can work in phases as floors or units are ready.",
    },
    {
      question: "Can you match a design from our drawings?",
      answer: "Yes. Send us the elevation or design file. We cut custom frosted patterns, logos and stripe heights, or print full-colour designs on film, and share a mock-up before production.",
    },
    {
      question: "Do you handle large projects?",
      answer: "Yes. We have done full office floors, multi-villa projects and showrooms. For big projects we send a larger crew and give a written schedule.",
    },
  ];

  return (
    <ServiceLayout
      title="Glass Film for Builders, Architects & Interior Designers in Bengaluru"
      description="Your glass film installer for apartments, villas, offices and retail projects: on schedule, to your design, with trade pricing."
      price="100"
      slug="glass-film-for-builders-interior-designers-bengaluru"
      imagePath="/work/frosted-stripe-film-logo-office-partition-bengaluru.jpg"
      imageAlt="Custom frosted stripe film with logo on an office glass partition in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Glass film is usually one of the last jobs on site, and the one that holds up handover if it goes wrong. We work as the <strong>glass film contractor for interior designers, architects, builders and facility managers</strong> across Bengaluru, from a single villa to a full office floor.
          </p>

          <h2>What We Do for Trade Clients</h2>
          <ul>
            <li><Link href="/office-cabin-frosted-film-bengaluru">Cabin and partition frosting</Link> with custom stripe heights and logos.</li>
            <li><Link href="/decorative-glass-film-bengaluru">Decorative</Link>, <Link href="/designer-glass-film-bengaluru">designer</Link> and fluted films for residential interiors.</li>
            <li><Link href="/sun-control-film-bengaluru">Sun control</Link> and <Link href="/nano-ceramic-window-film-bengaluru">nano ceramic film</Link> for façades and villas.</li>
            <li><Link href="/digital-printing-glass-film-bengaluru">Printed glass film</Link> and <Link href="/shop-window-graphics-bengaluru">retail window graphics</Link>.</li>
            <li><Link href="/glass-manifestation-film-bengaluru">Manifestation strips</Link> for safety compliance.</li>
            <li><Link href="/window-film-replacement-bengaluru">Old film removal</Link> before refits.</li>
          </ul>

          <h2>Why Designers Use Us</h2>
          <ul>
            <li><strong>Own installation team:</strong> no sub-contracting, the same crew every time.</li>
            <li><strong>Samples to site:</strong> clients approve the actual film on the actual glass.</li>
            <li><strong>Clean finish:</strong> bubble-free, edge-to-edge, with clean cuts around beading.</li>
            <li><strong>Paperwork:</strong> GST invoices, written quotes and film datasheets for your client.</li>
          </ul>

          <h2>Projects</h2>
          <p>
            See recent work in <Link href="/our-work">our gallery</Link>, including office cabins, duplex staircases, balcony doors and shopfronts. For residential clients, share our guides to window film for <Link href="/window-film-for-villas-bengaluru">villas</Link> and <Link href="/window-film-for-apartments-bengaluru">apartments</Link>.
          </p>
        </>
      }
    />
  );
}
