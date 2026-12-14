import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Window Film for Independent Houses in Bangalore | Privacy & Heat Control from ₹100/sqft",
  description:
    "Frosted privacy film, sun control film and decorative glass film for independent houses and duplexes in Bangalore. Fix clear glass without replacing it. Free site visit, same-day installation.",
  alternates: { canonical: "/window-film-for-independent-house-bengaluru" },
});

export default function IndependentHousePage() {
  const faqs = [
    {
      question: "My neighbour's window faces my bathroom. What is the cheapest fix?",
      answer: "Frosted film on the inside of your existing glass. It blocks the view completely, still lets light in, costs from ₹100 per sq.ft installed and takes under an hour for a normal bathroom window.",
    },
    {
      question: "Our top floor gets very hot. Will window film help?",
      answer: "Yes, if the heat comes in through the windows. Sun control or heat rejection film on west and south windows cuts a large part of the heat. Film can't stop heat that comes through the roof slab. That needs roof treatment.",
    },
    {
      question: "Can you put film on old wooden or iron-frame windows?",
      answer: "Yes. As long as the glass is flat and in good condition, film works on any frame. It's a common way to update older houses without replacing windows.",
    },
    {
      question: "Is film a good option for a rented house?",
      answer: "Yes. Our films come off cleanly without damaging the glass, so tenants can use them and remove them when they move out.",
    },
  ];

  return (
    <ServiceLayout
      title="Window Film for Independent Houses & Duplexes in Bengaluru"
      description="Privacy, heat control and decorative film for independent houses, duplexes and builder floors, without replacing your glass."
      price="100"
      slug="window-film-for-independent-house-bengaluru"
      imagePath="/work/frosted-film-staircase-duplex-windows-bengaluru.jpg"
      imageAlt="Frosted film on staircase windows of an independent duplex house in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            In most Bengaluru layouts, independent houses are built close together, so a side window often looks straight into the house next door. Builders often use plain clear glass, and replacing it with frosted glass means new panes, labour and mess. <strong>Window film fixes it on the existing glass</strong>, usually in a single visit.
          </p>

          <h2>Room-by-Room for Independent Houses</h2>
          <table>
            <thead>
              <tr><th>Where</th><th>Problem</th><th>Film</th></tr>
            </thead>
            <tbody>
              <tr><td>Bathrooms</td><td>Clear glass, neighbour close</td><td><Link href="/bathroom-window-frosted-film-bengaluru">Frosted film</Link></td></tr>
              <tr><td>Side windows</td><td>Window-to-window view</td><td><Link href="/frosted-film-bengaluru">Frosted</Link> or <Link href="/gradient-frosted-film-bengaluru">gradient film</Link></td></tr>
              <tr><td>Front room facing road</td><td>Passers-by see in</td><td><Link href="/one-way-mirror-film-bengaluru">One-way mirror film</Link> (daytime) or frosted</td></tr>
              <tr><td>Top floor, west side</td><td>Afternoon heat</td><td><Link href="/sun-control-film-for-home-bengaluru">Sun control film</Link></td></tr>
              <tr><td>Staircase / duplex windows</td><td>Glare and heat</td><td><Link href="/staircase-glass-film-bengaluru">Staircase glass film</Link></td></tr>
              <tr><td>Main door glass</td><td>Privacy and looks</td><td><Link href="/decorative-glass-film-bengaluru">Decorative film</Link></td></tr>
              <tr><td>Bedrooms</td><td>Streetlight, early sun</td><td><Link href="/blackout-film-bengaluru">Blackout film</Link></td></tr>
            </tbody>
          </table>

          <h2>Pricing</h2>
          <p>
            Frosted film from ₹100 per sq.ft, sun control from ₹105, decorative from ₹125, all including material and installation. A typical house with four bathroom windows and a few side windows is usually done in half a day. See the <Link href="/blog/glass-film-price-bangalore-2026">full price guide</Link>.
          </p>

          <h2>Bigger Homes</h2>
          <p>
            For larger homes with double-height glass, skylights and garden doors, see <Link href="/window-film-for-villas-bengaluru">window film for villas</Link>. For flats, see <Link href="/window-film-for-apartments-bengaluru">window film for apartments</Link>.
          </p>
        </>
      }
    />
  );
}
