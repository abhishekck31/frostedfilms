import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Office Cabin Frosted Film Bengaluru | ₹115/sqft — FrostedFilms",
  description: "Professional office cabin frosted film with lines & patterns in Bengaluru. ₹115/sq.ft. Modernize your workspace with elegant glass partitions.",
  alternates: {
    canonical: "/office-cabin-frosted-film-bengaluru",
  },
});

export default function OfficeCabinFilmPage() {
  const faqs = [
    {
      question: "Can we add our company logo to the frosted film?",
      answer: "Absolutely. We can custom-cut the frosted film to include your company logo, taglines, or specific geometric patterns to match your corporate branding.",
    },
    {
      question: "How much does striped/lined frosted film cost?",
      answer: "Office cabin lines and patterned frosted film is priced at ₹115 per square foot, inclusive of professional installation in Bengaluru.",
    },
    {
      question: "Will it disrupt office work during installation?",
      answer: "No, the installation is a quiet, clean, and relatively quick process. We can also schedule installations during weekends or after hours.",
    }
  ];

  return (
    <ServiceLayout
      title="Office Cabin Frosted Film & Lines"
      description="Create a professional, semi-private workspace with striped or patterned frosted films for office cabins and meeting rooms."
      price="115"
      slug="office-cabin-frosted-film-bengaluru"
      imagePath="/work/frosted-line-film-office-cabin-windows-bengaluru.jpg"
      imageAlt="Frosted line film with a solid lower band on office cabin windows in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Modern offices in Bengaluru thrive on open-plan layouts, but meeting rooms, HR cabins, and executive offices still require a degree of privacy. Our <strong>Office Cabin Frosted Films</strong> offer the perfect balance—providing discretion without completely closing off space.
          </p>
          <h2>Popular Office Film Designs</h2>
          <ul>
            <li><strong>Horizontal Lines/Stripes:</strong> The most popular choice for modern tech parks in Bengaluru, offering a sleek, contemporary look.</li>
            <li><strong>Gradient/Fading Frost:</strong> Frosted at the bottom for privacy, gradually fading to clear glass at the top.</li>
            <li><strong>Custom Cut Logos:</strong> Integrate your branding directly into the glass partitions.</li>
          </ul>
          <h2>Benefits for Your Workspace</h2>
          <p>
            Besides looking incredibly professional, these films help reduce distractions for employees working inside cabins, thereby increasing productivity. They also act as a visual indicator, preventing people from accidentally walking into clear glass doors.
          </p>
        </>
      }
    />
  );
}
