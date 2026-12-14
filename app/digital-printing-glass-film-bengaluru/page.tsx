import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Digital Printing on Glass Film Bengaluru | FrostedFilms",
  description: "Custom digital printing on frosted and clear glass films in Bengaluru. ₹135/sq.ft. Perfect for corporate branding, logos, and custom graphics.",
  alternates: {
    canonical: "/digital-printing-glass-film-bengaluru",
  },
});

export default function DigitalPrintingFilmPage() {
  const faqs = [
    {
      question: "Can you print any design?",
      answer: "Yes! As long as you can provide a high-resolution image or vector file (like a PDF or AI file), we can print it onto the film.",
    },
    {
      question: "Does the color fade over time?",
      answer: "We use high-quality, UV-resistant inks specifically designed for window films, ensuring that your graphics remain vibrant for years without significant fading.",
    },
    {
      question: "How much does custom printed film cost?",
      answer: "Digital printing on glass film is a premium service priced at ₹135 per square foot, which includes both the custom printing and the professional installation.",
    }
  ];

  return (
    <ServiceLayout
      title="Custom Digital Printing on Glass Film"
      description="Turn your glass partitions into a branding canvas with vibrant, high-resolution custom graphics, logos, and designs."
      price="135"
      slug="digital-printing-glass-film-bengaluru"
      imagePath="/work/printed-shop-window-graphics-hbr-layout-bengaluru.jpg"
      imageAlt="Full-colour printed window graphics on a bridal makeup studio shopfront in HBR Layout, Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Make your workspace truly yours. With our <strong>Digital Printing on Glass Film</strong> services in Bengaluru, you aren&apos;t limited to standard patterns. We can print any high-resolution graphic, photograph, or company logo directly onto window film.
          </p>
          <h2>Corporate Branding at its Best</h2>
          <ul>
            <li><strong>Company Logos:</strong> Display your logo prominently on entrance doors, reception backdrops, and boardroom partitions.</li>
            <li><strong>Vision & Mission Statements:</strong> Create inspiring environments by printing core values creatively on office glass walls.</li>
            <li><strong>Custom Artwork:</strong> Bring a unique vibe to restaurants, retail stores, or creative agencies with bespoke imagery.</li>
            <li><strong>Wayfinding & Signage:</strong> Elegant directional signage printed directly onto glass surfaces.</li>
          </ul>
          <h2>The Process</h2>
          <p>
            You provide the high-resolution artwork (or we can assist with basic formatting), and we use advanced wide-format printers to transfer the design onto either clear, frosted, or optically clear film. Our expert team then installs it flawlessly on your premises.
          </p>
        </>
      }
    />
  );
}
