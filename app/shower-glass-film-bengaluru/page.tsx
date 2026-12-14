import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Shower Glass Frosting Film in Bangalore | Shower Cubicle Privacy | ₹100/sqft",
  description: "Frosted film for shower glass partitions and cubicles in Bangalore. Privacy bands, full frosting, gradient and designer patterns. Water-resistant, easy to clean, from ₹100/sq.ft installed.",
  alternates: { canonical: "/shower-glass-film-bengaluru" },
});

export default function ShowerGlassFilmPage() {
  const faqs = [
    {
      question: "Can frosted film be used inside a shower?",
      answer: "Yes. Quality frosted window films are water-resistant and handle daily shower use well. For best results, we fix the film on the dry side of the glass (outside the shower), so it isn't hit by water and soap and lasts longer.",
    },
    {
      question: "How much does shower glass frosting cost?",
      answer: "Shower glass frosting starts at ₹100 per sq.ft installed. A typical shower partition of about 3×6 ft with a privacy band costs much less than full coverage. We quote after measuring.",
    },
    {
      question: "Will frosted film hide water spots on shower glass?",
      answer: "Yes. Frosting hides hard-water spots and soap marks much better than clear glass, which is a big advantage with Bengaluru's borewell water.",
    },
    {
      question: "How do I clean frosted film on shower glass?",
      answer: "Wipe with a soft cloth or sponge and mild soap water. Avoid abrasive scrubbers and harsh acid cleaners.",
    },
  ];

  return (
    <ServiceLayout
      title="Shower Glass Frosting Film in Bengaluru"
      description="Frosted film for shower partitions and cubicles: privacy bands, full frosting, gradients and patterns that also hide hard-water spots."
      price="100"
      slug="shower-glass-film-bengaluru"
      imagePath="/work/fluted-glass-film-bathroom-partition-bengaluru.jpg"
      imageAlt="Fluted (reeded) glass film on a bathroom shower partition in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Clear glass shower partitions look stylish in the showroom, but at home they mean zero privacy in a shared bathroom and constant visible water spots from hard borewell water. <strong>Shower glass frosting film</strong> fixes both without replacing the glass, in about an hour.
          </p>

          <h2>Designs for Shower Glass</h2>
          <ul>
            <li><strong>Privacy band:</strong> a frosted strip from about knee to shoulder height. Private, with an open feel above and below.</li>
            <li><strong>Full frosting:</strong> the complete sandblast look for maximum privacy.</li>
            <li><strong>Gradient:</strong> solid frosting at the bottom fading to clear at the top. See <Link href="/gradient-frosted-film-bengaluru">gradient frosted film</Link>.</li>
            <li><strong>Lines, florals and patterns:</strong> see <Link href="/decorative-glass-film-bengaluru">decorative glass film</Link>.</li>
            <li><strong>Fluted / reeded look:</strong> the trendy hotel-bathroom style. See <Link href="/3d-decorative-glass-film-bengaluru">3D decorative film</Link>.</li>
          </ul>

          <h2>Why Film Instead of New Frosted Glass</h2>
          <ul>
            <li>No removing and re-fitting heavy toughened glass</li>
            <li>A fraction of the cost of new sandblasted glass</li>
            <li>Done in about an hour, and the bathroom is usable the same day</li>
            <li>Removable if you want to change the design later</li>
            <li>Helps hold glass fragments together if the panel ever breaks</li>
          </ul>

          <h2>Installed to Last in Wet Areas</h2>
          <p>
            We fix film on the dry side of the partition wherever possible, seal edges cleanly and use adhesives suited to humid bathrooms. The result handles daily showers without peeling.
          </p>

          <p>
            Also frosting the bathroom window? See <Link href="/bathroom-window-frosted-film-bengaluru">bathroom window frosted film</Link>. Prices start at <strong>₹100 per sq.ft installed</strong> with a free site visit across Bengaluru.
          </p>
        </>
      }
    />
  );
}
