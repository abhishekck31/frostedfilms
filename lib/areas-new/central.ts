import type { Area } from "@/lib/areas";

// Central Bengaluru localities and CBD streets added 2026-11-27.
export const centralAreas: Area[] = [
  {
    slug: "ashok-nagar", name: "Ashok Nagar", zone: "Central", pincode: "560025", homes: ["offices", "shops", "apartments"],
    note: "Ashok Nagar, around Brigade Road and the Garuda Mall area, has offices, retail stores and premium apartments. Office glass frosting, storefront branding and clear heat rejection film for apartments are our main jobs here.",
    commonJobs: ["Office glass frosting", "Storefront glass branding", "Clear heat rejection film"],
    nearby: ["brigade-road", "richmond-town", "langford-town", "mg-road"],
  },
  {
    slug: "brigade-road", name: "Brigade Road", zone: "Central", pincode: "560025", homes: ["shops", "offices"],
    note: "Brigade Road is one of Bengaluru's busiest shopping streets, packed with fashion stores, restaurants and offices above them. Shopfront graphics, one-way vision film and office frosting have to go up quickly, often overnight, so trade is not interrupted.",
    commonJobs: ["Shopfront window graphics", "One-way vision film", "Office cabin frosting"],
    nearby: ["mg-road", "church-street", "ashok-nagar", "residency-road"],
  },
  {
    slug: "church-street", name: "Church Street", zone: "Central", pincode: "560001", homes: ["shops", "offices"],
    note: "Church Street's cafés, pubs, bookshops and co-working spaces want glass that looks good and gets noticed. Frosted logo stickers, printed window graphics and decorative film are the usual jobs here.",
    commonJobs: ["Frosted logo stickers", "Printed window graphics", "Decorative glass film"],
    nearby: ["mg-road", "brigade-road", "residency-road", "cubbon-park"],
  },
  {
    slug: "commercial-street", name: "Commercial Street", zone: "Central", pincode: "560001", homes: ["shops"],
    note: "Commercial Street's shops, jewellers and boutiques compete for attention on every metre of glass. Printed shopfront graphics, festive window displays and UV film to stop merchandise fading are what we install most.",
    commonJobs: ["Shopfront window graphics", "UV protection film for displays", "Frosted logo branding"],
    nearby: ["shivajinagar", "mg-road", "infantry-road", "cunningham-road"],
  },
  {
    slug: "cottonpet", name: "Cottonpet", zone: "Central", pincode: "560053", homes: ["shops", "industrial"],
    note: "Cottonpet, near Majestic and Chickpet, is full of wholesale shops, godowns and small workshops. Shop vinyl graphics, radium signage and blackout film for storage rooms are common jobs.",
    commonJobs: ["Shop vinyl graphics", "Radium signage", "Godown blackout film"],
    nearby: ["chickpet", "majestic", "sultanpet", "chamrajpet"],
  },
  {
    slug: "cubbon-park", name: "Cubbon Park", zone: "Central", pincode: "560001", homes: ["offices"],
    note: "The offices, banks and government buildings around Cubbon Park and Kasturba Road have large glass façades. Clear heat rejection film, cabin frosting and glass manifestation strips are our main work here.",
    commonJobs: ["Clear heat rejection film", "Office cabin frosting", "Glass manifestation strips"],
    nearby: ["mg-road", "lavelle-road", "church-street", "vasanth-nagar"],
  },
  {
    slug: "cunningham-road", name: "Cunningham Road", zone: "Central", pincode: "560052", homes: ["offices", "shops", "apartments"],
    note: "Cunningham Road has corporate offices, showrooms, hospitals and luxury apartments. Clinic privacy film, showroom glass branding and premium clear heat film are frequent jobs here.",
    commonJobs: ["Clinic privacy film", "Showroom glass branding", "Clear heat rejection film"],
    nearby: ["vasanth-nagar", "millers-road", "palace-road", "infantry-road"],
  },
  {
    slug: "gandhinagar", name: "Gandhinagar", zone: "Central", pincode: "560009", homes: ["shops", "offices"],
    note: "Gandhinagar, next to Majestic, has hotels, cinemas, lodges and wholesale shops. Hotel window privacy film, shop glass graphics and blackout film for lodges are our usual jobs.",
    commonJobs: ["Hotel window privacy film", "Shop glass graphics", "Blackout film"],
    nearby: ["majestic", "seshadripuram", "chickpet", "kumara-park"],
  },
  {
    slug: "infantry-road", name: "Infantry Road", zone: "Central", pincode: "560001", homes: ["offices", "shops"],
    note: "Infantry Road, between Shivajinagar and Cubbon Park, has offices, showrooms and clinics. Office glass frosting and showroom glass branding are the most common jobs.",
    commonJobs: ["Office glass frosting", "Showroom glass branding", "Clinic privacy film"],
    nearby: ["shivajinagar", "commercial-street", "cunningham-road", "cubbon-park"],
  },
  {
    slug: "johnson-market", name: "Johnson Market", zone: "Central", pincode: "560025", homes: ["shops", "houses"],
    note: "Johnson Market, near Richmond Town and Hosur Road, has older houses, meat and grocery shops and small restaurants. Shop glass stickers and frosted film for homes are our usual jobs here.",
    commonJobs: ["Shop glass stickers", "Frosted window film", "Restaurant glass branding"],
    nearby: ["richmond-town", "langford-town", "shanti-nagar", "ashok-nagar"],
  },
  {
    slug: "kalasipalya", name: "Kalasipalya", zone: "Central", pincode: "560002", homes: ["shops"],
    note: "Kalasipalya, around the old bus stand and market, is a busy trading area. Shopfront vinyl, radium signage and travel agency glass branding are frequent jobs here.",
    commonJobs: ["Shopfront vinyl graphics", "Radium signage", "Office glass branding"],
    nearby: ["chickpet", "chamrajpet", "sultanpet", "wilson-garden"],
  },
  {
    slug: "kumara-park", name: "Kumara Park", zone: "Central", pincode: "560020", homes: ["houses", "offices"], aka: ["Kumara Park East", "Kumara Park West"], subAreas: ["Kumara Park East", "Kumara Park West"],
    note: "Kumara Park East and West, near Seshadripuram and the Race Course, have older bungalows, hotels and offices. Clear heat and UV film, office frosting and hotel privacy film are typical jobs.",
    commonJobs: ["Clear heat and UV film", "Office frosting", "Hotel privacy film"],
    nearby: ["seshadripuram", "gandhinagar", "nehru-nagar", "vasanth-nagar"],
  },
  {
    slug: "langford-town", name: "Langford Town", zone: "Central", pincode: "560025", homes: ["houses", "offices", "apartments"],
    note: "Langford Town, near Richmond Town, has heritage homes, boutique apartments and small offices. Clients here want films that don't change the look of old windows: clear UV and heat film, and decorative frosting.",
    commonJobs: ["Clear UV and heat film", "Decorative frosting", "Office frosted film"],
    nearby: ["richmond-town", "johnson-market", "ashok-nagar", "shanti-nagar"],
  },
  {
    slug: "lavelle-road", name: "Lavelle Road", zone: "Central", pincode: "560001", homes: ["offices", "shops", "apartments"],
    note: "Lavelle Road has premium offices, restaurants, galleries and luxury apartments near UB City. Clients here want invisible clear heat rejection film and elegant frosted branding.",
    commonJobs: ["Clear heat rejection film", "Frosted logo branding", "UV protection film"],
    nearby: ["mg-road", "cubbon-park", "richmond-road", "residency-road"],
  },
  {
    slug: "majestic", name: "Majestic", zone: "Central", pincode: "560009", homes: ["shops", "offices"], aka: ["Kempegowda Bus Station", "KG Road"],
    note: "Majestic, around Kempegowda Bus Station and KG Road, is packed with hotels, travel agencies, shops and offices. Hotel privacy film, travel agency glass branding and shopfront vinyl are our main jobs here.",
    commonJobs: ["Hotel window privacy film", "Travel agency glass branding", "Shopfront vinyl"],
    nearby: ["gandhinagar", "chickpet", "cottonpet", "seshadripuram"],
  },
  {
    slug: "millers-road", name: "Millers Road", zone: "Central", pincode: "560052", homes: ["offices", "apartments"],
    note: "Millers Road, near Vasanth Nagar and Benson Town, has hospitals, offices and premium apartments. Hospital privacy film, office frosting and clear heat film for apartments are frequent jobs.",
    commonJobs: ["Hospital privacy film", "Office frosting", "Clear heat rejection film"],
    nearby: ["vasanth-nagar", "cunningham-road", "benson-town", "palace-road"],
  },
  {
    slug: "nehru-nagar", name: "Nehru Nagar", zone: "Central", pincode: "560020", homes: ["houses", "shops"],
    note: "Nehru Nagar, near Seshadripuram, has older independent houses, coaching centres and shops. Frosted film for old glass and coaching-centre branding are our usual jobs here.",
    commonJobs: ["Frosted film for old glass", "Coaching centre glass branding", "Sun control film"],
    nearby: ["seshadripuram", "kumara-park", "malleshwaram", "gandhinagar"],
  },
  {
    slug: "palace-road", name: "Palace Road", zone: "Central", pincode: "560052", homes: ["offices", "apartments"],
    note: "Palace Road has colleges, offices, hotels and premium apartments near Bangalore Palace. Classroom safety film, office frosting and clear heat film are common requests.",
    commonJobs: ["Classroom safety film", "Office frosting", "Clear heat rejection film"],
    nearby: ["vasanth-nagar", "cunningham-road", "millers-road", "sadashivanagar"],
  },
  {
    slug: "residency-road", name: "Residency Road", zone: "Central", pincode: "560025", homes: ["offices", "shops"],
    note: "Residency Road has office towers, showrooms, hotels and restaurants. Office glass frosting, showroom branding and commercial sun control film are our main jobs here.",
    commonJobs: ["Office glass frosting", "Showroom glass branding", "Commercial sun control film"],
    nearby: ["mg-road", "brigade-road", "richmond-road", "church-street"],
  },
  {
    slug: "richmond-road", name: "Richmond Road", zone: "Central", pincode: "560025", homes: ["offices", "shops", "apartments"],
    note: "Richmond Road has offices, hotels, showrooms and premium apartments. Clear heat rejection film, office frosting and showroom glass branding are frequent jobs here.",
    commonJobs: ["Clear heat rejection film", "Office frosting", "Showroom glass branding"],
    nearby: ["richmond-town", "residency-road", "lavelle-road", "langford-town"],
  },
  {
    slug: "siddapura", name: "Siddapura", zone: "Central", pincode: "560027", homes: ["houses", "shops"],
    note: "Siddapura, near Lalbagh and Wilson Garden, is a dense area of older houses and small shops. Affordable frosted film and shop glass stickers are what residents and shopkeepers book.",
    commonJobs: ["Frosted window film", "Shop glass stickers", "Blackout film"],
    nearby: ["wilson-garden", "jayanagar", "shanti-nagar", "lic-colony"],
  },
  {
    slug: "sultanpet", name: "Sultanpet", zone: "Central", pincode: "560053", homes: ["shops"],
    note: "Sultanpet, in the Chickpet market area, is known for wedding card printers and wholesale shops. Shopfront vinyl, glass branding and radium signage are the usual jobs.",
    commonJobs: ["Shopfront vinyl", "Glass branding", "Radium signage"],
    nearby: ["chickpet", "cottonpet", "kalasipalya", "chamrajpet"],
  },
  {
    slug: "wilson-garden", name: "Wilson Garden", zone: "Central", pincode: "560027", homes: ["houses", "shops", "offices"],
    note: "Wilson Garden, near Lalbagh and Shanti Nagar, has independent houses, clinics and small offices. Frosted film for homes, clinic privacy film and office cabin frosting are frequent jobs here.",
    commonJobs: ["Frosted window film", "Clinic privacy film", "Office cabin frosting"],
    nearby: ["shanti-nagar", "siddapura", "lic-colony", "jayanagar"],
  },
];
