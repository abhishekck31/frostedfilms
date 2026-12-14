import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Reflective Mirror Sun Film in Bangalore | Daytime Privacy + Heat Cut — ₹105/sqft",
  description: "Silver reflective (mirror) sun control film for windows in Bangalore. See out while nobody sees in during the day, and block heat and glare. From ₹105/sqft installed.",
  alternates: {
    canonical: "/reflective-sun-film-bengaluru",
  },
});

export default function ReflectiveSunFilmPage() {
  const faqs = [
    {
      question: "Does reflective film give privacy at night?",
      answer: "Reflective film works when it is brighter outside than inside. At night, with lights on inside, people outside can see in. Pair it with curtains for night privacy, or choose frosted film where you need privacy around the clock.",
    },
    {
      question: "Is reflective sun film good for apartments?",
      answer: "Yes. It is popular on high floors and west-facing glass because it blocks a lot of heat and glare. Check your society's façade rules before choosing a strongly mirrored outer look.",
    },
    {
      question: "What colours are available?",
      answer: "Silver is the most common and the most effective at rejecting heat. We also offer bronze, blue and grey-tinted reflective films.",
    },
    {
      question: "How much does reflective film cost in Bangalore?",
      answer: "Reflective sun film starts at ₹105 per sq.ft, including installation.",
    },
  ];

  return (
    <ServiceLayout
      title="Reflective Mirror Sun Film in Bengaluru"
      description="Silver and coloured reflective films that turn your windows into one-way mirrors by day while rejecting heat and glare."
      price="105"
      slug="reflective-sun-film-bengaluru"
      imagePath="/work/silver-reflective-sun-film-window-bengaluru.jpg"
      imageAlt="Silver reflective sun film being installed on a large window pane in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            <strong>Reflective sun film</strong> — often called mirror film or one way mirror film — has a metallised layer that bounces sunlight away from your glass. During the day it looks like a mirror from outside, so neighbours and passers-by cannot see in, while you keep a clear view out.
          </p>

          <h2>Benefits of Reflective Film</h2>
          <ul>
            <li><strong>Strong heat rejection</strong> — among the most effective films for hot, sun-facing glass.</li>
            <li><strong>Daytime one-way privacy</strong> — see out, nobody sees in.</li>
            <li><strong>Glare control</strong> — comfortable screens and TV viewing.</li>
            <li><strong>UV protection</strong> — protects furniture and floors from fading.</li>
          </ul>

          <h2>Where We Install Reflective Film</h2>
          <p>
            Apartment balcony doors, ground-floor windows facing the road, office cabins in Outer Ring Road tech parks, shop back-offices and glass staircases. For round-the-clock privacy choose <Link href="/frosted-film-bengaluru">frosted film</Link>; to keep a near-clear look choose <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link>.
          </p>
        </>
      }
    />
  );
}
