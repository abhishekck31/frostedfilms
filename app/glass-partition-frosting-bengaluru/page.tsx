import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Glass Partition Frosting in Bangalore | Office Glass Film & Manifestation Strips",
  description: "Office glass partition frosting in Bangalore: full frost, privacy bands, gradients, lines and logo manifestation for cabins and meeting rooms. From ₹100/sqft installed. After-hours installation available.",
  alternates: {
    canonical: "/glass-partition-frosting-bengaluru",
  },
});

export default function GlassPartitionFrostingPage() {
  const faqs = [
    {
      question: "What is glass manifestation and does my office need it?",
      answer: "Manifestation means marking clear glass partitions and doors with a visible band, line or logo so people don't walk into them. It improves safety and is a common requirement in commercial office fit-outs.",
    },
    {
      question: "How much does office partition frosting cost?",
      answer: "Plain frosted bands and full frosting start at ₹100 per sq.ft, line/striped designs are ₹115 per sq.ft and custom logo designs start at ₹135 per sq.ft — all installed.",
    },
    {
      question: "Can you install outside office hours?",
      answer: "Yes. We regularly work evenings and weekends in tech parks so there is no disruption to your team.",
    },
    {
      question: "Can we change the design later?",
      answer: "Yes. The film can be removed cleanly and replaced when you rebrand or rearrange the office.",
    },
    {
      question: "Do you handle large office floors?",
      answer: "Yes. We handle multi-floor fit-outs in Whitefield, Outer Ring Road, Manyata and Electronic City tech parks.",
    },
  ];

  return (
    <ServiceLayout
      title="Glass Partition Frosting for Offices in Bengaluru"
      description="Frosted bands, gradients, lines and logos for office glass partitions — privacy for meetings, safety visibility for glass walls."
      price="100"
      slug="glass-partition-frosting-bengaluru"
      imagePath="/work/frosted-film-office-glass-partitions-bengaluru.jpg"
      imageAlt="Frosted film on frameless glass partitions during an office fit-out in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Glass partitions make offices feel open and bright — until a confidential meeting needs privacy, or someone walks into a door they didn&apos;t see. <strong>Glass partition frosting</strong> gives you control over both.
          </p>

          <h2>Popular Partition Frosting Designs</h2>
          <ul>
            <li><strong>Privacy band:</strong> a frosted band at seated eye level — blocks views while keeping the space open.</li>
            <li><strong>Full frosting:</strong> complete privacy for HR, interview and director cabins.</li>
            <li><strong>Lines and stripes:</strong> the modern tech-park look. See <Link href="/office-cabin-frosted-film-bengaluru">office cabin line film</Link>.</li>
            <li><strong>Gradient:</strong> frosted at the bottom, fading to clear at the top.</li>
            <li><strong>Logo &amp; branding:</strong> your logo cut into the frost. See <Link href="/custom-logo-glass-film-bengaluru">custom logo glass film</Link>.</li>
            <li><strong>Manifestation dots and strips:</strong> safety markings on glass doors and walls.</li>
          </ul>

          <h2>Why Film Instead of Etched Glass?</h2>
          <p>
            Etched or sandblasted glass is expensive, permanent and means replacing panels. Film costs far less, is installed in hours with no downtime, and can be changed whenever your layout or brand changes. Read: <Link href="/blog/office-privacy-glass-film-signs">5 signs your office needs privacy glass film</Link>.
          </p>
        </>
      }
    />
  );
}
