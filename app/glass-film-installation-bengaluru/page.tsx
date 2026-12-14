import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Glass Film Installation in Bangalore | Frosted, Sun Control & Decorative — ₹100/sqft",
  description: "Complete glass film installation in Bangalore: frosted film, sun control, heat rejection, decorative, one way and office partition films. Supply + fitting from ₹100/sqft. Free site visit across Bengaluru.",
  alternates: {
    canonical: "/glass-film-installation-bengaluru",
  },
});

export default function GlassFilmInstallationPage() {
  const faqs = [
    {
      question: "What types of glass film do you install in Bangalore?",
      answer: "We install frosted film, sun control and heat rejection film, reflective (mirror) film, one way vision film, blackout film, decorative and designer films, office cabin line films, safety film and custom printed or logo films — for homes, offices, shops and vehicles.",
    },
    {
      question: "What is the glass film price per sq.ft in Bangalore?",
      answer: "Our installed prices are: frosted film ₹100/sqft, sun control and heat rejection film ₹105/sqft, blackout film ₹110/sqft, office cabin line film ₹115/sqft, anti-graffiti/safety film ₹120/sqft, decorative film ₹125/sqft, one way vision ₹130/sqft and digital printed film ₹135/sqft. Material, cutting and installation are all included.",
    },
    {
      question: "Why are some online listings only ₹35–60 per sq.ft?",
      answer: "Marketplace listings usually quote the film material alone. Measurement, cutting, wastage, travel and skilled installation are added later. Our price is the final installed price per square foot.",
    },
    {
      question: "How long does glass film installation take?",
      answer: "A typical home (5–10 windows) or an office floor of cabins is completed in a few hours to one day. Large commercial façades are planned in phases so work is not disturbed.",
    },
    {
      question: "Is a site visit free?",
      answer: "Yes. We visit anywhere in Bengaluru free of charge to measure, show samples on your actual glass and give a written quote.",
    },
  ];

  return (
    <ServiceLayout
      title="Glass Film Installation in Bengaluru"
      description="One team for every kind of glass film in Bengaluru — privacy, heat control, decoration and branding — supplied and installed from ₹100 per sq.ft."
      price="100"
      slug="glass-film-installation-bengaluru"
      imagePath="/work/frosted-fingerprint-design-office-cabin-glass-bengaluru.jpg"
      imageAlt="Custom fingerprint design cut into frosted film on an office cabin glass partition in Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Most glass problems in Bengaluru homes and offices come down to four things: <strong>privacy</strong>, <strong>heat</strong>, <strong>glare</strong> and <strong>looks</strong>. Glass film solves all four without replacing a single pane — at a fraction of the cost of sandblasted, tinted or designer glass. Since 2018 we have handled every type of glass film installation in Bangalore with our own trained team.
          </p>

          <h2>Choose the Right Film for Your Glass</h2>
          <table>
            <thead><tr><th>Your problem</th><th>Best film</th><th>Price (installed)</th></tr></thead>
            <tbody>
              <tr><td>Neighbours or passers-by can see in</td><td><Link href="/frosted-film-bengaluru">Frosted film</Link></td><td>₹100/sqft</td></tr>
              <tr><td>Rooms too hot, high AC bills</td><td><Link href="/heat-rejection-film-bengaluru">Heat rejection film</Link></td><td>₹105/sqft</td></tr>
              <tr><td>Daytime privacy but keep the view</td><td><Link href="/reflective-sun-film-bengaluru">Reflective mirror film</Link></td><td>₹105/sqft</td></tr>
              <tr><td>Meeting rooms feel like a fishbowl</td><td><Link href="/glass-partition-frosting-bengaluru">Partition frosting</Link></td><td>₹100–115/sqft</td></tr>
              <tr><td>Plain glass looks boring</td><td><Link href="/decorative-glass-film-bengaluru">Decorative film</Link></td><td>₹125/sqft</td></tr>
              <tr><td>Shop window advertising</td><td><Link href="/one-way-vision-film-bengaluru">One way vision</Link></td><td>₹130/sqft</td></tr>
              <tr><td>Glass breakage and safety risk</td><td><Link href="/safety-security-window-film-bengaluru">Safety film</Link></td><td>₹120/sqft</td></tr>
            </tbody>
          </table>

          <h2>Brands We Install</h2>
          <p>
            We supply and install genuine <Link href="/garware-sun-control-film-bengaluru">Garware sun control film</Link> and <Link href="/3m-window-film-bengaluru">3M window film</Link>, along with our own range of frosted and decorative films.
          </p>

          <h2>Specialist Films and Services</h2>
          <ul>
            <li><strong>Heat, glare and UV:</strong> <Link href="/nano-ceramic-window-film-bengaluru">nano ceramic film</Link>, <Link href="/uv-protection-window-film-bengaluru">UV protection film</Link>, <Link href="/anti-glare-window-film-bengaluru">anti-glare film</Link> and <Link href="/skylight-glass-film-bengaluru">skylight film</Link>.</li>
            <li><strong>Homes:</strong> <Link href="/balcony-glass-film-bengaluru">balcony glass film</Link>, <Link href="/window-film-for-villas-bengaluru">window film for villas</Link> and <Link href="/glass-door-film-bengaluru">glass door film</Link>, plus <Link href="/bedroom-window-film-bengaluru">bedroom window film</Link>, <Link href="/shower-glass-film-bengaluru">shower glass frosting</Link>, <Link href="/staircase-glass-film-bengaluru">staircase and duplex glass</Link> and <Link href="/removable-window-film-bengaluru">removable film for rented homes</Link>.</li>
            <li><strong>Popular film types:</strong> <Link href="/sun-film-for-windows-bengaluru">sun film for windows</Link>, <Link href="/black-film-for-windows-bengaluru">black film</Link>, <Link href="/one-way-mirror-film-bengaluru">one way mirror film</Link> and <Link href="/frosted-glass-paper-bengaluru">frosted glass paper</Link>. Buying for a project? See <Link href="/window-film-dealers-bengaluru">window film dealers &amp; installers</Link>.</li>
            <li><strong>Design:</strong> <Link href="/gradient-frosted-film-bengaluru">gradient frosted film</Link>, <Link href="/glass-etching-film-bengaluru">glass etching film</Link>, <Link href="/3d-decorative-glass-film-bengaluru">3D decorative film</Link> and <Link href="/coloured-glass-film-bengaluru">coloured glass film</Link>.</li>
            <li><strong>Safety and protection:</strong> <Link href="/glass-manifestation-film-bengaluru">glass manifestation</Link>, <Link href="/anti-graffiti-window-film-bengaluru">anti-graffiti film</Link> and <Link href="/window-film-replacement-bengaluru">old film removal and replacement</Link>.</li>
            <li><strong>Branding:</strong> <Link href="/shop-window-graphics-bengaluru">shop window graphics</Link>, <Link href="/frosted-glass-printing-bengaluru">frosted glass printing</Link> and <Link href="/radium-sticker-printing-bengaluru">radium stickers</Link>.</li>
            <li><strong>By industry:</strong> <Link href="/glass-film-for-hospitals-clinics-bengaluru">hospitals and clinics</Link>, <Link href="/glass-film-for-schools-bengaluru">schools</Link> and <Link href="/glass-film-for-restaurants-cafes-bengaluru">restaurants and cafés</Link>, <Link href="/office-glass-film-bengaluru">offices</Link>, <Link href="/glass-film-for-showrooms-bengaluru">showrooms</Link>, <Link href="/glass-film-for-gyms-bengaluru">gyms</Link>, <Link href="/glass-film-for-salons-spas-bengaluru">salons and spas</Link> and <Link href="/glass-film-for-factories-warehouses-bengaluru">factories and warehouses</Link>.</li>
          </ul>

          <h2>Why Bengaluru Clients Choose FrostedFilms</h2>
          <ul>
            <li><strong>Transparent installed pricing</strong> — the per-sq.ft price includes material, cutting and fitting.</li>
            <li><strong>Our own installers</strong> — no sub-contracting, so the finish is consistent and bubble-free.</li>
            <li><strong>Samples on your glass</strong> — see exactly how much light, privacy and heat control you get before you decide.</li>
            <li><strong>Whole-city coverage</strong> — from Yelahanka to Electronic City and Whitefield to Rajajinagar. <Link href="/areas-we-serve">See all areas</Link>.</li>
            <li><strong>Removable</strong> — every film comes off cleanly, ideal for rented flats and leased offices.</li>
          </ul>

          <h2>Homes, Offices, Shops — and Everything in Between</h2>
          <p>
            For homes we frost <Link href="/bathroom-window-frosted-film-bengaluru">bathroom windows</Link>, add heat control to west-facing bedrooms and balcony doors, and fit privacy film in <Link href="/window-film-for-apartments-bengaluru">apartments</Link>. For offices we handle <Link href="/office-cabin-frosted-film-bengaluru">cabin line films</Link>, <Link href="/custom-logo-glass-film-bengaluru">logo frosting</Link> and <Link href="/commercial-sun-control-film-bengaluru">façade sun control</Link>. Shops and restaurants use our <Link href="/digital-printing-glass-film-bengaluru">printed glass graphics</Link> and <Link href="/frosted-glass-sticker-bengaluru">frosted stickers</Link>.
          </p>
        </>
      }
    />
  );
}
