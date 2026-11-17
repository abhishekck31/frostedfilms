// Single source of truth for business details and the site's landing pages.
// Footer links, related-service links, area pages and the sitemap all read from here.

export const SITE_URL = "https://www.frostedfilms.in";

export const BUSINESS = {
  name: "FrostedFilms",
  legalName: "FrostedFilms Glass Films & Printing",
  phone: "+918088320993",
  phoneDisplay: "+91 80883 20993",
  phoneHref: "tel:+918088320993",
  whatsappHref: "https://wa.me/918088320993",
  email: "frostedfilms389@gmail.com",
  instagram: "https://www.instagram.com/frostedfilm.in",
  streetAddress: "432, 5th Cross Rd, HBR Layout 2nd Block, 1st Stage",
  locality: "HBR Layout, Bengaluru",
  region: "Karnataka",
  postalCode: "560043",
  foundingYear: "2018",
  hours: "Mon–Sat, 9AM – 6PM",
  geo: { latitude: 13.0279, longitude: 77.6271 },
} as const;

export type ServicePage = {
  slug: string;
  label: string;
  price: number;
  group: "window-films" | "privacy" | "printing";
};

export const servicePages: ServicePage[] = [
  { slug: "glass-film-installation-bengaluru", label: "Glass Film Installation", price: 100, group: "window-films" },
  { slug: "frosted-film-bengaluru", label: "Frosted Window Film", price: 100, group: "privacy" },
  { slug: "sun-control-film-bengaluru", label: "Sun Control Film", price: 105, group: "window-films" },
  { slug: "garware-sun-control-film-bengaluru", label: "Garware Sun Control Film", price: 105, group: "window-films" },
  { slug: "3m-window-film-bengaluru", label: "3M Window Film", price: 105, group: "window-films" },
  { slug: "heat-rejection-film-bengaluru", label: "Heat Rejection Film", price: 105, group: "window-films" },
  { slug: "window-tinting-bengaluru", label: "Home & Office Window Tinting", price: 105, group: "window-films" },
  { slug: "reflective-sun-film-bengaluru", label: "Reflective Mirror Sun Film", price: 105, group: "window-films" },
  { slug: "sun-control-film-for-home-bengaluru", label: "Sun Control Film for Home", price: 105, group: "window-films" },
  { slug: "commercial-sun-control-film-bengaluru", label: "Commercial Sun Control Film", price: 105, group: "window-films" },
  { slug: "car-sun-control-film-bengaluru", label: "Car Sun Control Film", price: 90, group: "window-films" },
  { slug: "safety-security-window-film-bengaluru", label: "Safety & Security Window Film", price: 120, group: "window-films" },
  { slug: "window-film-for-apartments-bengaluru", label: "Window Film for Apartments", price: 100, group: "privacy" },
  { slug: "office-cabin-frosted-film-bengaluru", label: "Office Cabin Frosted Film", price: 115, group: "privacy" },
  { slug: "glass-partition-frosting-bengaluru", label: "Glass Partition Frosting", price: 100, group: "privacy" },
  { slug: "bathroom-window-frosted-film-bengaluru", label: "Bathroom Window Frosted Film", price: 100, group: "privacy" },
  { slug: "sandblast-glass-film-bengaluru", label: "Sandblast Effect Glass Film", price: 100, group: "privacy" },
  { slug: "privacy-window-film-bengaluru", label: "Privacy Window Film", price: 100, group: "privacy" },
  { slug: "one-way-vision-film-bengaluru", label: "One Way Vision Film", price: 130, group: "privacy" },
  { slug: "blackout-film-bengaluru", label: "Blackout Film", price: 110, group: "privacy" },
  { slug: "decorative-glass-film-bengaluru", label: "Decorative Glass Film", price: 125, group: "privacy" },
  { slug: "designer-glass-film-bengaluru", label: "Designer Glass Film", price: 125, group: "privacy" },
  { slug: "frosted-glass-sticker-bengaluru", label: "Frosted Glass Stickers & Logos", price: 100, group: "printing" },
  { slug: "custom-logo-glass-film-bengaluru", label: "Custom Logo Glass Film", price: 135, group: "printing" },
  { slug: "digital-printing-glass-film-bengaluru", label: "Digital Printing on Glass Film", price: 135, group: "printing" },
  { slug: "vinyl-printing-bengaluru", label: "Vinyl Printing", price: 60, group: "printing" },
  { slug: "vinyl-sticker-printing-bengaluru", label: "Vinyl Sticker Printing", price: 30, group: "printing" },
  { slug: "vinyl-banner-printing-bengaluru", label: "Vinyl Banner Printing", price: 50, group: "printing" },
];

export const blogPosts = [
  {
    slug: "glass-film-price-bangalore-2026",
    title: "Glass Film Price in Bangalore (2026): What You Should Really Pay",
    description: "Market rates for frosted, sun control and decorative film in Bengaluru, and why ₹35/sqft listings rarely stay ₹35/sqft.",
    date: "2026-11-17",
  },
  {
    slug: "frosted-film-cost-bengaluru-guide",
    title: "Frosted Film Cost in Bengaluru: Complete Guide",
    description: "What frosted glass film costs per square foot in Bengaluru and what affects the price.",
    date: "2026-07-05",
  },
  {
    slug: "sun-control-film-vs-curtains",
    title: "Sun Control Film vs Curtains: Which Saves More on AC Bills?",
    description: "Why sun control film beats curtains at keeping Bengaluru homes and offices cool.",
    date: "2026-07-05",
  },
  {
    slug: "office-privacy-glass-film-signs",
    title: "5 Signs Your Office Needs Privacy Glass Film",
    description: "Fishbowl meeting rooms, screen glare and invisible glass doors — signs it is time for office glass film.",
    date: "2026-07-05",
  },
];

/** Picks up to `count` other service pages, preferring the same group. */
export function relatedServices(slug: string, count = 6): ServicePage[] {
  const current = servicePages.find((s) => s.slug === slug);
  const others = servicePages.filter((s) => s.slug !== slug);
  if (!current) return others.slice(0, count);
  const sameGroup = others.filter((s) => s.group === current.group);
  const rest = others.filter((s) => s.group !== current.group);
  return [...sameGroup, ...rest].slice(0, count);
}
