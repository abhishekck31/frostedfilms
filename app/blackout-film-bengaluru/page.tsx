import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Blackout Window Film Bengaluru | 100% Light Blocking | FrostedFilms",
  description: "Get total darkness with blackout window film installation in Bengaluru. ₹110/sq.ft. Perfect for bedrooms, home theaters, and dark rooms.",
  alternates: {
    canonical: "/blackout-film-bengaluru",
  },
});

export default function BlackoutFilmPage() {
  const faqs = [
    {
      question: "Does it block 100% of light?",
      answer: "Yes, our high-quality blackout films are completely opaque and block 100% of visible light from passing through the glass.",
    },
    {
      question: "What color is the film?",
      answer: "The standard blackout film is solid black on both sides. We also offer 'whiteout' film which blocks light but provides a clean, white appearance.",
    },
    {
      question: "Can it be removed?",
      answer: "Yes, like all our architectural films, blackout film can be professionally removed if you move out or decide to change the room's purpose.",
    }
  ];

  return (
    <ServiceLayout
      title="100% Blackout Window Film"
      description="Achieve total darkness and complete privacy. The ultimate solution for shift workers, home theaters, and photography studios."
      price="110"
      slug="blackout-film-bengaluru"
      imagePath="/work/sun-control-film-office-facade-windows-bengaluru.jpg"
      imageAlt="Tinted sun control film on a long run of office façade windows in Bengaluru at sunset"
      faqs={faqs}
      content={
        <>
          <p>
            Sometimes, curtains and blinds just aren&apos;t enough to block out the harsh Bengaluru sun or bright streetlights. When you need absolute darkness, our <strong>Blackout Window Film</strong> is the guaranteed solution.
          </p>
          <h2>Who Needs Blackout Film?</h2>
          <ul>
            <li><strong>Shift Workers & Doctors:</strong> Create a pitch-black sleeping environment during daytime hours for better rest.</li>
            <li><strong>Home Theaters & Media Rooms:</strong> Eliminate all screen glare and light bleed for the perfect cinematic experience.</li>
            <li><strong>Photography Studios & Darkrooms:</strong> Gain absolute control over your lighting environment.</li>
            <li><strong>Maximum Privacy:</strong> Prevents anyone from seeing in, and completely hides clutter or storage areas behind glass doors.</li>
          </ul>
          <h2>Total Light Control</h2>
          <p>
            Applied directly to the interior surface of your windows, blackout film creates a solid, opaque barrier. Priced at ₹110 per square foot (with installation), it is a highly effective, permanent-yet-removable solution for complete light control.
          </p>
        </>
      }
    />
  );
}
