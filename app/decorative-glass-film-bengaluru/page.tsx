import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Decorative Glass Film Installation Bengaluru | FrostedFilms",
  description: "Enhance your interiors with decorative and patterned glass films in Bengaluru. ₹125/sq.ft. Beautiful designs for partitions, doors, and windows.",
  alternates: {
    canonical: "/decorative-glass-film-bengaluru",
  },
};

export default function DecorativeGlassFilmPage() {
  const faqs = [
    {
      question: "What kind of patterns are available?",
      answer: "We offer a wide range of patterns including floral designs, geometric shapes, abstract art, bamboo textures, and stained glass effects.",
    },
    {
      question: "Is it suitable for bathrooms?",
      answer: "Yes, our decorative films are moisture-resistant and commonly used on shower enclosures and bathroom windows to add both privacy and style.",
    },
    {
      question: "What is the cost of decorative film?",
      answer: "Decorative glass films are priced at ₹125 per square foot, including our expert installation service.",
    }
  ];

  return (
    <ServiceLayout
      title="Decorative Patterned Glass Film"
      description="Transform plain glass into stunning architectural features with our wide range of decorative window films."
      price="125"
      slug="decorative-glass-film-bengaluru"
      imagePath="/images/gallery/IMG-20250125-WA0014.jpg"
      imageAlt="Decorative floral glass film installed on a glass partition door"
      faqs={faqs}
      content={
        <>
          <p>
            Why settle for plain, boring glass when you can turn it into a design statement? <strong>Decorative Glass Films</strong> allow you to add texture, color, and intricate patterns to your windows, doors, and partitions at a fraction of the cost of custom etched glass.
          </p>
          <h2>Endless Design Possibilities</h2>
          <ul>
            <li><strong>Geometric & Modern:</strong> Perfect for contemporary offices and sleek apartments.</li>
            <li><strong>Floral & Nature-Inspired:</strong> Add a touch of elegance to residential spaces, living rooms, and pooja rooms.</li>
            <li><strong>Stained Glass Effects:</strong> Achieve the classic look of stained glass without the exorbitant price tag.</li>
            <li><strong>Textured Finishes:</strong> Mimic the look of sandblasted, rice paper, or reeded glass.</li>
          </ul>
          <h2>Ideal Applications</h2>
          <p>
            Decorative films are highly versatile. They are frequently used on conference room walls, glass cabinet doors, shower enclosures, front door sidelights, and anywhere you want to combine aesthetic appeal with a degree of privacy.
          </p>
        </>
      }
    />
  );
}
