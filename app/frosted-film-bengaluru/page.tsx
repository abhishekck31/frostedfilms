import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Frosted Film in Bengaluru — ₹100/sq.ft Installed | Free Site Visit",
  description: "Frosted glass film for bathroom windows, office cabins, glass doors and balconies across Bengaluru. ₹100/sq.ft including installation, removable without damaging glass. Call +91 80883 20993.",
  alternates: {
    canonical: "/frosted-film-bengaluru",
    languages: { "en-IN": "/frosted-film-bengaluru", "kn-IN": "/kn/frosted-film-bengaluru", "x-default": "/frosted-film-bengaluru" },
  },
});

export default function FrostedFilmPage() {
  const faqs = [
    {
      question: "How much does frosted film cost in Bengaluru?",
      answer: "Plain frosted film is ₹100 per sq.ft including material and installation. Office cabin lines and gradient patterns are ₹115/sq.ft, decorative patterns ₹125/sq.ft, and frosted film with your logo or a printed design ₹135/sq.ft. We confirm the final price in writing after measuring.",
    },
    {
      question: "Can people see through frosted film at night?",
      answer: "No. Frosted film diffuses light evenly in both directions, so it gives the same privacy by day and by night, whether the lights are on inside or outside. This is different from one-way or reflective films, which only work when it is brighter on the outside.",
    },
    {
      question: "Does frosted film make the room dark?",
      answer: "No. It blocks the view, not the daylight. The room stays bright, with soft, even light instead of direct glare.",
    },
    {
      question: "Can frosted film be removed later? I am renting.",
      answer: "Yes. It peels off without damaging the glass, and any leftover adhesive cleans off. That makes it a good fit for rented flats and leased offices, where you cannot replace the glass.",
    },
    {
      question: "How long does installation take?",
      answer: "Most homes are done in a few hours on a single visit. Office cabins and larger floors are planned around your working hours, including Saturdays.",
    },
    {
      question: "Can you put frosted film on the outside of the glass?",
      answer: "We normally install on the inside face, where it lasts longest. For textured glass or places where the inside can't be reached, we recommend an exterior-grade film during the site visit.",
    },
    {
      question: "Frosted film or sandblasted glass: which is better?",
      answer: "They look very similar. Frosted film costs a fraction of replacing the glass, is installed in hours without removing any panels, and can be changed or removed later. Sandblasted glass is permanent and means replacing the pane.",
    },
  ];

  return (
    <ServiceLayout
      title="Frosted Window Film Installation in Bengaluru"
      description="Frosted glass film for bathroom windows, office cabins, glass doors and balconies. Privacy day and night, daylight still comes in, ₹100/sq.ft installed."
      price="100"
      slug="frosted-film-bengaluru"
      imagePath="/work/frosted-film-apartment-sliding-door-bengaluru.jpg"
      imageAlt="Full-height frosted film on a sliding glass door in a Bengaluru apartment bedroom"
      faqs={faqs}
      content={
        <>
          <p>
            Frosted film turns clear glass into privacy glass without replacing it. It is applied to the inside of your existing
            windows, doors or partitions, and gives the look of sandblasted glass: nobody can see in, but daylight still comes
            through. We have been installing it across Bengaluru since 2018, from bathroom windows in HSR Layout flats to entire
            office floors in Whitefield.
          </p>

          <h2>Where people use frosted film</h2>
          <ul>
            <li>
              <strong>Bathroom and toilet windows</strong> that face a neighbour&apos;s flat or the corridor. Plain frosted film
              is the usual choice. See <Link href="/bathroom-window-frosted-film-bengaluru">bathroom window film</Link>.
            </li>
            <li>
              <strong>Office cabins and meeting rooms</strong>: a frosted band at eye level, horizontal lines or a full frost,
              often with the company logo. See <Link href="/office-cabin-frosted-film-bengaluru">office cabin frosted film</Link>.
            </li>
            <li>
              <strong>Sliding doors, French windows and balconies</strong> in apartments where the next tower looks straight in.
              See <Link href="/balcony-glass-film-bengaluru">balcony glass film</Link>.
            </li>
            <li>
              <strong>Bedroom windows on the ground and lower floors</strong>, frosted to sill height or fully.
            </li>
            <li>
              <strong>Clinics, salons and labs</strong> where patients or clients need privacy but the space must stay bright.
            </li>
            <li>
              <strong>Main doors and staircase glass</strong> in independent houses and duplexes.
            </li>
          </ul>

          <h2>Types of frosted film and prices</h2>
          <p>All prices are per sq.ft and include the film and installation.</p>
          <div className="not-prose my-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="border-b border-gray-200 text-charcoal">
                  <th className="py-3 pr-4 font-semibold">Type</th>
                  <th className="py-3 pr-4 font-semibold">Looks like</th>
                  <th className="py-3 font-semibold">Price</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4">Plain frosted</td>
                  <td className="py-3 pr-4">Even, milky-white frost, like sandblasted glass</td>
                  <td className="py-3">₹100</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4">Lines, stripes and gradient</td>
                  <td className="py-3 pr-4">Frosted bands or a fade from clear to frosted, common in offices</td>
                  <td className="py-3">₹115</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4">Decorative patterns</td>
                  <td className="py-3 pr-4">Floral, geometric, fluted or etched designs</td>
                  <td className="py-3">₹125</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4">Logo or printed design</td>
                  <td className="py-3 pr-4">Your logo, name or artwork cut or printed into the frost</td>
                  <td className="py-3">₹135</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            For a full breakdown with examples, read our{" "}
            <Link href="/blog/frosted-film-cost-bengaluru-guide">frosted film cost guide</Link>.
          </p>

          <h2>Frosted film, one-way film or sun film?</h2>
          <p>
            People often ask for &quot;frosted&quot; when they need something else, so it&apos;s worth checking:
          </p>
          <ul>
            <li>
              <strong>You don&apos;t need to see out</strong> (bathrooms, cabins, ground-floor windows): frosted film. Privacy
              day and night.
            </li>
            <li>
              <strong>You want to see out but not be seen</strong> in the daytime: a{" "}
              <Link href="/one-way-mirror-film-bengaluru">one-way mirror film</Link>. It stops working at night when the
              lights are on inside.
            </li>
            <li>
              <strong>The room is too hot or too bright</strong>: a <Link href="/sun-control-film-bengaluru">sun control
              film</Link>. Frosted film softens glare but is not a heat film.
            </li>
          </ul>

          <h2>How the job works</h2>
          <ol>
            <li>
              <strong>Send photos on WhatsApp</strong> or call. For a few windows we can usually quote from photos and rough
              measurements.
            </li>
            <li>
              <strong>Free site visit</strong> anywhere in Bengaluru for larger jobs: we measure, show samples on your glass and
              give a written quote.
            </li>
            <li>
              <strong>Installation</strong>: the glass is cleaned, the film is cut to size and applied wet with a squeegee so it
              sits flat without bubbles. Most homes take a few hours.
            </li>
            <li>
              <strong>Aftercare</strong>: leave it for a few days to cure, then clean with a soft cloth and mild soapy water. No
              abrasive scrubbers.
            </li>
          </ol>
        </>
      }
    />
  );
}
