// Bengaluru neighbourhoods served. Each entry has local detail so area pages are not copies of each other.

export type Area = {
  slug: string;
  name: string;
  zone: "North" | "East" | "South" | "West" | "Central";
  pincode: string;
  /** Local context: what the area is like and what clients there usually need. */
  note: string;
  /** The kinds of glass work most common in this area. */
  commonJobs: string[];
  nearby: string[];
};

export const areas: Area[] = [
  {
    slug: "hbr-layout", name: "HBR Layout", zone: "North", pincode: "560043",
    note: "HBR Layout is home base — our workshop is on 5th Cross, 2nd Block, so site visits here are usually same-day. Independent houses, new builder floors and ground-floor shops make up most of our local work.",
    commonJobs: ["Frosted film for street-facing windows", "Sun control film for west-facing rooms", "Shop glass branding"],
    nearby: ["kalyan-nagar", "hennur", "banaswadi", "nagawara", "kammanahalli"],
  },
  {
    slug: "kalyan-nagar", name: "Kalyan Nagar", zone: "North", pincode: "560043",
    note: "Kalyan Nagar's mix of cafés, clinics and independent homes keeps us busy with both shopfront branding and home privacy films. It is a few minutes from our HBR Layout workshop.",
    commonJobs: ["Café and clinic glass branding", "Bathroom window frosting", "Sun control film"],
    nearby: ["hbr-layout", "kammanahalli", "banaswadi", "hennur"],
  },
  {
    slug: "hennur", name: "Hennur", zone: "North", pincode: "560043",
    note: "Hennur Road's high-rise apartment projects have large sliding balcony doors that take full afternoon sun — heat rejection and privacy films are the most requested jobs here.",
    commonJobs: ["Balcony door sun control film", "Apartment privacy film", "Reflective film for high floors"],
    nearby: ["hbr-layout", "kalyan-nagar", "thanisandra", "kothanur"],
  },
  {
    slug: "kothanur", name: "Kothanur", zone: "North", pincode: "560077",
    note: "Kothanur and the Hennur–Bagalur Road stretch are filled with new villas and gated communities where owners want privacy without losing their open views.",
    commonJobs: ["Villa window privacy film", "Decorative glass film", "Sun control film"],
    nearby: ["hennur", "thanisandra", "hbr-layout"],
  },
  {
    slug: "banaswadi", name: "Banaswadi", zone: "East", pincode: "560043",
    note: "Banaswadi sits right next to our workshop. Older independent homes and busy main-road shops here often need glass updated without replacing it.",
    commonJobs: ["Frosted film for old glass windows", "Shop window vinyl printing", "Blackout film"],
    nearby: ["hbr-layout", "kammanahalli", "ramamurthy-nagar", "frazer-town"],
  },
  {
    slug: "kammanahalli", name: "Kammanahalli", zone: "East", pincode: "560084",
    note: "Kammanahalli's restaurant and retail strip is one of our most frequent locations for glass branding, one-way vision film and printed window graphics.",
    commonJobs: ["One-way vision window graphics", "Restaurant glass branding", "Frosted logo stickers"],
    nearby: ["kalyan-nagar", "banaswadi", "hbr-layout", "rt-nagar"],
  },
  {
    slug: "nagawara", name: "Nagawara", zone: "North", pincode: "560045",
    note: "Nagawara and the Manyata Tech Park belt need office-grade work — meeting-room frosting, glass manifestation strips and heat control for large façades.",
    commonJobs: ["Office cabin frosted film", "Glass partition frosting", "Commercial sun control film"],
    nearby: ["hbr-layout", "hebbal", "thanisandra", "rt-nagar"],
  },
  {
    slug: "thanisandra", name: "Thanisandra", zone: "North", pincode: "560077",
    note: "Thanisandra Main Road's apartment complexes face Manyata and get strong west sun. Residents ask most often for sun control film that keeps the view.",
    commonJobs: ["Sun control film for apartments", "Balcony privacy film", "Bathroom frosting"],
    nearby: ["nagawara", "hennur", "jakkur", "kothanur"],
  },
  {
    slug: "hebbal", name: "Hebbal", zone: "North", pincode: "560024",
    note: "Hebbal's lake-facing apartments and the offices along Outer Ring Road have big glass areas — heat rejection and glare control are what clients need most.",
    commonJobs: ["Heat rejection film", "Glare control film for offices", "Reflective film"],
    nearby: ["nagawara", "rt-nagar", "sahakar-nagar", "yelahanka"],
  },
  {
    slug: "rt-nagar", name: "RT Nagar", zone: "North", pincode: "560032",
    note: "RT Nagar is mostly independent homes set close together, so window-to-window privacy is the usual concern. Frosted and decorative films solve it without blocking light.",
    commonJobs: ["Frosted window film", "Decorative glass film", "Bathroom window frosting"],
    nearby: ["hebbal", "kammanahalli", "nagawara", "malleshwaram"],
  },
  {
    slug: "sahakar-nagar", name: "Sahakar Nagar", zone: "North", pincode: "560092",
    note: "Sahakar Nagar's quiet residential layouts and clinics around the main road regularly book privacy films and clinic glass branding.",
    commonJobs: ["Clinic glass frosting", "Home privacy film", "Sun control film"],
    nearby: ["hebbal", "yelahanka", "jakkur"],
  },
  {
    slug: "jakkur", name: "Jakkur", zone: "North", pincode: "560064",
    note: "Jakkur's newer villa projects near the airport road use a lot of glass. We usually combine sun control on exterior windows with decorative film inside.",
    commonJobs: ["Villa sun control film", "Decorative glass film", "Skylight heat control"],
    nearby: ["yelahanka", "thanisandra", "sahakar-nagar"],
  },
  {
    slug: "yelahanka", name: "Yelahanka", zone: "North", pincode: "560064",
    note: "Yelahanka's mix of old town homes and new gated communities means everything from simple bathroom frosting to full-villa sun control projects.",
    commonJobs: ["Sun control film", "Frosted film", "Safety window film"],
    nearby: ["jakkur", "hebbal", "sahakar-nagar", "devanahalli"],
  },
  {
    slug: "devanahalli", name: "Devanahalli", zone: "North", pincode: "562110",
    note: "Near the airport, Devanahalli's warehouses, offices and new plotted developments call for large-area work — bulk sun control, safety film and vinyl branding.",
    commonJobs: ["Bulk commercial sun control film", "Safety & security film", "Vinyl signage"],
    nearby: ["yelahanka", "jakkur"],
  },
  {
    slug: "indiranagar", name: "Indiranagar", zone: "East", pincode: "560038",
    note: "On 100 Feet Road and 12th Main, Indiranagar's boutiques, restaurants and studios want glass that looks premium — decorative film, printed graphics and frosted logos.",
    commonJobs: ["Storefront glass branding", "Decorative glass film", "Frosted logo stickers"],
    nearby: ["domlur", "ulsoor", "cv-raman-nagar", "koramangala"],
  },
  {
    slug: "domlur", name: "Domlur", zone: "East", pincode: "560071",
    note: "Domlur's office buildings along the Old Airport Road corridor book us for meeting-room frosting and heat control on glass façades.",
    commonJobs: ["Office cabin frosted film", "Commercial sun control film", "Glass manifestation strips"],
    nearby: ["indiranagar", "koramangala", "ulsoor"],
  },
  {
    slug: "cv-raman-nagar", name: "CV Raman Nagar", zone: "East", pincode: "560093",
    note: "CV Raman Nagar, with its research campuses and apartment blocks, mostly needs office glass privacy and residential sun control film.",
    commonJobs: ["Glass partition frosting", "Sun control film", "Privacy window film"],
    nearby: ["indiranagar", "kr-puram", "domlur"],
  },
  {
    slug: "ulsoor", name: "Ulsoor", zone: "Central", pincode: "560008",
    note: "Ulsoor's older bungalows and offices near the lake often have large, original glass panes. Film gives them privacy and heat control without replacing heritage frames.",
    commonJobs: ["Sun control film for old windows", "Frosted film", "Decorative glass film"],
    nearby: ["indiranagar", "mg-road", "frazer-town"],
  },
  {
    slug: "frazer-town", name: "Frazer Town", zone: "East", pincode: "560005",
    note: "Frazer Town's shops and homes along Mosque Road and Coles Road book everything from shop vinyl graphics to bedroom blackout film.",
    commonJobs: ["Shop vinyl printing", "Blackout film", "Frosted film"],
    nearby: ["banaswadi", "ulsoor", "mg-road"],
  },
  {
    slug: "ramamurthy-nagar", name: "Ramamurthy Nagar", zone: "East", pincode: "560016",
    note: "Ramamurthy Nagar is close to our base and full of independent homes and growing commercial streets — privacy and sun control film are the most common jobs.",
    commonJobs: ["Frosted window film", "Sun control film", "Shop glass branding"],
    nearby: ["banaswadi", "kr-puram", "hbr-layout"],
  },
  {
    slug: "kr-puram", name: "KR Puram", zone: "East", pincode: "560036",
    note: "KR Puram connects Old Madras Road to the Whitefield corridor. Apartments here deal with traffic noise, dust and strong afternoon sun.",
    commonJobs: ["Sun control film", "Apartment privacy film", "Safety film"],
    nearby: ["ramamurthy-nagar", "mahadevapura", "cv-raman-nagar", "hoodi"],
  },
  {
    slug: "mahadevapura", name: "Mahadevapura", zone: "East", pincode: "560048",
    note: "Mahadevapura's tech parks and large apartment communities make it one of our busiest office-film areas.",
    commonJobs: ["Office cabin frosted film", "Glass partition frosting", "Heat rejection film"],
    nearby: ["kr-puram", "hoodi", "whitefield", "marathahalli"],
  },
  {
    slug: "hoodi", name: "Hoodi", zone: "East", pincode: "560048",
    note: "Hoodi has many new apartment towers and co-working offices. Floor-to-ceiling glass here makes sun control film almost essential.",
    commonJobs: ["Sun control film", "Co-working glass branding", "Privacy film"],
    nearby: ["mahadevapura", "whitefield", "kr-puram"],
  },
  {
    slug: "whitefield", name: "Whitefield", zone: "East", pincode: "560066",
    note: "Whitefield and the ITPL/EPIP tech corridor are where most of our corporate work happens — cabin frosting, logo films and façade heat control for offices, plus villa projects in surrounding communities.",
    commonJobs: ["Office cabin frosted film", "Custom logo glass film", "Commercial sun control film"],
    nearby: ["brookefield", "hoodi", "mahadevapura", "marathahalli"],
  },
  {
    slug: "brookefield", name: "Brookefield", zone: "East", pincode: "560037",
    note: "Brookefield's apartments and ITPL-facing offices ask for a mix of residential sun control and corporate frosting.",
    commonJobs: ["Sun control film", "Office frosted film", "Bathroom frosting"],
    nearby: ["whitefield", "marathahalli", "mahadevapura"],
  },
  {
    slug: "marathahalli", name: "Marathahalli", zone: "East", pincode: "560037",
    note: "Marathahalli's Outer Ring Road offices and dense apartment clusters keep demand high for both commercial glass films and home privacy solutions.",
    commonJobs: ["Commercial sun control film", "Office cabin film", "Apartment privacy film"],
    nearby: ["brookefield", "bellandur", "whitefield", "mahadevapura"],
  },
  {
    slug: "bellandur", name: "Bellandur", zone: "East", pincode: "560103",
    note: "Bellandur's ORR tech parks and premium apartment towers have huge glass surfaces — heat rejection film and meeting-room privacy film are our standard jobs here.",
    commonJobs: ["Heat rejection film", "Office cabin frosted film", "Reflective film for high-rises"],
    nearby: ["marathahalli", "sarjapur-road", "hsr-layout"],
  },
  {
    slug: "sarjapur-road", name: "Sarjapur Road", zone: "East", pincode: "560035",
    note: "Sarjapur Road's large gated communities and villa projects have balconies and staircases that catch full sun, along with neighbours close by.",
    commonJobs: ["Villa sun control film", "Staircase privacy frosting", "Decorative glass film"],
    nearby: ["bellandur", "hsr-layout", "electronic-city"],
  },
  {
    slug: "koramangala", name: "Koramangala", zone: "South", pincode: "560034",
    note: "Koramangala's startup offices, cafés and premium homes book more custom-logo frosting and printed glass graphics than any other area we serve.",
    commonJobs: ["Startup office glass branding", "Custom logo glass film", "Café window graphics"],
    nearby: ["hsr-layout", "btm-layout", "indiranagar", "domlur"],
  },
  {
    slug: "hsr-layout", name: "HSR Layout", zone: "South", pincode: "560102",
    note: "HSR Layout's mix of startups in converted homes and residential sectors means we often frost a home office and its bathroom in the same visit.",
    commonJobs: ["Home office glass frosting", "Startup glass branding", "Sun control film"],
    nearby: ["koramangala", "btm-layout", "bellandur", "sarjapur-road"],
  },
  {
    slug: "btm-layout", name: "BTM Layout", zone: "South", pincode: "560076",
    note: "BTM Layout's PGs, coaching centres and dense housing need affordable privacy — frosted film and one-way vision film are the most common requests.",
    commonJobs: ["Frosted film for PGs & hostels", "One-way vision film", "Vinyl signage"],
    nearby: ["hsr-layout", "koramangala", "jp-nagar", "bannerghatta-road"],
  },
  {
    slug: "bannerghatta-road", name: "Bannerghatta Road", zone: "South", pincode: "560076",
    note: "Bannerghatta Road's hospitals, showrooms and apartment towers book us for clinic privacy film, showroom branding and residential sun control.",
    commonJobs: ["Hospital & clinic glass frosting", "Showroom glass branding", "Sun control film"],
    nearby: ["btm-layout", "jp-nagar", "electronic-city"],
  },
  {
    slug: "jp-nagar", name: "JP Nagar", zone: "South", pincode: "560078",
    note: "JP Nagar's spacious independent homes and established apartments often need old windows upgraded with heat control or privacy film.",
    commonJobs: ["Sun control film", "Decorative glass film", "Frosted film"],
    nearby: ["jayanagar", "btm-layout", "bannerghatta-road", "banashankari"],
  },
  {
    slug: "jayanagar", name: "Jayanagar", zone: "South", pincode: "560041",
    note: "Jayanagar's traditional homes and its busy 4th Block shops want privacy for pooja rooms and living areas, plus glass branding for storefronts.",
    commonJobs: ["Decorative film for pooja rooms", "Shop glass branding", "Frosted film"],
    nearby: ["jp-nagar", "basavanagudi", "banashankari", "btm-layout"],
  },
  {
    slug: "basavanagudi", name: "Basavanagudi", zone: "South", pincode: "560004",
    note: "Basavanagudi's heritage homes have beautiful old windows. Owners choose film because it adds privacy and heat control without changing the original glass.",
    commonJobs: ["Decorative glass film", "Sun control film", "Frosted film"],
    nearby: ["jayanagar", "banashankari", "malleshwaram"],
  },
  {
    slug: "banashankari", name: "Banashankari", zone: "South", pincode: "560070",
    note: "Banashankari's large residential stages are mostly independent homes. Bathroom frosting, street-facing privacy and sun control make up most of our work.",
    commonJobs: ["Bathroom window frosting", "Privacy window film", "Sun control film"],
    nearby: ["jayanagar", "jp-nagar", "basavanagudi"],
  },
  {
    slug: "electronic-city", name: "Electronic City", zone: "South", pincode: "560100",
    note: "Electronic City's tech campuses, factories and nearby apartments need commercial film at scale — heat rejection for façades and frosting for office interiors.",
    commonJobs: ["Commercial sun control film", "Office glass frosting", "Safety & security film"],
    nearby: ["bannerghatta-road", "sarjapur-road", "hsr-layout"],
  },
  {
    slug: "malleshwaram", name: "Malleshwaram", zone: "West", pincode: "560003",
    note: "Malleshwaram's traditional homes and Sampige Road shops want glass solutions that look tasteful — decorative films and subtle frosting are the favourites.",
    commonJobs: ["Decorative glass film", "Shop glass branding", "Frosted film"],
    nearby: ["rajajinagar", "yeshwanthpur", "rt-nagar", "basavanagudi"],
  },
  {
    slug: "rajajinagar", name: "Rajajinagar", zone: "West", pincode: "560010",
    note: "Rajajinagar's commercial streets and residential blocks book shop-window printing and home privacy film in roughly equal measure.",
    commonJobs: ["Shop window vinyl printing", "Frosted film", "Sun control film"],
    nearby: ["malleshwaram", "vijayanagar", "yeshwanthpur"],
  },
  {
    slug: "yeshwanthpur", name: "Yeshwanthpur", zone: "West", pincode: "560022",
    note: "Yeshwanthpur's malls, offices and apartment towers near Tumkur Road need glare control, privacy and commercial branding.",
    commonJobs: ["Commercial sun control film", "Glass branding", "Apartment privacy film"],
    nearby: ["malleshwaram", "rajajinagar", "peenya"],
  },
  {
    slug: "peenya", name: "Peenya", zone: "West", pincode: "560058",
    note: "Peenya Industrial Area's factories and offices need practical, hard-wearing films — safety film, sun control and blackout film for production areas.",
    commonJobs: ["Safety & security film", "Industrial sun control film", "Blackout film"],
    nearby: ["yeshwanthpur", "rajajinagar"],
  },
  {
    slug: "vijayanagar", name: "Vijayanagar", zone: "West", pincode: "560040",
    note: "Vijayanagar's busy residential neighbourhoods and shops along the main roads regularly need privacy film and shopfront graphics.",
    commonJobs: ["Frosted window film", "Shop vinyl graphics", "Sun control film"],
    nearby: ["rajajinagar", "basavanagudi", "banashankari"],
  },
  {
    slug: "mg-road", name: "MG Road", zone: "Central", pincode: "560001",
    note: "MG Road, Brigade Road and the CBD's office towers and retail outlets need premium glass branding and façade heat control.",
    commonJobs: ["Retail glass branding", "Commercial sun control film", "Office cabin frosted film"],
    nearby: ["ulsoor", "frazer-town", "indiranagar"],
  },
];

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
