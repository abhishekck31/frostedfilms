import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Gradient Frosted Film in Bangalore | Fade Glass Film for Offices, Homes & Bathrooms",
  description: "Gradient frosted glass film in Bangalore that fades from frosted to clear. Privacy at eye level with light and openness above. For offices, cabins, bathrooms and balconies. From ₹115/sq.ft installed.",
  alternates: { canonical: "/gradient-frosted-film-bengaluru" },
});

export default function GradientFrostedFilmPage() {
  const faqs = [
    {
      question: "What is gradient frosted film?",
      answer: "It is a frosted film that gradually fades from solid frosted to clear. Fully frosted areas block the view, while the clear areas keep light and openness. The fade can run bottom-to-top, top-to-bottom, or from the middle outward.",
    },
    {
      question: "Where should the frosted part be placed?",
      answer: "Usually across eye level for people sitting and standing, about 3 to 6 feet from the floor in offices. In bathrooms and balconies, the frosting usually covers the lower part and fades to clear at the top.",
    },
    {
      question: "How much does gradient film cost in Bangalore?",
      answer: "Gradient frosted film installed by FrostedFilms starts at ₹115 per sq.ft, including material and fitting. Custom printed gradients with logos are priced after seeing the design.",
    },
    {
      question: "Can you make a custom gradient with our logo?",
      answer: "Yes. We can print or cut custom gradients, including dot-pattern fades, line fades and gradients that blend into your logo or brand colour.",
    },
    {
      question: "Does gradient film block light?",
      answer: "Very little. Frosted film lets most light through, and the clear part lets all of it through. Rooms stay bright.",
    },
  ];

  return (
    <ServiceLayout
      title="Gradient Frosted Film in Bengaluru"
      description="Frosted-to-clear fade films for privacy at eye level and openness above, for office cabins, meeting rooms, bathrooms and balconies."
      price="115"
      slug="gradient-frosted-film-bengaluru"
      imagePath="/work/frosted-line-film-office-cabin-windows-bengaluru.jpg"
      imageAlt="Frosted line film with a solid lower band on office cabin windows in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Fully frosted glass can make a small cabin or bathroom feel closed in. Clear glass gives no privacy. <strong>Gradient frosted film</strong> sits between the two: solid frosting where you need privacy, fading smoothly into clear glass where you want light and a sense of space. It is one of the most requested designs for modern offices and premium homes in Bengaluru.
          </p>

          <h2>Gradient Styles We Install</h2>
          <ul>
            <li><strong>Smooth fade:</strong> a soft, even transition from frosted to clear.</li>
            <li><strong>Dot gradient:</strong> dots that shrink as they move upward, a modern architectural look.</li>
            <li><strong>Line gradient:</strong> horizontal lines that thin out, a step up from standard <Link href="/office-cabin-frosted-film-bengaluru">office cabin line film</Link>.</li>
            <li><strong>Double gradient:</strong> frosted band in the middle fading to clear above and below.</li>
            <li><strong>Brand gradient:</strong> fade combined with your logo or a tint of your brand colour. See <Link href="/custom-logo-glass-film-bengaluru">custom logo glass film</Link>.</li>
          </ul>

          <h2>Best Uses</h2>
          <table>
            <thead>
              <tr><th>Space</th><th>Why gradient works</th></tr>
            </thead>
            <tbody>
              <tr><td>Office cabins and meeting rooms</td><td>Screens and faces hidden from the corridor, ceiling light still flows in</td></tr>
              <tr><td>Reception and glass façades</td><td>Looks premium and stays in line with branding</td></tr>
              <tr><td>Bathroom windows</td><td>Privacy at body height, sky view and light at the top</td></tr>
              <tr><td>Balcony doors</td><td>Neighbours cannot see when you are seated. See <Link href="/balcony-glass-film-bengaluru">balcony glass film</Link></td></tr>
              <tr><td>Clinic consultation rooms</td><td>Patient privacy without a closed-in feel</td></tr>
            </tbody>
          </table>

          <h2>Getting the Height Right</h2>
          <p>
            The most common mistake with gradient film is placing the frosted zone too low or too high. In offices we usually keep full frosting from around 3 feet to 5.5 feet from the floor, so seated and standing people are both screened. During our free site visit we mark the height on your glass with tape so you can check it from the corridor before we cut.
          </p>

          <h2>Pair It With</h2>
          <p>
            <Link href="/glass-manifestation-film-bengaluru">Glass manifestation strips</Link> on glass doors, <Link href="/glass-partition-frosting-bengaluru">partition frosting</Link> for open-plan areas, or <Link href="/frosted-film-bengaluru">plain frosted film</Link> for storage rooms. For more styles, see <Link href="/blog/decorative-glass-film-design-ideas">decorative glass film design ideas</Link>.
          </p>
        </>
      }
    />
  );
}
