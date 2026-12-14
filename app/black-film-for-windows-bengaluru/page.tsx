import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Black Film for House & Office Windows in Bangalore | ₹105/sqft",
  description: "Black sun film and smoke tint for house and office windows in Bangalore. Cuts heat and glare, adds privacy. Light to dark shades from ₹105/sq.ft installed. Free site visit.",
  alternates: { canonical: "/black-film-for-windows-bengaluru" },
});

export default function BlackFilmPage() {
  const faqs = [
    {
      question: "What is the price of black film for windows in Bangalore?",
      answer: "Black (smoke) sun film for home and office windows starts at ₹105 per sq.ft installed with FrostedFilms. Fully opaque blackout film starts at ₹110 per sq.ft. The final price depends on the shade, brand and total area. You get a written quote after a free visit.",
    },
    {
      question: "Is black film allowed on house windows?",
      answer: "Yes. There is no law against tinted film on homes, offices or shops. Rules on black film apply to vehicles. Gated societies sometimes have their own façade rules, so check with your association. Light smoke or nano ceramic films are usually approved.",
    },
    {
      question: "Can people see inside through black film?",
      answer: "In daytime, darker black films make it hard to see in from outside, so you get good privacy. At night, with lights on inside, people can see in, which is true for every tint. For full privacy day and night, use frosted or blackout film.",
    },
    {
      question: "What shades of black film are available?",
      answer: "We install black film from light (about 50% light let through) to medium (around 35%) and dark (around 15–20%), plus fully opaque blackout film. We stick samples on your glass so you can compare.",
    },
    {
      question: "Black film or silver film: which cuts more heat?",
      answer: "Silver reflective film usually cuts more heat because it bounces sunlight away. Black film absorbs more heat and is better for glare and a darker look. For hot west-facing glass, many clients choose silver outside with a darker inner tone, or a nano ceramic film.",
    },
  ];

  return (
    <ServiceLayout
      title="Black Film for Windows in Bengaluru"
      description="Black and smoke-tint sun film for house, flat, office and shop windows. Cuts heat and glare, adds daytime privacy, in light, medium and dark shades."
      price="105"
      slug="black-film-for-windows-bengaluru"
      imagePath="/work/sun-control-film-upvc-sliding-door-bengaluru.jpg"
      imageAlt="Dark tinted sun film on a new uPVC sliding balcony door in a Bengaluru home"
      faqs={faqs}
      content={
        <>
          <p>
            <strong>Black film for windows</strong>, also called smoke tint or black sun film, is the most requested look for bedrooms, TV rooms and modern offices in Bengaluru. It darkens the glass evenly, cuts harsh glare, blocks UV, reduces heat and makes it hard to see in from outside during the day, without the mirror look of silver film.
          </p>

          <h2>Black Film Shades</h2>
          <table>
            <thead>
              <tr><th>Shade</th><th>Light let through</th><th>Good for</th></tr>
            </thead>
            <tbody>
              <tr><td>Light black</td><td>~50%</td><td>Living rooms and offices: less glare, room stays bright</td></tr>
              <tr><td>Medium black</td><td>~35%</td><td>Bedrooms and home offices: good glare cut and privacy</td></tr>
              <tr><td>Dark black</td><td>~15–20%</td><td>TV rooms, server rooms, maximum daytime privacy</td></tr>
              <tr><td><Link href="/blackout-film-bengaluru">Blackout film</Link></td><td>0%</td><td>Complete darkness: night-shift bedrooms, labs, storage</td></tr>
            </tbody>
          </table>

          <h2>Where Black Film Works Best</h2>
          <ul>
            <li><strong>Bedrooms:</strong> darker mornings, better sleep, and no peeking in from the next building.</li>
            <li><strong>Home theatres and TV rooms:</strong> no glare on the screen during the day.</li>
            <li><strong>Offices and cabins:</strong> a sleek dark façade and comfortable screens. See <Link href="/office-glass-film-bengaluru">office glass film</Link>.</li>
            <li><strong>Shops and showrooms:</strong> hides storage areas and back rooms while keeping the frontage clean.</li>
            <li><strong>Staircase and duplex glass:</strong> cuts afternoon heat on large panes.</li>
          </ul>

          <h2>Black Film vs Other Options</h2>
          <ul>
            <li><strong>vs <Link href="/reflective-sun-film-bengaluru">silver reflective film</Link>:</strong> silver cuts more heat but has a mirror look; black looks more neutral.</li>
            <li><strong>vs <Link href="/frosted-film-bengaluru">frosted film</Link>:</strong> frosted gives privacy day and night but blocks the view; black keeps the view.</li>
            <li><strong>vs <Link href="/nano-ceramic-window-film-bengaluru">nano ceramic film</Link>:</strong> nano ceramic cuts heat while staying nearly clear: best when your society doesn&apos;t allow dark glass.</li>
          </ul>

          <h2>Quality Matters</h2>
          <p>
            Cheap black film sold online is usually dyed and turns purple, fades or bubbles within a couple of years in Bengaluru&apos;s sun. We use colour-stable, scratch-resistant films with adhesive that comes off cleanly later, and our own team installs every job. No sub-contractors.
          </p>

          <p>
            Want maximum heat cut too? Read about <Link href="/sun-film-for-windows-bengaluru">sun film for windows</Link> or <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link>. We install black film anywhere in Bengaluru with a free site visit.
          </p>
        </>
      }
    />
  );
}
