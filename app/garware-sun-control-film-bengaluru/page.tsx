import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Garware Sun Control Film in Bangalore | Supply & Installation — FrostedFilms",
  description: "Genuine Garware sun control film for home and office windows in Bangalore, supplied and installed by FrostedFilms. Heat, glare and UV control in light, dark and reflective shades. Free site visit.",
  alternates: {
    canonical: "/garware-sun-control-film-bengaluru",
  },
});

export default function GarwareSunControlFilmPage() {
  const faqs = [
    {
      question: "Do you install genuine Garware sun control film?",
      answer: "Yes. We supply and install genuine Garware sun control film for homes, apartments, offices and commercial buildings across Bengaluru. Ask to see the film roll and its branding during installation.",
    },
    {
      question: "What is the Garware sun control film price in Bangalore?",
      answer: "Our sun control film installation starts at ₹105 per sq.ft. The exact Garware price depends on the shade and series you choose and the total area, so we confirm it in writing after a free site visit.",
    },
    {
      question: "Which Garware shade should I choose for my home?",
      answer: "For living rooms where you want daylight, a light or neutral shade. For bedrooms and west-facing glass, a darker or reflective shade gives more heat and glare control. We bring samples so you can compare them on your own windows.",
    },
    {
      question: "Garware or 3M — which is better?",
      answer: "Both are reliable brands we install. Garware is an Indian brand with a wide range of shades at practical prices. 3M's premium architectural ranges suit projects that need a near-clear look or the highest performance. We recommend based on your glass, budget and goal.",
    },
    {
      question: "Do you install Garware film on cars?",
      answer: "This page covers building windows. For vehicles, see our car sun control film service.",
    },
  ];

  return (
    <ServiceLayout
      title="Garware Sun Control Film in Bengaluru"
      description="Genuine Garware sun control film for homes and offices, supplied and installed by our own team across Bengaluru."
      price="105"
      slug="garware-sun-control-film-bengaluru"
      imagePath="/work/sun-control-film-office-facade-windows-bengaluru.jpg"
      imageAlt="Tinted sun control film on a long run of office façade windows in Bengaluru at sunset"
      faqs={faqs}
      content={
        <>
          <p>
            Garware is one of India&apos;s best-known window film brands, and it is the name many Bengaluru homeowners ask for first. We supply and install <strong>genuine Garware sun control film</strong> on home, apartment and office glass, with the same careful, bubble-free installation we use on every job.
          </p>

          <h2>Why Choose Garware Sun Control Film</h2>
          <ul>
            <li><strong>Heat control:</strong> keeps sun-facing rooms cooler in Bengaluru&apos;s hot afternoons.</li>
            <li><strong>Glare reduction:</strong> makes TV and laptop screens easier to see.</li>
            <li><strong>UV protection:</strong> helps protect furniture, flooring and curtains from fading.</li>
            <li><strong>Wide range of shades:</strong> light, neutral, dark and reflective options to match how much light and privacy you want.</li>
          </ul>

          <h2>Where We Install Garware Film</h2>
          <ul>
            <li>West and south-facing bedroom and living room windows</li>
            <li>Apartment balcony sliding doors</li>
            <li>Office windows, cabins and glass façades</li>
            <li>Shops and showrooms with large display glass</li>
          </ul>

          <h2>What You Get With FrostedFilms</h2>
          <p>
            A free site visit with Garware samples on your glass, a written per-sq.ft quote, installation by our own team, and a clean finish. Not sure which brand fits? Compare with <Link href="/3m-window-film-bengaluru">3M window film</Link>, or see all <Link href="/sun-control-film-bengaluru">sun control film</Link> options. For a nearly invisible film, look at <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link>.
          </p>
        </>
      }
    />
  );
}
