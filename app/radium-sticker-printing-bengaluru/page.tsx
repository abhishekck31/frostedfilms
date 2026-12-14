import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Radium Sticker Printing in Bangalore | Reflective Stickers, Radium Logos for Bikes & Cars",
  description: "Radium (reflective) sticker printing and cutting in Bangalore: radium logos for bikes and cars, reflective safety signs, number plates graphics, shop and gate signage. Custom designs, fast turnaround.",
  alternates: { canonical: "/radium-sticker-printing-bengaluru" },
});

export default function RadiumStickerPage() {
  const faqs = [
    {
      question: "What is a radium sticker?",
      answer: "In India, \"radium sticker\" usually means reflective vinyl. It shines brightly when headlights or torchlight hit it, so it is highly visible at night. Some stickers are also glow-in-the-dark, which glow faintly after absorbing light.",
    },
    {
      question: "Do you make radium logos for bikes and cars?",
      answer: "Yes. We cut custom radium names, logos, stripes and designs for bikes, scooters, cars, autos and commercial vehicles. Share your design or idea and we prepare it.",
    },
    {
      question: "What is the radium sticker price in Bangalore?",
      answer: "Small radium logos and names for vehicles are priced per piece based on size and design. Larger reflective signs and safety markings are priced per sq.ft. WhatsApp your design and size for a quick quote.",
    },
    {
      question: "Are radium stickers allowed on number plates?",
      answer: "Number plates must follow the official high-security registration plate rules, so we do not alter number plates. We make reflective graphics for the vehicle body, helmets and accessories.",
    },
    {
      question: "How long do radium stickers last outdoors?",
      answer: "Quality reflective vinyl lasts several years outdoors in Bengaluru weather. Cheaper grades fade and lose reflectivity faster, so we use durable reflective material.",
    },
  ];

  return (
    <ServiceLayout
      title="Radium Sticker Printing in Bengaluru"
      description="Reflective radium stickers, logos and signs for bikes, cars, gates, apartments, shops and safety markings, cut and printed in our HBR Layout workshop."
      price="40"
      slug="radium-sticker-printing-bengaluru"
      imagePath="/work/printed-vinyl-wall-graphics-office-bengaluru.jpg"
      imageAlt="Large printed vinyl wall graphic with a sports theme in a Bengaluru office"
      faqs={faqs}
      content={
        <>
          <p>
            <strong>Radium stickers</strong>, made from reflective vinyl, light up when headlights or torchlight hit them. That makes them perfect for bikes and cars, apartment gates, parking signs and anything that needs to be seen at night. We cut and print custom radium designs at our HBR Layout workshop, from a single bike name to signage for an entire apartment complex.
          </p>

          <h2>What We Make</h2>
          <h3>Vehicles</h3>
          <ul>
            <li>Radium names, logos and slogans for bikes and scooters</li>
            <li>Car body stripes and custom graphics</li>
            <li>Helmet reflective stickers for night safety</li>
            <li>Company names and phone numbers on delivery bikes, vans and trucks</li>
            <li>Auto-rickshaw and taxi graphics</li>
          </ul>
          <h3>Buildings and safety</h3>
          <ul>
            <li>Apartment and house name boards and gate numbers</li>
            <li>Parking signs, slot numbers and &ldquo;No Parking&rdquo; markings</li>
            <li>Speed-breaker, pillar and ramp reflective markings</li>
            <li>Exit, fire-extinguisher and emergency signs</li>
            <li>Height and hazard markings for basements and loading bays</li>
          </ul>
          <h3>Shops and businesses</h3>
          <ul>
            <li>Shop name letters that stay visible at night</li>
            <li>Reflective lettering for shutters and boards</li>
          </ul>

          <h2>Radium vs Regular Vinyl</h2>
          <table>
            <thead>
              <tr><th></th><th>Radium / reflective vinyl</th><th>Regular vinyl</th></tr>
            </thead>
            <tbody>
              <tr><td>Night visibility</td><td>Shines under headlights</td><td>Barely visible</td></tr>
              <tr><td>Daytime look</td><td>Bright, slightly metallic</td><td>Matte or gloss</td></tr>
              <tr><td>Best for</td><td>Vehicles, safety, gates, parking</td><td>Indoor decor, labels, packaging</td></tr>
              <tr><td>Cost</td><td>Higher</td><td>Lower</td></tr>
            </tbody>
          </table>

          <h2>How to Order</h2>
          <ol>
            <li>WhatsApp your design, logo or the text you want, with the size and colour.</li>
            <li>We send a preview and price.</li>
            <li>Collect from our HBR Layout workshop, or we install on site for larger jobs.</li>
          </ol>

          <p>
            Need regular stickers? See <Link href="/vinyl-sticker-printing-bengaluru">vinyl sticker printing</Link>. Need car window tint? See <Link href="/car-sun-control-film-bengaluru">car sun control film</Link>. For shopfronts, see <Link href="/shop-window-graphics-bengaluru">shop window graphics</Link>.
          </p>
        </>
      }
    />
  );
}
