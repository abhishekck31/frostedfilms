import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Vinyl Sticker Printing Bengaluru | Die Cut & Custom Labels",
  description: "High-quality vinyl sticker printing in Bangalore. We offer die cut vinyl stickers, waterproof labels, transparent, matte, and glossy vinyl stickers for products and packaging.",
  alternates: {
    canonical: "/vinyl-sticker-printing-bengaluru",
  },
});

export default function VinylStickerPrintingPage() {
  const faqs = [
    {
      question: "What types of vinyl sticker printing do you offer?",
      answer: "We offer comprehensive vinyl sticker printing online and in-store, including die cut vinyl stickers, transparent vinyl printing, matte vinyl printing, and glossy vinyl stickers. We also specialize in waterproof vinyl sticker printing for bottles and packaging.",
    },
    {
      question: "Are your stickers waterproof?",
      answer: "Yes, our waterproof vinyl printing is ideal for product label vinyl printing, packaging vinyl printing, and outdoor applications like car vinyl sticker printing.",
    },
    {
      question: "Do you offer custom die cut vinyl stickers?",
      answer: "Absolutely. With our print and cut vinyl services, we provide custom vinyl printing with your logo in any shape or size you need.",
    },
    {
      question: "Can I get a fast turnaround for my sticker order?",
      answer: "Yes, depending on the volume, we offer one day vinyl printing service. Contact our vinyl print shop near me to get a quote and timeline.",
    }
  ];

  return (
    <ServiceLayout
      title="Vinyl Sticker & Label Printing in Bengaluru"
      description="Custom die-cut stickers, waterproof labels, and premium product packaging vinyl printing tailored for your brand."
      price="Contact us"
      slug="vinyl-sticker-printing-bengaluru"
      imagePath="/work/printed-shop-window-graphics-hbr-layout-bengaluru.jpg"
      imageAlt="Full-colour printed window graphics on a bridal makeup studio shopfront in HBR Layout, Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            When it comes to brand identity and product packaging, the details matter. Our <strong>vinyl sticker printing Bangalore</strong> services provide you with crisp, vibrant, and durable stickers and labels for any application.
          </p>

          <h2>Premium Custom Vinyl Sticker Solutions</h2>
          <p>
            We are the top choice for <strong>vinyl label printing services</strong>. Whether you need <strong>custom vinyl printing with logo</strong> for your startup or bulk orders for enterprise products, we deliver:
          </p>
          <ul>
            <li><strong>Precision Cuts:</strong> Our <strong>die cut vinyl stickers</strong> and <strong>vinyl decal printing</strong> match your exact design specifications.</li>
            <li><strong>Versatile Finishes:</strong> Choose from understated <strong>matte vinyl printing</strong>, eye-catching <strong>glossy vinyl stickers</strong>, or elegant <strong>transparent vinyl printing</strong>.</li>
            <li><strong>Durability:</strong> Utilizing <strong>waterproof vinyl sticker printing for bottles</strong>, our labels resist moisture and fading. Perfect for <strong>product label vinyl printing</strong> and <strong>packaging vinyl printing</strong>.</li>
            <li><strong>Automotive & Branding:</strong> We excel in <strong>car vinyl sticker printing</strong> and specialized <strong>vinyl printing for car branding</strong>.</li>
          </ul>

          <h2>Why Choose Us?</h2>
          <p>
            As a leading <strong>vinyl print shop near me</strong>, we combine state-of-the-art <strong>UV vinyl printing services</strong> with fast turnaround times, including <strong>one day vinyl printing service</strong> for urgent requirements. We provide a complete <strong>custom vinyl printing solution</strong> from design to the final peel-and-stick product.
          </p>
        </>
      }
    />
  );
}
