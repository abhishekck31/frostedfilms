import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Staircase, Duplex & Glass Railing Film in Bangalore | Heat & Privacy | ₹100/sqft",
  description: "Film for staircase windows, duplex double-height glass and glass railings in Bangalore. Cuts heat, glare and adds privacy and safety. Installed from ₹100/sq.ft with free site visit.",
  alternates: { canonical: "/staircase-glass-film-bengaluru" },
});

export default function StaircaseGlassFilmPage() {
  const faqs = [
    {
      question: "Can you install film on tall double-height duplex glass?",
      answer: "Yes. We install on double-height windows, staircase glass and high fixed panes in duplexes and villas. We check access and the equipment needed during the free site visit.",
    },
    {
      question: "Which film is best for staircase glass?",
      answer: "For heat and glare from large staircase windows, choose sun control or nano ceramic film. For privacy from neighbours, choose frosted or decorative film. For glass railings and balustrades, frosted, fluted or safety film works well.",
    },
    {
      question: "What does staircase glass film cost?",
      answer: "Frosted film starts at ₹100 per sq.ft, sun control at ₹105, safety film at ₹120 and decorative film at ₹125, all installed. High-access work may need a small additional charge, which we tell you upfront.",
    },
    {
      question: "Does film make glass railings safer?",
      answer: "Safety film holds broken glass fragments together, reducing the risk of injury. It also makes clear railings more visible so children are less likely to walk into them.",
    },
  ];

  return (
    <ServiceLayout
      title="Staircase, Duplex & Glass Railing Film in Bengaluru"
      description="Sun control, privacy, decorative and safety film for staircase windows, double-height duplex glass and glass railings in homes and villas."
      price="100"
      slug="staircase-glass-film-bengaluru"
      imagePath="/work/frosted-film-staircase-duplex-windows-bengaluru.jpg"
      imageAlt="Frosted privacy film on tall staircase windows and sliding glass in a Bengaluru duplex"
      faqs={faqs}
      content={
        <>
          <p>
            Staircase windows and double-height glass in duplexes and villas are some of the hardest-working glass in a home. They catch afternoon sun that heats up the whole house, they often face the neighbours, and they are too high to reach for curtains. <strong>Staircase and duplex glass film</strong> handles heat, glare, privacy and safety in one visit.
          </p>

          <h2>Common Staircase &amp; Duplex Problems</h2>
          <ul>
            <li><strong>Heat pouring in:</strong> a big staircase window acts like a chimney, pushing heat to the upper floor. <Link href="/sun-control-film-for-home-bengaluru">Sun control film</Link> or <Link href="/nano-ceramic-window-film-bengaluru">nano ceramic film</Link> cuts it sharply.</li>
            <li><strong>Neighbours looking in:</strong> staircase glass often faces the next house. <Link href="/frosted-film-bengaluru">Frosted</Link> or <Link href="/decorative-glass-film-bengaluru">decorative film</Link> blocks the view and keeps the light.</li>
            <li><strong>Blinding glare:</strong> low evening sun through tall glass. <Link href="/anti-glare-window-film-bengaluru">Anti-glare film</Link> helps.</li>
            <li><strong>Unsafe glass railings:</strong> <Link href="/safety-security-window-film-bengaluru">safety film</Link> holds glass together if broken.</li>
            <li><strong>Skylights:</strong> see <Link href="/skylight-glass-film-bengaluru">skylight and glass roof film</Link>.</li>
          </ul>

          <h2>Glass Railings &amp; Balustrades</h2>
          <p>
            Clear glass railings on staircases, mezzanines and balconies can be frosted for privacy, given a fluted or etched design to match the interiors, or fitted with safety film. A frosted band on railings also makes them visible to children and guests.
          </p>

          <h2>High-Access Installation</h2>
          <p>
            Installing on tall glass needs the right equipment and experience. Large panes must be fitted in one seamless piece where possible, and the finish has to be bubble-free because staircase glass is seen up close. Our team has done this in villas and duplexes across Bengaluru, from Sarjapur and Whitefield to RR Nagar and Yelahanka.
          </p>

          <p>
            Building a villa? See <Link href="/window-film-for-villas-bengaluru">window film for villas</Link>. Free site visit anywhere in Bengaluru.
          </p>
        </>
      }
    />
  );
}
