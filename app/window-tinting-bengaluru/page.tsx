import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Window Tinting in Bangalore for Homes & Offices | ₹105/sqft — FrostedFilms",
  description: "Residential and commercial window tinting in Bangalore. Cut heat, glare and UV with professionally installed tint film from ₹105/sqft. Light, dark, reflective and clear tints. Free site visit.",
  alternates: {
    canonical: "/window-tinting-bengaluru",
  },
});

export default function WindowTintingPage() {
  const faqs = [
    {
      question: "How much does window tinting cost for a house in Bangalore?",
      answer: "Our home window tinting is ₹105 per sq.ft including film and installation. A standard 4ft × 5ft window (20 sq.ft) costs about ₹2,100.",
    },
    {
      question: "Will tinting make my room dark?",
      answer: "Only if you choose a dark shade. We have light and near-clear tints that block heat and UV while keeping rooms bright, as well as darker shades for maximum privacy and glare control.",
    },
    {
      question: "Is window tinting allowed on homes and offices?",
      answer: "Yes. The tint darkness restrictions in India apply to vehicles, not buildings. You can choose any shade for your home or office windows.",
    },
    {
      question: "Can tinting be done on sliding windows and balcony doors?",
      answer: "Yes. Sliding windows, French doors, balcony doors and fixed panes can all be tinted. We apply the film on the inside surface so it is protected from weather.",
    },
    {
      question: "How long does window tint last?",
      answer: "Quality tint film applied indoors typically lasts many years without peeling or bubbling. Clean it with a soft cloth and mild soapy water.",
    },
  ];

  return (
    <ServiceLayout
      title="Home & Office Window Tinting in Bengaluru"
      description="Professional window tinting for Bengaluru homes and offices — cooler rooms, less glare and UV protection without curtains."
      price="105"
      slug="window-tinting-bengaluru"
      imagePath="/work/sun-control-film-upvc-sliding-door-bengaluru.jpg"
      imageAlt="Dark tinted sun film on a new uPVC sliding balcony door in a Bengaluru home"
      faqs={faqs}
      content={
        <>
          <p>
            Search for &ldquo;window tinting in Bangalore&rdquo; and you mostly find car tinting shops. We specialise in <strong>architectural window tinting</strong> — films designed for home and office glass, applied by installers who work on buildings every day.
          </p>

          <h2>What Window Tinting Does</h2>
          <ul>
            <li><strong>Reduces heat:</strong> rooms facing west or south stay noticeably cooler in the afternoon.</li>
            <li><strong>Cuts glare:</strong> TV and laptop screens become comfortable to use in daylight.</li>
            <li><strong>Blocks up to 99% of UV:</strong> protects sofas, flooring, curtains and artwork from fading.</li>
            <li><strong>Adds privacy:</strong> darker and reflective tints make it hard to see in during the day.</li>
          </ul>

          <h2>Tint Shades We Offer</h2>
          <table>
            <thead><tr><th>Shade</th><th>Look</th><th>Best for</th></tr></thead>
            <tbody>
              <tr><td>Clear / light</td><td>Almost invisible</td><td>Living rooms where you want full daylight — see <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link></td></tr>
              <tr><td>Neutral / smoke</td><td>Soft grey tint</td><td>Bedrooms and home offices</td></tr>
              <tr><td>Reflective silver</td><td>Mirror outside</td><td>High-sun rooms, daytime privacy — see <Link href="/reflective-sun-film-bengaluru">reflective film</Link></td></tr>
              <tr><td>Dark / black</td><td>Strong tint</td><td>Media rooms, maximum glare control</td></tr>
            </tbody>
          </table>

          <h2>Office &amp; Commercial Tinting</h2>
          <p>
            For offices and showrooms with large glass façades, we offer <Link href="/commercial-sun-control-film-bengaluru">commercial sun control film</Link> installed after hours or on weekends so work is never disturbed. For vehicles, see our <Link href="/car-sun-control-film-bengaluru">car sun control film</Link> service.
          </p>
        </>
      }
    />
  );
}
