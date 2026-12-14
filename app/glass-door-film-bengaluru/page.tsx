import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Glass Door Film & Stickers in Bangalore | Frosted, Decorative & Safety Film for Glass Doors",
  description: "Film for glass doors in Bangalore: frosted privacy film, decorative designs, logos, safety strips and safety film for main doors, sliding doors, office doors and shower doors. From ₹100/sq.ft installed.",
  alternates: { canonical: "/glass-door-film-bengaluru" },
});

export default function GlassDoorFilmPage() {
  const faqs = [
    {
      question: "What film is best for a glass door?",
      answer: "For privacy, frosted or decorative film. For style, etched-look or 3D textured film. For safety, a manifestation strip so people see the door, plus safety film to hold the glass together if it breaks. For branding, a frosted or printed logo.",
    },
    {
      question: "How much does glass door film cost in Bangalore?",
      answer: "Frosted film for glass doors starts at ₹100 per sq.ft installed. A standard 3 ft x 7 ft door costs about ₹2,100 with plain frosted film. Decorative, logo and safety films are priced per design.",
    },
    {
      question: "Can you install film on a shower glass door?",
      answer: "Yes, on the dry side of the glass. Frosted and textured films are popular for shower enclosures to add privacy and hide water spots.",
    },
    {
      question: "Can film be applied to a sliding glass door?",
      answer: "Yes. Sliding doors are among our most common jobs. We fit the film close to the frame so it does not catch when the door slides.",
    },
    {
      question: "Will the film come off when the door is cleaned?",
      answer: "No. Once cured, the film is firmly bonded. Clean it with a soft cloth and mild soapy water. Avoid scrapers and abrasive pads.",
    },
  ];

  return (
    <ServiceLayout
      title="Glass Door Film & Stickers in Bengaluru"
      description="Privacy, decorative, logo and safety films for main doors, sliding doors, office doors, cabin doors and shower doors."
      price="100"
      slug="glass-door-film-bengaluru"
      imagePath="/work/frosted-logo-glass-door-office-bengaluru.jpg"
      imageAlt="Frosted office glass door with colour company logo and stripe bands in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Glass doors make spaces feel open, but they bring three problems: no privacy, people walking into them, and a plain look that is easy to improve. <strong>Glass door film</strong> solves all three without replacing the door. We install it on main doors, sliding balcony doors, office and cabin doors, shopfront doors and shower enclosures across Bengaluru.
          </p>

          <h2>Glass Door Film Options</h2>
          <table>
            <thead>
              <tr><th>Need</th><th>Film</th><th>From</th></tr>
            </thead>
            <tbody>
              <tr><td>Full privacy</td><td><Link href="/frosted-film-bengaluru">Frosted film</Link></td><td>₹100/sq.ft</td></tr>
              <tr><td>Privacy with a premium look</td><td><Link href="/glass-etching-film-bengaluru">Etched-look film</Link> with design</td><td>₹100/sq.ft</td></tr>
              <tr><td>Partial privacy, open feel</td><td><Link href="/gradient-frosted-film-bengaluru">Gradient film</Link></td><td>₹115/sq.ft</td></tr>
              <tr><td>Textured fluted look</td><td><Link href="/3d-decorative-glass-film-bengaluru">3D decorative film</Link></td><td>₹125/sq.ft</td></tr>
              <tr><td>Stop people walking into it</td><td><Link href="/glass-manifestation-film-bengaluru">Manifestation strips</Link></td><td>₹115/sq.ft</td></tr>
              <tr><td>Logo or name on the door</td><td><Link href="/custom-logo-glass-film-bengaluru">Custom logo film</Link></td><td>₹135/sq.ft</td></tr>
              <tr><td>Glass breakage protection</td><td><Link href="/safety-security-window-film-bengaluru">Safety film</Link></td><td>₹120/sq.ft</td></tr>
            </tbody>
          </table>

          <h2>Doors We Work On</h2>
          <h3>Home main doors and side panels</h3>
          <p>
            Glass panels beside the main door show straight into the living room. Etched-look or decorative film keeps privacy and makes a good first impression for guests.
          </p>
          <h3>Sliding balcony and garden doors</h3>
          <p>
            Large sliding doors need privacy, heat control and often safety film together. See <Link href="/balcony-glass-film-bengaluru">balcony glass film</Link>.
          </p>
          <h3>Office and cabin doors</h3>
          <p>
            Frosted bands, your logo and a room name on each door. Matching strips on all doors keep the office consistent.
          </p>
          <h3>Shop and clinic entrance doors</h3>
          <p>
            Opening hours, logo, &ldquo;Push / Pull&rdquo; signs and safety strips, all cut from one durable vinyl.
          </p>
          <h3>Shower and bathroom doors</h3>
          <p>
            Frosted or textured film for privacy that also hides water marks.
          </p>

          <h2>Quick Estimate</h2>
          <p>
            Measure the glass (not the frame) in feet, multiply width by height, and multiply by the price above. A 3 ft x 7 ft door is 21 sq.ft, so plain frosted film costs about ₹2,100. WhatsApp us a photo for a design mock-up. For door safety rules, read our <Link href="/blog/glass-door-safety-stickers-guide">glass door safety stickers guide</Link>.
          </p>
        </>
      }
    />
  );
}
