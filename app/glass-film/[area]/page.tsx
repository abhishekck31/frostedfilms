import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import QuickQuoteForm from "@/components/forms/QuickQuoteForm";
import TrustSignals from "@/components/sections/TrustSignals";
import PricingTable from "@/components/sections/PricingTable";
import Schema from "@/components/seo/Schema";
import { areas, getArea, getNearbyAreas, type Area } from "@/lib/areas";
import { homeFaqs, homeSection, popularRequests, titleFocus } from "@/lib/area-content";
import { BUSINESS, SITE_URL, servicePages } from "@/lib/site";
import { withSocial } from "@/lib/seo";

type Props = { params: { area: string } };

// What we see most often in each part of the city, so every page explains the local context.
const zoneContext: Record<Area["zone"], string> = {
  North:
    "North Bengaluru, from Hebbal and Manyata Tech Park up to Yelahanka and the airport road, is where our workshop is. New apartment towers and villa layouts here usually have big sliding doors and open views to the west, so heat rejection and privacy films are the most common jobs, and we can usually reach you the same day.",
  East:
    "East Bengaluru, covering Whitefield, the Outer Ring Road tech corridor, Marathahalli and Sarjapur Road, has Bengaluru's highest density of tech parks and gated apartments. Offices call us for cabin frosting, glass manifestation and glare control. Residents in high-rises call for society-approved sun control and balcony privacy film.",
  South:
    "South Bengaluru, from Koramangala and Jayanagar to Electronic City and the Hosur Road industrial belt, mixes established residential layouts, busy commercial streets and large factories. Jobs here range from bathroom window frosting and shopfront graphics to industrial blackout and safety film.",
  West:
    "West Bengaluru, from Rajajinagar and Vijayanagar to RR Nagar, Peenya and Nelamangala, has large independent homes, older buildings with clear glass, and Bengaluru's biggest industrial areas. Frosted film over old glass, west-side sun control and hard-wearing industrial films are what we install most.",
  Central:
    "Central Bengaluru, covering MG Road, the CBD, Shivajinagar and the old city around Chickpet, is about offices, retail and high-footfall shopfronts. Glass branding, one-way vision graphics, office frosting and clear heat rejection that keeps the façade looking premium are our main work here.",
};

const homeLabel: Record<Area["homes"][number], string> = {
  apartments: "apartments",
  villas: "villas",
  houses: "independent houses",
  offices: "offices",
  shops: "shops",
  industrial: "factories",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ area: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const area = getArea(params.area);
  if (!area) return {};
  const labels = area.homes.slice(0, 3).map((h) => homeLabel[h]);
  const forWhom = labels.length > 1 ? `${labels.slice(0, -1).join(", ")} and ${labels[labels.length - 1]}` : labels[0];
  const aka = area.aka?.length ? ` (${area.aka[0]})` : "";
  const residential = area.homes.some((h) => h === "apartments" || h === "villas" || h === "houses");
  const extras = residential ? "balcony and bathroom glass film" : "office cabin frosting and shopfront graphics";
  return withSocial({
    title: `Frosted Film & Sun Control Film in ${area.name}, Bangalore | From ₹100/sqft`,
    description: `Window film for ${forWhom} in ${area.name}${aka}, Bengaluru ${area.pincode}: sun control & heat rejection film, frosted privacy film, ${extras}. Free site visit. Call ${BUSINESS.phoneDisplay}.`,
    alternates: { canonical: `/glass-film/${area.slug}` },
  });
}

export default function AreaPage({ params }: Props) {
  const area = getArea(params.area);
  if (!area) notFound();

  const nearby = getNearbyAreas(area.slug);
  const sameZone = areas.filter((a) => a.zone === area.zone && a.slug !== area.slug && !nearby.some((n) => n.slug === a.slug));
  const featured = servicePages.filter((s) =>
    [
      "frosted-film-bengaluru",
      "sun-control-film-bengaluru",
      "heat-rejection-film-bengaluru",
      "window-film-for-apartments-bengaluru",
      "window-film-for-villas-bengaluru",
      "balcony-glass-film-bengaluru",
      "glass-partition-frosting-bengaluru",
      "office-cabin-frosted-film-bengaluru",
      "decorative-glass-film-bengaluru",
      "bathroom-window-frosted-film-bengaluru",
    ].includes(s.slug)
  );
  const sections = area.homes.slice(0, 3).map((h) => homeSection(h, area));
  const requests = popularRequests(area);
  const whatsappText = encodeURIComponent(`Hi, I need a glass film quote in ${area.name}`);

  const faqs = [
    {
      question: `Do you provide glass film installation in ${area.name}?`,
      answer: `Yes. We regularly install frosted film, sun control film and decorative glass film in ${area.name} (${area.pincode}) and nearby areas. Our team comes from HBR Layout, Bengaluru, for a free measurement visit.`,
    },
    {
      question: `What is the sun control and frosted film price in ${area.name}?`,
      answer: `Frosted film starts at ₹100 per sq.ft including material and installation, sun control film at ₹105 per sq.ft, office cabin line film at ₹115 per sq.ft and decorative film at ₹125 per sq.ft. The price is the same anywhere in Bengaluru, with no extra travel charge for ${area.name}.`,
    },
    {
      question: `How soon can you come to ${area.name}?`,
      answer: `Most site visits in ${area.name} can be scheduled within 24–48 hours. Small jobs like a bathroom window or a cabin door are usually installed the same day as the visit.`,
    },
    {
      question: `Which glass film is most popular in ${area.name}?`,
      answer: `In ${area.name}, the jobs we do most are ${area.commonJobs.map((j) => j.toLowerCase()).join(", ")}. We bring samples to the site visit so you can see each option on your own glass before you decide.`,
    },
    ...homeFaqs(area),
    ...(area.subAreas?.length
      ? [
          {
            question: `Do you cover all parts of ${area.name}?`,
            answer: `Yes, including ${area.subAreas.join(", ")}. The price and the free site visit are the same everywhere.`,
          },
        ]
      : []),
    {
      question: "Will sun control film make my room dark?",
      answer: "Not if you choose the right shade. Light and nano ceramic films cut a large share of the heat while keeping the room bright, and we show samples on your own window before you decide.",
    },
    {
      question: "Can the film be removed later?",
      answer: "Yes. All our films can be removed without damaging the glass, which makes them suitable for rented homes and leased offices.",
    },
  ];

  return (
    <>
      <Schema
        type="Service"
        data={{
          name: `Glass Film Installation in ${area.name}, Bengaluru`,
          serviceType: "Window film and glass film installation",
          url: `${SITE_URL}/glass-film/${area.slug}`,
          areaServed: {
            "@type": "Place",
            name: `${area.name}, Bengaluru`,
            ...(area.aka?.length ? { alternateName: area.aka } : {}),
            address: { "@type": "PostalAddress", addressLocality: area.name, postalCode: area.pincode, addressRegion: "KA", addressCountry: "IN" },
            ...(area.subAreas?.length ? { containsPlace: area.subAreas.map((s) => ({ "@type": "Place", name: s })) } : {}),
          },
          offers: { "@type": "Offer", price: "100", priceCurrency: "INR", availability: "https://schema.org/InStock", priceSpecification: { "@type": "UnitPriceSpecification", price: "100", priceCurrency: "INR", unitCode: "FTK", unitText: "per sq.ft, installed" } },
        }}
      />
      <Schema type="FAQPage" data={faqs} />
      <Navbar />

      <main className="pt-24 pb-12">
        <Breadcrumbs
          items={[
            { name: "Areas We Serve", href: "/areas-we-serve" },
            { name: area.name, href: `/glass-film/${area.slug}` },
          ]}
        />

        <div className="container mx-auto px-4 max-w-7xl mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-mint-dark">
                <MapPin className="h-4 w-4" /> {area.name}, {area.zone} Bengaluru · {area.pincode}
              </p>
              <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-4 leading-tight">
                Frosted Film, Sun Control &amp; Glass Film Installation in {area.name}
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                {titleFocus(area)} for {area.homes.map((h) => homeLabel[h]).join(", ")} in {area.name}. Free site visit, fixed written quote, from ₹100/sq.ft installed.
                {area.aka?.length ? <> Also known as {area.aka.join(", ")}.</> : null}
              </p>

              <div className="mb-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl bg-charcoal px-6 py-4 font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Phone className="h-5 w-5" /> Call {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={`${BUSINESS.whatsappHref}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-5 w-5" /> WhatsApp photos for a price
                </a>
              </div>

              <div className="prose prose-lg max-w-none text-gray-600 mb-8">
                <p>{area.note}</p>
                <p>
                  Whether you need privacy for a bathroom window, heat control for a west-facing bedroom, or frosted
                  partitions for an office cabin, we measure, supply and install everything ourselves, with no middlemen and no
                  sub-contractors. Prices start at <strong>₹100 per sq.ft installed</strong>, and the site visit in {area.name} is free.
                </p>

                <h2>Most Requested in {area.name}</h2>
                <ul>
                  {area.commonJobs.map((job) => (
                    <li key={job}>{job}</li>
                  ))}
                </ul>

                {sections.map((s) => (
                  <section key={s.heading}>
                    <h2>{s.heading}</h2>
                    <p>{s.body}</p>
                    <p className="text-base">
                      {s.links.map((l, i) => (
                        <span key={l.href}>
                          <Link href={l.href}>{l.label}</Link>
                          {i < s.links.length - 1 ? " · " : ""}
                        </span>
                      ))}
                    </p>
                  </section>
                ))}

                {area.subAreas?.length ? (
                  <>
                    <h2>Covering All of {area.name}</h2>
                    <p>
                      Same price and free site visit across {area.subAreas.join(", ")}, and the rest of {area.name} ({area.pincode}).
                    </p>
                  </>
                ) : null}

                <h2>Glass Film in {area.zone} Bengaluru</h2>
                <p>{zoneContext[area.zone]}</p>

                <h2>How It Works</h2>
                <ol>
                  <li><strong>Call or WhatsApp</strong> {BUSINESS.phoneDisplay} with photos or rough sizes of your glass.</li>
                  <li><strong>Free site visit</strong> in {area.name}: we measure and show film samples on your glass.</li>
                  <li><strong>Fixed written quote</strong> per sq.ft, with no hidden charges.</li>
                  <li><strong>Clean, bubble-free installation</strong>, usually completed in a few hours.</li>
                </ol>
              </div>

              <h2 className="text-3xl font-serif text-charcoal mb-6">Our Services in {area.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {featured.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-5 py-4 transition-colors hover:border-mint"
                  >
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-mint-dark" />
                    <span className="flex-1 font-medium text-charcoal">{s.label}</span>
                    <span className="text-sm text-gray-500">₹{s.price}/sqft</span>
                  </Link>
                ))}
              </div>

              <h2 className="text-2xl font-serif text-charcoal mb-4">Popular Requests from {area.name}</h2>
              <ul className="mb-10 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {requests.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="text-gray-700 underline-offset-2 hover:text-mint-dark hover:underline">
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <TrustSignals />

              <div className="mt-12">
                <h2 className="text-3xl font-serif text-charcoal mb-8">FAQs: Glass Film in {area.name}</h2>
                <div className="space-y-6">
                  {faqs.map((faq) => (
                    <div key={faq.question} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                      <h3 className="text-xl font-medium text-charcoal mb-3">{faq.question}</h3>
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {nearby.length > 0 && (
                <div className="mt-12">
                  <h2 className="text-2xl font-serif text-charcoal mb-4">Also Serving Near {area.name}</h2>
                  <div className="flex flex-wrap gap-3">
                    {nearby.map((n) => (
                      <Link
                        key={n.slug}
                        href={`/glass-film/${n.slug}`}
                        className="rounded-full border border-gray-200 px-4 py-2 text-sm text-charcoal hover:border-mint"
                      >
                        Glass film in {n.name}
                      </Link>
                    ))}
                    <Link href="/areas-we-serve" className="rounded-full bg-gray-100 px-4 py-2 text-sm text-charcoal">
                      All areas →
                    </Link>
                  </div>
                </div>
              )}

              {sameZone.length > 0 && (
                <div className="mt-10">
                  <h2 className="text-2xl font-serif text-charcoal mb-4">More Areas in {area.zone} Bengaluru</h2>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {sameZone.map((a, i) => (
                      <span key={a.slug}>
                        <Link href={`/glass-film/${a.slug}`} className="hover:text-mint-dark underline-offset-2 hover:underline">
                          {a.name}
                        </Link>
                        {i < sameZone.length - 1 ? " · " : ""}
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <QuickQuoteForm serviceName={`Glass Film in ${area.name}`} />
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-charcoal px-6 py-4 text-white transition-opacity hover:opacity-90"
                >
                  <Phone className="h-5 w-5" />
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/70">Free site visit in {area.name}</span>
                    <span className="block text-lg font-semibold">{BUSINESS.phoneDisplay}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <PricingTable />
      <Footer />
      <WhatsAppButton message={`Hi, I need glass film installation in ${area.name}`} />
    </>
  );
}
