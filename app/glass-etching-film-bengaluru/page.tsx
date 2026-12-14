import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Glass Etching Film in Bangalore | Etched Glass Look Without Acid or Sandblasting",
  description: "Etched glass film in Bangalore: get the look of acid-etched or sandblasted glass on windows, doors, partitions and cabinets, with custom designs, logos and borders. From ₹100/sq.ft installed.",
  alternates: { canonical: "/glass-etching-film-bengaluru" },
});

export default function GlassEtchingFilmPage() {
  const faqs = [
    {
      question: "What is glass etching film?",
      answer: "It is a translucent vinyl film that looks like acid-etched or sandblasted glass. It is applied to existing glass, so you get the etched look without removing the glass, using chemicals or creating dust.",
    },
    {
      question: "Is etching film cheaper than real glass etching?",
      answer: "Yes, usually much cheaper, and much faster. Real etching or sandblasting requires taking the glass to a workshop or replacing it. Film is installed on site in a few hours from ₹100 per sq.ft.",
    },
    {
      question: "Can you cut custom designs into etching film?",
      answer: "Yes. We plotter-cut logos, names, house numbers, borders, stripes, floral and religious motifs, and geometric patterns. Clear areas can be left within the frosted area or the other way round.",
    },
    {
      question: "Is etching film permanent?",
      answer: "It lasts many years indoors but is not permanent like real etching. It can be removed cleanly, which is useful for rented homes and offices that change layout.",
    },
    {
      question: "Can etching film be used on pooja room doors?",
      answer: "Yes. Pooja room glass doors with Om, Swastik, lotus, bell or diya motifs are one of our most popular etched film designs.",
    },
  ];

  return (
    <ServiceLayout
      title="Glass Etching Film in Bengaluru"
      description="The look of acid-etched or sandblasted glass in a film. Custom designs for doors, windows, partitions, pooja rooms and kitchen cabinets."
      price="100"
      slug="glass-etching-film-bengaluru"
      imagePath="/work/frosted-fingerprint-design-office-cabin-glass-bengaluru.jpg"
      imageAlt="Custom fingerprint design cut into frosted film on an office cabin glass partition in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Real glass etching uses acid or sandblasting to permanently frost the surface. It looks beautiful, but it means removing or replacing the glass, waiting for workshop time, and living with the design forever. <strong>Glass etching film</strong> gives you the same soft, satin-frosted look on your existing glass in a few hours, with any design you want cut into it.
          </p>

          <h2>Where Etched Glass Film Looks Best</h2>
          <ul>
            <li><strong>Pooja room doors:</strong> Om, lotus, bells, kalash and temple borders.</li>
            <li><strong>Main door side panels:</strong> privacy with a premium entrance look.</li>
            <li><strong>Kitchen and crockery cabinets:</strong> hide clutter while keeping the glass shutter.</li>
            <li><strong>Bathroom windows and shower glass:</strong> see <Link href="/bathroom-window-frosted-film-bengaluru">bathroom frosted film</Link>.</li>
            <li><strong>Office partitions and cabins:</strong> etched company logos and bands. See <Link href="/glass-partition-frosting-bengaluru">glass partition frosting</Link>.</li>
            <li><strong>Restaurants and hotels:</strong> etched names, menus or borders on glass doors and screens.</li>
          </ul>

          <h2>Etching Film vs Real Etching vs Sandblasting</h2>
          <table>
            <thead>
              <tr><th></th><th>Etching film</th><th>Acid etching / sandblasting</th></tr>
            </thead>
            <tbody>
              <tr><td>Glass removal needed</td><td>No</td><td>Usually yes</td></tr>
              <tr><td>Time on site</td><td>A few hours</td><td>Days, including transport</td></tr>
              <tr><td>Custom designs</td><td>Any vector design, logo or text</td><td>Yes, at higher cost</td></tr>
              <tr><td>Change design later</td><td>Yes, remove and replace</td><td>No, permanent</td></tr>
              <tr><td>Safety</td><td>Adds a layer that holds splinters</td><td>Can weaken thin glass</td></tr>
              <tr><td>Cost</td><td>From ₹100/sq.ft installed</td><td>Higher</td></tr>
            </tbody>
          </table>

          <h2>Design Options</h2>
          <ul>
            <li><strong>Plain etched:</strong> full frosted panel for complete privacy.</li>
            <li><strong>Clear cut-outs:</strong> a pattern or logo left clear inside the frosted area.</li>
            <li><strong>Frosted cut-outs:</strong> only the design is frosted, the rest stays clear. See <Link href="/frosted-glass-sticker-bengaluru">frosted glass stickers</Link>.</li>
            <li><strong>Stripes and bands:</strong> classic office look. See <Link href="/office-cabin-frosted-film-bengaluru">office cabin film</Link>.</li>
            <li><strong>Sandblast texture:</strong> a coarser, grainy look. See <Link href="/sandblast-glass-film-bengaluru">sandblast glass film</Link>.</li>
            <li><strong>Printed etched film:</strong> full-colour designs on frosted base. See <Link href="/frosted-glass-printing-bengaluru">frosted glass printing</Link>.</li>
          </ul>

          <h2>How It Works</h2>
          <p>
            Share a photo of your glass and any design idea on WhatsApp. We prepare a digital mock-up, confirm sizes on a free site visit, cut the design on our plotter in our HBR Layout workshop, and install it on site. For inspiration, see <Link href="/blog/decorative-glass-film-design-ideas">decorative glass film design ideas for 2026</Link>.
          </p>
        </>
      }
    />
  );
}
