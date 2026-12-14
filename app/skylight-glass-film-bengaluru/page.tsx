import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Skylight & Glass Roof Film in Bangalore | Heat Control Film for Skylights",
  description: "Sun control film for skylights, glass roofs, pergolas and atriums in Bangalore. Cuts heat and glare from overhead glass while keeping daylight. Installed from ₹105/sq.ft. Free site visit.",
  alternates: { canonical: "/skylight-glass-film-bengaluru" },
});

export default function SkylightFilmPage() {
  const faqs = [
    {
      question: "Can window film be installed on a skylight?",
      answer: "Yes. Film is normally installed on the inside surface of the skylight glass. We use ladders or scaffolding as needed and check the glass type first, since some laminated and toughened glass needs specific films.",
    },
    {
      question: "Will skylight film make the room dark?",
      answer: "No. You choose how much light comes through. Light heat-rejection films keep the space bright while cutting the heat. Darker or frosted films are used where glare is the bigger problem.",
    },
    {
      question: "What does skylight film cost in Bangalore?",
      answer: "Skylight sun control film starts at ₹105 per sq.ft installed. High or hard-to-reach skylights may need extra access equipment, which we include in the written quote after the site visit.",
    },
    {
      question: "Can you install film on polycarbonate roofing sheets?",
      answer: "Most window films are made for glass, not polycarbonate. For polycarbonate sheets we will advise on suitable options after seeing the material.",
    },
    {
      question: "Does film stop leaks in a skylight?",
      answer: "No. Film controls heat, glare and UV but does not seal leaks. Any leak should be fixed by a waterproofing contractor before film is installed.",
    },
  ];

  return (
    <ServiceLayout
      title="Skylight & Glass Roof Film in Bengaluru"
      description="Heat, glare and UV control films for skylights, glass roofs, staircase domes, pergolas and atriums in homes, offices and malls."
      price="105"
      slug="skylight-glass-film-bengaluru"
      imagePath="/work/sun-control-film-double-height-windows-bengaluru.jpg"
      imageAlt="Window film on high double-height windows above a glass railing in a Bengaluru home"
      faqs={faqs}
      content={
        <>
          <p>
            Skylights and glass roofs bring beautiful daylight into a home, but they take the sun straight on at noon, when it is strongest. The result is a staircase or living area that turns into a greenhouse by afternoon. <strong>Skylight film</strong> keeps the daylight and cuts out much of the heat, glare and UV coming through the overhead glass.
          </p>

          <h2>Common Overhead Glass We Treat</h2>
          <ul>
            <li><strong>Staircase skylights and domes</strong> in duplex and triplex homes</li>
            <li><strong>Glass roofs over courtyards</strong> and open-to-sky areas in villas</li>
            <li><strong>Pergola and sit-out glass</strong> on terraces and balconies</li>
            <li><strong>Atrium and lobby glass</strong> in offices, malls and hotels</li>
            <li><strong>Conservatory and garden rooms</strong></li>
          </ul>

          <h2>Problems Skylight Film Solves</h2>
          <table>
            <thead>
              <tr><th>Problem</th><th>Film solution</th></tr>
            </thead>
            <tbody>
              <tr><td>Room below gets too hot after 11 am</td><td>Heat rejection or <Link href="/nano-ceramic-window-film-bengaluru">nano ceramic film</Link></td></tr>
              <tr><td>Harsh sun patch and glare on the floor</td><td>Medium sun control or <Link href="/frosted-film-bengaluru">frosted film</Link> to diffuse light</td></tr>
              <tr><td>Furniture and floor fading under the skylight</td><td><Link href="/uv-protection-window-film-bengaluru">UV protection film</Link></td></tr>
              <tr><td>Neighbouring buildings can see in from above</td><td>Frosted or <Link href="/reflective-sun-film-bengaluru">reflective film</Link></td></tr>
              <tr><td>Concern about overhead glass breaking</td><td><Link href="/safety-security-window-film-bengaluru">Safety film</Link> to hold broken pieces together</td></tr>
            </tbody>
          </table>

          <h2>How We Install on Overhead Glass</h2>
          <ol>
            <li><strong>Glass check:</strong> we identify whether the glass is plain, toughened, laminated or double-glazed and choose a compatible film.</li>
            <li><strong>Safe access:</strong> ladders, platforms or scaffolding depending on height. Floors and furniture below are covered.</li>
            <li><strong>Precise fitting:</strong> overhead installs are slower and need careful squeegeeing so no bubbles remain.</li>
            <li><strong>Clean-up:</strong> we leave the area as we found it.</li>
          </ol>

          <h2>Why It Matters in Bengaluru</h2>
          <p>
            Bengaluru homes increasingly use skylights and glass-roofed courtyards for natural light. With hotter summers in recent years, many families tell us they stopped using the room under the skylight from March to May. Film brings that space back into use without blocking the light the skylight was built for.
          </p>
          <p>
            For more ideas on keeping hot rooms cool, read <Link href="/blog/west-facing-window-heat-solutions">how to cool west-facing and sun-facing rooms in Bangalore</Link>, or see our <Link href="/sun-control-film-for-home-bengaluru">sun control film for home</Link> page.
          </p>
        </>
      }
    />
  );
}
