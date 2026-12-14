import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Bedroom Window Film in Bangalore | Privacy, Blackout & Heat Control | ₹100/sqft",
  description: "Bedroom window film in Bangalore for privacy from neighbours, darker mornings and a cooler room. Frosted, blackout, black tint and heat rejection options from ₹100/sq.ft installed.",
  alternates: { canonical: "/bedroom-window-film-bengaluru" },
});

export default function BedroomWindowFilmPage() {
  const faqs = [
    {
      question: "Which film is best for bedroom windows?",
      answer: "It depends on the problem. For privacy day and night, choose frosted film. For a cooler room with the view kept, choose heat rejection or sun film. For a darker room in the morning, choose a dark tint. For complete darkness, choose blackout film. Many clients combine frosted on the lower half with sun film on top.",
    },
    {
      question: "Can I make my bedroom completely dark with film?",
      answer: "Yes. Blackout film blocks almost all light. It is popular with night-shift workers and for nurseries. Because it also blocks the view, it is usually applied to part of the window or to windows that have no view anyway.",
    },
    {
      question: "How much does bedroom window film cost?",
      answer: "Frosted film starts at ₹100 per sq.ft, sun control and black tint at ₹105 and blackout film at ₹110, all installed. A standard 4×5 ft bedroom window costs around ₹2,000–2,200 at starting rates.",
    },
    {
      question: "Will film help my west-facing bedroom stay cool at night?",
      answer: "Yes. The room stays hot at night mainly because the walls, floor and furniture soaked up sun through the glass all afternoon. Heat rejection film reduces that heat gain, so the room cools down faster in the evening.",
    },
  ];

  return (
    <ServiceLayout
      title="Bedroom Window Film in Bengaluru"
      description="Privacy from neighbouring flats, darker mornings and a cooler room: frosted, blackout, tinted and heat rejection films for bedroom windows."
      price="100"
      slug="bedroom-window-film-bengaluru"
      imagePath="/work/sun-control-film-bedroom-balcony-door-bengaluru.jpg"
      imageAlt="Sun control film on a bedroom balcony sliding door in a Bengaluru apartment"
      faqs={faqs}
      content={
        <>
          <p>
            In Bengaluru apartments, the bedroom window often looks straight into the next tower, three metres away. You end up keeping the curtains shut all day, losing light and air. Or the room faces west and is too hot to sleep in until midnight. <strong>Bedroom window film</strong> solves these problems on your existing glass, usually in under an hour per room.
          </p>

          <h2>Pick by Problem</h2>
          <table>
            <thead>
              <tr><th>Your problem</th><th>Best film</th><th>From</th></tr>
            </thead>
            <tbody>
              <tr><td>Neighbours can see in, day and night</td><td><Link href="/frosted-film-bengaluru">Frosted film</Link></td><td>₹100/sq.ft</td></tr>
              <tr><td>Want privacy but keep the view</td><td><Link href="/gradient-frosted-film-bengaluru">Gradient film</Link> or <Link href="/one-way-mirror-film-bengaluru">one way mirror</Link></td><td>₹105–115/sq.ft</td></tr>
              <tr><td>Room too hot in the evening</td><td><Link href="/heat-rejection-film-bengaluru">Heat rejection film</Link></td><td>₹105/sq.ft</td></tr>
              <tr><td>Morning sun wakes you up</td><td><Link href="/black-film-for-windows-bengaluru">Dark black tint</Link></td><td>₹105/sq.ft</td></tr>
              <tr><td>Need total darkness (night shifts, babies)</td><td><Link href="/blackout-film-bengaluru">Blackout film</Link></td><td>₹110/sq.ft</td></tr>
            </tbody>
          </table>

          <h2>The Popular Combination</h2>
          <p>
            Our most requested bedroom setup in apartments is <strong>frosted film on the lower two-thirds</strong> of the window for privacy, and <strong>sun control film on the top third</strong> to keep the sky view and cut heat. You get privacy when standing or lying down, daylight, and a cooler room, with curtains finally optional.
          </p>

          <h2>Kids&apos; Rooms</h2>
          <p>
            For children&apos;s bedrooms, we often add <Link href="/safety-security-window-film-bengaluru">safety film</Link>, which holds glass together if it breaks, and fun <Link href="/decorative-glass-film-bengaluru">decorative or coloured film</Link> for a playful look.
          </p>

          <h2>Renting?</h2>
          <p>
            All our films peel off cleanly without damaging the glass. See <Link href="/removable-window-film-bengaluru">removable window film for rented homes</Link>.
          </p>

          <p>
            Also see <Link href="/bathroom-window-frosted-film-bengaluru">bathroom window film</Link> and <Link href="/balcony-glass-film-bengaluru">balcony glass film</Link>. Free site visit anywhere in Bengaluru.
          </p>
        </>
      }
    />
  );
}
