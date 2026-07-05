import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sun Control Window Film Bengaluru — Reduce AC Bills | FrostedFilms",
  description: "Beat the heat with Sun Control & Heat Rejection Films in Bengaluru. ₹105/sq.ft. Reduce AC bills, block UV rays, and cool your home or office.",
  alternates: {
    canonical: "/sun-control-film-bengaluru",
  },
};

export default function SunControlFilmPage() {
  const faqs = [
    {
      question: "How much heat does sun control film actually block?",
      answer: "High-quality sun control films can reject up to 70-80% of solar heat energy, significantly reducing the temperature inside your room.",
    },
    {
      question: "Will it make my room too dark?",
      answer: "Not necessarily. We offer different grades of tint. You can choose a lighter shade that blocks heat without significantly sacrificing visible light.",
    },
    {
      question: "How much does sun control film cost in Bengaluru?",
      answer: "Our sun protection films are priced at ₹105 per square foot, including installation.",
    },
    {
      question: "Does it help reduce electricity bills?",
      answer: "Yes! By blocking solar heat, your AC doesn't have to work as hard, which can lead to noticeable savings on your monthly energy bills.",
    }
  ];

  return (
    <ServiceLayout
      title="Sun Control & Heat Rejection Film"
      description="Keep your interiors cool and comfortable while protecting your furniture from harmful UV rays."
      price="105"
      slug="sun-control-film-bengaluru"
      imagePath="/images/gallery/IMG-20250125-WA0037.jpg"
      imageAlt="Sun control film being installed on a large residential window in Bengaluru to block heat"
      faqs={faqs}
      content={
        <>
          <p>
            Bengaluru summers can turn south or west-facing rooms into ovens. <strong>Sun Control Window Film</strong> is a highly effective, energy-efficient solution to dramatically reduce solar heat gain in your home or office.
          </p>
          <h2>Why You Need Heat Rejection Film</h2>
          <ul>
            <li><strong>Lower AC Bills:</strong> By rejecting up to 80% of solar heat, your air conditioning operates more efficiently, saving you money.</li>
            <li><strong>UV Protection:</strong> Blocks 99% of harmful UV rays, protecting your skin and preventing your furniture, carpets, and artwork from fading.</li>
            <li><strong>Glare Reduction:</strong> Makes watching TV or working on a computer much more comfortable by significantly reducing annoying screen glare.</li>
            <li><strong>Increased Comfort:</strong> Eliminates hot spots near windows, creating a more consistent temperature throughout the room.</li>
          </ul>
          <h2>Better Than Curtains</h2>
          <p>
            While curtains and blinds block light, they still allow heat to enter the room. Sun control films are applied directly to the glass, reflecting the heat <em>before</em> it enters your space, making them a vastly superior thermal insulator.
          </p>
        </>
      }
    />
  );
}
