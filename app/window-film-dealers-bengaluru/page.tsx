import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Window Film Dealers & Installers in Bangalore | Sun Control, Frosted, Decorative",
  description: "Looking for window film dealers in Bangalore? FrostedFilms supplies and installs sun control, frosted, decorative and safety films for homes, offices, builders and interior contractors. Since 2018. Call +91 80883 20993.",
  alternates: { canonical: "/window-film-dealers-bengaluru" },
});

export default function WindowFilmDealersPage() {
  const faqs = [
    {
      question: "Do you only sell film, or also install it?",
      answer: "We supply and install. Every job includes measurement, film, cutting and fitting by our own trained team, so you get a single price and one point of responsibility for the finish.",
    },
    {
      question: "Do you work with interior designers, builders and contractors?",
      answer: "Yes. We regularly work on interior fit-outs, office projects and apartment handovers. We can quote per sq.ft for the whole project, work around your schedule, and deliver samples for client approvals.",
    },
    {
      question: "Which window film brands do you supply?",
      answer: "We supply branded films including Garware and 3M, along with quality imported sun control, frosted, decorative and safety films. We recommend the brand and grade based on your budget and what the glass needs.",
    },
    {
      question: "What are your rates?",
      answer: "Installed prices start at ₹100 per sq.ft for frosted film, ₹105 per sq.ft for sun control film, ₹115 for office line film, ₹120 for safety film and ₹125 for decorative film. Large projects are quoted individually.",
    },
    {
      question: "Where is your shop?",
      answer: "Our workshop is at 432, 5th Cross Rd, HBR Layout 2nd Block, Bengaluru 560043. We do free site visits across all of Bengaluru, so you don't need to come to us.",
    },
  ];

  return (
    <ServiceLayout
      title="Window Film Dealers & Installers in Bengaluru"
      description="Supply and installation of sun control, frosted, decorative, safety and printed glass films for homes, offices, builders and interior contractors across Bengaluru."
      price="100"
      slug="window-film-dealers-bengaluru"
      imagePath="/work/frosted-film-logo-office-cabin-bengaluru.jpg"
      imageAlt="Frosted glass cabin with printed company logo and wave graphic in a Bengaluru office"
      faqs={faqs}
      content={
        <>
          <p>
            FrostedFilms has been a <strong>window film dealer and installer in Bengaluru since 2018</strong>. Instead of selling you a roll and leaving you to find a fitter, we measure, supply and install everything with our own team, so the price you see is the price for a finished job. Homeowners, offices, shops, interior designers, builders and facility managers all work with us.
          </p>

          <h2>Films We Supply &amp; Install</h2>
          <table>
            <thead>
              <tr><th>Category</th><th>Films</th><th>From (installed)</th></tr>
            </thead>
            <tbody>
              <tr><td>Sun control</td><td><Link href="/sun-control-film-bengaluru">Sun control</Link>, <Link href="/reflective-sun-film-bengaluru">reflective</Link>, <Link href="/black-film-for-windows-bengaluru">black</Link>, <Link href="/nano-ceramic-window-film-bengaluru">nano ceramic</Link></td><td>₹105/sq.ft</td></tr>
              <tr><td>Privacy</td><td><Link href="/frosted-film-bengaluru">Frosted</Link>, <Link href="/one-way-mirror-film-bengaluru">one way mirror</Link>, <Link href="/blackout-film-bengaluru">blackout</Link></td><td>₹100/sq.ft</td></tr>
              <tr><td>Office</td><td><Link href="/office-cabin-frosted-film-bengaluru">Cabin line film</Link>, <Link href="/glass-manifestation-film-bengaluru">manifestation</Link></td><td>₹115/sq.ft</td></tr>
              <tr><td>Decorative</td><td><Link href="/decorative-glass-film-bengaluru">Decorative</Link>, <Link href="/3d-decorative-glass-film-bengaluru">3D / fluted</Link>, <Link href="/coloured-glass-film-bengaluru">coloured</Link></td><td>₹125/sq.ft</td></tr>
              <tr><td>Safety</td><td><Link href="/safety-security-window-film-bengaluru">Safety &amp; security film</Link>, <Link href="/anti-graffiti-window-film-bengaluru">anti-graffiti</Link></td><td>₹120/sq.ft</td></tr>
              <tr><td>Printing</td><td><Link href="/digital-printing-glass-film-bengaluru">Printed glass film</Link>, <Link href="/one-way-vision-film-bengaluru">one way vision</Link>, <Link href="/vinyl-printing-bengaluru">vinyl</Link></td><td>₹60/sq.ft</td></tr>
            </tbody>
          </table>

          <h2>Brands</h2>
          <p>
            We work with <Link href="/garware-sun-control-film-bengaluru">Garware</Link> and <Link href="/3m-window-film-bengaluru">3M</Link> as well as quality imported films. If your architect or client has specified a particular brand or shade, send us the spec and we will quote to match.
          </p>

          <h2>Why Buy From an Installer, Not Just a Dealer</h2>
          <ul>
            <li><strong>One price, finished job:</strong> no separate hunt for a fitter, no surprise labour charges.</li>
            <li><strong>Right film for the glass:</strong> we check glass type, sun direction and society rules before recommending.</li>
            <li><strong>Accountability:</strong> if there is a bubble or a lifted edge, the same team that installed it comes back to fix it.</li>
            <li><strong>Samples on site:</strong> you see the actual film on your glass before deciding.</li>
          </ul>

          <h2>For Builders, Designers &amp; Facility Teams</h2>
          <ul>
            <li>Per-sq.ft project pricing for fit-outs and apartment handovers</li>
            <li>Samples and mock-ups for client approval</li>
            <li>Scheduling planned around your site so occupied offices are not disrupted</li>
          </ul>

          <p>
            We serve all of Bengaluru, from Whitefield and Electronic City to Yelahanka, RR Nagar and Hoskote. <Link href="/areas-we-serve">See all areas we serve</Link> or call us for a free site visit.
          </p>
        </>
      }
    />
  );
}
