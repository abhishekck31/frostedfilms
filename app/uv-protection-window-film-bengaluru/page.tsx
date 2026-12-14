import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "UV Protection Window Film in Bangalore | Blocks 99% UV Rays | ₹105/sqft",
  description: "UV protection window film in Bangalore that blocks up to 99% of UV rays, stops furniture and floor fading, and keeps the view clear. Installed from ₹105/sq.ft. Free site visit.",
  alternates: { canonical: "/uv-protection-window-film-bengaluru" },
});

export default function UvProtectionFilmPage() {
  const faqs = [
    {
      question: "How much UV does window film block?",
      answer: "Good quality sun control and clear UV films block up to 99% of ultraviolet rays. Ordinary clear glass lets a large share of UV-A through, which is what fades fabrics, wood and artwork.",
    },
    {
      question: "Will UV film make my room darker?",
      answer: "Not if you choose a clear or light grade. Clear UV films look almost invisible on the glass. Darker sun control films block more heat and glare but also reduce light, so we show you samples on your own window first.",
    },
    {
      question: "What is the price of UV protection film in Bangalore?",
      answer: "UV protection film installed by FrostedFilms starts at ₹105 per sq.ft, including material, cutting and fitting. Premium heat rejection grades cost more. You get the exact price in writing after a free site visit.",
    },
    {
      question: "Does UV film stop fading completely?",
      answer: "It removes the biggest cause of fading, which is UV, but visible light and heat also contribute. Combining UV film with a light heat-rejection grade gives the best protection for expensive sofas, rugs and wooden floors.",
    },
    {
      question: "Is UV window film safe for indoor plants?",
      answer: "Yes. Plants mainly use visible light, which clear UV films let through. Most indoor plants do fine behind clear or light films. Avoid very dark films near plants that need bright light.",
    },
    {
      question: "How long does UV protection film last?",
      answer: "Quality films installed indoors typically last 8 to 10 years or more in Bengaluru conditions. Cleaning with a soft cloth and mild soap keeps them looking new.",
    },
  ];

  return (
    <ServiceLayout
      title="UV Protection Window Film in Bengaluru"
      description="Clear and tinted UV-blocking window films that stop up to 99% of UV rays, protect furniture and floors from fading, and keep your view open."
      price="105"
      slug="uv-protection-window-film-bengaluru"
      imagePath="/work/sun-control-film-balcony-sliding-door-bengaluru.jpg"
      imageAlt="Clear-view sun control film on a villa balcony sliding door in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Bengaluru sits close to the equator and at about 900 metres above sea level, so UV levels stay high almost all year, even on cloudy monsoon days. Sunlight coming through ordinary glass fades sofas, curtains, teak furniture, wooden flooring and artwork faster than most people expect. <strong>UV protection window film</strong> blocks up to 99% of those UV rays while keeping your windows clear.
          </p>

          <h2>What UV Window Film Protects</h2>
          <ul>
            <li><strong>Furniture and fabrics:</strong> sofas, cushions and curtains that face a sunny window lose their colour within a few years without protection.</li>
            <li><strong>Wooden floors and doors:</strong> UV yellows and dries out polish on teak, oak and engineered wood.</li>
            <li><strong>Artwork and photos:</strong> prints and paintings fade quickly in bright rooms.</li>
            <li><strong>Your skin:</strong> UV-A passes through ordinary glass. If you sit near a window all day for work, UV film cuts that exposure.</li>
            <li><strong>Shop stock:</strong> clothing, books, packaging and displays in showroom windows stay saleable for longer.</li>
          </ul>

          <h2>Choose the Right UV Film</h2>
          <table>
            <thead>
              <tr><th>Film type</th><th>Looks like</th><th>UV blocked</th><th>Best for</th></tr>
            </thead>
            <tbody>
              <tr><td>Clear UV film</td><td>Almost invisible</td><td>Up to 99%</td><td>Living rooms, heritage homes, showrooms where you want no change in look</td></tr>
              <tr><td>Light sun control film</td><td>Slight tint</td><td>Up to 99%</td><td>Rooms that also get afternoon heat</td></tr>
              <tr><td><Link href="/nano-ceramic-window-film-bengaluru">Nano ceramic film</Link></td><td>Near clear</td><td>Up to 99%</td><td>Maximum heat rejection without a dark or mirror look</td></tr>
              <tr><td><Link href="/reflective-sun-film-bengaluru">Reflective film</Link></td><td>Mirror outside</td><td>Up to 99%</td><td>West-facing glass that needs heat control and daytime privacy</td></tr>
            </tbody>
          </table>

          <h2>Where Bengaluru Homes Need It Most</h2>
          <p>
            West- and south-west-facing rooms get the harshest sun from about 1 pm until sunset. In apartments along Sarjapur Road, Whitefield, Hennur and Thanisandra, the large sliding balcony doors are usually the main problem. In independent houses, it is often the living-room window and the staircase glass. We check which windows take direct sun during the site visit and only recommend film where it makes a real difference.
          </p>

          <h2>Our Installation Process</h2>
          <ol>
            <li><strong>Free site visit:</strong> we measure, check sun direction and place samples on your glass.</li>
            <li><strong>Written quote:</strong> one installed price per sq.ft, no hidden extras.</li>
            <li><strong>Clean installation:</strong> glass is deep-cleaned, film is cut to the edge and squeegeed out. Most homes are done in a day.</li>
            <li><strong>Curing:</strong> small haze or water spots clear in a few days as the film dries.</li>
          </ol>

          <p>
            If heat is your bigger worry, see <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link> or the full range of <Link href="/sun-control-film-for-home-bengaluru">sun control film for homes</Link>. For a detailed comparison, read our guide on <Link href="/blog/uv-film-vs-heat-rejection-film">UV film vs heat rejection film</Link>.
          </p>
        </>
      }
    />
  );
}
