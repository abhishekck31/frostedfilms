import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Sun Film for Windows in Bangalore | Home & Office | ₹105/sqft Installed",
  description: "Sun film for house and office windows in Bangalore: cuts heat, glare and UV. Black, silver, bronze, blue and clear-view shades. Installed from ₹105/sq.ft with free site visit. Call +91 80883 20993.",
  alternates: { canonical: "/sun-film-for-windows-bengaluru" },
});

export default function SunFilmForWindowsPage() {
  const faqs = [
    {
      question: "What is the price of sun film for windows in Bangalore?",
      answer: "Sun film installed by FrostedFilms starts at ₹105 per sq.ft, including the film, cutting and fitting. Premium nano ceramic and branded Garware or 3M grades cost more. A typical 4×5 ft bedroom window works out to roughly ₹2,100 at the starting rate. You get the exact price in writing after a free site visit.",
    },
    {
      question: "Is sun film the same as sun control film?",
      answer: "Yes. 'Sun film', 'sun control film', 'sun guard film' and 'window tint' all describe the same thing: a thin film fixed to the inside of the glass that reflects or absorbs part of the sun's heat and glare.",
    },
    {
      question: "Which sun film colour is best for a house?",
      answer: "For homes, most people pick silver (reflective) for west-facing rooms that need maximum heat cut and daytime privacy, or a neutral smoke/black shade for a darker, cooler look. If you don't want any mirror effect, a clear-view nano ceramic film is the best choice. We bring all samples to your window.",
    },
    {
      question: "Will sun film make my room dark?",
      answer: "Light and clear-view grades keep rooms bright. Darker shades reduce light more but also cut glare more. We help you pick a shade based on how much daylight the room gets.",
    },
    {
      question: "Can I see outside at night with sun film?",
      answer: "Yes, you can always see out. Note that reflective sun film gives privacy only in daytime. At night, with lights on inside, people outside can see in, so use curtains or blinds at night.",
    },
    {
      question: "How long does sun film last?",
      answer: "Good quality sun film fixed on the inside of the glass lasts 8 to 10 years or more in Bengaluru. Cheap dyed films can turn purple or bubble within 2 to 3 years, which is why we use only branded, colour-stable films.",
    },
  ];

  return (
    <ServiceLayout
      title="Sun Film for Windows in Bengaluru"
      description="Sun film for house, flat and office windows that cuts heat, glare and UV. Silver, black, bronze, blue and clear-view shades, installed by our own team."
      price="105"
      slug="sun-film-for-windows-bengaluru"
      imagePath="/work/sun-control-film-upvc-sliding-door-bengaluru.jpg"
      imageAlt="Dark tinted sun film on a new uPVC sliding balcony door in a Bengaluru home"
      faqs={faqs}
      content={
        <>
          <p>
            If your room heats up like an oven after lunch, the fan just blows hot air, and the AC runs all evening, the sun coming through the glass is the problem. <strong>Sun film for windows</strong> is a thin, tough film fixed to the inside of your existing glass. It reflects and absorbs a large share of the sun&apos;s heat, cuts glare, blocks up to 99% of UV, and gives daytime privacy, all without changing the glass.
          </p>

          <h2>Sun Film Shades We Install</h2>
          <table>
            <thead>
              <tr><th>Shade</th><th>Look from outside</th><th>Heat cut</th><th>Best for</th></tr>
            </thead>
            <tbody>
              <tr><td>Silver (reflective)</td><td>Mirror</td><td>Very high</td><td>West-facing rooms, top floors, daytime privacy</td></tr>
              <tr><td>Black / smoke</td><td>Dark tinted</td><td>High</td><td>Bedrooms, TV rooms, a modern dark look</td></tr>
              <tr><td>Bronze / brown</td><td>Warm tint</td><td>High</td><td>Older homes and wooden frames</td></tr>
              <tr><td>Blue / green</td><td>Coloured tint</td><td>Medium–high</td><td>Offices and shops that want a coloured façade</td></tr>
              <tr><td><Link href="/nano-ceramic-window-film-bengaluru">Clear-view nano ceramic</Link></td><td>Near clear</td><td>High</td><td>Society-restricted flats and premium homes</td></tr>
            </tbody>
          </table>

          <h2>Why Bengaluru Homes Need Sun Film</h2>
          <ul>
            <li><strong>West-facing flats:</strong> from about 1 pm to sunset, sun hits balcony doors and bedroom windows directly. Sun film can drop the glass surface temperature dramatically and make the room usable again.</li>
            <li><strong>Top floors and duplexes:</strong> staircase glass, skylights and upper-floor windows trap heat.</li>
            <li><strong>Lower AC bills:</strong> less heat coming in means the AC works less. Most clients notice the difference in the first week.</li>
            <li><strong>No fading:</strong> sofas, curtains, wooden floors and photos stop fading.</li>
            <li><strong>Glare-free screens:</strong> work from home and TV watching without squinting.</li>
          </ul>

          <h2>Sun Film Price Guide</h2>
          <p>
            Sun film starts at <strong>₹105 per sq.ft installed</strong>. Here is roughly what common windows cost at that rate:
          </p>
          <ul>
            <li>Bathroom or kitchen window (2×3 ft): about ₹630</li>
            <li>Bedroom window (4×5 ft): about ₹2,100</li>
            <li>Balcony sliding door (7×6 ft): about ₹4,400</li>
            <li>Full 2BHK, all sun-facing glass (≈120 sq.ft): about ₹12,600</li>
          </ul>
          <p>
            Branded and premium films such as <Link href="/garware-sun-control-film-bengaluru">Garware</Link>, <Link href="/3m-window-film-bengaluru">3M</Link> and nano ceramic cost more. See our <Link href="/blog/sun-control-film-price-bangalore">sun control film price guide</Link> for a full breakdown.
          </p>

          <h2>How We Install</h2>
          <ol>
            <li><strong>Call or WhatsApp</strong> photos of your windows for a rough estimate.</li>
            <li><strong>Free site visit</strong> anywhere in Bengaluru: we check sun direction, measure, and stick samples on your glass.</li>
            <li><strong>Installation</strong>: glass deep-cleaned, film cut to the edge, bubbles squeegeed out. A typical flat takes a few hours.</li>
            <li><strong>Curing</strong>: slight haze clears in 3–7 days. Don&apos;t clean the film for a week.</li>
          </ol>

          <p>
            Looking for a specific type? See <Link href="/reflective-sun-film-bengaluru">reflective sun film</Link>, <Link href="/black-film-for-windows-bengaluru">black film for windows</Link>, <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link> or <Link href="/sun-control-film-for-home-bengaluru">sun control film for homes</Link>. We install across all of Bengaluru. <Link href="/areas-we-serve">See all areas we serve</Link>.
          </p>
        </>
      }
    />
  );
}
