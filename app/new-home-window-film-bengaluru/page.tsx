import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Window Film for New Flats & New Homes in Bangalore | Before You Move In",
  description:
    "Just got your new flat or villa handover in Bangalore? Fit sun control, privacy and bathroom frosting before you move in. One visit, one quote, from ₹100/sqft installed. Free site visit.",
  alternates: { canonical: "/new-home-window-film-bengaluru" },
});

export default function NewHomePage() {
  const faqs = [
    {
      question: "When is the best time to fit window film in a new home?",
      answer: "Right after handover, before the furniture and curtains go in. The glass is easy to reach, the rooms are empty, and you can choose curtains knowing how much heat and light the film already blocks.",
    },
    {
      question: "Can you come before the interiors are finished?",
      answer: "Yes, as long as the windows are installed and the dusty work (sanding, painting) near the glass is done. We often coordinate with your interior designer.",
    },
    {
      question: "What does a typical new 3BHK need?",
      answer: "Usually sun control film on the balcony sliding door and west-facing bedroom windows, plus frosting on the bathroom windows. That's roughly 90–130 sq.ft, about ₹9,500–₹13,500 installed, depending on films.",
    },
    {
      question: "Will this affect my builder warranty on the windows?",
      answer: "Film sits on the inside of the glass and doesn't touch the frame, seals or hardware. If your builder has specific rules, we can use a film they approve.",
    },
  ];

  return (
    <ServiceLayout
      title="Window Film for New Flats, Villas & New Homes in Bengaluru"
      description="Got the keys? Get sun control, privacy and bathroom frosting done in one visit, before you move in."
      price="100"
      slug="new-home-window-film-bengaluru"
      imagePath="/work/sun-control-film-bedroom-balcony-door-bengaluru.jpg"
      imageAlt="Sun control film on a bedroom balcony door in a newly handed-over Bengaluru apartment"
      faqs={faqs}
      content={
        <>
          <p>
            Most people discover the afternoon heat, the facing tower and the clear bathroom glass in their first week in a new home. Fixing it <strong>before you move in</strong> is faster, cleaner and cheaper: the rooms are empty, there&apos;s no furniture to move, and one visit covers the whole home.
          </p>

          <h2>New-Home Checklist</h2>
          <ul>
            <li><strong>Balcony sliding doors:</strong> <Link href="/balcony-glass-film-bengaluru">sun control film</Link> to cut afternoon heat and glare.</li>
            <li><strong>West and south bedrooms:</strong> <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link>, or <Link href="/blackout-film-bengaluru">blackout</Link> for kids&apos; rooms.</li>
            <li><strong>Bathroom windows:</strong> <Link href="/bathroom-window-frosted-film-bengaluru">frosted film</Link> where the builder used clear glass.</li>
            <li><strong>Shower partitions:</strong> <Link href="/shower-glass-film-bengaluru">frosted or fluted film</Link>.</li>
            <li><strong>Facing flats:</strong> <Link href="/privacy-window-film-bengaluru">privacy film</Link> or <Link href="/gradient-frosted-film-bengaluru">gradient film</Link> that keeps the sky view.</li>
            <li><strong>Villas and duplexes:</strong> <Link href="/staircase-glass-film-bengaluru">staircase</Link>, <Link href="/skylight-glass-film-bengaluru">skylight</Link> and <Link href="/safety-security-window-film-bengaluru">safety film</Link> for ground-floor glass.</li>
          </ul>

          <h2>Typical Costs</h2>
          <table>
            <thead>
              <tr><th>Home</th><th>Usual glass area</th><th>Approx. cost installed</th></tr>
            </thead>
            <tbody>
              <tr><td>2BHK apartment</td><td>60–90 sq.ft</td><td>₹6,300–₹9,500</td></tr>
              <tr><td>3BHK apartment</td><td>90–130 sq.ft</td><td>₹9,500–₹13,500</td></tr>
              <tr><td>Duplex / row house</td><td>150–250 sq.ft</td><td>₹15,000–₹28,000</td></tr>
              <tr><td>Villa</td><td>250–600 sq.ft</td><td>₹25,000–₹75,000</td></tr>
            </tbody>
          </table>
          <p className="text-sm">Estimates based on ₹100–₹125 per sq.ft. Your fixed quote comes after the free site visit.</p>

          <h2>Where We Work</h2>
          <p>
            New projects across Whitefield, Sarjapur Road, Hennur, Thanisandra, Kanakapura Road, Electronic City, Yelahanka, Devanahalli and Budigere Cross. If several flats in your project want film, ask about <Link href="/gated-community-window-film-bengaluru">society bulk rates</Link>.
          </p>
        </>
      }
    />
  );
}
