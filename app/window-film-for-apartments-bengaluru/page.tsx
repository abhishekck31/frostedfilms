import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Window Film for Apartments in Bangalore | Balcony Privacy & Heat Control",
  description: "Privacy and sun control window film for Bangalore apartments and gated communities — balcony sliding doors, bedrooms, bathrooms and living rooms. Removable and rental-friendly, from ₹100/sqft.",
  alternates: {
    canonical: "/window-film-for-apartments-bengaluru",
  },
});

export default function ApartmentWindowFilmPage() {
  const faqs = [
    {
      question: "Is window film allowed in gated communities?",
      answer: "Film is applied on the inside of your glass, so it usually does not affect the building façade. For strongly mirrored films that are visible from outside, check your association's rules — we can suggest neutral options.",
    },
    {
      question: "I'm renting. Can I still install window film?",
      answer: "Yes. Our films can be removed cleanly without damaging the glass when you move out.",
    },
    {
      question: "Which film is best for a balcony sliding door?",
      answer: "If heat is the problem, heat rejection film. If privacy from the opposite tower is the problem, frosted or reflective film. Many clients frost the lower half and use heat film on the rest.",
    },
    {
      question: "How much does it cost for a 2BHK or 3BHK?",
      answer: "It depends on how many windows you cover. Frosted film is ₹100/sqft and sun control film is ₹105/sqft installed. We give a full written quote after a free visit.",
    },
  ];

  return (
    <ServiceLayout
      title="Window Film for Apartments in Bengaluru"
      description="Privacy and heat control for flats and gated communities — balcony doors, bedrooms and bathrooms — without drilling or changing the façade."
      price="100"
      slug="window-film-for-apartments-bengaluru"
      imagePath="/work/sun-control-film-balcony-sliding-door-bengaluru.jpg"
      imageAlt="Clear-view sun control film on a villa balcony sliding door in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Bengaluru&apos;s apartment towers are built close together, with large sliding balcony doors and floor-to-ceiling windows. That means two common problems: <strong>neighbours can see in</strong>, and <strong>rooms get very hot in the afternoon</strong>. Window film solves both without drilling, curtains or changing your glass.
          </p>

          <h2>Common Apartment Solutions</h2>
          <ul>
            <li><strong>Balcony sliding doors:</strong> <Link href="/heat-rejection-film-bengaluru">heat rejection film</Link> to cut afternoon heat, or <Link href="/reflective-sun-film-bengaluru">reflective film</Link> for daytime privacy.</li>
            <li><strong>Bedrooms facing another tower:</strong> <Link href="/frosted-film-bengaluru">frosted</Link> or <Link href="/decorative-glass-film-bengaluru">decorative film</Link> on the lower panes.</li>
            <li><strong>Bathrooms and utility areas:</strong> <Link href="/bathroom-window-frosted-film-bengaluru">bathroom frosted film</Link>.</li>
            <li><strong>Kids&apos; rooms and home theatres:</strong> <Link href="/blackout-film-bengaluru">blackout film</Link>.</li>
          </ul>

          <h2>Why Residents Choose Film</h2>
          <ul>
            <li>No drilling or wall damage — ideal for rented flats</li>
            <li>Applied inside, so it stays protected and society-friendly</li>
            <li>Done in a few hours, with no mess</li>
          </ul>
        </>
      }
    />
  );
}
