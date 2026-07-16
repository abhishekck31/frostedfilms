"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientHeadline, SplitReveal } from "@/components/ui/AnimatedText";

interface ServiceItem {
  id: string;
  name: string;
  price: number;
  description: string;
  Icon: React.FC;
  slug?: string;
}

interface ServiceCategory {
  id: string;
  label: string;
  services: ServiceItem[];
}

const windowFilms: ServiceItem[] = [
  {
    id: "frosted-film",
    name: "Frosted Film",
    price: 100,
    description: "Classic privacy solution for offices, bathrooms, and glass partitions",
    Icon: FrostedFilmIcon,
    slug: "/frosted-film-bengaluru"
  },
  {
    id: "office-cabin",
    name: "Office Cabin Lines Frosted Film",
    price: 115,
    description: "Professional striped frosted patterns for corporate spaces",
    Icon: CabinLinesIcon,
    slug: "/office-cabin-frosted-film-bengaluru"
  },
  {
    id: "sun-control",
    name: "Sun Protection & Control Screens",
    price: 105,
    description: "Blocks UV rays and heat while maintaining clear views for windows",
    Icon: SunControlIcon,
    slug: "/sun-control-film-bengaluru"
  },
  {
    id: "one-way-vision",
    name: "One Way Vision + Heat Control Film",
    price: 130,
    description: "See out, not in. Superior heat rejection for windows",
    Icon: OneWayVisionIcon,
    slug: "/one-way-vision-film-bengaluru"
  },
  {
    id: "decorative",
    name: "Decorative Glass Film",
    price: 125,
    description: "Artistic patterns and textures that elevate any space",
    Icon: DecorativeFilmIcon,
    slug: "/decorative-glass-film-bengaluru"
  },
  {
    id: "black-out",
    name: "Black Out Film (Windows, Black Colour)",
    price: 110,
    description: "Complete light blockage for total privacy and darkness",
    Icon: BlackoutFilmIcon,
    slug: "/blackout-film-bengaluru"
  },
  { id: "anti-graffiti", name: "Anti-graffiti window films", price: 120, description: "Protects glass from scratches, paint, and vandalism.", Icon: DecorativeFilmIcon },
  { id: "blast-retention", name: "Blast retention window films", price: 150, description: "Safety films designed to hold shattered glass together.", Icon: BlackoutFilmIcon },
  { id: "vehicle-tinting", name: "Vehicle window tinting", price: 90, description: "Premium tinting for cars with heat and UV rejection.", Icon: SunControlIcon },
  { id: "premium-glass", name: "Premium Glass Film Solutions", price: 140, description: "High-end films for architectural and aesthetic upgrades.", Icon: FrostedFilmIcon },
];

const printingServices: ServiceItem[] = [
  {
    id: "digital-printing",
    name: "Digital Printing",
    price: 135,
    description: "Custom designs, logos, and high-resolution images for your glass",
    Icon: DecorativeFilmIcon,
    slug: "/digital-printing-glass-film-bengaluru"
  },
  { id: "banners", name: "Banners", price: 50, description: "High-quality banner printing for events and advertising.", Icon: DecorativeFilmIcon },
  { id: "business-cards", name: "Business card printing", price: 10, description: "Premium and standard business cards with custom finishes.", Icon: CabinLinesIcon },
  { id: "flyers", name: "Flyers & brochures", price: 15, description: "Vibrant flyers and brochures for marketing campaigns.", Icon: FrostedFilmIcon },
  { id: "graphic-design", name: "Graphic design", price: 500, description: "Professional design services for all your branding needs.", Icon: DecorativeFilmIcon },
  { id: "posters", name: "Posters", price: 40, description: "Large format poster printing in full color.", Icon: OneWayVisionIcon },
];

const vinylAndStickers: ServiceItem[] = [
  { id: "vinyl-printing", name: "Vinyl Printing", price: 60, description: "Durable vinyl printing for indoor and outdoor applications.", Icon: DecorativeFilmIcon, slug: "/vinyl-printing-bengaluru" },
  { id: "frosted-printing", name: "Frosted Printing On Glasses", price: 110, description: "Custom frosted designs printed directly on glass surfaces.", Icon: FrostedFilmIcon },
  { id: "mesh-vinyl", name: "Mesh Vinyl Printing", price: 70, description: "Perforated vinyl for windows and building wraps.", Icon: OneWayVisionIcon },
  { id: "print-cut", name: "Print & Cut Stickers", price: 30, description: "Custom shaped stickers for branding and packaging.", Icon: CabinLinesIcon },
  { id: "radium-stickers", name: "Radium Stickers & Graphics", price: 45, description: "Glow-in-the-dark and reflective stickers for visibility.", Icon: SunControlIcon },
  { id: "bike-logos", name: "Radium Logos For bike/cars", price: 25, description: "Custom cut radium logos for vehicles.", Icon: BlackoutFilmIcon },
];

const glassEtching: ServiceItem[] = [
  { id: "frosted-logo", name: "Frosted Logo Sticker For Glass", price: 100, description: "Elegant frosted logo cutouts for office doors and partitions.", Icon: FrostedFilmIcon },
  { id: "lines-cutting", name: "Lines Cutting On Glass", price: 95, description: "Precision line cutting for modern privacy designs.", Icon: CabinLinesIcon },
  { id: "3d-decorative", name: "3D Decorative Films", price: 130, description: "Textured films that provide a 3D visual effect.", Icon: DecorativeFilmIcon },
  { id: "heat-rejection", name: "Heat Rejection Film", price: 105, description: "Specialized etching and films for superior heat control.", Icon: SunControlIcon },
];

const serviceCategories: ServiceCategory[] = [
  { id: "window-films", label: "Window & Glass Films", services: windowFilms },
  { id: "printing", label: "Printing Services", services: printingServices },
  { id: "vinyl-stickers", label: "Vinyl & Stickers", services: vinylAndStickers },
  { id: "glass-etching", label: "Glass Etching", services: glassEtching },
];

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function IconWrapper({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <motion.div
      initial={{ y: 0 }}
      whileInView={{ y: [0, -6, 0] }}
      viewport={{ once: false }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.2,
      }}
      className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-light/50"
    >
      {children}
    </motion.div>
  );
}

function FrostedFilmIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="h-10 w-10">
      <rect x="10" y="8" width="28" height="32" rx="2" stroke="#A8D5C2" strokeWidth="1.75" />
      <line x1="14" y1="36" x2="34" y2="12" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="18" y1="36" x2="38" y2="16" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="10" y1="28" x2="30" y2="8" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="14" y1="32" x2="34" y2="12" stroke="#A8D5C2" strokeWidth="1.5" />
    </svg>
  );
}

function CabinLinesIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="h-10 w-10">
      <rect x="10" y="8" width="28" height="32" rx="2" stroke="#A8D5C2" strokeWidth="1.75" />
      <line x1="18" y1="8" x2="18" y2="40" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="24" y1="8" x2="24" y2="40" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="30" y1="8" x2="30" y2="40" stroke="#A8D5C2" strokeWidth="1.5" />
    </svg>
  );
}

function SunControlIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="h-10 w-10">
      <circle cx="36" cy="12" r="5" stroke="#A8D5C2" strokeWidth="1.75" />
      <line x1="36" y1="4" x2="36" y2="6" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="36" y1="18" x2="36" y2="20" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="28" y1="12" x2="30" y2="12" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="42" y1="12" x2="44" y2="12" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="30.2" y1="6.2" x2="31.6" y2="7.6" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="40.4" y1="16.4" x2="41.8" y2="17.8" stroke="#A8D5C2" strokeWidth="1.5" />
      <rect x="8" y="16" width="26" height="24" rx="2" stroke="#A8D5C2" strokeWidth="1.75" />
      <line x1="8" y1="28" x2="34" y2="28" stroke="#A8D5C2" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

function OneWayVisionIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="h-10 w-10">
      <ellipse cx="22" cy="24" rx="10" ry="6" stroke="#A8D5C2" strokeWidth="1.75" />
      <circle cx="22" cy="24" r="2.5" fill="#A8D5C2" />
      <line x1="12" y1="32" x2="32" y2="16" stroke="#A8D5C2" strokeWidth="1.75" />
      <circle cx="38" cy="10" r="4" stroke="#A8D5C2" strokeWidth="1.5" />
      <line x1="38" y1="4" x2="38" y2="5.5" stroke="#A8D5C2" strokeWidth="1.25" />
      <line x1="38" y1="14.5" x2="38" y2="16" stroke="#A8D5C2" strokeWidth="1.25" />
      <line x1="32" y1="10" x2="33.5" y2="10" stroke="#A8D5C2" strokeWidth="1.25" />
      <line x1="42.5" y1="10" x2="44" y2="10" stroke="#A8D5C2" strokeWidth="1.25" />
    </svg>
  );
}

function DecorativeFilmIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="h-10 w-10">
      <rect x="10" y="8" width="28" height="32" rx="2" stroke="#A8D5C2" strokeWidth="1.75" />
      <circle cx="24" cy="24" r="6" stroke="#A8D5C2" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="2" fill="#A8D5C2" />
      <path d="M24 18 C26 20, 28 22, 24 24 C20 22, 22 20, 24 18Z" stroke="#A8D5C2" strokeWidth="1.25" />
      <path d="M24 24 C26 26, 28 28, 24 30 C20 28, 22 26, 24 24Z" stroke="#A8D5C2" strokeWidth="1.25" />
      <path d="M18 24 C20 22, 22 20, 24 24 C22 28, 20 26, 18 24Z" stroke="#A8D5C2" strokeWidth="1.25" />
      <path d="M30 24 C28 22, 26 20, 24 24 C26 28, 28 26, 30 24Z" stroke="#A8D5C2" strokeWidth="1.25" />
    </svg>
  );
}

function BlackoutFilmIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="h-10 w-10">
      <rect x="10" y="8" width="28" height="32" rx="2" stroke="#A8D5C2" strokeWidth="1.75" />
      <rect x="13" y="11" width="22" height="26" rx="1" fill="#2C2C3E" />
    </svg>
  );
}

export default function Services() {
  const targetRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0].id);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start center", "start start"],
  });
  const eyebrowColor = useTransform(scrollYProgress, [0, 1], ["#6BB8A0", "#9B8CC8"]);

  const activeServices = serviceCategories.find((c) => c.id === activeCategory)?.services || [];

  return (
    <section id="services" ref={targetRef} className="flow-section relative min-h-screen">
      <div className="container-xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <motion.div style={{ color: eyebrowColor }}>
            <SplitReveal as="h2" className="eyebrow mb-4">
              Our Services
            </SplitReveal>
          </motion.div>
          <GradientHeadline className="headline text-4xl font-normal tracking-tight text-deep md:text-[48px] md:leading-tight">
            Comprehensive Print & Film Solutions
          </GradientHeadline>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="body-text mx-auto max-w-[500px]"
          >
            From professional window tinting to custom vinyl printing, we deliver quality across Bengaluru.
          </motion.p>
        </header>

        {/* Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative rounded-full px-6 py-2.5 text-sm font-medium transition-colors ${
                activeCategory === category.id
                  ? "text-white"
                  : "bg-mint-light/20 text-mint-dark hover:bg-mint-light/40"
              }`}
            >
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-full bg-lavender"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{category.label}</span>
            </button>
          ))}
        </div>

        <motion.div
          key={activeCategory}
          initial="hidden"
          animate="visible"
          variants={gridVariants}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeServices.map((service, index) => (
            <motion.article key={service.id} variants={cardVariants}>
              <GlassCard className="flex h-full flex-col">
                <IconWrapper index={index}>
                  <service.Icon />
                </IconWrapper>

                <h3 className="mb-3 text-xl font-medium leading-snug text-deep">
                  {service.name}
                </h3>

                <span className="mb-4 inline-flex w-fit rounded-full bg-mint-light px-3 py-1 text-sm font-medium text-mint-dark">
                  ₹{service.price}/sqft
                </span>

                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                {service.slug && (
                  <Link
                    href={service.slug}
                    className="mt-auto inline-block text-sm font-medium text-lavender transition-colors hover:text-lavender-dark"
                  >
                    Learn More →
                  </Link>
                )}
              </GlassCard>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
