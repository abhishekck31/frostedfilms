// Bengaluru neighbourhoods served. Each entry has local detail so area pages are not copies of each other.
import { areaProfiles, type AreaProfile, type HomeType } from "@/lib/area-profiles";
import { northAreas } from "@/lib/areas-new/north";
import { eastAreas } from "@/lib/areas-new/east";
import { southAreas } from "@/lib/areas-new/south";
import { westAreas } from "@/lib/areas-new/west";
import { centralAreas } from "@/lib/areas-new/central";

export type { HomeType };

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
  /** Main building types, most common first. Drives the villa / apartment / office sections. */
  homes: HomeType[];
  /** Other spellings or names people search with. */
  aka?: string[];
  /** Blocks, stages, phases and sub-localities covered on this page. */
  subAreas?: string[];
};

type BaseArea = Omit<Area, "homes" | "aka" | "subAreas">;

const baseAreas: BaseArea[] = [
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

  // ── Added 2026-11-23: full-city coverage ──────────────────────────────

  // North
  {
    slug: "vidyaranyapura", name: "Vidyaranyapura", zone: "North", pincode: "560097",
    note: "Vidyaranyapura is mostly independent houses and duplexes on quiet, tree-lined roads. Owners usually want to frost street-facing windows and cut the heat on the top-floor rooms without making the house dark.",
    commonJobs: ["Frosted film for street-facing windows", "Sun control film for top-floor rooms", "Staircase and duplex glass film"],
    nearby: ["yelahanka", "sahakar-nagar", "jalahalli", "mathikere"],
  },
  {
    slug: "sanjay-nagar", name: "Sanjay Nagar", zone: "North", pincode: "560094",
    note: "Sanjay Nagar and the RMV 2nd Stage / Dollars Colony belt have large old bungalows and premium apartments. Clients here prefer near-invisible heat rejection and tasteful decorative film over mirror finishes.",
    commonJobs: ["Nano ceramic heat rejection film", "Decorative glass film", "Clinic and boutique glass branding"],
    nearby: ["hebbal", "rt-nagar", "sadashivanagar", "mathikere"],
  },
  {
    slug: "mathikere", name: "Mathikere", zone: "North", pincode: "560054",
    note: "Mathikere's student housing, coaching centres and small shops near MSRIT and IISc keep us busy with shopfront vinyl, office cabin frosting and privacy film for ground-floor homes.",
    commonJobs: ["Coaching centre glass branding", "Office cabin frosted film", "Ground-floor window privacy film"],
    nearby: ["sanjay-nagar", "malleshwaram", "yeshwanthpur", "jalahalli"],
  },
  {
    slug: "horamavu", name: "Horamavu", zone: "North", pincode: "560043",
    note: "Horamavu is a short drive from our HBR Layout workshop, so visits here are quick. New apartment blocks and builder floors along Horamavu Main Road and Agara Lake often face each other closely, which makes privacy film the top request.",
    commonJobs: ["Privacy film for closely facing flats", "Balcony door sun control film", "Bathroom window frosting"],
    nearby: ["hbr-layout", "kalyan-nagar", "ramamurthy-nagar", "banaswadi", "kasturi-nagar"],
  },
  {
    slug: "hegde-nagar", name: "Hegde Nagar", zone: "North", pincode: "560077",
    note: "Hegde Nagar's newer apartment projects and villas between Thanisandra and Yelahanka get open, unobstructed afternoon sun. Heat rejection film for living-room glass is what most residents call us for.",
    commonJobs: ["Heat rejection film for living rooms", "Villa window privacy film", "Gradient frosted film for balconies"],
    nearby: ["thanisandra", "jakkur", "kothanur", "yelahanka"],
  },
  {
    slug: "bagalur", name: "Bagalur", zone: "North", pincode: "562149",
    note: "Bagalur and the Hennur–Bagalur Road corridor near the airport are full of new gated villa layouts. Owners moving in want privacy and heat control done before the furniture arrives, often for the whole house at once.",
    commonJobs: ["Full-house sun control film", "Villa privacy and decorative film", "Skylight and glass roof film"],
    nearby: ["kothanur", "hennur", "yelahanka", "devanahalli"],
  },

  // East
  {
    slug: "kasturi-nagar", name: "Kasturi Nagar", zone: "East", pincode: "560043",
    note: "Kasturi Nagar is minutes from our workshop. Its compact independent houses sit close together, so frosted film for side windows and bathrooms is a daily job here, along with signage for the shops on the main road.",
    commonJobs: ["Side window frosted film", "Bathroom window frosting", "Shop glass vinyl"],
    nearby: ["ramamurthy-nagar", "banaswadi", "horamavu", "kr-puram"],
  },
  {
    slug: "lingarajapuram", name: "Lingarajapuram", zone: "East", pincode: "560084",
    note: "Lingarajapuram's family homes, churches and schools ask for practical glass work: frosted film for privacy, safety film for classrooms and clear UV film to stop furniture fading.",
    commonJobs: ["Frosted window film", "School safety film", "UV protection film"],
    nearby: ["kammanahalli", "frazer-town", "banaswadi", "richards-town"],
  },
  {
    slug: "richards-town", name: "Richards Town", zone: "East", pincode: "560005",
    note: "Richards Town and Cox Town have heritage bungalows with big wooden-framed windows. Owners want to keep the character, so clear UV film and subtle etched or fluted decorative films are our usual recommendation.",
    commonJobs: ["Clear UV protection film", "Etched and fluted decorative film", "Bathroom window frosting"],
    nearby: ["frazer-town", "lingarajapuram", "ulsoor", "kammanahalli"],
  },
  {
    slug: "old-airport-road", name: "Old Airport Road (HAL)", zone: "East", pincode: "560017",
    note: "Old Airport Road, HAL and Murugeshpalya mix corporate offices, car showrooms and hospitals along the main road with apartments behind it. Commercial sun control film and showroom glass branding are the big jobs here.",
    commonJobs: ["Showroom glass branding", "Commercial sun control film", "Hospital privacy film"],
    nearby: ["domlur", "indiranagar", "jeevan-bima-nagar", "marathahalli"],
  },
  {
    slug: "jeevan-bima-nagar", name: "Jeevan Bima Nagar", zone: "East", pincode: "560075",
    note: "Jeevan Bima Nagar's older independent houses and small clinics need glass refreshed rather than replaced. Frosted film over old clear glass and decorative film for front doors are popular here.",
    commonJobs: ["Frosted film over old glass", "Front door decorative film", "Clinic window privacy film"],
    nearby: ["indiranagar", "old-airport-road", "cv-raman-nagar", "kaggadasapura"],
  },
  {
    slug: "kaggadasapura", name: "Kaggadasapura", zone: "East", pincode: "560093",
    note: "Kaggadasapura's rental flats close to the Bagmane and CV Raman Nagar tech parks are mostly tenant-occupied, so removable privacy and sun control films that come off cleanly at move-out are what people ask for.",
    commonJobs: ["Removable privacy film for rented flats", "Sun control film", "Home office anti-glare film"],
    nearby: ["cv-raman-nagar", "jeevan-bima-nagar", "mahadevapura", "kr-puram"],
  },
  {
    slug: "kundalahalli", name: "Kundalahalli", zone: "East", pincode: "560037",
    note: "Kundalahalli, AECS Layout and the ITPL Main Road stretch have tech-park offices on one side and gated communities on the other. We do meeting-room frosting by day and west-facing balcony film for residents.",
    commonJobs: ["Meeting room frosted film", "Balcony door heat rejection film", "Glass manifestation strips"],
    nearby: ["brookefield", "marathahalli", "whitefield", "hoodi"],
  },
  {
    slug: "varthur", name: "Varthur", zone: "East", pincode: "560087",
    note: "Varthur, Gunjur and Panathur have filled up with new high-rise and villa projects. New owners usually want privacy for facing towers and heat control for big glass doors, ideally before they move in.",
    commonJobs: ["Privacy film for facing towers", "Sliding door heat rejection film", "Gradient frosted film"],
    nearby: ["whitefield", "bellandur", "kadubeesanahalli", "sarjapur"],
  },
  {
    slug: "kadugodi", name: "Kadugodi", zone: "East", pincode: "560067",
    note: "Kadugodi and Hope Farm sit at the far end of Whitefield near the metro terminal. Apartments, warehouses and small factories here ask for sun control film, blackout film and safety film.",
    commonJobs: ["Apartment sun control film", "Warehouse blackout film", "Safety & security film"],
    nearby: ["whitefield", "hoodi", "hoskote", "varthur"],
  },
  {
    slug: "kadubeesanahalli", name: "Kadubeesanahalli", zone: "East", pincode: "560103",
    note: "Kadubeesanahalli and the Outer Ring Road tech corridor near Prestige Tech Park and RMZ Ecospace bring us office fit-out jobs: frosted cabin glass, branded manifestation and glare control for desks near the façade.",
    commonJobs: ["Office cabin frosted film", "Branded glass manifestation", "Anti-glare film for workstations"],
    nearby: ["bellandur", "marathahalli", "varthur", "sarjapur-road"],
  },
  {
    slug: "harlur", name: "Harlur", zone: "East", pincode: "560102",
    note: "Harlur Road is lined with large gated apartment communities where society rules usually ban outside changes. We install neutral films from the inside that pass association approval and stay invisible from the street.",
    commonJobs: ["Society-approved sun control film", "Balcony privacy film", "Home office anti-glare film"],
    nearby: ["hsr-layout", "kasavanahalli", "sarjapur-road", "bellandur"],
  },
  {
    slug: "kasavanahalli", name: "Kasavanahalli", zone: "East", pincode: "560035",
    note: "Kasavanahalli and Carmelaram's apartment towers off Sarjapur Road face west towards HSR, so evenings are hot. Heat rejection film on balcony doors and bedroom windows is our most common job here.",
    commonJobs: ["West-facing heat rejection film", "Bedroom blackout film", "Balcony privacy film"],
    nearby: ["harlur", "sarjapur-road", "bellandur", "hsr-layout"],
  },
  {
    slug: "sarjapur", name: "Sarjapur", zone: "East", pincode: "562125",
    note: "Sarjapur town and the Dommasandra–Sarjapur stretch are packed with new villa plots and township projects. Owners here often do the whole house at once: privacy film, heat control and decorative glass.",
    commonJobs: ["Full-villa sun control film", "Decorative glass for doors and partitions", "Skylight glass film"],
    nearby: ["sarjapur-road", "varthur", "kasavanahalli", "electronic-city"],
  },
  {
    slug: "ejipura", name: "Ejipura", zone: "East", pincode: "560047",
    note: "Ejipura and Vivek Nagar's packed residential lanes and small offices between Koramangala and Domlur need privacy film for closely facing windows and cabin frosting for small offices.",
    commonJobs: ["Privacy film for facing windows", "Small office cabin frosting", "Shop glass vinyl"],
    nearby: ["koramangala", "domlur", "indiranagar", "ulsoor"],
  },
  {
    slug: "hoskote", name: "Hoskote", zone: "East", pincode: "562114",
    note: "Hoskote's warehouses, logistics parks and factories along Old Madras Road need hard-wearing work: blackout film, heat control for office blocks and safety film for glass near loading areas. We also serve the new villa layouts here.",
    commonJobs: ["Warehouse and factory blackout film", "Industrial sun control film", "Safety & security film"],
    nearby: ["kadugodi", "kr-puram", "whitefield"],
  },

  // South
  {
    slug: "madiwala", name: "Madiwala", zone: "South", pincode: "560068",
    note: "Madiwala's busy market, PG accommodation and small offices around Silk Board ask for shopfront vinyl, cabin frosting and quick, affordable privacy film.",
    commonJobs: ["Shop window vinyl printing", "Office cabin frosting", "Frosted window film"],
    nearby: ["koramangala", "btm-layout", "bommanahalli", "hsr-layout"],
  },
  {
    slug: "bommanahalli", name: "Bommanahalli", zone: "South", pincode: "560068",
    note: "Bommanahalli on Hosur Road has small offices, showrooms and apartment blocks right on the highway, where dust, noise and harsh sun make heat control and privacy film especially useful.",
    commonJobs: ["Showroom glass branding", "Sun control film", "Office partition frosting"],
    nearby: ["hsr-layout", "begur", "madiwala", "kudlu-gate"],
  },
  {
    slug: "begur", name: "Begur", zone: "South", pincode: "560068",
    note: "Begur and Hongasandra have grown fast with independent houses and mid-size apartments. Homeowners usually ask for frosted bathroom windows, sun control film and decorative film for main doors.",
    commonJobs: ["Bathroom window frosting", "Sun control film", "Main door decorative film"],
    nearby: ["bommanahalli", "akshayanagar", "hulimavu", "electronic-city"],
  },
  {
    slug: "akshayanagar", name: "Akshayanagar", zone: "South", pincode: "560068",
    note: "Akshayanagar's apartment communities and new independent homes off Bannerghatta Road and Begur Road keep us busy with balcony privacy and west-facing heat control.",
    commonJobs: ["Balcony privacy film", "West-facing heat rejection film", "Kids' room safety film"],
    nearby: ["begur", "hulimavu", "bannerghatta-road", "jp-nagar"],
  },
  {
    slug: "kudlu-gate", name: "Kudlu Gate", zone: "South", pincode: "560068",
    note: "Kudlu Gate and Singasandra have large apartment complexes and offices on Hosur Road. Residents want heat control that keeps their view; offices want frosting and branded glass.",
    commonJobs: ["Apartment heat rejection film", "Office frosted film", "Branded manifestation strips"],
    nearby: ["hsr-layout", "bommanahalli", "hosa-road", "electronic-city"],
  },
  {
    slug: "hosa-road", name: "Hosa Road", zone: "South", pincode: "560100",
    note: "Hosa Road, between Electronic City and Kudlu Gate, has new high-rise projects whose large glass doors and windows face open land and get direct sun. Sun control and privacy film are the top requests.",
    commonJobs: ["Sun control film for high-rise flats", "Privacy film", "Anti-glare film for home offices"],
    nearby: ["electronic-city", "kudlu-gate", "begur", "bommasandra"],
  },
  {
    slug: "bommasandra", name: "Bommasandra", zone: "South", pincode: "560099",
    note: "Bommasandra Industrial Area's factories, labs and corporate offices need safety film, blackout film for production floors and frosting for office cabins. We also serve the apartments along Hosur Road here.",
    commonJobs: ["Factory safety film", "Blackout film for production areas", "Office cabin frosting"],
    nearby: ["electronic-city", "hosa-road", "jigani", "attibele"],
  },
  {
    slug: "jigani", name: "Jigani", zone: "South", pincode: "560105",
    note: "Jigani's industrial area and the residential layouts around it ask for practical, durable films: heat control for factory offices, blackout film and frosted film for homes.",
    commonJobs: ["Industrial sun control film", "Blackout film", "Frosted window film"],
    nearby: ["bommasandra", "electronic-city", "attibele"],
  },
  {
    slug: "attibele", name: "Attibele", zone: "South", pincode: "562107",
    note: "Attibele, at the Karnataka–Tamil Nadu border on Hosur Road, has warehouses, factories and new plotted layouts. We do industrial film, showroom branding and home privacy work here.",
    commonJobs: ["Warehouse blackout and safety film", "Showroom glass branding", "Home privacy film"],
    nearby: ["bommasandra", "jigani", "electronic-city"],
  },
  {
    slug: "hulimavu", name: "Hulimavu", zone: "South", pincode: "560076",
    note: "Hulimavu, on Bannerghatta Road near the lake, has apartments and hospitals side by side. Residents ask for privacy and heat control; clinics ask for frosted film and patient-privacy glass.",
    commonJobs: ["Apartment privacy film", "Clinic frosted film", "Sun control film"],
    nearby: ["bannerghatta-road", "arekere", "akshayanagar", "begur"],
  },
  {
    slug: "arekere", name: "Arekere", zone: "South", pincode: "560076",
    note: "Arekere and Bilekahalli sit between Bannerghatta Road and the IIM-B campus, with gated apartments and independent homes. West-facing heat and facing-window privacy are what we fix most here.",
    commonJobs: ["West-facing heat rejection film", "Facing-window privacy film", "Decorative glass film"],
    nearby: ["bannerghatta-road", "hulimavu", "btm-layout", "jp-nagar"],
  },
  {
    slug: "uttarahalli", name: "Uttarahalli", zone: "South", pincode: "560061",
    note: "Uttarahalli's independent houses and growing apartments off Uttarahalli Main Road ask for frosted film for bathrooms and staircases and affordable sun control film for upper floors.",
    commonJobs: ["Bathroom and staircase frosting", "Sun control film for upper floors", "Main door decorative film"],
    nearby: ["banashankari", "kumaraswamy-layout", "kanakapura-road", "rajarajeshwari-nagar"],
  },
  {
    slug: "kumaraswamy-layout", name: "Kumaraswamy Layout", zone: "South", pincode: "560078",
    note: "Kumaraswamy Layout is a settled residential area of independent homes with home businesses and small clinics. Frosted film, decorative film and clinic branding are typical jobs.",
    commonJobs: ["Frosted window film", "Decorative door glass film", "Clinic glass branding"],
    nearby: ["jp-nagar", "banashankari", "uttarahalli", "padmanabhanagar"],
  },
  {
    slug: "padmanabhanagar", name: "Padmanabhanagar", zone: "South", pincode: "560070",
    note: "Padmanabhanagar's independent houses often have large front windows on busy roads. Privacy film that still lets in daylight and heat control for south-west-facing rooms are the usual requests.",
    commonJobs: ["Daylight privacy film", "Sun control film", "Bathroom window frosting"],
    nearby: ["banashankari", "kumaraswamy-layout", "jayanagar", "girinagar"],
  },
  {
    slug: "girinagar", name: "Girinagar", zone: "South", pincode: "560085",
    note: "Girinagar and Kathriguppe are residential neighbourhoods with busy commercial streets. We split our work here between shopfront graphics and home frosted and sun control film.",
    commonJobs: ["Shopfront glass graphics", "Frosted window film", "Sun control film"],
    nearby: ["banashankari", "padmanabhanagar", "basavanagudi", "rajarajeshwari-nagar"],
  },
  {
    slug: "kanakapura-road", name: "Kanakapura Road", zone: "South", pincode: "560062",
    note: "Kanakapura Road, from Konanakunte to Talaghattapura, has rapidly grown into a corridor of large apartment projects. Facing-tower privacy, balcony heat control and society-approved films are our main work here.",
    commonJobs: ["Facing-tower privacy film", "Balcony heat rejection film", "Society-approved neutral film"],
    nearby: ["jp-nagar", "uttarahalli", "banashankari", "kumaraswamy-layout"],
  },

  // West
  {
    slug: "basaveshwaranagar", name: "Basaveshwaranagar", zone: "West", pincode: "560079",
    note: "Basaveshwaranagar's large independent houses, hospitals and showrooms ask for everything from decorative door glass to clinic privacy film and showroom branding.",
    commonJobs: ["Decorative door glass film", "Hospital privacy film", "Showroom glass branding"],
    nearby: ["rajajinagar", "vijayanagar", "mahalakshmi-layout", "nandini-layout"],
  },
  {
    slug: "mahalakshmi-layout", name: "Mahalakshmi Layout", zone: "West", pincode: "560086",
    note: "Mahalakshmi Layout is mostly independent homes, many of them older buildings with clear glass. Frosted film for bathrooms and street-facing rooms, plus sun control film for upper floors, keeps us busy here.",
    commonJobs: ["Frosted film for old clear glass", "Sun control film", "Staircase glass film"],
    nearby: ["rajajinagar", "basaveshwaranagar", "nandini-layout", "malleshwaram"],
  },
  {
    slug: "nandini-layout", name: "Nandini Layout", zone: "West", pincode: "560096",
    note: "Nandini Layout's residential streets and small commercial units near Tumkur Road need affordable privacy film, cabin frosting and shopfront vinyl.",
    commonJobs: ["Privacy window film", "Cabin frosting", "Shopfront vinyl"],
    nearby: ["mahalakshmi-layout", "peenya", "yeshwanthpur", "basaveshwaranagar"],
  },
  {
    slug: "nagarbhavi", name: "Nagarbhavi", zone: "West", pincode: "560072",
    note: "Nagarbhavi's spacious independent houses and new apartments near the Outer Ring Road face open land to the west and get strong afternoon sun. Heat rejection and reflective films are popular here.",
    commonJobs: ["Heat rejection film", "Reflective sun film", "Decorative glass film"],
    nearby: ["vijayanagar", "chandra-layout", "rajarajeshwari-nagar", "basaveshwaranagar"],
  },
  {
    slug: "chandra-layout", name: "Chandra Layout", zone: "West", pincode: "560040",
    note: "Chandra Layout and Attiguppe have independent homes and busy shops along the metro line. Frosted film for privacy from the elevated metro and shop glass branding are frequent jobs.",
    commonJobs: ["Privacy film facing the metro line", "Shop glass branding", "Sun control film"],
    nearby: ["vijayanagar", "nagarbhavi", "magadi-road", "mysore-road"],
  },
  {
    slug: "rajarajeshwari-nagar", name: "Rajarajeshwari Nagar", zone: "West", pincode: "560098",
    note: "Rajarajeshwari Nagar (RR Nagar) is a large residential area with independent houses, villas and apartments. Owners here commonly do sun control film for the whole west side of the house plus frosting for bathrooms.",
    commonJobs: ["Whole-house sun control film", "Bathroom window frosting", "Villa decorative film"],
    nearby: ["kengeri", "nagarbhavi", "uttarahalli", "mysore-road"],
  },
  {
    slug: "kengeri", name: "Kengeri", zone: "West", pincode: "560060",
    note: "Kengeri and Kengeri Satellite Town on Mysore Road have growing apartment projects, colleges and small industries. We do residential privacy and sun control film as well as institutional and industrial work here.",
    commonJobs: ["Apartment sun control film", "College glass safety film", "Industrial blackout film"],
    nearby: ["rajarajeshwari-nagar", "mysore-road", "nagarbhavi"],
  },
  {
    slug: "mysore-road", name: "Mysore Road", zone: "West", pincode: "560026",
    note: "Mysore Road, from Bapuji Nagar to Nayandahalli, has showrooms, warehouses and dense housing. Showroom branding, warehouse blackout film and home privacy film are the common jobs.",
    commonJobs: ["Showroom glass branding", "Warehouse blackout film", "Home privacy film"],
    nearby: ["chandra-layout", "vijayanagar", "rajarajeshwari-nagar", "kengeri"],
  },
  {
    slug: "magadi-road", name: "Magadi Road", zone: "West", pincode: "560023",
    note: "Magadi Road and Kamakshipalya are busy with retail shops, wholesale units and dense housing. Shopfront vinyl and graphics, one-way vision film and privacy film are what we install most here.",
    commonJobs: ["Shopfront vinyl and graphics", "One-way vision film", "Privacy window film"],
    nearby: ["vijayanagar", "rajajinagar", "chandra-layout", "basaveshwaranagar"],
  },
  {
    slug: "jalahalli", name: "Jalahalli", zone: "West", pincode: "560013",
    note: "Jalahalli and the area around HMT and BEL have institutional campuses, apartment blocks and older quarters. Safety film, sun control film and frosted film for privacy are typical jobs here.",
    commonJobs: ["Safety & security film", "Sun control film", "Frosted window film"],
    nearby: ["peenya", "dasarahalli", "vidyaranyapura", "mathikere"],
  },
  {
    slug: "dasarahalli", name: "Dasarahalli", zone: "West", pincode: "560057",
    note: "Dasarahalli and Bagalagunte on Tumkur Road combine small factories near Peenya with dense residential lanes. We do industrial blackout and safety film alongside home privacy work.",
    commonJobs: ["Industrial blackout film", "Safety film", "Home privacy film"],
    nearby: ["peenya", "jalahalli", "nelamangala"],
  },
  {
    slug: "nelamangala", name: "Nelamangala", zone: "West", pincode: "562123",
    note: "Nelamangala, on the Tumkur and Hassan highways, is a hub for warehouses and logistics parks with new residential layouts. Warehouse office heat control, blackout film and safety film are our main jobs here.",
    commonJobs: ["Warehouse office sun control film", "Blackout film", "Safety & security film"],
    nearby: ["dasarahalli", "peenya"],
  },

  // Central
  {
    slug: "shivajinagar", name: "Shivajinagar", zone: "Central", pincode: "560051",
    note: "Shivajinagar's busy commercial streets and Commercial Street shops need eye-catching shopfront graphics, one-way vision film and frosted logo work that holds up to heavy foot traffic.",
    commonJobs: ["Shopfront glass graphics", "One-way vision film", "Frosted logo stickers"],
    nearby: ["mg-road", "frazer-town", "vasanth-nagar", "ulsoor"],
  },
  {
    slug: "vasanth-nagar", name: "Vasanth Nagar", zone: "Central", pincode: "560052",
    note: "Vasanth Nagar and Cunningham Road have corporate offices, upscale clinics, restaurants and premium residences. Clients here expect polished results: branded office manifestation, decorative film and invisible heat rejection.",
    commonJobs: ["Branded office manifestation", "Decorative glass film", "Nano ceramic heat rejection film"],
    nearby: ["shivajinagar", "sadashivanagar", "mg-road", "seshadripuram"],
  },
  {
    slug: "sadashivanagar", name: "Sadashivanagar", zone: "Central", pincode: "560080",
    note: "Sadashivanagar's large bungalows and premium homes have tall windows and glass façades. Owners prefer clear heat rejection, UV protection that keeps the view, and custom decorative glass.",
    commonJobs: ["Clear heat rejection film", "UV protection film", "Custom decorative glass film"],
    nearby: ["sanjay-nagar", "malleshwaram", "vasanth-nagar", "rt-nagar"],
  },
  {
    slug: "richmond-town", name: "Richmond Town", zone: "Central", pincode: "560025",
    note: "Richmond Town, Langford Town and Residency Road combine offices, boutique hotels, cafés and heritage homes. Café branding, office frosting and heritage-friendly clear UV film are typical jobs.",
    commonJobs: ["Café and restaurant glass branding", "Office frosted film", "Clear UV film for heritage homes"],
    nearby: ["mg-road", "shanti-nagar", "koramangala", "ulsoor"],
  },
  {
    slug: "shanti-nagar", name: "Shanti Nagar", zone: "Central", pincode: "560027",
    note: "Shanti Nagar and Wilson Garden are central residential and commercial areas close to Lalbagh. Clinics, small offices and homes here book frosted film, cabin frosting and sun control film.",
    commonJobs: ["Clinic frosted film", "Office cabin frosting", "Sun control film"],
    nearby: ["richmond-town", "jayanagar", "koramangala", "basavanagudi"],
  },
  {
    slug: "seshadripuram", name: "Seshadripuram", zone: "Central", pincode: "560020",
    note: "Seshadripuram and Kumara Park have colleges, coaching centres, hospitals and older homes. Classroom safety film, hospital privacy film and coaching-centre branding are frequent jobs here.",
    commonJobs: ["Classroom safety film", "Hospital privacy film", "Coaching centre glass branding"],
    nearby: ["malleshwaram", "vasanth-nagar", "chickpet", "rajajinagar"],
  },
  {
    slug: "chickpet", name: "Chickpet", zone: "Central", pincode: "560053",
    note: "Chickpet, Avenue Road, KR Market and the Majestic area are Bengaluru's wholesale heart. Shops here want bold shopfront vinyl, radium signage and glass branding, installed quickly so trade is barely interrupted.",
    commonJobs: ["Shopfront vinyl printing", "Radium sticker signage", "Showroom glass branding"],
    nearby: ["seshadripuram", "chamrajpet", "basavanagudi", "shivajinagar"],
  },
  {
    slug: "chamrajpet", name: "Chamrajpet", zone: "Central", pincode: "560018",
    note: "Chamrajpet is one of Bengaluru's oldest neighbourhoods: traditional homes, printing presses and family businesses. Frosted film for old windows, decorative film and shop branding are our usual work here.",
    commonJobs: ["Frosted film for old windows", "Decorative glass film", "Shop glass branding"],
    nearby: ["chickpet", "basavanagudi", "vijayanagar", "mysore-road"],
  },
];

export const areas: Area[] = [
  ...baseAreas.map((a): Area => {
    const profile: AreaProfile | undefined = areaProfiles[a.slug];
    return { ...a, ...profile, homes: profile?.homes ?? ["houses", "apartments"] };
  }),
  ...northAreas,
  ...eastAreas,
  ...southAreas,
  ...westAreas,
  ...centralAreas,
];

const bySlug = new Map(areas.map((a) => [a.slug, a]));

export function getArea(slug: string): Area | undefined {
  return bySlug.get(slug);
}

/**
 * Nearby areas for internal linking: the area's own list plus every area that lists it,
 * so older pages automatically link to newer neighbours.
 */
export function getNearbyAreas(slug: string, max = 10): Area[] {
  const area = getArea(slug);
  if (!area) return [];
  const slugs = new Set(area.nearby);
  for (const a of areas) if (a.nearby.includes(slug)) slugs.add(a.slug);
  slugs.delete(slug);
  return Array.from(slugs)
    .map(getArea)
    .filter((a): a is Area => Boolean(a))
    .slice(0, max);
}
