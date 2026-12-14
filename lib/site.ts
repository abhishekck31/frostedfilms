// Single source of truth for business details and the site's landing pages.
// Footer links, related-service links, area pages and the sitemap all read from here.

export const SITE_URL = "https://www.frostedfilms.in";

/** Last real content update to the service and area pages (used as sitemap lastmod). */
export const SITE_CONTENT_UPDATED = "2026-12-14";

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

/**
 * Official profiles of the business, published as schema.org `sameAs` so Google can
 * connect the website, Google Business Profile and directory listings as one business.
 * Add each URL here once the listing is live (Google Maps share link, JustDial, Sulekha,
 * IndiaMART, Facebook, Bing Places...). Only add listings you own.
 */
export const PROFILES: string[] = [
  BUSINESS.instagram,
];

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
  // Added 2026-11-18
  { slug: "uv-protection-window-film-bengaluru", label: "UV Protection Window Film", price: 105, group: "window-films" },
  { slug: "nano-ceramic-window-film-bengaluru", label: "Nano Ceramic Window Film", price: 105, group: "window-films" },
  { slug: "anti-glare-window-film-bengaluru", label: "Anti Glare Window Film", price: 105, group: "window-films" },
  { slug: "skylight-glass-film-bengaluru", label: "Skylight & Glass Roof Film", price: 105, group: "window-films" },
  { slug: "balcony-glass-film-bengaluru", label: "Balcony Glass Film", price: 100, group: "privacy" },
  { slug: "window-film-for-villas-bengaluru", label: "Window Film for Villas", price: 100, group: "privacy" },
  { slug: "window-film-replacement-bengaluru", label: "Window Film Removal & Replacement", price: 100, group: "window-films" },
  { slug: "anti-graffiti-window-film-bengaluru", label: "Anti Graffiti Window Film", price: 120, group: "window-films" },
  { slug: "glass-etching-film-bengaluru", label: "Glass Etching Film", price: 100, group: "privacy" },
  { slug: "gradient-frosted-film-bengaluru", label: "Gradient Frosted Film", price: 115, group: "privacy" },
  { slug: "3d-decorative-glass-film-bengaluru", label: "3D Decorative Glass Film", price: 125, group: "privacy" },
  { slug: "coloured-glass-film-bengaluru", label: "Coloured Glass Film", price: 125, group: "privacy" },
  { slug: "glass-door-film-bengaluru", label: "Glass Door Film & Stickers", price: 100, group: "privacy" },
  { slug: "glass-manifestation-film-bengaluru", label: "Glass Manifestation Film", price: 115, group: "privacy" },
  { slug: "glass-film-for-hospitals-clinics-bengaluru", label: "Glass Film for Hospitals & Clinics", price: 100, group: "privacy" },
  { slug: "glass-film-for-schools-bengaluru", label: "Glass Film for Schools", price: 100, group: "window-films" },
  { slug: "glass-film-for-restaurants-cafes-bengaluru", label: "Glass Film for Restaurants & Cafés", price: 100, group: "printing" },
  { slug: "shop-window-graphics-bengaluru", label: "Shop Window Graphics", price: 135, group: "printing" },
  { slug: "frosted-glass-printing-bengaluru", label: "Frosted Glass Printing", price: 135, group: "printing" },
  { slug: "radium-sticker-printing-bengaluru", label: "Radium Sticker Printing", price: 40, group: "printing" },
  // Added 2026-11-23
  { slug: "sun-film-for-windows-bengaluru", label: "Sun Film for Windows", price: 105, group: "window-films" },
  { slug: "black-film-for-windows-bengaluru", label: "Black Film for Windows", price: 105, group: "window-films" },
  { slug: "frosted-glass-paper-bengaluru", label: "Frosted Glass Paper", price: 100, group: "privacy" },
  { slug: "one-way-mirror-film-bengaluru", label: "One Way Mirror Film", price: 105, group: "privacy" },
  { slug: "window-film-dealers-bengaluru", label: "Window Film Dealers & Installers", price: 100, group: "window-films" },
  { slug: "office-glass-film-bengaluru", label: "Office Glass Film", price: 100, group: "privacy" },
  { slug: "bedroom-window-film-bengaluru", label: "Bedroom Window Film", price: 100, group: "privacy" },
  { slug: "shower-glass-film-bengaluru", label: "Shower Glass Frosting", price: 100, group: "privacy" },
  { slug: "staircase-glass-film-bengaluru", label: "Staircase & Duplex Glass Film", price: 100, group: "window-films" },
  { slug: "removable-window-film-bengaluru", label: "Removable Window Film for Renters", price: 100, group: "privacy" },
  { slug: "glass-film-for-gyms-bengaluru", label: "Glass Film for Gyms", price: 100, group: "printing" },
  { slug: "glass-film-for-salons-spas-bengaluru", label: "Glass Film for Salons & Spas", price: 100, group: "printing" },
  { slug: "glass-film-for-showrooms-bengaluru", label: "Showroom Glass Film", price: 105, group: "window-films" },
  { slug: "glass-film-for-factories-warehouses-bengaluru", label: "Glass Film for Factories & Warehouses", price: 105, group: "window-films" },
  // Added 2026-11-27
  { slug: "gated-community-window-film-bengaluru", label: "Gated Community & Society Window Film", price: 100, group: "window-films" },
  { slug: "window-film-for-independent-house-bengaluru", label: "Window Film for Independent Houses", price: 100, group: "privacy" },
  { slug: "new-home-window-film-bengaluru", label: "Window Film for New Homes", price: 100, group: "window-films" },
  { slug: "glass-film-for-builders-interior-designers-bengaluru", label: "Glass Film for Builders & Interior Designers", price: 100, group: "window-films" },
];

/** English service slug -> Kannada version path. */
export const kannadaPages: Record<string, string> = {
  "frosted-film-bengaluru": "kn/frosted-film-bengaluru",
  "sun-control-film-bengaluru": "kn/sun-control-film-bengaluru",
  "office-glass-film-bengaluru": "kn/office-glass-film-bengaluru",
};

export const blogPosts = [
  {
    slug: "sun-control-film-price-bangalore",
    title: "Sun Control Film Price per Sq.ft in Bangalore (2026): Full Breakdown",
    description: "Installed price by film type and window size, what pushes the price up, and how to avoid overpaying.",
    date: "2026-11-23",
  },
  {
    slug: "best-window-film-for-home-bangalore",
    title: "Best Window Film for Homes in Bangalore (2026): Room-by-Room Guide",
    description: "Which film to choose for bathrooms, bedrooms, west-facing balconies, home offices and staircases.",
    date: "2026-11-23",
  },
  {
    slug: "frosted-film-vs-sandblasted-glass",
    title: "Frosted Film vs Sandblasted Glass vs Frosted Glass: Which Is Best?",
    description: "Cost, looks, privacy, cleaning and flexibility compared.",
    date: "2026-11-23",
  },
  {
    slug: "west-facing-window-heat-solutions",
    title: "West-Facing Rooms in Bangalore: 7 Ways to Beat the Afternoon Heat",
    description: "Why west-facing flats get so hot, and seven fixes from free to permanent.",
    date: "2026-11-18",
  },
  {
    slug: "nano-ceramic-vs-reflective-film",
    title: "Nano Ceramic vs Reflective Sun Film: Honest Comparison for Bangalore Homes",
    description: "Heat rejection, privacy, looks, night-time behaviour, society rules and price compared.",
    date: "2026-11-18",
  },
  {
    slug: "uv-film-vs-heat-rejection-film",
    title: "UV Film vs Heat Rejection Film: Which Do You Need in Bangalore?",
    description: "UV film stops fading. Heat rejection film stops heat. How to choose.",
    date: "2026-11-18",
  },
  {
    slug: "balcony-privacy-ideas-bangalore-apartments",
    title: "Balcony Privacy Ideas for Bangalore Apartments (That Your Society Will Allow)",
    description: "Films, gradients, plants and blinds compared for balcony and window privacy.",
    date: "2026-11-18",
  },
  {
    slug: "how-to-reduce-glare-on-screens",
    title: "How to Reduce Glare on Screens at Home and in the Office",
    description: "Desk placement, blinds and anti-glare window film: what actually works.",
    date: "2026-11-18",
  },
  {
    slug: "decorative-glass-film-design-ideas",
    title: "Decorative Glass Film Design Ideas for Bangalore Homes and Offices (2026)",
    description: "Fluted, gradient, etched, coloured and printed glass film ideas, room by room.",
    date: "2026-11-18",
  },
  {
    slug: "shop-window-graphics-ideas",
    title: "12 Shop Window Graphics Ideas That Bring Walk-In Customers (Bangalore 2026)",
    description: "What to put on your shopfront glass, which film to use, and mistakes to avoid.",
    date: "2026-11-18",
  },
  {
    slug: "glass-door-safety-stickers-guide",
    title: "Glass Door Safety Stickers: Heights, Designs and Costs (2026 Guide)",
    description: "Where to place manifestation strips, design ideas and what it costs.",
    date: "2026-11-18",
  },
  {
    slug: "glass-film-for-clinics-and-schools",
    title: "Glass Film for Clinics and Schools: Privacy, Safety and Comfort Without Renovation",
    description: "Patient privacy, child safety, cooler classrooms and wayfinding with glass film.",
    date: "2026-11-18",
  },
  {
    slug: "how-to-remove-old-window-film",
    title: "How to Remove Old Window Film (and When to Call a Professional)",
    description: "Removing bubbled or purple film and glue safely, and when DIY isn't worth it.",
    date: "2026-11-18",
  },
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
