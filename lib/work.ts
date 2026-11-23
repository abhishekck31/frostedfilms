// Photos of real FrostedFilms installations. Files live in /public/work/.
// Alt text describes what is actually in each photo. Used by the /our-work gallery,
// the homepage gallery and the hero image on each service page.

export type WorkCategory = "Frosted" | "Office" | "Sun Control" | "Decorative" | "Printing";

export type WorkPhoto = {
  id: string;
  category: WorkCategory;
  title: string;
  alt: string;
  /** Service page that best matches this job. */
  service: string;
  width: number;
  height: number;
};

export const work: WorkPhoto[] = [
  // Frosted
  { id: "frosted-film-apartment-sliding-door-bengaluru", category: "Frosted", title: "Frosted film on apartment sliding doors", alt: "Full-height frosted film on a sliding glass door in a Bengaluru apartment bedroom", service: "frosted-film-bengaluru", width: 720, height: 1270 },
  { id: "frosted-film-staircase-duplex-windows-bengaluru", category: "Frosted", title: "Frosted staircase and duplex windows", alt: "Frosted privacy film on tall staircase windows and sliding glass in a Bengaluru duplex", service: "staircase-glass-film-bengaluru", width: 720, height: 534 },
  { id: "frosted-film-glass-doors-commercial-kitchen-bengaluru", category: "Frosted", title: "Frosted glass doors for a commercial kitchen", alt: "Frosted film on uPVC glass doors and windows of a commercial kitchen in Bengaluru", service: "glass-film-for-restaurants-cafes-bengaluru", width: 720, height: 533 },

  // Office
  { id: "frosted-film-office-glass-partitions-bengaluru", category: "Office", title: "Office glass partitions frosted", alt: "Frosted film on frameless glass partitions during an office fit-out in Bengaluru", service: "glass-partition-frosting-bengaluru", width: 720, height: 398 },
  { id: "frosted-fingerprint-design-office-cabin-glass-bengaluru", category: "Office", title: "Fingerprint design on cabin glass", alt: "Custom fingerprint design cut into frosted film on an office cabin glass partition in Bengaluru", service: "designer-glass-film-bengaluru", width: 720, height: 954 },
  { id: "frosted-stripe-film-logo-office-partition-bengaluru", category: "Office", title: "Striped frosting with company logo", alt: "Striped frosted film with printed company logos on office glass partitions in Bengaluru", service: "glass-manifestation-film-bengaluru", width: 720, height: 442 },
  { id: "frosted-line-film-office-cabin-windows-bengaluru", category: "Office", title: "Line film on office cabin windows", alt: "Frosted line film with a solid lower band on office cabin windows in Bengaluru", service: "office-cabin-frosted-film-bengaluru", width: 720, height: 714 },
  { id: "frosted-film-logo-office-cabin-bengaluru", category: "Office", title: "Frosted cabin with printed logo and wave", alt: "Frosted glass cabin with printed company logo and wave graphic in a Bengaluru office", service: "office-glass-film-bengaluru", width: 1280, height: 591 },
  { id: "frosted-logo-glass-door-office-bengaluru", category: "Office", title: "Logo on frosted office glass door", alt: "Frosted office glass door with colour company logo and stripe bands in Bengaluru", service: "custom-logo-glass-film-bengaluru", width: 576, height: 1280 },

  // Sun control
  { id: "sun-control-film-office-corner-windows-bengaluru", category: "Sun Control", title: "Sun control film on office corner windows", alt: "Sun control film on large corner windows of an office floor in Bengaluru", service: "commercial-sun-control-film-bengaluru", width: 1152, height: 864 },
  { id: "sun-control-film-office-facade-windows-bengaluru", category: "Sun Control", title: "Sun control film on office façade", alt: "Tinted sun control film on a long run of office façade windows in Bengaluru at sunset", service: "sun-control-film-bengaluru", width: 1152, height: 864 },
  { id: "sun-control-film-bedroom-balcony-door-bengaluru", category: "Sun Control", title: "Heat control for a bedroom balcony door", alt: "Sun control film on a bedroom balcony sliding door in a Bengaluru apartment", service: "sun-control-film-for-home-bengaluru", width: 864, height: 1152 },
  { id: "sun-control-film-upvc-sliding-door-bengaluru", category: "Sun Control", title: "Tinted film on a new uPVC sliding door", alt: "Dark tinted sun film on a new uPVC sliding balcony door in a Bengaluru home", service: "sun-film-for-windows-bengaluru", width: 864, height: 1152 },
  { id: "reflective-sun-film-ground-floor-window-bengaluru", category: "Sun Control", title: "Reflective film on a ground-floor window", alt: "Reflective sun film on a ground-floor window giving daytime privacy, seen from outside in Bengaluru", service: "one-way-mirror-film-bengaluru", width: 864, height: 1152 },
  { id: "silver-reflective-sun-film-window-bengaluru", category: "Sun Control", title: "Silver reflective sun film", alt: "Silver reflective sun film being installed on a large window pane in Bengaluru", service: "reflective-sun-film-bengaluru", width: 1599, height: 899 },
  { id: "sun-control-film-balcony-sliding-door-bengaluru", category: "Sun Control", title: "Clear-view film on a villa balcony door", alt: "Clear-view sun control film on a villa balcony sliding door in Bengaluru", service: "balcony-glass-film-bengaluru", width: 720, height: 522 },
  { id: "sun-control-film-double-height-windows-bengaluru", category: "Sun Control", title: "Film on double-height windows", alt: "Window film on high double-height windows above a glass railing in a Bengaluru home", service: "skylight-glass-film-bengaluru", width: 1600, height: 657 },

  // Decorative
  { id: "fluted-glass-film-bathroom-partition-bengaluru", category: "Decorative", title: "Fluted film on a shower partition", alt: "Fluted (reeded) glass film on a bathroom shower partition in Bengaluru", service: "shower-glass-film-bengaluru", width: 864, height: 1152 },
  { id: "leaf-pattern-decorative-film-bathroom-glass-bengaluru", category: "Decorative", title: "Green leaf decorative film", alt: "Green leaf-pattern decorative film on bathroom glass in a Bengaluru home", service: "coloured-glass-film-bengaluru", width: 864, height: 1152 },
  { id: "decorative-frosted-film-staircase-windows-bengaluru", category: "Decorative", title: "Patterned frosted film on staircase windows", alt: "Patterned decorative frosted film on corner staircase windows in Bengaluru", service: "decorative-glass-film-bengaluru", width: 864, height: 1152 },

  // Printing
  { id: "printed-shop-window-graphics-hbr-layout-bengaluru", category: "Printing", title: "Printed window graphics for a bridal studio", alt: "Full-colour printed window graphics on a bridal makeup studio shopfront in HBR Layout, Bengaluru", service: "shop-window-graphics-bengaluru", width: 1280, height: 960 },
  { id: "printed-vinyl-wall-graphics-office-bengaluru", category: "Printing", title: "Printed vinyl wall graphics", alt: "Large printed vinyl wall graphic with a sports theme in a Bengaluru office", service: "vinyl-printing-bengaluru", width: 1280, height: 960 },
];

export function getWork(id: string): WorkPhoto {
  const photo = work.find((w) => w.id === id);
  if (!photo) throw new Error(`Unknown work photo: ${id}`);
  return photo;
}

export const workSrc = (id: string) => `/work/${id}.jpg`;
