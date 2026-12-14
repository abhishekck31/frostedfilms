import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Glass Film for Schools & Colleges in Bangalore | Safety, Heat & Privacy Film",
  description: "Safety, sun control, anti-glare and decorative glass film for schools, play schools, colleges and coaching centres in Bangalore. Safer glass, cooler classrooms. Installed during holidays. From ₹100/sq.ft.",
  alternates: { canonical: "/glass-film-for-schools-bengaluru" },
});

export default function SchoolGlassFilmPage() {
  const faqs = [
    {
      question: "Why do schools need safety film on glass?",
      answer: "Children run, play and sometimes collide with glass. Safety film holds broken glass together so sharp pieces don't fall, reducing the risk of injury. It is a low-cost way to make existing windows and doors safer.",
    },
    {
      question: "Can sun control film make classrooms cooler?",
      answer: "Yes. Classrooms facing east or west get strong morning or afternoon sun. Sun control film reduces heat and glare on boards and screens, which helps concentration, especially in classrooms without AC.",
    },
    {
      question: "When do you install in schools?",
      answer: "During summer and Dasara holidays, on weekends, or after school hours, so classes are not disturbed.",
    },
    {
      question: "What does school glass film cost in Bangalore?",
      answer: "Frosted film starts at ₹100 per sq.ft, sun control at ₹105 and safety film at ₹120, all installed. Schools with large areas get project pricing after a survey.",
    },
    {
      question: "Can you do colourful designs for play schools?",
      answer: "Yes. We print alphabets, numbers, animals, cartoons and your school logo on glass, and use bright colour films on doors and windows.",
    },
  ];

  return (
    <ServiceLayout
      title="Glass Film for Schools & Colleges in Bengaluru"
      description="Safety film, sun control, anti-glare, privacy and colourful decorative films for schools, play schools, colleges and coaching centres."
      price="100"
      slug="glass-film-for-schools-bengaluru"
      imagePath="/work/sun-control-film-office-corner-windows-bengaluru.jpg"
      imageAlt="Sun control film on large corner windows of an office floor in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Schools have a lot of glass: classroom windows, corridor panels, glass doors, staff rooms and libraries. That glass needs to be <strong>safe for children</strong>, keep classrooms <strong>cool and glare-free</strong>, and give privacy where needed. Window film does all of that on your existing glass, installed during holidays without disturbing a single class.
          </p>

          <h2>What Schools Use Glass Film For</h2>
          <table>
            <thead>
              <tr><th>Need</th><th>Film</th><th>From</th></tr>
            </thead>
            <tbody>
              <tr><td>Safer glass in classrooms and corridors</td><td><Link href="/safety-security-window-film-bengaluru">Safety film</Link></td><td>₹120/sq.ft</td></tr>
              <tr><td>Cooler classrooms</td><td><Link href="/sun-control-film-bengaluru">Sun control film</Link></td><td>₹105/sq.ft</td></tr>
              <tr><td>Board and screen glare</td><td><Link href="/anti-glare-window-film-bengaluru">Anti-glare film</Link></td><td>₹105/sq.ft</td></tr>
              <tr><td>Privacy for principal&apos;s office, staff rooms, washrooms</td><td><Link href="/frosted-film-bengaluru">Frosted film</Link></td><td>₹100/sq.ft</td></tr>
              <tr><td>Glass doors children might walk into</td><td><Link href="/glass-manifestation-film-bengaluru">Manifestation strips</Link> at child height</td><td>₹115/sq.ft</td></tr>
              <tr><td>Bright, cheerful classrooms</td><td><Link href="/coloured-glass-film-bengaluru">Coloured</Link> and <Link href="/digital-printing-glass-film-bengaluru">printed film</Link></td><td>₹125/sq.ft</td></tr>
              <tr><td>Scratched corridor glass and washroom mirrors</td><td><Link href="/anti-graffiti-window-film-bengaluru">Anti-scratch film</Link></td><td>₹120/sq.ft</td></tr>
            </tbody>
          </table>

          <h2>Safety First</h2>
          <p>
            Many older school buildings have ordinary annealed glass, which breaks into large, sharp pieces. Replacing it all with toughened glass is costly. Safety film is a practical upgrade: when the glass breaks, the film holds the pieces together. For glass doors, manifestation strips at child height (around 850 mm) help young children notice the glass.
          </p>

          <h2>Better Learning Conditions</h2>
          <p>
            Hot, glare-filled classrooms make it harder to concentrate. Sun control film on east- and west-facing windows keeps rooms cooler and makes whiteboards, smart boards and projector screens readable all day, without drawing curtains and switching lights on.
          </p>

          <h2>Play Schools and Daycares</h2>
          <p>
            Colourful printed films with alphabets, animals and the school logo make glass part of the learning space. Frosted lower panels on street-facing windows keep children out of view from the road.
          </p>

          <h2>Colleges and Coaching Centres</h2>
          <p>
            Large glass façades, labs, libraries and computer rooms benefit from heat and glare control. Coaching centres often combine shopfront branding with <Link href="/frosted-glass-printing-bengaluru">frosted printing</Link> on classroom glass.
          </p>

          <p>
            We install during summer and Dasara holidays or on weekends. Read our guide on <Link href="/blog/glass-film-for-clinics-and-schools">glass film for clinics and schools</Link>.
          </p>
        </>
      }
    />
  );
}
