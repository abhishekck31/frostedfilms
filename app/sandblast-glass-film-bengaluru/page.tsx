import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Sandblast Effect Glass Film in Bangalore | Etched Glass Look at ₹100/sqft",
  description: "Get the sandblasted / acid-etched glass look with sandblast effect film in Bangalore. Fine dusted finish for doors, partitions, windows and pooja rooms. ₹100/sqft installed, removable.",
  alternates: {
    canonical: "/sandblast-glass-film-bengaluru",
  },
});

export default function SandblastGlassFilmPage() {
  const faqs = [
    {
      question: "What is sandblast film?",
      answer: "Sandblast (or dusted) film is a fine-textured frosted vinyl that copies the look of sandblasted or acid-etched glass. It is applied to existing glass instead of treating the glass itself.",
    },
    {
      question: "Is it cheaper than real sandblasting?",
      answer: "Yes, significantly. Real sandblasting usually means removing or replacing the glass panel. Film is applied on site at ₹100 per sq.ft.",
    },
    {
      question: "Can I get designs in sandblast film?",
      answer: "Yes. We can cut patterns, borders, lines, names and logos into the film.",
    },
    {
      question: "Is sandblast film permanent?",
      answer: "It is long-lasting but removable, so you can change the design later without changing the glass.",
    },
  ];

  return (
    <ServiceLayout
      title="Sandblast Effect Glass Film in Bengaluru"
      description="The premium etched-glass look of sandblasting — at a fraction of the cost, installed in hours and removable anytime."
      price="100"
      slug="sandblast-glass-film-bengaluru"
      imagePath="/work/frosted-film-glass-doors-commercial-kitchen-bengaluru.jpg"
      imageAlt="Frosted film on uPVC glass doors and windows of a commercial kitchen in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Sandblasted and acid-etched glass look elegant, but they are expensive, permanent and slow to produce. <strong>Sandblast effect film</strong> gives you the same fine, frosted finish — applied directly to your existing glass in a few hours.
          </p>

          <h2>Where It Looks Best</h2>
          <ul>
            <li>Main doors and wooden doors with glass panels</li>
            <li>Pooja room glass and kitchen cabinet glass</li>
            <li>Office partitions and conference rooms</li>
            <li>Bathroom windows and shower glass</li>
          </ul>

          <h2>Sandblast Film vs Real Sandblasting</h2>
          <table>
            <thead><tr><th></th><th>Sandblast film</th><th>Real sandblasting</th></tr></thead>
            <tbody>
              <tr><td>Cost</td><td>₹100/sqft installed</td><td>Much higher, often with glass replacement</td></tr>
              <tr><td>Time</td><td>A few hours on site</td><td>Days, glass removed</td></tr>
              <tr><td>Change later?</td><td>Yes, removable</td><td>No, permanent</td></tr>
              <tr><td>Custom designs</td><td>Yes</td><td>Yes</td></tr>
            </tbody>
          </table>
          <p>
            Want a pattern instead? See our <Link href="/decorative-glass-film-bengaluru">decorative</Link> and <Link href="/designer-glass-film-bengaluru">designer glass films</Link>.
          </p>
        </>
      }
    />
  );
}
