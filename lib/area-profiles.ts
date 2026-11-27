// Extra detail for the original 100 area pages: what kind of buildings the area has,
// other spellings people search with, and the blocks / stages / phases each page covers.
// Sub-blocks live on the parent page instead of getting their own page, so we don't publish
// near-identical pages (which Google treats as doorway pages and ranks lower).

export type HomeType = "apartments" | "villas" | "houses" | "offices" | "shops" | "industrial";

export type AreaProfile = {
  homes: HomeType[];
  /** Other spellings or names people search for. */
  aka?: string[];
  /** Blocks, stages, phases, sectors and sub-localities covered by this page. */
  subAreas?: string[];
};

const blocks = (prefix: string, from: number, to: number, word: string) =>
  Array.from({ length: to - from + 1 }, (_, i) => `${prefix} ${ordinal(from + i)} ${word}`);

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export const areaProfiles: Record<string, AreaProfile> = {
  "hbr-layout": { homes: ["houses", "apartments", "shops"], aka: ["HRBR Layout", "HBR"], subAreas: blocks("HRBR Layout", 1, 7, "Block") },
  "kalyan-nagar": { homes: ["houses", "apartments", "shops"], subAreas: ["HRBR Layout", "Kalyan Nagar 1st Block", "Kalyan Nagar 2nd Block", "Chelekere"] },
  hennur: { homes: ["apartments", "villas", "houses"], aka: ["Hennur Road"], subAreas: ["Hennur Bande", "Hennur Cross", "Hennur Main Road", "Gubbi Cross"] },
  kothanur: { homes: ["villas", "apartments", "houses"], subAreas: ["Kothanur Main Road", "K Narayanapura", "Hennur–Bagalur Road"] },
  banaswadi: { homes: ["houses", "apartments", "shops"], subAreas: ["OMBR Layout", "Banaswadi Main Road", "Subbayyanapalya"] },
  kammanahalli: { homes: ["shops", "houses", "apartments"], subAreas: ["Kammanahalli Main Road", "St Thomas Town", "Lingarajapuram"] },
  nagawara: { homes: ["offices", "apartments"], aka: ["Nagavara"], subAreas: ["Manyata Tech Park", "Nagavara Main Road", "Veerannapalya"] },
  thanisandra: { homes: ["apartments", "villas"], aka: ["Thanisandra Main Road"], subAreas: ["Thanisandra Main Road", "Sarayu Park", "Ashwath Nagar"] },
  hebbal: { homes: ["apartments", "offices", "villas"], subAreas: ["Hebbal Kempapura", "Hebbal Flyover", "Esteem Mall area", "Bhoopasandra"] },
  "rt-nagar": { homes: ["houses", "shops"], aka: ["RT Nagar Extension"], subAreas: ["RT Nagar Extension", "RT Nagar Main Road", "HMT Layout", "Dinnur"] },
  "sahakar-nagar": { homes: ["houses", "apartments"], aka: ["Sahakara Nagar", "Sahakaranagar"], subAreas: ["Sahakara Nagar A Block", "Sahakara Nagar B Block", "Sahakara Nagar C Block", "Sahakara Nagar D Block", "Sahakara Nagar E Block", "G Block"] },
  jakkur: { homes: ["villas", "apartments"], subAreas: ["Jakkur Plantation Layout", "Jakkur Layout", "Jakkur Aerodrome area"] },
  yelahanka: { homes: ["villas", "apartments", "houses"], aka: ["Yelahanka Old Town"], subAreas: ["Yelahanka Old Town", "Puttenahalli", "Attur Layout", "Allalasandra"] },
  devanahalli: { homes: ["villas", "industrial", "offices"], subAreas: ["Devanahalli Town", "KIADB Aerospace Park", "Airport Road"] },
  indiranagar: { homes: ["shops", "offices", "houses"], aka: ["Indira Nagar", "HAL 2nd Stage"], subAreas: [...blocks("Indiranagar", 1, 8, "Stage"), "100 Feet Road", "12th Main", "CMH Road", "Defence Colony"] },
  domlur: { homes: ["offices", "houses"], subAreas: ["Domlur Layout", "Domlur 2nd Stage", "EGL Business Park"] },
  "cv-raman-nagar": { homes: ["apartments", "offices", "houses"], aka: ["C V Raman Nagar"], subAreas: ["DRDO Township", "Bagmane Tech Park", "Kaggadasapura", "Byrasandra"] },
  ulsoor: { homes: ["houses", "offices"], aka: ["Halasuru"], subAreas: ["Ulsoor Lake", "Gupta Layout", "Murphy Town"] },
  "frazer-town": { homes: ["houses", "shops"], aka: ["Pulikeshi Nagar"], subAreas: ["Mosque Road", "Coles Road", "Cooke Town", "Cox Town"] },
  "ramamurthy-nagar": { homes: ["houses", "apartments", "shops"], subAreas: ["Kalkere", "NRI Layout", "Vijinapura", "Ramamurthy Nagar Main Road"] },
  "kr-puram": { homes: ["apartments", "houses", "shops"], aka: ["Krishnarajapuram", "K R Puram"], subAreas: ["Battarahalli", "Old Madras Road", "Tin Factory", "A Narayanapura"] },
  mahadevapura: { homes: ["apartments", "offices"], subAreas: ["Phoenix Marketcity area", "Doddanekkundi", "ITPL Main Road"] },
  hoodi: { homes: ["apartments", "offices"], subAreas: ["Hoodi Circle", "Hoodi Main Road", "Seetharampalya"] },
  whitefield: { homes: ["apartments", "villas", "offices"], subAreas: ["ITPL", "Borewell Road", "Hope Farm Junction", "Varthur Road", "Whitefield Main Road", "EPIP Zone"] },
  brookefield: { homes: ["apartments", "offices"], subAreas: ["Brookefield Extension", "ITPL Main Road", "AECS Layout", "Kundalahalli Gate"] },
  marathahalli: { homes: ["apartments", "offices", "shops"], subAreas: ["Marathahalli Bridge", "Outer Ring Road", "Munnekollal", "Yemalur"] },
  bellandur: { homes: ["apartments", "offices"], subAreas: ["Ecospace", "RMZ Ecoworld", "Green Glen Layout", "Bellandur Gate"] },
  "sarjapur-road": { homes: ["apartments", "villas", "offices"], subAreas: ["Wipro Junction", "Kaikondrahalli", "Doddakannelli", "Carmelaram", "Dommasandra Circle"] },
  koramangala: { homes: ["offices", "shops", "houses", "apartments"], subAreas: ["Koramangala 1st Block", "Koramangala 3rd Block", "Koramangala 4th Block", "Koramangala 5th Block", "Koramangala 6th Block", "Koramangala 7th Block", "Koramangala 8th Block", "Teachers Colony", "ST Bed Layout"] },
  "hsr-layout": { homes: ["apartments", "houses", "offices"], aka: ["HSR"], subAreas: Array.from({ length: 7 }, (_, i) => `HSR Sector ${i + 1}`) },
  "btm-layout": { homes: ["apartments", "houses", "shops"], aka: ["BTM"], subAreas: ["BTM 1st Stage", "BTM 2nd Stage", "BTM 4th Stage", "Mico Layout", "Tavarekere"] },
  "bannerghatta-road": { homes: ["apartments", "villas", "shops"], subAreas: ["Arekere", "Hulimavu", "Meenakshi Mall area", "Gottigere", "Bilekahalli"] },
  "jp-nagar": { homes: ["houses", "apartments", "shops"], aka: ["J P Nagar"], subAreas: blocks("JP Nagar", 1, 9, "Phase") },
  jayanagar: { homes: ["houses", "shops", "apartments"], subAreas: [...blocks("Jayanagar", 1, 9, "Block"), "4th T Block", "Jayanagar East End"] },
  basavanagudi: { homes: ["houses", "shops"], subAreas: ["Gandhi Bazaar", "DVG Road", "Bull Temple Road", "NR Colony"] },
  banashankari: { homes: ["houses", "apartments", "shops"], subAreas: blocks("Banashankari", 1, 7, "Stage") },
  "electronic-city": { homes: ["apartments", "offices", "industrial"], aka: ["E City", "Ecity"], subAreas: ["Electronic City Phase 1", "Electronic City Phase 2", "Neeladri Nagar", "Doddathogur"] },
  malleshwaram: { homes: ["houses", "shops", "apartments"], aka: ["Malleswaram"], subAreas: [...blocks("Malleswaram", 1, 9, "Block"), "Malleswaram Extension", "Sampige Road", "Margosa Road"] },
  rajajinagar: { homes: ["houses", "shops", "industrial"], subAreas: [...blocks("Rajajinagar", 1, 9, "Block"), "Rajajinagar Industrial Town", "Dr Rajkumar Road"] },
  yeshwanthpur: { homes: ["apartments", "industrial", "shops"], aka: ["Yeshwantpur"], subAreas: ["Yeshwanthpur Industrial Area", "Mathikere", "Tumkur Road"] },
  peenya: { homes: ["industrial", "offices"], subAreas: ["Peenya 1st Stage", "Peenya 2nd Stage", "Peenya 3rd Phase", "Peenya Industrial Area"] },
  vijayanagar: { homes: ["houses", "shops", "apartments"], subAreas: [...blocks("Vijayanagar", 1, 9, "Stage"), "MC Layout", "Hampinagar", "Attiguppe"] },
  "mg-road": { homes: ["offices", "shops"], subAreas: ["Brigade Road", "Church Street", "Residency Road", "Trinity Circle"] },
  vidyaranyapura: { homes: ["houses", "apartments"], subAreas: ["BEL Layout", "Thindlu", "Singapura", "Doddabommasandra"] },
  "sanjay-nagar": { homes: ["houses", "apartments"], aka: ["Sanjaynagar"], subAreas: ["Sanjaynagar Layout", "AECS Layout Sanjaynagar", "Geddalahalli", "CIL Layout"] },
  mathikere: { homes: ["houses", "apartments", "shops"], subAreas: ["Mathikere Extension", "Gokula Extension", "BEL Road"] },
  horamavu: { homes: ["apartments", "houses"], subAreas: ["Horamavu Agara", "Horamavu Main Road", "Kalkere Road", "Babusapalya"] },
  "hegde-nagar": { homes: ["apartments", "villas"], subAreas: ["Thirumenahalli", "Sampigehalli", "Hegde Nagar Main Road"] },
  bagalur: { homes: ["villas", "apartments"], subAreas: ["Bagalur Cross", "Bagalur Main Road", "Kannur"] },
  "kasturi-nagar": { homes: ["houses", "apartments"], subAreas: ["East of NGEF", "Kasturi Nagar Main Road"] },
  lingarajapuram: { homes: ["houses", "shops"], subAreas: ["Lingarajapuram Main Road", "Hennur Cross"] },
  "richards-town": { homes: ["houses", "apartments"], subAreas: ["Richards Park", "Clarke Road"] },
  "old-airport-road": { homes: ["offices", "apartments", "shops"], aka: ["HAL", "HAL Airport Road"], subAreas: ["Kodihalli", "Murugeshpalya", "Marathahalli Bridge side", "Isro Colony"] },
  "jeevan-bima-nagar": { homes: ["houses", "shops"], aka: ["JB Nagar"], subAreas: ["HAL 3rd Stage", "New Thippasandra", "LIC Colony"] },
  kaggadasapura: { homes: ["apartments", "houses"], subAreas: ["Kaggadasapura Main Road", "Malleshpalya", "Vignan Nagar"] },
  kundalahalli: { homes: ["apartments", "offices"], subAreas: ["Kundalahalli Gate", "AECS Layout", "Brookefield"] },
  varthur: { homes: ["apartments", "villas"], subAreas: ["Varthur Main Road", "Gunjur", "Balagere", "Panathur Road"] },
  kadugodi: { homes: ["apartments", "houses", "industrial"], subAreas: ["Kadugodi Industrial Area", "Belathur", "Channasandra"] },
  kadubeesanahalli: { homes: ["offices", "apartments"], subAreas: ["Prestige Tech Park", "Embassy Tech Village area", "Panathur Road"] },
  harlur: { homes: ["apartments", "villas"], aka: ["Haralur", "Haralur Road", "Harlur Road"], subAreas: ["Haralur Road", "Kudlu", "Somasundarapalya"] },
  kasavanahalli: { homes: ["apartments", "villas"], subAreas: ["Kasavanahalli Main Road", "Amrita College area", "Chikkakannalli"] },
  sarjapur: { homes: ["villas", "apartments"], subAreas: ["Sarjapur Town", "Dommasandra", "Chikkathirupathi Road", "Hadosiddapura"] },
  ejipura: { homes: ["apartments", "houses", "shops"], subAreas: ["Viveknagar", "Ejipura Main Road", "Koramangala 100 Feet Road side"] },
  hoskote: { homes: ["villas", "industrial", "houses"], subAreas: ["Hoskote Town", "Hoskote Industrial Area", "Old Madras Road"] },
  madiwala: { homes: ["shops", "apartments", "houses"], subAreas: ["Madiwala Market", "Maruthi Nagar", "Venkatapura"] },
  bommanahalli: { homes: ["apartments", "houses", "shops"], subAreas: ["Hosur Road", "Bommanahalli Main Road", "Garebhavipalya"] },
  begur: { homes: ["apartments", "houses", "villas"], aka: ["Begur Road"], subAreas: ["Begur Road", "Begur Koppa Road", "Vishwapriya Layout", "Classic Paradise Layout"] },
  akshayanagar: { homes: ["apartments", "houses"], aka: ["Akshaya Nagar"], subAreas: ["Akshayanagar East", "Akshayanagar West", "Yelenahalli"] },
  "kudlu-gate": { homes: ["apartments", "offices"], subAreas: ["Kudlu", "Singasandra", "Hosur Road"] },
  "hosa-road": { homes: ["apartments", "houses"], subAreas: ["Hosa Road Junction", "Kasavanahalli side", "Naganathapura"] },
  bommasandra: { homes: ["industrial", "apartments"], subAreas: ["Bommasandra Industrial Area", "Bommasandra Jigani Link Road"] },
  jigani: { homes: ["industrial", "villas"], subAreas: ["Jigani Industrial Area", "APC Circle", "Jigani Anekal Road"] },
  attibele: { homes: ["industrial", "houses"], subAreas: ["Attibele Industrial Area", "Hosur Road", "Sarjapur–Attibele Road"] },
  hulimavu: { homes: ["apartments", "houses"], subAreas: ["Hulimavu Main Road", "Bilekahalli", "Kodichikkanahalli"] },
  arekere: { homes: ["apartments", "houses"], aka: ["Arakere", "Arekere Mico Layout"], subAreas: ["Arekere Mico Layout", "Arekere Gate", "Shantiniketan Layout"] },
  uttarahalli: { homes: ["houses", "apartments"], subAreas: ["Uttarahalli Main Road", "Chikkalsandra", "Subramanyapura", "Vasanthapura"] },
  "kumaraswamy-layout": { homes: ["houses", "apartments"], aka: ["KS Layout"], subAreas: ["Kumaraswamy Layout 1st Stage", "Kumaraswamy Layout 2nd Stage", "ISRO Layout", "Yelachenahalli"] },
  padmanabhanagar: { homes: ["houses", "apartments"], subAreas: ["Kadirenahalli", "Devegowda Petrol Bunk area", "Chikkalsandra"] },
  girinagar: { homes: ["houses", "apartments"], subAreas: ["Girinagar 1st Phase", "Girinagar 2nd Phase", "Avalahalli"] },
  "kanakapura-road": { homes: ["apartments", "villas"], subAreas: ["Konanakunte Cross", "Doddakallasandra", "Thalaghattapura", "Vajarahalli", "Raghuvanahalli"] },
  basaveshwaranagar: { homes: ["houses", "apartments", "shops"], aka: ["Basaveswaranagar"], subAreas: ["Basaveshwaranagar 1st Stage", "Basaveshwaranagar 2nd Stage", "Basaveshwaranagar 3rd Stage", "KHB Colony", "Shankar Mutt Road"] },
  "mahalakshmi-layout": { homes: ["houses", "shops"], subAreas: ["Mahalakshmi Puram", "Nandini Layout side", "Shankar Nagar"] },
  "nandini-layout": { homes: ["houses", "shops"], subAreas: ["Nandini Layout Main Road", "Kanteerava Nagar", "Laggere side"] },
  nagarbhavi: { homes: ["houses", "apartments"], subAreas: [...blocks("Nagarbhavi", 1, 10, "Stage"), "Nagarbhavi 2nd Stage BDA Layout", "NGEF Layout Nagarbhavi"] },
  "chandra-layout": { homes: ["houses", "shops"], subAreas: ["Chandra Layout 1st Stage", "Chandra Layout 2nd Stage", "Vijayanagar side"] },
  "rajarajeshwari-nagar": { homes: ["houses", "apartments", "villas"], aka: ["RR Nagar", "Rajarajeshwarinagar"], subAreas: ["RR Nagar BEML Layout", "Ideal Homes Township", "RR Nagar Ideal Homes Layout", "Channasandra RR Nagar", "Halagevaderahalli"] },
  kengeri: { homes: ["houses", "apartments"], subAreas: ["Kengeri Town", "Kengeri Hobli", "Kommaghatta"] },
  "mysore-road": { homes: ["shops", "industrial", "apartments"], subAreas: ["Bapuji Nagar", "Nayandahalli", "Deepanjali Nagar", "Satellite Bus Stand area"] },
  "magadi-road": { homes: ["houses", "shops"], subAreas: ["Kamakshipalya", "Sunkadakatte", "Gopalapura", "Agrahara Dasarahalli"] },
  jalahalli: { homes: ["houses", "apartments", "industrial"], subAreas: ["Jalahalli East", "Jalahalli West", "Jalahalli Cross", "Jalahalli Housing Board Layout", "Jalahalli Village"] },
  dasarahalli: { homes: ["industrial", "houses", "shops"], aka: ["T Dasarahalli"], subAreas: ["T Dasarahalli", "8th Mile", "Bagalakunte"] },
  nelamangala: { homes: ["industrial", "villas"], subAreas: ["Nelamangala Town", "Dabaspet Road", "Tumkur Road Industrial belt"] },
  shivajinagar: { homes: ["shops", "offices"], subAreas: ["Russell Market", "Commercial Street side", "Broadway Road"] },
  "vasanth-nagar": { homes: ["offices", "houses"], aka: ["Vasanthnagar"], subAreas: ["Millers Road", "Cunningham Road", "Palace Road"] },
  sadashivanagar: { homes: ["villas", "houses"], subAreas: ["RMV Extension", "Sankey Road", "Palace Orchards"] },
  "richmond-town": { homes: ["offices", "houses", "shops"], subAreas: ["Langford Town", "Residency Road", "Richmond Road"] },
  "shanti-nagar": { homes: ["houses", "offices", "shops"], aka: ["Shantinagar", "Shanthinagar"], subAreas: ["Wilson Garden", "Shanti Nagar Bus Depot area", "KH Road"] },
  seshadripuram: { homes: ["houses", "offices"], subAreas: ["Seshadripuram Extension", "Kumara Park East", "Kumara Park West", "Nehru Nagar"] },
  chickpet: { homes: ["shops"], subAreas: ["Avenue Road", "KR Market", "Balepet", "Cottonpet", "Sultanpet"] },
  chamrajpet: { homes: ["houses", "shops"], aka: ["Chamarajpet", "Chamarajapete"], subAreas: ["Chamarajpet Main Road", "Tank Bund Road", "Bull Temple side"] },
};
