import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frosted Film Installation Bengaluru | ₹100/sqft — FrostedFilms",
  description: "Get premium frosted glass film installation in Bengaluru for homes and offices. Professional installation, ₹100/sq.ft. Enhance privacy without losing natural light.",
  alternates: {
    canonical: "/frosted-film-bengaluru",
  },
};

export default function FrostedFilmPage() {
  const faqs = [
    {
      question: "How much does frosted film cost in Bengaluru?",
      answer: "Our standard frosted film costs ₹100 per square foot, which includes both the material and professional installation.",
    },
    {
      question: "Can it be removed later?",
      answer: "Yes, our frosted films can be removed without damaging the glass, making them perfect for rented apartments and leased office spaces.",
    },
    {
      question: "Does it block natural light?",
      answer: "No, frosted film provides 100% privacy while still allowing about 90% of natural light to pass through, keeping your space bright.",
    },
    {
      question: "Is there a warranty?",
      answer: "Yes, we provide a standard warranty against bubbling, peeling, and discoloration when installed by our professional team.",
    }
  ];

  return (
    <ServiceLayout
      title="Frosted Glass Film Installation in Bengaluru"
      description="Enhance privacy and aesthetics with our premium frosted glass films. Perfect for bathroom windows, partitions, and balconies."
      price="100"
      slug="frosted-film-bengaluru"
      imagePath="/images/gallery/IMG-20250125-WA0019.jpg"
      imageAlt="Frosted glass film installed on a bathroom window in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Whether you&apos;re looking to add privacy to your home&apos;s bathroom windows or wanting to obscure the view through an office glass partition, our <strong>premium frosted glass film</strong> is the perfect solution for residents in Bengaluru.
          </p>
          <h2>Why Choose Frosted Film?</h2>
          <ul>
            <li><strong>Complete Privacy:</strong> Blocks visibility from both sides, day and night, while still letting in sunlight.</li>
            <li><strong>Cost-Effective:</strong> Much cheaper than replacing clear glass with textured or sandblasted glass.</li>
            <li><strong>UV Protection:</strong> Blocks harmful UV rays that can fade your furniture.</li>
            <li><strong>Shatter Resistance:</strong> Holds broken glass together in case of accidental breakage, adding an extra layer of safety.</li>
          </ul>
          <h2>The Installation Process</h2>
          <p>
            Our team handles everything from precise measurements to flawless, bubble-free installation. The process is quick, clean, and usually completed within a few hours depending on the area. We use only high-quality films that won&apos;t peel or discolor over time.
          </p>
        </>
      }
    />
  );
}
