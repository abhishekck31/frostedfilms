import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "One Way Vision Film Bengaluru | Daytime Privacy — FrostedFilms",
  description: "Get one-way vision reflective glass film installed in Bengaluru for daytime privacy and heat control. ₹130/sq.ft. See out, but others can't see in.",
  alternates: {
    canonical: "/one-way-vision-film-bengaluru",
  },
});

export default function OneWayVisionFilmPage() {
  const faqs = [
    {
      question: "How does one way vision film work?",
      answer: "It works on a light imbalance principle. During the day, the outside is much brighter than the inside, causing the exterior of the film to act like a mirror, while you can still see through from the darker inside.",
    },
    {
      question: "Does it provide privacy at night?",
      answer: "No. At night, when your interior lights are on and it's dark outside, the effect reverses. People outside will be able to see in. You will need curtains or blinds for nighttime privacy.",
    },
    {
      question: "How much does one way vision film cost?",
      answer: "Our premium one way reflective film is priced at ₹130 per square foot, which includes professional installation in Bengaluru.",
    }
  ];

  return (
    <ServiceLayout
      title="One Way Vision Reflective Film"
      description="Enjoy clear views of the outside while preventing outsiders from looking into your home or office during the day."
      price="130"
      slug="one-way-vision-film-bengaluru"
      imagePath="/work/printed-shop-window-graphics-hbr-layout-bengaluru.jpg"
      imageAlt="Full-colour printed window graphics on a bridal makeup studio shopfront in HBR Layout, Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            If you live on a ground floor apartment, or your office windows face a busy street in Bengaluru, you want to be able to enjoy the view without putting your life on display. <strong>One Way Vision (Reflective) Film</strong> is the ideal solution.
          </p>
          <h2>Key Benefits</h2>
          <ul>
            <li><strong>Daytime Privacy:</strong> Acts as a mirror from the outside during daylight hours, completely blocking the view into your space.</li>
            <li><strong>Unobstructed Views:</strong> Unlike frosted film which blocks vision entirely, one-way film allows you to see outside clearly.</li>
            <li><strong>High Heat Rejection:</strong> The reflective surface is excellent at bouncing away solar heat, keeping your interiors significantly cooler.</li>
            <li><strong>Sleek Exterior Look:</strong> Gives building exteriors a uniform, modern, and highly professional mirrored appearance.</li>
          </ul>
          <h2>Important Consideration for Nighttime</h2>
          <p>
            It is crucial to note that one-way vision film depends on lighting. At night, when lights are on inside your room, the mirror effect reverses. You will still need curtains, blinds, or drapes for privacy during the evening.
          </p>
        </>
      }
    />
  );
}
