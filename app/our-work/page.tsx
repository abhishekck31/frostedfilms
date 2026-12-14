import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { BUSINESS, SITE_URL, servicePages } from "@/lib/site";
import { work, workSrc, type WorkCategory } from "@/lib/work";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Our Work: Glass Film Installations in Bengaluru | Photos | FrostedFilms",
  description:
    "Photos of real frosted film, office glass frosting, sun control film, decorative film and printed window graphics installed by FrostedFilms across Bengaluru.",
  alternates: { canonical: "/our-work" },
});

const sections: { category: WorkCategory; heading: string; intro: string }[] = [
  { category: "Office", heading: "Office Glass Frosting & Branding", intro: "Cabin and partition frosting, line film, logos and custom designs for offices across Bengaluru." },
  { category: "Frosted", heading: "Frosted Privacy Film", intro: "Privacy for sliding doors, staircases, kitchens and windows, with daylight kept." },
  { category: "Sun Control", heading: "Sun Control & Reflective Film", intro: "Heat, glare and UV control for homes, villas and office façades." },
  { category: "Decorative", heading: "Decorative & Fluted Glass Film", intro: "Fluted, patterned and coloured films that change the look of glass without replacing it." },
  { category: "Printing", heading: "Printed Window & Wall Graphics", intro: "Full-colour shopfront graphics and printed vinyl for shops, studios and offices." },
];

const serviceLabel = (slug: string) => servicePages.find((s) => s.slug === slug)?.label ?? "Glass film";

export default function OurWorkPage() {
  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "FrostedFilms installations in Bengaluru",
    url: `${SITE_URL}/our-work`,
    author: { "@id": `${SITE_URL}/#business` },
    image: work.map((w) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE_URL}${workSrc(w.id)}`,
      name: w.title,
      description: w.alt,
      width: w.width,
      height: w.height,
      creator: { "@id": `${SITE_URL}/#business` },
      contentLocation: { "@type": "City", name: "Bengaluru" },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }} />
      <Navbar />

      <main className="pt-24 pb-16">
        <Breadcrumbs items={[{ name: "Our Work", href: "/our-work" }]} />

        <div className="container mx-auto px-4 max-w-7xl mt-8">
          <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-4 leading-tight">
            Our Work: Glass Film Installations in Bengaluru
          </h1>
          <p className="max-w-3xl text-lg text-gray-600 mb-8">
            Every photo on this page is a job our own team measured and installed: homes, offices, shops and
            commercial kitchens across Bengaluru. Tap any photo to see that service and its price.
          </p>

          <div className="mb-12 flex flex-wrap gap-3">
            {sections.map((s) => (
              <a
                key={s.category}
                href={`#${s.category.toLowerCase().replace(/\s+/g, "-")}`}
                className="rounded-full border border-gray-200 px-4 py-2 text-sm text-charcoal hover:border-mint"
              >
                {s.heading}
              </a>
            ))}
          </div>

          {sections.map((section) => {
            const items = work.filter((w) => w.category === section.category);
            return (
              <section
                key={section.category}
                id={section.category.toLowerCase().replace(/\s+/g, "-")}
                className="mb-16 scroll-mt-28"
              >
                <h2 className="text-3xl font-serif text-charcoal mb-2">{section.heading}</h2>
                <p className="text-gray-600 mb-6">{section.intro}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((w) => (
                    <figure key={w.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
                      <Link href={`/${w.service}`} className="block">
                        <div className="relative aspect-[4/3] bg-gray-100">
                          <Image
                            src={workSrc(w.id)}
                            alt={w.alt}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="p-4">
                          <span className="block font-medium text-charcoal">{w.title}</span>
                          <span className="mt-1 block text-sm text-mint-dark">{serviceLabel(w.service)} →</span>
                        </figcaption>
                      </Link>
                    </figure>
                  ))}
                </div>
              </section>
            );
          })}

          <div className="rounded-2xl bg-gray-50 border border-gray-100 p-8 text-center">
            <h2 className="text-2xl font-serif text-charcoal mb-3">Want this on your glass?</h2>
            <p className="text-gray-600 mb-6">
              Free site visit anywhere in Bengaluru. Send photos of your glass on WhatsApp for a quick estimate.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-charcoal px-6 py-3 text-white hover:opacity-90"
              >
                <Phone className="h-5 w-5" /> Call {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/areas-we-serve"
                className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 text-charcoal hover:border-mint"
              >
                Areas we serve
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton message="Hi, I saw your work on the website and need a quote" />
    </>
  );
}
