// Copy for area pages that depends on the kind of buildings in the area (apartments, villas, offices...).
// Each area lists its building types in `homes`, so a villa belt and a CBD street get different sections,
// different "popular requests" and different FAQs.

import type { Area, HomeType } from "@/lib/areas";
import { BUSINESS } from "@/lib/site";

type Link = { label: string; href: string };

export type HomeSection = { heading: string; body: string; links: Link[] };

export function homeSection(type: HomeType, area: Area): HomeSection {
  const n = area.name;
  switch (type) {
    case "apartments":
      return {
        heading: `Window Film for Apartments & Flats in ${n}`,
        body: `Most apartment calls from ${n} are about the balcony: a big sliding glass door that heats the living room every afternoon, or a facing tower that can see straight in. We fit everything on the inside of the glass, so nothing changes on the building's outside. That's why most associations approve it, and we can suggest neutral or nano ceramic films where reflective film isn't allowed. A 2BHK balcony door (about 40–50 sq.ft) usually costs ₹4,200–₹5,250 with sun control film. A 3BHK balcony plus two bedroom windows (90–120 sq.ft) usually costs ₹9,500–₹12,600, installed. No drilling and no mess, and the film comes off cleanly if you are renting.`,
        links: [
          { label: "Window film for apartments", href: "/window-film-for-apartments-bengaluru" },
          { label: "Balcony glass film", href: "/balcony-glass-film-bengaluru" },
          { label: "Sun control film for home", href: "/sun-control-film-for-home-bengaluru" },
          { label: "Gated community bulk rates", href: "/gated-community-window-film-bengaluru" },
          { label: "New flat handover checklist", href: "/new-home-window-film-bengaluru" },
        ],
      };
    case "villas":
      return {
        heading: `Window Film for Villas in ${n}`,
        body: `Villas and gated villa communities in ${n} have far more glass than a flat: double-height living-room windows, garden sliding doors, staircase windows, skylights and a glass main door. We survey the whole house in one visit and give one combined quote, using heat rejection film where the sun hits, privacy or decorative film at street level, safety film on ground-floor glass and frosting in bathrooms. Whole-villa jobs are usually 250–600 sq.ft, roughly ₹25,000–₹75,000 depending on the films chosen. Larger areas get a better per-sq.ft rate, and most villas are finished in one or two days.`,
        links: [
          { label: "Window film for villas", href: "/window-film-for-villas-bengaluru" },
          { label: "Staircase & duplex glass film", href: "/staircase-glass-film-bengaluru" },
          { label: "Skylight film", href: "/skylight-glass-film-bengaluru" },
          { label: "New villa handover", href: "/new-home-window-film-bengaluru" },
        ],
      };
    case "houses":
      return {
        heading: `Independent Houses in ${n}: Privacy Without Curtains`,
        body: `In ${n}, many independent houses are built close to the next one, so a bathroom or bedroom window often looks straight into a neighbour's house. Frosted film over the existing glass fixes this in under an hour per window, costs far less than new frosted glass and still lets daylight in. For top-floor rooms that heat up under the roof, sun control film on the west and south windows makes the biggest difference. We also frost or tint old clear glass in older homes without changing the frames.`,
        links: [
          { label: "Frosted window film", href: "/frosted-film-bengaluru" },
          { label: "Bathroom window frosting", href: "/bathroom-window-frosted-film-bengaluru" },
          { label: "Window film for independent houses", href: "/window-film-for-independent-house-bengaluru" },
          { label: "Bedroom window film", href: "/bedroom-window-film-bengaluru" },
        ],
      };
    case "offices":
      return {
        heading: `Office Glass Film in ${n}`,
        body: `For offices, clinics and co-working spaces in ${n}, we frost meeting rooms and cabins (plain, striped or with your logo), add safety manifestation strips to glass doors, and fit glare-control or heat rejection film on façades so screens stay readable and AC bills drop. We can work after hours or on weekends so your team isn't disturbed, and we give GST invoices.`,
        links: [
          { label: "Office glass film", href: "/office-glass-film-bengaluru" },
          { label: "Office cabin frosted film", href: "/office-cabin-frosted-film-bengaluru" },
          { label: "Glass manifestation film", href: "/glass-manifestation-film-bengaluru" },
          { label: "Builders & interior designers", href: "/glass-film-for-builders-interior-designers-bengaluru" },
        ],
      };
    case "shops":
      return {
        heading: `Shop & Showroom Glass in ${n}`,
        body: `For shops, cafés, clinics and showrooms in ${n}, the glass front is your biggest advertisement. We design and print shopfront graphics, one-way vision film (customers see your ad, you can still see out), frosted logos and opening-hours stickers, and UV film that stops displayed products from fading. Installation is usually done before opening time or overnight.`,
        links: [
          { label: "Shop window graphics", href: "/shop-window-graphics-bengaluru" },
          { label: "One way vision film", href: "/one-way-vision-film-bengaluru" },
          { label: "Frosted glass stickers & logos", href: "/frosted-glass-sticker-bengaluru" },
          { label: "Showroom glass film", href: "/glass-film-for-showrooms-bengaluru" },
        ],
      };
    case "industrial":
      return {
        heading: `Factories, Warehouses & Workshops in ${n}`,
        body: `For industrial units and warehouses around ${n}, we install blackout film for storage and process rooms, sun control film to cut heat in sheet-roofed sheds and office blocks, safety film on large panes, and frosted film on shop-floor cabins. We handle large areas with a full crew and work around your shift timings.`,
        links: [
          { label: "Glass film for factories & warehouses", href: "/glass-film-for-factories-warehouses-bengaluru" },
          { label: "Blackout film", href: "/blackout-film-bengaluru" },
          { label: "Safety window film", href: "/safety-security-window-film-bengaluru" },
          { label: "Commercial sun control film", href: "/commercial-sun-control-film-bengaluru" },
        ],
      };
  }
}

/** Natural-language requests people make, linked to the page that answers each one. */
export function popularRequests(area: Area): Link[] {
  const n = area.name;
  const byType: Record<HomeType, Link[]> = {
    apartments: [
      { label: `Sun control film for apartment balcony in ${n}`, href: "/balcony-glass-film-bengaluru" },
      { label: `Heat reduction film for west-facing flat in ${n}`, href: "/sun-control-film-for-home-bengaluru" },
      { label: `Privacy film for facing apartments in ${n}`, href: "/privacy-window-film-bengaluru" },
    ],
    villas: [
      { label: `Window film for villa in ${n}`, href: "/window-film-for-villas-bengaluru" },
      { label: `Heat rejection film for double-height windows in ${n}`, href: "/heat-rejection-film-bengaluru" },
      { label: `Main door decorative glass film in ${n}`, href: "/decorative-glass-film-bengaluru" },
    ],
    houses: [
      { label: `Bathroom window frosted sticker in ${n}`, href: "/bathroom-window-frosted-film-bengaluru" },
      { label: `Frosted glass paper for windows in ${n}`, href: "/frosted-glass-paper-bengaluru" },
      { label: `Black film for bedroom windows in ${n}`, href: "/black-film-for-windows-bengaluru" },
    ],
    offices: [
      { label: `Office cabin frosting in ${n}`, href: "/office-cabin-frosted-film-bengaluru" },
      { label: `Glass partition frosted film in ${n}`, href: "/glass-partition-frosting-bengaluru" },
      { label: `Anti-glare film for office windows in ${n}`, href: "/anti-glare-window-film-bengaluru" },
    ],
    shops: [
      { label: `Shop glass branding in ${n}`, href: "/shop-window-graphics-bengaluru" },
      { label: `Frosted logo sticker on glass door in ${n}`, href: "/frosted-glass-sticker-bengaluru" },
      { label: `One way vision printing in ${n}`, href: "/one-way-vision-film-bengaluru" },
    ],
    industrial: [
      { label: `Blackout film for factory windows in ${n}`, href: "/blackout-film-bengaluru" },
      { label: `Sun control film for warehouse in ${n}`, href: "/glass-film-for-factories-warehouses-bengaluru" },
      { label: `Safety film for industrial glass in ${n}`, href: "/safety-security-window-film-bengaluru" },
    ],
  };
  const always: Link[] = [
    { label: `Sun film for windows in ${n}`, href: "/sun-film-for-windows-bengaluru" },
    { label: `One way mirror film in ${n}`, href: "/one-way-mirror-film-bengaluru" },
    { label: `Window film dealers near ${n}`, href: "/window-film-dealers-bengaluru" },
  ];
  const seen = new Set<string>();
  return [...area.homes.flatMap((h) => byType[h]), ...always].filter((l) => {
    if (seen.has(l.href)) return false;
    seen.add(l.href);
    return true;
  }).slice(0, 10);
}

type Faq = { question: string; answer: string };

/** FAQs that only make sense for some kinds of area. */
export function homeFaqs(area: Area): Faq[] {
  const n = area.name;
  const faqs: Faq[] = [];
  if (area.homes.includes("apartments")) {
    faqs.push({
      question: `Do I need my apartment association's permission for window film in ${n}?`,
      answer: `Usually not, because the film goes on the inside of your glass and doesn't change the building's exterior. Some societies in ${n} restrict mirror-finish or very dark films on the façade. In that case we use neutral or nano ceramic sun control film, which cuts heat but looks almost like clear glass from outside.`,
    });
  }
  if (area.homes.includes("villas")) {
    faqs.push({
      question: `How much does window film cost for a villa in ${n}?`,
      answer: `It depends on the glass area and which films you choose. Most villas need 250–600 sq.ft, which works out to roughly ₹25,000–₹75,000 at ₹100–₹125 per sq.ft installed. We give one combined written quote after a free survey, and bigger areas get a lower rate.`,
    });
  }
  if (area.homes.includes("houses") && !area.homes.includes("villas")) {
    faqs.push({
      question: `Can you frost just one bathroom window in ${n}?`,
      answer: `Yes. Small jobs are welcome. Send us a photo and rough size on WhatsApp and we'll give you a price. If you have a few small windows, we'll usually do them all in the same visit.`,
    });
  }
  if (area.homes.includes("offices") || area.homes.includes("shops")) {
    faqs.push({
      question: `Can you install after business hours in ${n}?`,
      answer: `Yes. For offices, shops and clinics in ${n} we can install early morning, late evening or on Sundays so work isn't disrupted. We provide GST invoices for businesses.`,
    });
  }
  faqs.push({
    question: `Is there a window film installer near me in ${n}?`,
    answer: `We are based in HBR Layout and cover ${n} and every part of Bengaluru with our own installation team. There is no travel charge, and the site visit and measurement are free. Call or WhatsApp ${BUSINESS.phoneDisplay} to book a time.`,
  });
  return faqs;
}

/** Short title fragment that matches what the area mostly needs. */
export function titleFocus(area: Area): string {
  const [first] = area.homes;
  if (first === "villas") return "Villa & Home Window Film";
  if (first === "apartments") return "Apartment & Home Window Film";
  if (first === "offices") return "Office & Commercial Glass Film";
  if (first === "shops") return "Shop & Office Glass Film";
  if (first === "industrial") return "Industrial & Office Glass Film";
  return "Frosted & Sun Control Film";
}
