import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Safety & Security Window Film in Bangalore | Shatter-Resistant & Anti-Graffiti Film",
  description: "Safety and security window film in Bangalore that holds broken glass together, plus anti-graffiti film for shops and lifts. From ₹120/sqft installed. Homes, schools, offices and showrooms.",
  alternates: {
    canonical: "/safety-security-window-film-bengaluru",
  },
});

export default function SafetySecurityFilmPage() {
  const faqs = [
    {
      question: "What does safety window film do?",
      answer: "Safety film is a thick, strong film that holds glass fragments together if the glass breaks, reducing the risk of injury from flying or falling shards.",
    },
    {
      question: "How much does safety film cost?",
      answer: "Anti-graffiti and safety film starts at ₹120 per sq.ft and heavier blast-retention film starts at ₹150 per sq.ft, including installation.",
    },
    {
      question: "Where is safety film used?",
      answer: "Glass doors, low-level glass near children, school and hospital glass, showrooms, staircases, glass railings and offices.",
    },
    {
      question: "What is anti-graffiti film?",
      answer: "A clear sacrificial film that protects glass and mirrors in shops, lifts and washrooms from scratches, etching and markers. When it gets damaged, the film is replaced instead of the glass.",
    },
  ];

  return (
    <ServiceLayout
      title="Safety & Security Window Film in Bengaluru"
      description="Shatter-resistant safety film and anti-graffiti film that make existing glass safer and protect it from damage."
      price="120"
      slug="safety-security-window-film-bengaluru"
      imagePath="/work/sun-control-film-upvc-sliding-door-bengaluru.jpg"
      imageAlt="Dark tinted sun film on a new uPVC sliding balcony door in a Bengaluru home"
      faqs={faqs}
      content={
        <>
          <p>
            Ordinary glass breaks into sharp, dangerous pieces. <strong>Safety and security window film</strong> bonds to the glass so that if it breaks, the fragments stay held together on the film.
          </p>

          <h2>Films We Offer</h2>
          <ul>
            <li><strong>Safety film</strong> — clear film that holds broken glass together. From ₹120/sqft.</li>
            <li><strong>Blast retention film</strong> — heavier gauge for higher-risk glass. From ₹150/sqft.</li>
            <li><strong>Anti-graffiti film</strong> — protects shop windows, lift mirrors and washroom glass from scratching and vandalism. From ₹120/sqft.</li>
          </ul>

          <h2>Who It&apos;s For</h2>
          <ul>
            <li>Homes with children and large low-level glass</li>
            <li>Schools, hospitals and clinics</li>
            <li>Showrooms, jewellery stores and banks</li>
            <li>Offices, glass staircases and railings</li>
          </ul>
          <p>
            Safety film can be combined with heat control — ask about pairing it with <Link href="/sun-control-film-bengaluru">sun control film</Link> on exterior glass.
          </p>
        </>
      }
    />
  );
}
