import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "3M Window Film in Bangalore | 3M Sun Control & Frosted Film Installation",
  description: "Genuine 3M window film in Bangalore: 3M sun control, heat rejection, frosted, decorative and safety films for homes and offices, supplied and installed by FrostedFilms. Free site visit.",
  alternates: {
    canonical: "/3m-window-film-bengaluru",
  },
});

export default function ThreeMWindowFilmPage() {
  const faqs = [
    {
      question: "Do you install genuine 3M window film?",
      answer: "Yes. We supply and install genuine 3M window films for homes, apartments, offices and commercial buildings across Bengaluru. Ask to see the film roll and its branding during installation.",
    },
    {
      question: "What is the 3M sun control film price in Bangalore?",
      answer: "3M films are priced by range and total area. Our sun control installation starts at ₹105 per sq.ft, and premium 3M ranges cost more. We confirm the exact price in writing after a free site visit.",
    },
    {
      question: "Which 3M films do you install?",
      answer: "3M sun control and heat rejection films, 3M frosted and decorative glass films, and 3M safety and security films. We help you pick the right one for your glass and goal.",
    },
    {
      question: "Is 3M film worth the extra cost?",
      answer: "For large glass areas, offices, or when you want strong heat rejection with a near-clear look, premium 3M films are often worth it. For simple privacy or budget projects, our standard or Garware films may be the better value. We give you both options.",
    },
    {
      question: "Is 3M window film removable?",
      answer: "Yes. It can be removed professionally without damaging the glass.",
    },
  ];

  return (
    <ServiceLayout
      title="3M Window Film in Bengaluru"
      description="Genuine 3M sun control, frosted, decorative and safety window films, supplied and installed by our own team across Bengaluru."
      price="105"
      slug="3m-window-film-bengaluru"
      imagePath="/work/sun-control-film-office-corner-windows-bengaluru.jpg"
      imageAlt="Sun control film on large corner windows of an office floor in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            3M is a global name in window film, chosen for offices, tech parks and premium homes. We supply and install <strong>genuine 3M window film</strong> across Bengaluru, from a single bedroom window to a full office floor.
          </p>

          <h2>3M Films We Install</h2>
          <ul>
            <li><strong>3M sun control and heat rejection film:</strong> cuts heat and glare. Premium ranges keep a light, near-clear look. See <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link>.</li>
            <li><strong>3M frosted and decorative film:</strong> privacy and design for partitions, doors and bathrooms. See <Link href="/glass-partition-frosting-bengaluru">glass partition frosting</Link>.</li>
            <li><strong>3M safety and security film:</strong> holds broken glass together. See <Link href="/safety-security-window-film-bengaluru">safety window film</Link>.</li>
          </ul>

          <h2>Popular With</h2>
          <ul>
            <li>Corporate offices and tech parks in Whitefield, Outer Ring Road, Manyata and Electronic City</li>
            <li>Premium apartments and villas with floor-to-ceiling glass</li>
            <li>Showrooms, clinics and hospitality spaces</li>
          </ul>

          <h2>What You Get With FrostedFilms</h2>
          <p>
            A free site visit with 3M samples on your glass, a written quote, installation by our own team, and after-sales support. Want a lower-cost alternative? Compare with <Link href="/garware-sun-control-film-bengaluru">Garware sun control film</Link>, or see all <Link href="/sun-control-film-bengaluru">sun control film</Link> options.
          </p>
        </>
      }
    />
  );
}
