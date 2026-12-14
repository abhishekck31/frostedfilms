import ServiceLayout from "@/components/layout/ServiceLayout";
import Link from "next/link";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Sun Control Film in Bengaluru — from ₹105/sq.ft Installed",
  description: "Sun control and heat rejection film for hot west-facing rooms, balconies and office glass in Bengaluru. Reflective, neutral and nano ceramic grades, Garware & 3M. Free site visit: +91 80883 20993.",
  alternates: {
    canonical: "/sun-control-film-bengaluru",
    languages: { "en-IN": "/sun-control-film-bengaluru", "kn-IN": "/kn/sun-control-film-bengaluru", "x-default": "/sun-control-film-bengaluru" },
  },
});

export default function SunControlFilmPage() {
  const faqs = [
    {
      question: "What is the price of sun control film in Bengaluru?",
      answer: "Sun control film starts at ₹105 per sq.ft including installation. Reflective and standard heat rejection grades are at this price; premium nano ceramic grades are quoted after a site visit. A typical 6 ft × 4 ft balcony door is about 24 sq.ft.",
    },
    {
      question: "How much heat does sun control film block?",
      answer: "It depends on the grade, the glass and which direction the window faces. Darker reflective films reject the most heat; clear and ceramic films reject less but keep the view and daylight. On the site visit we show the grades side by side on your glass so you can see the difference before choosing.",
    },
    {
      question: "Will the room become dark?",
      answer: "You choose. Light and neutral grades keep the room bright; reflective silver and darker grades cut more heat and glare but make the room dimmer. Nano ceramic film is the option when you want heat reduction with almost no change in look.",
    },
    {
      question: "Can people see inside after reflective film is fitted?",
      answer: "In the daytime, reflective film looks like a mirror from outside, so people can't see in. At night, with lights on inside, they can. Use curtains at night, or pair it with frosted film on bathroom glass.",
    },
    {
      question: "How long does sun control film last?",
      answer: "A good-quality film lasts 8–10 years or more on Bengaluru windows. Cheap dyed films fade and can turn purple within a couple of years, which is why very low quotes are rarely a saving.",
    },
    {
      question: "Does it also block UV rays?",
      answer: "Yes. Sun control films block most UV, which is what fades sofas, curtains, wooden floors and artwork near windows.",
    },
    {
      question: "Do you install on office buildings and shopfronts?",
      answer: "Yes. We do façade windows, glass cabins, showrooms and factories, working weekends or after hours where needed. See our commercial sun control film page for details.",
    },
  ];

  return (
    <ServiceLayout
      title="Sun Control & Heat Rejection Film in Bengaluru"
      description="Cut heat and glare from hot windows and balcony doors. Reflective, neutral and nano ceramic grades for homes and offices, from ₹105/sq.ft installed."
      price="105"
      slug="sun-control-film-bengaluru"
      imagePath="/work/sun-control-film-office-facade-windows-bengaluru.jpg"
      imageAlt="Tinted sun control film on a long run of office façade windows in Bengaluru at sunset"
      faqs={faqs}
      content={
        <>
          <p>
            West- and south-facing rooms in Bengaluru heat up badly in the afternoon, especially in high-rise flats with big
            glass sliding doors. Sun control film is a thin film applied to the inside of the glass that rejects part of the
            sun&apos;s heat and glare before it gets into the room. The room stays usable, the AC works less hard, and your
            furniture stops fading.
          </p>

          <h2>Which film is right for your window?</h2>
          <div className="not-prose my-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="border-b border-gray-200 text-charcoal">
                  <th className="py-3 pr-4 font-semibold">Film</th>
                  <th className="py-3 pr-4 font-semibold">Best for</th>
                  <th className="py-3 font-semibold">Trade-off</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4">
                    <Link className="text-mint-dark hover:underline" href="/reflective-sun-film-bengaluru">Reflective (silver)</Link>
                  </td>
                  <td className="py-3 pr-4">Hottest west-facing glass, daytime privacy</td>
                  <td className="py-3">Mirror look outside, room gets dimmer</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4">
                    <Link className="text-mint-dark hover:underline" href="/heat-rejection-film-bengaluru">Neutral / smoke</Link>
                  </td>
                  <td className="py-3 pr-4">Bedrooms and living rooms, softer look</td>
                  <td className="py-3">Less heat cut than reflective</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4">
                    <Link className="text-mint-dark hover:underline" href="/nano-ceramic-window-film-bengaluru">Nano ceramic</Link>
                  </td>
                  <td className="py-3 pr-4">Keeping the view and daylight, premium homes and offices</td>
                  <td className="py-3">Costs more</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            We install branded films, including <Link href="/garware-sun-control-film-bengaluru">Garware</Link> and{" "}
            <Link href="/3m-window-film-bengaluru">3M</Link>, and tell you on the quote exactly which film and grade you are
            getting. Still deciding? Read <Link href="/blog/nano-ceramic-vs-reflective-film">nano ceramic vs reflective
            film</Link>.
          </p>

          <h2>Where it makes the biggest difference</h2>
          <ul>
            <li>
              <strong>West-facing living rooms and bedrooms</strong> that are unusable after 2 pm. See{" "}
              <Link href="/blog/west-facing-window-heat-solutions">west-facing window heat solutions</Link>.
            </li>
            <li>
              <strong>Balcony sliding doors</strong> in apartments, the largest glass area in most flats.
            </li>
            <li>
              <strong>Home offices</strong> where screen glare is the real problem. See{" "}
              <Link href="/anti-glare-window-film-bengaluru">anti-glare film</Link>.
            </li>
            <li>
              <strong>Skylights and glass roofs</strong> over staircases and courtyards.
            </li>
            <li>
              <strong>Office façades, showrooms and factories</strong>: see{" "}
              <Link href="/commercial-sun-control-film-bengaluru">commercial sun control film</Link>.
            </li>
          </ul>

          <h2>Film vs curtains and blinds</h2>
          <p>
            Curtains stop the light, but the glass has already let the heat in, so the air behind the curtain still warms the
            room. Film rejects part of the heat at the glass itself, and you keep the view and the daylight. Many homes use both:
            film for the afternoon heat, curtains for night-time privacy. More in{" "}
            <Link href="/blog/sun-control-film-vs-curtains">sun control film vs curtains</Link>.
          </p>

          <h2>Price and what&apos;s included</h2>
          <p>
            From <strong>₹105 per sq.ft</strong>, including the film, cleaning the glass and installation. Premium nano ceramic
            grades are quoted after a site visit. You get a written quote naming the film brand and grade, so you can compare it
            fairly with other quotes. See the full{" "}
            <Link href="/blog/sun-control-film-price-bangalore">sun control film price guide</Link>.
          </p>
        </>
      }
    />
  );
}
