import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Anti Graffiti Window Film in Bangalore | Scratch & Vandalism Protection for Glass",
  description: "Anti-graffiti and anti-scratch window film in Bangalore for shopfronts, ATMs, bus shelters, lifts and mirrors. Replace the film, not the glass, after vandalism. From ₹120/sq.ft installed.",
  alternates: { canonical: "/anti-graffiti-window-film-bengaluru" },
});

export default function AntiGraffitiFilmPage() {
  const faqs = [
    {
      question: "How does anti-graffiti film work?",
      answer: "It is a clear, tough sacrificial film that covers the glass. Paint, marker, stickers and scratches land on the film instead of the glass. When it gets damaged, the film is peeled off and replaced, which costs far less than replacing the glass.",
    },
    {
      question: "Can you see anti-graffiti film on the glass?",
      answer: "Clear anti-graffiti films are nearly invisible and keep the glass looking normal. Tinted and frosted versions are also available.",
    },
    {
      question: "What does anti-graffiti film cost in Bangalore?",
      answer: "Anti-graffiti film starts at ₹120 per sq.ft installed. Replacement film for damaged panels is quoted per panel. Large sites get project pricing.",
    },
    {
      question: "Does it stop glass from being scratched with keys or stones?",
      answer: "It protects against scratching and etching on the surface, which is the most common form of glass vandalism. It does not make the glass unbreakable. For breakage, combine it with safety film.",
    },
    {
      question: "Can it be used on lift mirrors and stainless steel?",
      answer: "Yes. Anti-scratch film is often used on lift mirrors and lift glass. Some films are also suitable for stainless steel surfaces, which we confirm on site.",
    },
  ];

  return (
    <ServiceLayout
      title="Anti Graffiti Window Film in Bengaluru"
      description="Clear sacrificial films that protect glass and mirrors from scratches, paint, markers and stickers. Replace the film, not the glass."
      price="120"
      slug="anti-graffiti-window-film-bengaluru"
      imagePath="/work/reflective-sun-film-ground-floor-window-bengaluru.jpg"
      imageAlt="Reflective sun film on a ground-floor window giving daytime privacy, seen from outside in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            A scratched shop window or a lift mirror covered in key marks looks neglected, and replacing toughened glass is expensive and slow. <strong>Anti-graffiti window film</strong> is a clear, durable layer that takes the damage instead of the glass. When it is scratched or tagged, we peel it off and fit a fresh layer, usually in under an hour.
          </p>

          <h2>What It Protects Against</h2>
          <ul>
            <li><strong>Scratch graffiti:</strong> keys, stones and tools used to etch glass</li>
            <li><strong>Spray paint and markers</strong></li>
            <li><strong>Posters and stickers</strong> glued to shop glass and pillars</li>
            <li><strong>Daily wear:</strong> trolleys, bags and cleaning tools rubbing against glass</li>
            <li><strong>Acid etching</strong> on glass surfaces</li>
          </ul>

          <h2>Where It Is Used</h2>
          <table>
            <thead>
              <tr><th>Location</th><th>Why</th></tr>
            </thead>
            <tbody>
              <tr><td>Shopfronts and showrooms</td><td>Ground-floor glass on busy roads gets scratched and postered</td></tr>
              <tr><td>ATM lobbies and bank branches</td><td>High footfall, often unattended at night</td></tr>
              <tr><td>Lifts and lift lobbies</td><td>Mirrors and glass panels get scratched by bags and keys</td></tr>
              <tr><td>Apartment entrance lobbies</td><td>Glass doors and mirrors in common areas</td></tr>
              <tr><td>Bus shelters, metro and public buildings</td><td>Public glass exposed to vandalism</td></tr>
              <tr><td>Schools and colleges</td><td>Corridor glass and washroom mirrors</td></tr>
            </tbody>
          </table>

          <h2>Cost Comparison</h2>
          <p>
            Replacing a large toughened shopfront panel means ordering glass to size, waiting, paying for fitting, and sometimes boarding up the shop in between. With anti-graffiti film you only replace a thin, low-cost layer, and the shop stays open. Over a few incidents, the film usually pays for itself.
          </p>

          <h2>Combine for Full Protection</h2>
          <ul>
            <li><Link href="/safety-security-window-film-bengaluru">Safety and security film</Link> for breakage and break-in protection.</li>
            <li><Link href="/shop-window-graphics-bengaluru">Shop window graphics</Link> on top of the protective layer.</li>
            <li><Link href="/uv-protection-window-film-bengaluru">UV protection</Link> to stop display stock fading.</li>
          </ul>
          <p>
            Have old, damaged film on your glass already? See <Link href="/window-film-replacement-bengaluru">window film removal and replacement</Link>.
          </p>
        </>
      }
    />
  );
}
