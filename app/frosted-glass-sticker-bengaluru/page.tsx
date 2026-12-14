import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Frosted Glass Stickers in Bangalore | Logo, Name & Door Stickers — FrostedFilms",
  description: "Custom frosted glass stickers in Bangalore — logos, company names, door signs, cabin numbers and safety dots, plotter-cut and installed. From ₹100/sqft. Free design proof.",
  alternates: {
    canonical: "/frosted-glass-sticker-bengaluru",
  },
});

export default function FrostedGlassStickerPage() {
  const faqs = [
    {
      question: "Can you make a frosted sticker of our company logo?",
      answer: "Yes. Send us your logo file (PDF, AI, SVG or a high-resolution PNG) and we will prepare a free design proof before cutting.",
    },
    {
      question: "What is the minimum order?",
      answer: "There is no fixed minimum — we do single office doors as well as full multi-floor projects.",
    },
    {
      question: "How long does a custom frosted sticker take?",
      answer: "Most designs are cut and installed within 2–4 working days after you approve the proof.",
    },
    {
      question: "Are frosted stickers removable?",
      answer: "Yes. They can be removed without damaging the glass.",
    },
  ];

  return (
    <ServiceLayout
      title="Frosted Glass Stickers & Logo Stickers in Bengaluru"
      description="Plotter-cut frosted stickers for logos, names, door signs and safety markings on glass — designed, cut and installed."
      price="100"
      slug="frosted-glass-sticker-bengaluru"
      imagePath="/work/frosted-stripe-film-logo-office-partition-bengaluru.jpg"
      imageAlt="Striped frosted film with printed company logos on office glass partitions in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            &ldquo;Glass sticker&rdquo; is what most people call it — technically it is <strong>plotter-cut frosted vinyl</strong>. It gives the look of etched glass for your logo, cabin names, door signs and safety markings at a fraction of the cost.
          </p>

          <h2>Popular Frosted Sticker Designs</h2>
          <ul>
            <li>Company logos on reception and entrance glass</li>
            <li>Cabin names, meeting-room names and door numbers</li>
            <li>&ldquo;Push / Pull&rdquo;, &ldquo;Entry / Exit&rdquo; and opening hours for shops</li>
            <li>Safety dots and strips on clear glass walls</li>
            <li>Pooja room and home door designs</li>
          </ul>

          <h2>Coloured and Printed Stickers Too</h2>
          <p>
            Need colour? We also do <Link href="/digital-printing-glass-film-bengaluru">digitally printed glass film</Link>, <Link href="/vinyl-sticker-printing-bengaluru">vinyl sticker printing</Link> and full <Link href="/one-way-vision-film-bengaluru">one way vision</Link> shop graphics.
          </p>
        </>
      }
    />
  );
}
