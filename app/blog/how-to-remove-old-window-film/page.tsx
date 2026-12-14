import { Metadata } from "next";
import Link from "next/link";
import BlogLayout from "@/components/layout/BlogLayout";

import { withSocial } from "@/lib/seo";
const slug = "how-to-remove-old-window-film";
const title = "How to Remove Old Window Film (and When to Call a Professional)";
const description = "Step-by-step guide to removing old, bubbled or purple window film and sticky glue from glass, the tools you need, mistakes that scratch glass, and when DIY isn't worth it.";

export const metadata: Metadata = withSocial({
  title: `${title} | FrostedFilms`,
  description,
  alternates: { canonical: `/blog/${slug}` },
});

const faqs = [
  {
    question: "What is the easiest way to remove old window film?",
    answer: "Soften the adhesive with heat (a steamer or hair dryer) or the sun, lift a corner with a plastic blade, and peel slowly at a low angle. Then remove the remaining glue with soapy water and a scraper held flat.",
  },
  {
    question: "Can I use a razor blade on glass?",
    answer: "On ordinary glass, a new razor blade held flat with plenty of soapy water is usually safe. Never use metal blades on coated, low-E or tinted glass, or on toughened glass with surface debris, as they can scratch.",
  },
  {
    question: "How much does professional film removal cost?",
    answer: "It depends on the film's age and condition. Old, sun-baked film takes much longer. FrostedFilms quotes removal after inspection, and charges a reduced rate when you replace it with new film.",
  },
];

export default function Page() {
  return (
    <BlogLayout
      slug={slug}
      title={title}
      description={description}
      date="2026-11-18"
      readMinutes={6}
      breadcrumb="Remove Old Window Film"
      faqs={faqs}
      related={["window-film-replacement-bengaluru", "anti-graffiti-window-film-bengaluru", "garware-sun-control-film-bengaluru", "3m-window-film-bengaluru"]}
      content={
        <>
          <p>
            Old window film that has gone purple, bubbled or started peeling is one of the most common things we see in Bangalore homes, offices and cars. You can remove it yourself, but it is slower and messier than most people expect. Here&apos;s how to do it properly, and when it makes sense to hand it over.
          </p>

          <h2>Why Old Film Fails</h2>
          <ul>
            <li><strong>Dye breakdown:</strong> cheap dyed films fade to purple or brown in strong sun.</li>
            <li><strong>Adhesive failure:</strong> the glue gives up, causing bubbles and lifting edges.</li>
            <li><strong>Poor installation:</strong> dust or water trapped under the film creates bubbles that never go away.</li>
            <li><strong>Age:</strong> even good films eventually reach the end of their life.</li>
          </ul>

          <h2>What You Need</h2>
          <ul>
            <li>A garment steamer, or a hair dryer for small windows</li>
            <li>Plastic scraper blades, plus a new metal razor blade for plain glass only</li>
            <li>A spray bottle of water with a few drops of dish soap</li>
            <li>Adhesive remover or isopropyl alcohol</li>
            <li>Microfibre cloths, old towels and newspaper for the sill</li>
            <li>Gloves and patience</li>
          </ul>

          <h2>Step by Step</h2>
          <ol>
            <li><strong>Protect the area.</strong> Lay towels on the sill and floor. Old film and glue get everywhere.</li>
            <li><strong>Heat the film.</strong> Steam or warm a small section for a minute until the adhesive softens. In Bangalore, a sunny afternoon does some of this for you.</li>
            <li><strong>Lift a corner</strong> with a plastic blade. Don&apos;t dig at the glass.</li>
            <li><strong>Peel slowly at a low angle,</strong> keeping heat ahead of the peel. If the film tears into small flakes, it is badly degraded; go slower with more heat.</li>
            <li><strong>Remove the glue.</strong> Spray soapy water or adhesive remover, wait a minute, then scrape with the blade held flat.</li>
            <li><strong>Clean and inspect.</strong> Wipe with alcohol, then glass cleaner. Check against the light for leftover glue.</li>
          </ol>

          <h2>Mistakes That Damage Glass</h2>
          <ul>
            <li>Using a metal blade on tinted, coated or low-E glass</li>
            <li>Scraping dry, with no soapy water</li>
            <li>Using steel wool or abrasive scrubbers</li>
            <li>Pointing a heat gun at one spot, which can crack glass</li>
            <li>Using sharp tools near the edges of double-glazed units, which can damage the seals</li>
          </ul>

          <h2>When to Call a Professional</h2>
          <p>DIY makes sense for one or two small windows of fairly new film. Call a professional when:</p>
          <ul>
            <li>The film is very old and breaks into small flakes</li>
            <li>There are many windows or large glass doors</li>
            <li>The glass is double-glazed, laminated or coated</li>
            <li>It is high or hard-to-reach glass, such as a skylight</li>
            <li>You plan to install new film anyway</li>
          </ul>

          <h2>Don&apos;t Make the Same Mistake Twice</h2>
          <p>
            If your old film failed within a few years, it was probably a cheap dyed film. Replace it with quality film from brands such as <Link href="/garware-sun-control-film-bengaluru">Garware</Link> or <Link href="/3m-window-film-bengaluru">3M</Link>, installed on properly cleaned glass. For shopfronts that keep getting scratched, consider <Link href="/anti-graffiti-window-film-bengaluru">anti-graffiti film</Link> as a sacrificial layer.
          </p>
          <p>
            We handle removal and replacement together, so the new film goes onto perfectly clean glass. See <Link href="/window-film-replacement-bengaluru">window film removal and replacement</Link>.
          </p>
        </>
      }
    />
  );
}
