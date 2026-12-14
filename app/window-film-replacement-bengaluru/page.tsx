import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Old Window Film Removal & Replacement in Bangalore | Bubbled, Peeling, Faded Film",
  description: "Remove old, bubbled, peeling or faded window film and replace it with new frosted or sun control film in Bangalore. Clean removal without damaging glass. New film from ₹100/sq.ft installed.",
  alternates: { canonical: "/window-film-replacement-bengaluru" },
});

export default function WindowFilmReplacementPage() {
  const faqs = [
    {
      question: "Can you remove old window film without damaging the glass?",
      answer: "Yes. We use steam, safe removal solutions and plastic or properly handled blades to lift the film and adhesive without scratching the glass. Double-glazed and coated glass needs extra care, which we check first.",
    },
    {
      question: "How much does window film removal cost in Bangalore?",
      answer: "Removal is quoted after we see the film, since old, sun-baked film takes much longer than newer film. When you replace it with our new film, which starts at ₹100 per sq.ft installed, removal is usually charged at a reduced rate.",
    },
    {
      question: "Why does old film bubble and turn purple?",
      answer: "Low-quality dyed films break down under UV. The dye fades to purple and the adhesive fails, causing bubbles. Quality films use stable pigments, ceramics or metals and better adhesives, so they last much longer.",
    },
    {
      question: "Can new film be applied over old film?",
      answer: "No. New film must go on clean, bare glass. Applying over old film traps bubbles and peels quickly. Old film and all adhesive must be removed first.",
    },
    {
      question: "Do you remove stickers and adhesive residue from glass?",
      answer: "Yes. We remove old stickers, vinyl graphics, sun film and the glue left behind, and leave the glass clean.",
    },
  ];

  return (
    <ServiceLayout
      title="Window Film Removal & Replacement in Bengaluru"
      description="Clean removal of old, bubbled, peeling or faded window film and stickers, and replacement with new long-lasting film."
      price="100"
      slug="window-film-replacement-bengaluru"
      imagePath="/work/reflective-sun-film-ground-floor-window-bengaluru.jpg"
      imageAlt="Reflective sun film on a ground-floor window giving daytime privacy, seen from outside in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Many buildings in Bengaluru still have window film installed 10 or 15 years ago that has gone purple, bubbled, cracked or started peeling at the edges. It looks bad, blocks the view and no longer controls heat. We <strong>remove old window film</strong> cleanly, take off all the leftover glue, and install new film that will look good for years.
          </p>

          <h2>Signs Your Window Film Needs Replacing</h2>
          <ul>
            <li>Purple or brown tint where it used to be grey or black</li>
            <li>Bubbles or a blistered surface</li>
            <li>Edges lifting or peeling</li>
            <li>Cracks, crazing or a cloudy look</li>
            <li>Scratches that make the view hazy</li>
            <li>Rooms getting hot again even though the film is still there</li>
            <li>You have changed the room&apos;s use and need a different film</li>
          </ul>

          <h2>Our Removal and Replacement Process</h2>
          <ol>
            <li><strong>Inspection:</strong> we check the film type, its age and the glass. Double-glazed, laminated or low-E glass needs specific methods.</li>
            <li><strong>Film removal:</strong> steam and removal solution soften the adhesive, then the film is peeled away in sheets where possible.</li>
            <li><strong>Adhesive clean-up:</strong> every trace of glue is removed so the new film bonds properly.</li>
            <li><strong>New installation:</strong> the new film is applied to clean glass, trimmed to the edge and squeegeed out.</li>
            <li><strong>Clean-up:</strong> frames, sills and floors are wiped down.</li>
          </ol>

          <h2>Choose the Right Replacement</h2>
          <table>
            <thead>
              <tr><th>If the old film was for</th><th>Consider now</th></tr>
            </thead>
            <tbody>
              <tr><td>Heat control (dark tint)</td><td><Link href="/nano-ceramic-window-film-bengaluru">Nano ceramic</Link> for heat without darkness, or <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link></td></tr>
              <tr><td>Privacy (mirror)</td><td><Link href="/reflective-sun-film-bengaluru">Reflective film</Link> or <Link href="/privacy-window-film-bengaluru">privacy film</Link></td></tr>
              <tr><td>Office frosting</td><td><Link href="/gradient-frosted-film-bengaluru">Gradient film</Link> or <Link href="/office-cabin-frosted-film-bengaluru">cabin line film</Link></td></tr>
              <tr><td>Shop graphics</td><td><Link href="/shop-window-graphics-bengaluru">New shop window graphics</Link></td></tr>
              <tr><td>Car tint</td><td><Link href="/car-sun-control-film-bengaluru">Car sun control film</Link></td></tr>
            </tbody>
          </table>

          <h2>Why Cheap Film Fails</h2>
          <p>
            Budget dyed films are the most common reason for early failure. The dye breaks down in strong sun and the adhesive gives up. When we replace film, we use quality brands such as <Link href="/garware-sun-control-film-bengaluru">Garware</Link> and <Link href="/3m-window-film-bengaluru">3M</Link>, so you don&apos;t face the same problem again in three years. Read our step-by-step guide: <Link href="/blog/how-to-remove-old-window-film">how to remove old window film</Link>.
          </p>
        </>
      }
    />
  );
}
