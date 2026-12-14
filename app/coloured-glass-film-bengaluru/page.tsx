import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Coloured Glass Film in Bangalore | Tinted & Stained Glass Effect Window Film",
  description: "Coloured glass film in Bangalore: transparent and frosted colour films, stained-glass effects and brand-colour tints for windows, partitions, doors and shopfronts. From ₹125/sq.ft installed.",
  alternates: { canonical: "/coloured-glass-film-bengaluru" },
});

export default function ColouredGlassFilmPage() {
  const faqs = [
    {
      question: "What is coloured glass film?",
      answer: "It is a transparent or translucent tinted film that adds colour to clear glass. Light passing through takes on the colour, similar to stained glass. Frosted colour films also add privacy.",
    },
    {
      question: "Can you match our brand colour?",
      answer: "We can get very close using stock colour films, and exact matches are possible with printed films. Share your brand colour code and we will show samples before installation.",
    },
    {
      question: "What does coloured glass film cost in Bangalore?",
      answer: "Coloured and stained-glass-effect films start at ₹125 per sq.ft installed. Printed stained-glass designs are priced after seeing the artwork.",
    },
    {
      question: "Does coloured film fade?",
      answer: "Quality colour films are UV-stable and last for years indoors. Very strong direct sun can slowly soften colours over a long time, which is why we use films rated for window use.",
    },
    {
      question: "Can coloured film be combined with frosting?",
      answer: "Yes. Colour bands on frosted glass, colour logos on frosted partitions, and frosted colour films are all popular combinations.",
    },
  ];

  return (
    <ServiceLayout
      title="Coloured Glass Film in Bengaluru"
      description="Transparent, frosted and stained-glass-effect colour films for homes, offices, schools, cafés and shopfronts."
      price="125"
      slug="coloured-glass-film-bengaluru"
      imagePath="/work/leaf-pattern-decorative-film-bathroom-glass-bengaluru.jpg"
      imageAlt="Green leaf-pattern decorative film on bathroom glass in a Bengaluru home"
      faqs={faqs}
      content={
        <>
          <p>
            Colour changes how a space feels more than almost anything else. <strong>Coloured glass film</strong> adds a wash of colour to plain glass, from a subtle brand tint on office partitions to a full stained-glass effect on a staircase window. When sunlight passes through, it paints the room in colour.
          </p>

          <h2>Types of Coloured Film</h2>
          <ul>
            <li><strong>Transparent colour film:</strong> you can still see through it, like tinted glass. Great for colour bands on partitions and decorative accents.</li>
            <li><strong>Frosted colour film:</strong> translucent colour with privacy. Ideal for cabins, bathrooms and classrooms.</li>
            <li><strong>Stained-glass effect:</strong> printed multi-colour designs that recreate traditional stained glass. Popular for pooja rooms, churches, staircase windows and heritage homes.</li>
            <li><strong>Brand-colour bands:</strong> a stripe of your company colour across glass doors and walls, which also works as a <Link href="/glass-manifestation-film-bengaluru">manifestation safety marking</Link>.</li>
          </ul>

          <h2>Where Colour Works Best</h2>
          <table>
            <thead>
              <tr><th>Space</th><th>Idea</th></tr>
            </thead>
            <tbody>
              <tr><td>Offices</td><td>Each meeting room in a different colour so rooms are easy to name and find</td></tr>
              <tr><td>Schools and play schools</td><td>Bright colour panels on classroom doors. See <Link href="/glass-film-for-schools-bengaluru">glass film for schools</Link></td></tr>
              <tr><td>Cafés and restaurants</td><td>Colour accents that match the interior theme</td></tr>
              <tr><td>Homes</td><td>Stained-glass effect on pooja rooms, staircase windows or main-door panels</td></tr>
              <tr><td>Shops and showrooms</td><td>Brand colour on the shopfront. See <Link href="/shop-window-graphics-bengaluru">shop window graphics</Link></td></tr>
            </tbody>
          </table>

          <h2>Things to Know Before You Choose</h2>
          <ul>
            <li>Colour films tint the light in the room. A strong blue or red will change how your walls and faces look, so we test samples in place.</li>
            <li>Transparent colour films do not give privacy on their own. Choose frosted colour where privacy matters.</li>
            <li>Combining colour with <Link href="/frosted-film-bengaluru">frosted film</Link> or <Link href="/digital-printing-glass-film-bengaluru">digital printing</Link> opens up almost unlimited designs.</li>
          </ul>

          <p>
            Want texture instead? See <Link href="/3d-decorative-glass-film-bengaluru">3D decorative glass film</Link>. For more inspiration, read our <Link href="/blog/decorative-glass-film-design-ideas">decorative glass film design ideas</Link>.
          </p>
        </>
      }
    />
  );
}
