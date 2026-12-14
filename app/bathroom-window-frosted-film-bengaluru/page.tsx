import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Bathroom Window Frosted Film in Bangalore | Privacy Glass Film from ₹100/sqft",
  description: "Frosted film for bathroom windows, shower glass and toilet ventilators in Bangalore. Complete privacy that still lets light in, water-resistant. ₹100/sqft installed, usually done in under an hour.",
  alternates: {
    canonical: "/bathroom-window-frosted-film-bengaluru",
  },
});

export default function BathroomWindowFilmPage() {
  const faqs = [
    {
      question: "Is frosted film suitable for bathrooms with steam and water?",
      answer: "Yes. We use films with water-resistant adhesive designed for wet areas, applied on the inside of the glass with cleanly sealed edges.",
    },
    {
      question: "Does bathroom frosted film provide privacy at night?",
      answer: "Yes. Unlike reflective films, frosted film blocks the view from both sides, day and night, even with the bathroom light on.",
    },
    {
      question: "How much does it cost to frost a bathroom window?",
      answer: "Frosted film costs ₹100 per sq.ft installed. A typical bathroom window or ventilator is a small job, so we often do several bathrooms in one visit.",
    },
    {
      question: "Can I frost only the bottom half of the window?",
      answer: "Yes. Half-frosting, gradient frosting and frosted bands are all possible, so you get privacy where you need it and a view at the top.",
    },
    {
      question: "Can you frost shower glass partitions?",
      answer: "Yes. We can frost the full shower glass or add a privacy band at body height.",
    },
  ];

  return (
    <ServiceLayout
      title="Bathroom Window Frosted Film in Bengaluru"
      description="Day-and-night privacy for bathroom windows, ventilators and shower glass — without losing natural light."
      price="100"
      slug="bathroom-window-frosted-film-bengaluru"
      imagePath="/work/frosted-film-apartment-sliding-door-bengaluru.jpg"
      imageAlt="Full-height frosted film on a sliding glass door in a Bengaluru apartment bedroom"
      faqs={faqs}
      content={
        <>
          <p>
            Clear bathroom windows are one of the most common privacy problems in Bengaluru homes — especially in apartments where buildings stand close together. <strong>Frosted bathroom window film</strong> gives you complete privacy while still letting soft daylight in.
          </p>

          <h2>What We Frost in Bathrooms</h2>
          <ul>
            <li>Bathroom and toilet windows</li>
            <li>Ventilator (louvre) glass</li>
            <li>Shower glass partitions and enclosures</li>
            <li>Glass doors to ensuite bathrooms</li>
          </ul>

          <h2>Options</h2>
          <ul>
            <li><strong>Plain frosted</strong> — the classic etched-glass look. See <Link href="/frosted-film-bengaluru">frosted film</Link>.</li>
            <li><strong>Sandblast-effect film</strong> — a finer, premium finish. See <Link href="/sandblast-glass-film-bengaluru">sandblast glass film</Link>.</li>
            <li><strong>Decorative patterns</strong> — florals, lines and textures. See <Link href="/decorative-glass-film-bengaluru">decorative film</Link>.</li>
          </ul>

          <h2>Quick, Clean Installation</h2>
          <p>
            A bathroom window usually takes under an hour. There is no dust, drilling or glass removal, and the bathroom can be used straight after installation.
          </p>
        </>
      }
    />
  );
}
