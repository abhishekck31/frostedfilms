import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Balcony Glass Film in Bangalore | Privacy & Sun Film for Balcony Doors and Railings",
  description: "Privacy and sun control film for balcony sliding doors, glass railings and balcony enclosures in Bangalore apartments. Cut heat, block neighbours' view, keep light. From ₹100/sq.ft installed.",
  alternates: { canonical: "/balcony-glass-film-bengaluru" },
});

export default function BalconyGlassFilmPage() {
  const faqs = [
    {
      question: "Which film is best for a balcony sliding door?",
      answer: "If heat is the problem, a sun control or nano ceramic film. If the neighbouring tower looks straight in, a reflective film gives daytime privacy, and a frosted or gradient film gives privacy day and night. Many clients combine heat film on the top and frosted film on the lower half.",
    },
    {
      question: "Can you put film on glass balcony railings?",
      answer: "Yes. Frosted, tinted and decorative films work well on glass railings to block the view from below and from neighbours, while keeping the open feel.",
    },
    {
      question: "How much does balcony glass film cost in Bangalore?",
      answer: "Frosted and privacy films start at ₹100 per sq.ft and sun control films at ₹105 per sq.ft, installed. A typical 8 ft x 7 ft sliding door costs roughly ₹5,600 to ₹6,000 with standard film.",
    },
    {
      question: "Does my apartment association allow balcony film?",
      answer: "Most associations allow films installed on the inside of the glass. Some restrict reflective or dark films that change the façade. Clear, nano ceramic and frosted films usually meet these rules. Check your society bylaws, and we can suggest compliant options.",
    },
    {
      question: "Will balcony film survive the monsoon?",
      answer: "Films are installed on the inner side of the glass, so they are protected from rain. Films for exterior glass railings use outdoor-rated material.",
    },
  ];

  return (
    <ServiceLayout
      title="Balcony Glass Film in Bengaluru"
      description="Privacy, heat control and decorative films for balcony sliding doors, glass railings and enclosed balconies in Bengaluru apartments and villas."
      price="100"
      slug="balcony-glass-film-bengaluru"
      imagePath="/work/sun-control-film-balcony-sliding-door-bengaluru.jpg"
      imageAlt="Clear-view sun control film on a villa balcony sliding door in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            In most Bengaluru apartments, the balcony door is the largest piece of glass in the home. It lets in the afternoon sun, and it often faces the next tower only a few metres away. That is why it is the single most common place our apartment customers ask us to film. <strong>Balcony glass film</strong> fixes heat and privacy without curtains you have to keep closed.
          </p>

          <h2>Balcony Problems We Solve</h2>
          <ul>
            <li><strong>&ldquo;The living room is an oven after 2 pm.&rdquo;</strong> Sun control or <Link href="/nano-ceramic-window-film-bengaluru">nano ceramic film</Link> cuts the heat coming through the door.</li>
            <li><strong>&ldquo;The opposite flat can see right in.&rdquo;</strong> <Link href="/reflective-sun-film-bengaluru">Reflective film</Link> for daytime, or <Link href="/frosted-film-bengaluru">frosted film</Link> for 24-hour privacy.</li>
            <li><strong>&ldquo;People below can see through our glass railing.&rdquo;</strong> Frosted or tinted railing film.</li>
            <li><strong>&ldquo;We dry clothes on the balcony and don&apos;t want them on display.&rdquo;</strong> Frosted film on the lower half of the enclosure.</li>
            <li><strong>&ldquo;Our sofa has faded.&rdquo;</strong> Any of our sun films block up to 99% UV.</li>
          </ul>

          <h2>Popular Balcony Film Designs</h2>
          <table>
            <thead>
              <tr><th>Design</th><th>What it does</th><th>From</th></tr>
            </thead>
            <tbody>
              <tr><td>Full sun control film</td><td>Cuts heat and glare, keeps the view</td><td>₹105/sq.ft</td></tr>
              <tr><td>Half frosted (lower 3–4 ft)</td><td>Privacy while seated, view and light above</td><td>₹100/sq.ft</td></tr>
              <tr><td><Link href="/gradient-frosted-film-bengaluru">Gradient frosted film</Link></td><td>Frosted at the bottom fading to clear at the top</td><td>₹115/sq.ft</td></tr>
              <tr><td>Reflective film</td><td>Mirror outside by day, strong heat rejection</td><td>₹105/sq.ft</td></tr>
              <tr><td><Link href="/decorative-glass-film-bengaluru">Decorative pattern</Link></td><td>Stripes, dots or textures for privacy with style</td><td>₹125/sq.ft</td></tr>
            </tbody>
          </table>

          <h2>Balcony Enclosures and Utility Areas</h2>
          <p>
            Many families enclose the balcony with glass or sliding windows to keep out dust and pigeons. These enclosures heat up quickly. We commonly fit sun control film on the upper panels and frosted film on the lower panels so the area stays usable as a sit-out or work corner.
          </p>

          <h2>Where We Work</h2>
          <p>
            We install balcony film across Bengaluru, especially in high-rise areas like Hennur, Thanisandra, Hebbal, Whitefield, Sarjapur Road, Bellandur, HSR Layout and Electronic City. See all <Link href="/window-film-for-apartments-bengaluru">window film for apartments</Link>, or read our <Link href="/blog/balcony-privacy-ideas-bangalore-apartments">balcony privacy ideas for Bangalore apartments</Link>.
          </p>
        </>
      }
    />
  );
}
