import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Glass Manifestation Film in Bangalore | Safety Strips & Dots for Glass Doors and Partitions",
  description: "Glass manifestation strips, dots and logo bands in Bangalore for office glass doors, partitions and shopfronts. Stop people walking into glass and meet fit-out safety requirements. From ₹115/sq.ft.",
  alternates: { canonical: "/glass-manifestation-film-bengaluru" },
});

export default function GlassManifestationPage() {
  const faqs = [
    {
      question: "What is glass manifestation?",
      answer: "Manifestation means visible markings on clear glass doors and walls, such as frosted strips, dots, logos or patterns, so people can see the glass and do not walk into it.",
    },
    {
      question: "At what height should manifestation be placed?",
      answer: "Common practice in office fit-outs is two bands: one at about 850 mm to 1000 mm from the floor, and another at about 1400 mm to 1600 mm. This makes the glass visible to both adults and children, and to wheelchair users. We follow your fit-out consultant's drawings where provided.",
    },
    {
      question: "Is manifestation required in offices?",
      answer: "Many corporate fit-out standards, landlords and building safety audits in Bengaluru tech parks ask for manifestation on full-height glass. Even where not mandatory, it prevents injuries and is a good idea.",
    },
    {
      question: "Can manifestation include our logo?",
      answer: "Yes. Branded manifestation using your logo, name or a pattern is very common. It does the safety job and reinforces your brand.",
    },
    {
      question: "What does manifestation film cost in Bangalore?",
      answer: "Manifestation film starts at ₹115 per sq.ft installed. Simple strips use little film, so most doors cost only a few hundred rupees each. Large office floors get project pricing.",
    },
  ];

  return (
    <ServiceLayout
      title="Glass Manifestation Film in Bengaluru"
      description="Safety strips, dots, patterns and branded bands for glass doors, partitions and shopfronts in offices, malls, clinics and homes."
      price="115"
      slug="glass-manifestation-film-bengaluru"
      imagePath="/work/frosted-stripe-film-logo-office-partition-bengaluru.jpg"
      imageAlt="Striped frosted film with printed company logos on office glass partitions in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Frameless glass doors and full-height glass partitions look great until someone walks straight into them. It happens more often than people think, especially in busy offices, clinics and malls. <strong>Glass manifestation</strong> adds visible markings at the right heights so everyone sees the glass, while keeping the space open and on-brand.
          </p>

          <h2>Manifestation Designs</h2>
          <ul>
            <li><strong>Frosted strips:</strong> clean horizontal bands, the most common corporate choice.</li>
            <li><strong>Dot patterns:</strong> rows of frosted circles or squares, modern and subtle.</li>
            <li><strong>Logo manifestation:</strong> your logo repeated along the band. See <Link href="/custom-logo-glass-film-bengaluru">custom logo glass film</Link>.</li>
            <li><strong>Text and taglines:</strong> company values or room names cut in frosted vinyl.</li>
            <li><strong>Colour bands:</strong> brand-coloured strips. See <Link href="/coloured-glass-film-bengaluru">coloured glass film</Link>.</li>
            <li><strong>Printed patterns:</strong> full-colour designs for creative offices. See <Link href="/digital-printing-glass-film-bengaluru">digital printing on glass</Link>.</li>
          </ul>

          <h2>Recommended Placement</h2>
          <table>
            <thead>
              <tr><th>Band</th><th>Typical height from floor</th><th>Purpose</th></tr>
            </thead>
            <tbody>
              <tr><td>Lower band</td><td>850–1000 mm</td><td>Visible to children, seated and wheelchair users</td></tr>
              <tr><td>Upper band</td><td>1400–1600 mm</td><td>At adult eye level</td></tr>
              <tr><td>Band depth</td><td>50–150 mm typical</td><td>Large enough to be noticed from a distance</td></tr>
            </tbody>
          </table>
          <p className="text-sm">
            These are commonly used guidelines. If your landlord, tech park or fit-out consultant has specific drawings, we follow those.
          </p>

          <h2>Who Needs Manifestation</h2>
          <ul>
            <li>Offices and tech parks with glass meeting rooms and cabins</li>
            <li>Co-working spaces with glass partitions</li>
            <li>Hospitals and clinics with glass entrances. See <Link href="/glass-film-for-hospitals-clinics-bengaluru">glass film for hospitals and clinics</Link></li>
            <li>Schools and play schools. See <Link href="/glass-film-for-schools-bengaluru">glass film for schools</Link></li>
            <li>Showrooms, malls and restaurants with frameless glass fronts</li>
            <li>Homes with glass sliding doors, especially with children or elderly family members</li>
          </ul>

          <h2>Fast, After-Hours Installation</h2>
          <p>
            Manifestation is quick: a typical office floor is finished in an evening or a weekend. We measure every door, mark band heights with a laser level, and keep lines perfectly aligned across adjoining panels. Pair it with <Link href="/gradient-frosted-film-bengaluru">gradient film</Link> or <Link href="/office-cabin-frosted-film-bengaluru">office cabin film</Link> where cabins also need privacy.
          </p>
          <p>
            Read our <Link href="/blog/glass-door-safety-stickers-guide">glass door safety stickers guide</Link> for more on heights, designs and costs.
          </p>
        </>
      }
    />
  );
}
