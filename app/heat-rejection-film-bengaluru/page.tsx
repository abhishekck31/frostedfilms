import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Heat Rejection Film for Windows in Bangalore | Nano Ceramic & Clear — ₹105/sqft",
  description: "Heat rejection window film in Bangalore that keeps rooms cool without darkening them. Nano ceramic and clear heat control films for homes, balconies, skylights and offices. ₹105/sqft installed.",
  alternates: {
    canonical: "/heat-rejection-film-bengaluru",
  },
});

export default function HeatRejectionFilmPage() {
  const faqs = [
    {
      question: "Does heat rejection film really reduce room temperature?",
      answer: "Yes. It reduces the solar heat coming through the glass, so sun-facing rooms heat up much less in the afternoon. Results depend on the glass, the direction it faces and the film grade — we explain the options on site.",
    },
    {
      question: "What is the difference between heat rejection film and normal sun film?",
      answer: "Traditional sun films reduce heat mainly by being dark or reflective. Nano ceramic and spectrally selective heat rejection films target infrared heat, so they can stay light or near-clear and keep your view.",
    },
    {
      question: "Is heat rejection film good for skylights and balcony doors?",
      answer: "Yes — these are where it makes the biggest difference. Skylights, sliding balcony doors and floor-to-ceiling windows let in the most heat.",
    },
    {
      question: "What does heat rejection film cost in Bangalore?",
      answer: "Heat rejection film starts at ₹105 per sq.ft including installation. Premium nano ceramic grades are quoted after a site visit based on the area.",
    },
    {
      question: "Will it help reduce my electricity bill?",
      answer: "Less heat coming in means your AC works less to hold the same temperature, which lowers running costs — especially in rooms with large west or south-facing glass.",
    },
  ];

  return (
    <ServiceLayout
      title="Heat Rejection Window Film in Bengaluru"
      description="Clear and nano ceramic heat rejection films that keep Bengaluru homes and offices cool while letting daylight in."
      price="105"
      slug="heat-rejection-film-bengaluru"
      imagePath="/work/sun-control-film-bedroom-balcony-door-bengaluru.jpg"
      imageAlt="Sun control film on a bedroom balcony sliding door in a Bengaluru apartment"
      faqs={faqs}
      content={
        <>
          <p>
            Bengaluru may be famous for its weather, but anyone with a west-facing bedroom or a glass-walled office knows how hot afternoons get between March and June. <strong>Heat rejection film</strong> is applied directly to your existing glass and stops a large share of solar heat before it enters the room.
          </p>

          <h2>Heat Rejection Films We Install</h2>
          <ul>
            <li><strong>Nano ceramic film:</strong> high heat rejection with a light, neutral look. Doesn&apos;t interfere with mobile or Wi-Fi signals.</li>
            <li><strong>Clear heat control film:</strong> almost invisible — ideal when you don&apos;t want your windows to look any different.</li>
            <li><strong>Reflective heat film:</strong> maximum heat rejection plus daytime privacy. See <Link href="/reflective-sun-film-bengaluru">reflective sun film</Link>.</li>
          </ul>

          <h2>Where It Makes the Biggest Difference</h2>
          <ul>
            <li>West-facing bedrooms and living rooms</li>
            <li>Sliding balcony doors in high-rise apartments</li>
            <li>Skylights and glass roofs</li>
            <li>Office façades and conference rooms facing the afternoon sun</li>
          </ul>

          <h2>Heat Rejection vs. Curtains and Blinds</h2>
          <p>
            Curtains block light, but the heat has already passed through the glass and warmed the room. Film rejects heat at the glass itself, so you keep your daylight and your view. Read our comparison: <Link href="/blog/sun-control-film-vs-curtains">sun control film vs curtains</Link>. For more shades, see <Link href="/sun-control-film-bengaluru">sun control films</Link>.
          </p>
        </>
      }
    />
  );
}
