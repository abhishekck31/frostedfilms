import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Office Glass Film in Bangalore | Frosting, Branding, Sun Control | From ₹100/sqft",
  description: "Complete office glass film in Bangalore: cabin and meeting-room frosting, logo manifestation, sun control, anti-glare and safety film. Fast fit-outs with minimal disruption. Free site visit.",
  alternates: {
    canonical: "/office-glass-film-bengaluru",
    languages: { "en-IN": "/office-glass-film-bengaluru", "kn-IN": "/kn/office-glass-film-bengaluru", "x-default": "/office-glass-film-bengaluru" },
  },
});

export default function OfficeGlassFilmPage() {
  const faqs = [
    {
      question: "What does office glass film cost in Bangalore?",
      answer: "Plain frosted film starts at ₹100 per sq.ft installed, office line/stripe film at ₹115, sun control film at ₹105, safety film at ₹120 and custom logo or printed film at ₹135 per sq.ft. Large offices get project pricing after a site visit.",
    },
    {
      question: "Can you install without disrupting our office?",
      answer: "Yes. Film installation is quiet and dust-free, with no drilling and no glass removal. We work cabin by cabin, and a typical meeting room is done in about an hour. We can plan the schedule around your working hours.",
    },
    {
      question: "Can you put our company logo on the glass?",
      answer: "Yes. We cut logos and text from frosted film, print full-colour branding on clear or frosted film, or combine both. Send your logo file and we prepare a mock-up for approval.",
    },
    {
      question: "Is office glass film allowed in a leased office?",
      answer: "Usually yes, because film is removable without damaging the glass. When your lease ends, we can remove it and leave the glass clean. Check your lease for any façade rules on exterior-facing glass.",
    },
    {
      question: "Do glass partitions need safety markings?",
      answer: "Large clear glass doors and partitions should have visible markings (manifestation) at eye level so people don't walk into them. A frosted band or logo strip handles this and looks good.",
    },
  ];

  return (
    <ServiceLayout
      title="Office Glass Film in Bengaluru"
      description="Everything your office glass needs: cabin and meeting-room frosting, logo manifestation, sun control, anti-glare and safety film, installed with minimal disruption."
      price="100"
      slug="office-glass-film-bengaluru"
      imagePath="/work/frosted-film-logo-office-cabin-bengaluru.jpg"
      imageAlt="Frosted glass cabin with printed company logo and wave graphic in a Bengaluru office"
      faqs={faqs}
      content={
        <>
          <p>
            Open, glass-walled offices look great until you need a private conversation, a client call without people staring in, or a desk by the window without glare. <strong>Office glass film</strong> fixes all of that on your existing glass, with no renovation, no dust and no downtime. We handle everything from a single cabin to full floor fit-outs across Bengaluru&apos;s tech parks and business districts.
          </p>

          <h2>Office Glass Film Solutions</h2>
          <table>
            <thead>
              <tr><th>Problem</th><th>Solution</th><th>From</th></tr>
            </thead>
            <tbody>
              <tr><td>Fishbowl cabins and meeting rooms</td><td><Link href="/office-cabin-frosted-film-bengaluru">Cabin frosted film</Link> &amp; <Link href="/glass-partition-frosting-bengaluru">partition frosting</Link></td><td>₹100–115/sq.ft</td></tr>
              <tr><td>People walking into glass</td><td><Link href="/glass-manifestation-film-bengaluru">Glass manifestation strips</Link></td><td>₹115/sq.ft</td></tr>
              <tr><td>Bland glass, no branding</td><td><Link href="/custom-logo-glass-film-bengaluru">Custom logo film</Link> &amp; <Link href="/digital-printing-glass-film-bengaluru">printed film</Link></td><td>₹135/sq.ft</td></tr>
              <tr><td>Hot desks by the façade</td><td><Link href="/commercial-sun-control-film-bengaluru">Commercial sun control</Link></td><td>₹105/sq.ft</td></tr>
              <tr><td>Glare on monitors</td><td><Link href="/anti-glare-window-film-bengaluru">Anti-glare film</Link></td><td>₹105/sq.ft</td></tr>
              <tr><td>Glass safety and security</td><td><Link href="/safety-security-window-film-bengaluru">Safety &amp; security film</Link></td><td>₹120/sq.ft</td></tr>
              <tr><td>Server rooms and storage</td><td><Link href="/blackout-film-bengaluru">Blackout film</Link></td><td>₹110/sq.ft</td></tr>
            </tbody>
          </table>

          <h2>Popular Office Frosting Designs</h2>
          <ul>
            <li><strong>Frosted band at eye level:</strong> privacy for seated people, light and openness above and below.</li>
            <li><strong>Line / stripe film:</strong> the modern corporate look, with varying density for more or less privacy.</li>
            <li><strong>Gradient frosting:</strong> solid at the bottom, fading to clear. See <Link href="/gradient-frosted-film-bengaluru">gradient frosted film</Link>.</li>
            <li><strong>Logo cut-outs and room names:</strong> branding and wayfinding in one.</li>
            <li><strong>Fluted / reeded glass effect:</strong> the premium interior look without new glass. See <Link href="/3d-decorative-glass-film-bengaluru">3D decorative film</Link>.</li>
          </ul>

          <h2>How an Office Project Runs</h2>
          <ol>
            <li><strong>Site survey:</strong> we measure every pane and note doors, partitions and façade glass.</li>
            <li><strong>Design mock-up:</strong> for logos and patterns, we send a visual for approval.</li>
            <li><strong>Itemised quote:</strong> per-area pricing you can share with your admin or finance team.</li>
            <li><strong>Installation:</strong> scheduled to suit your office, cabin by cabin.</li>
          </ol>

          <p>
            We regularly work in offices around Manyata Tech Park, Outer Ring Road, Whitefield, Electronic City, Koramangala, Indiranagar and the CBD. Read <Link href="/blog/office-privacy-glass-film-signs">5 signs your office needs privacy glass film</Link>.
          </p>
        </>
      }
    />
  );
}
