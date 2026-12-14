import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "One Way Mirror Film for Windows in Bangalore | Daytime Privacy | ₹105/sqft",
  description: "One way mirror film for home and office windows in Bangalore. See out, not in, during the day, plus heat and glare cut. Installed from ₹105/sq.ft. Free site visit. Call +91 80883 20993.",
  alternates: { canonical: "/one-way-mirror-film-bengaluru" },
});

export default function OneWayMirrorFilmPage() {
  const faqs = [
    {
      question: "How does one way mirror film work?",
      answer: "The film has a reflective metal layer. Whichever side is brighter acts like a mirror. In daytime, the outside is brighter, so people outside see a mirror while you see out clearly from inside.",
    },
    {
      question: "Does one way mirror film work at night?",
      answer: "No. At night, when your lights are on inside, the inside becomes the brighter side and people outside can see in. Every one-way mirror film behaves this way. For night privacy, add curtains, blinds or use frosted film on the lower part of the window.",
    },
    {
      question: "What is the price of one way mirror film in Bangalore?",
      answer: "One way mirror (reflective) film starts at ₹105 per sq.ft installed with FrostedFilms. Premium dual-reflective films that look less mirrored from inside cost more. Get a written quote after a free site visit.",
    },
    {
      question: "Is one way mirror film the same as one way vision film?",
      answer: "No. One way mirror film is a reflective tint for privacy and heat control. One way vision film is a perforated printed vinyl used for shop and vehicle graphics: you see the graphic from outside and can see out from inside. See our one way vision film page for that.",
    },
    {
      question: "Will one way mirror film reduce heat?",
      answer: "Yes. Reflective film is one of the strongest heat-reducing films available, which makes it popular for west-facing glass in Bengaluru.",
    },
  ];

  return (
    <ServiceLayout
      title="One Way Mirror Film in Bengaluru"
      description="One way mirror film for home and office windows: mirror outside, clear view inside during the day, with strong heat and glare reduction."
      price="105"
      slug="one-way-mirror-film-bengaluru"
      imagePath="/work/reflective-sun-film-ground-floor-window-bengaluru.jpg"
      imageAlt="Reflective sun film on a ground-floor window giving daytime privacy, seen from outside in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            <strong>One way mirror film</strong> turns your windows into a mirror from the outside while you keep a clear view from inside during the day. It is the go-to choice when your bedroom, living room or office faces another building or a busy road and you don&apos;t want to keep curtains closed all day. As a bonus, it is also one of the strongest films for cutting heat and glare.
          </p>

          <h2>What You Get</h2>
          <ul>
            <li><strong>Daytime privacy:</strong> neighbours and passers-by see their own reflection, not your room.</li>
            <li><strong>Clear outside view:</strong> unlike frosted film, you still see the trees, the road or the skyline.</li>
            <li><strong>Heat cut:</strong> the reflective layer bounces a large share of solar heat away from the glass.</li>
            <li><strong>Glare and UV:</strong> comfortable screens and up to 99% UV blocked.</li>
          </ul>

          <h2>Mirror Shades</h2>
          <ul>
            <li><strong>Silver:</strong> strongest mirror effect and heat cut. The classic choice.</li>
            <li><strong>Dual reflective (silver outside, dark inside):</strong> less mirror glare inside at night, more comfortable views.</li>
            <li><strong>Gold, bronze, blue and green mirror:</strong> for commercial façades that want a coloured look.</li>
          </ul>

          <h2>The Night-Time Rule</h2>
          <p>
            We tell every client the same thing: one way mirror film works when it is brighter outside than inside. After sunset, with lights on, it reverses. Most homes pair it with sheer curtains or blinds used only at night. For bathrooms or rooms that need 24-hour privacy, choose <Link href="/frosted-film-bengaluru">frosted film</Link>, or combine a frosted lower half with mirror film on top.
          </p>

          <h2>Popular Uses in Bengaluru</h2>
          <ul>
            <li>Apartments where windows face the next tower across a narrow gap</li>
            <li>Ground-floor homes on busy roads</li>
            <li>Offices and cabins facing the street or a neighbouring office</li>
            <li>West-facing glass in homes and offices that also need heat control</li>
            <li>Security cabins and reception counters</li>
          </ul>

          <p>
            Related: <Link href="/reflective-sun-film-bengaluru">reflective sun film</Link>, <Link href="/privacy-window-film-bengaluru">privacy window film</Link>, and <Link href="/one-way-vision-film-bengaluru">one way vision film</Link> for printed shop and vehicle graphics. Starting at <strong>₹105 per sq.ft installed</strong>, with a free site visit anywhere in Bengaluru.
          </p>
        </>
      }
    />
  );
}
