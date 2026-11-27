import Link from "next/link";
import { areas, getArea } from "@/lib/areas";
import { BUSINESS } from "@/lib/site";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

const serviceLinks = [
  { label: "Frosted Film", href: "/frosted-film-bengaluru" },
  { label: "Sun Film for Windows", href: "/sun-film-for-windows-bengaluru" },
  { label: "Office Glass Film", href: "/office-glass-film-bengaluru" },
  { label: "One Way Mirror Film", href: "/one-way-mirror-film-bengaluru" },
  { label: "Sun Control Film", href: "/sun-control-film-bengaluru" },
  { label: "Heat Rejection Film", href: "/heat-rejection-film-bengaluru" },
  { label: "Garware Sun Control Film", href: "/garware-sun-control-film-bengaluru" },
  { label: "3M Window Film", href: "/3m-window-film-bengaluru" },
  { label: "Nano Ceramic Film", href: "/nano-ceramic-window-film-bengaluru" },
  { label: "Balcony Glass Film", href: "/balcony-glass-film-bengaluru" },
  { label: "Shop Window Graphics", href: "/shop-window-graphics-bengaluru" },
  { label: "Window Tinting", href: "/window-tinting-bengaluru" },
  { label: "Glass Partition Frosting", href: "/glass-partition-frosting-bengaluru" },
  { label: "Office Cabin Film", href: "/office-cabin-frosted-film-bengaluru" },
  { label: "Decorative Glass Film", href: "/decorative-glass-film-bengaluru" },
  { label: "One Way Vision Film", href: "/one-way-vision-film-bengaluru" },
  { label: "Frosted Glass Stickers", href: "/frosted-glass-sticker-bengaluru" },
  { label: "All Glass Film Services", href: "/glass-film-installation-bengaluru" },
] as const;

const areaLinks = [
  "whitefield",
  "koramangala",
  "indiranagar",
  "hsr-layout",
  "hebbal",
  "electronic-city",
  "marathahalli",
  "jayanagar",
  "yelahanka",
] as const;

const companyLinks = [
  { label: "About", href: "/#why-us" },
  { label: "Our Work (Photos)", href: "/our-work" },
  { label: "Areas We Serve", href: "/areas-we-serve" },
  { label: "Blog & Price Guides", href: "/blog" },
  { label: "Contact Us", href: "/#contact" },
] as const;

function ShieldLogoWhite({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
    >
      <defs>
        <clipPath id="footer-shield-clip">
          <path d="M16 1.5L29 6.5V17.5C29 26.5 23 32.5 16 34.5C9 32.5 3 26.5 3 17.5V6.5L16 1.5Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#footer-shield-clip)">
        <rect width="32" height="36" fill="#A8D5C2" />
        <path d="M0 0L32 36H0V0Z" fill="#C4B8E0" />
      </g>
      <path
        d="M16 1.5L29 6.5V17.5C29 26.5 23 32.5 16 34.5C9 32.5 3 26.5 3 17.5V6.5L16 1.5Z"
        stroke="rgba(255, 255, 255, 0.2)"
        strokeWidth="0.75"
      />
    </svg>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-mint">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="footer" className="relative text-white z-10 pt-8 pb-14 md:pb-0 bg-[#1E1E2E]">
      <div className="container-xl pb-14 md:pb-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-2.5 transition-opacity hover:opacity-80"
            >
              <ShieldLogoWhite className="h-9 w-8 shrink-0" />
              <span className="flex items-baseline leading-none text-white">
                <span className="font-serif text-xl italic tracking-tight">
                  Frosted
                </span>
                <span className="font-sans text-xl font-normal">films</span>
              </span>
            </Link>
            <p className="max-w-[200px] text-sm leading-relaxed text-lavender-light/70">
              One Stop Solutions for All Your Glass Film Requirements
            </p>
          </div>

          <FooterColumn title="Services">
            <ul className="space-y-1">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-lavender-light/70 transition-colors hover:text-mint-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Company">
            <ul className="space-y-1">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-lavender-light/70 transition-colors hover:text-mint-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Areas in Bengaluru">
            <ul className="space-y-1">
              {areaLinks.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/glass-film/${slug}`}
                    className="inline-flex min-h-[36px] items-center text-sm text-lavender-light/70 transition-colors hover:text-mint-light"
                  >
                    Glass Film in {getArea(slug)?.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/areas-we-serve"
                  className="inline-flex min-h-[36px] items-center text-sm font-medium text-mint-light"
                >
                  All {areas.length} areas →
                </Link>
              </li>
            </ul>
          </FooterColumn>

          <FooterColumn title="Get in Touch">
            <ul className="space-y-3 text-sm text-lavender-light/80">
              <li className="flex min-h-[44px] items-center gap-2.5">
                <span aria-hidden>📞</span>
                <a
                  href={BUSINESS.phoneHref}
                  className="transition-colors hover:text-mint-light"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex min-h-[44px] items-center gap-2.5">
                <span aria-hidden>📍</span>
                <span>{BUSINESS.streetAddress}, Bengaluru {BUSINESS.postalCode}</span>
              </li>
              <li className="flex min-h-[44px] items-center gap-2.5">
                <span aria-hidden>🕐</span>
                <span>{BUSINESS.hours}</span>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/frostedfilm.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 text-lavender-light/80 transition-colors hover:text-mint-light"
                >
                  <InstagramIcon className="h-5 w-5" />
                  <span className="text-sm">Instagram</span>
                </a>
              </li>
            </ul>
          </FooterColumn>
        </div>
      </div>

      <div className="border-t border-mint/30">
        <div className="container-xl py-6">
          <p className="text-center text-sm text-lavender-light/60">
            © {new Date().getFullYear()} FrostedFilms, HBR Layout, Bengaluru. Frosted film, sun control film &amp; glass film installation across Bangalore.
          </p>
        </div>
      </div>
    </footer>
  );
}
