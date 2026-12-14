import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { areas, type Area } from "@/lib/areas";
import { BUSINESS } from "@/lib/site";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: `Glass Film Installation Across Bangalore | ${areas.length}+ Areas Served — FrostedFilms`,
  description: `Sun control, frosted and decorative glass film for apartments, villas, homes and offices across all of Bengaluru: Whitefield, Sarjapur Road, Koramangala, HSR, Hebbal, Yelahanka, Electronic City, RR Nagar and ${areas.length - 8}+ more areas. Free site visit.`,
  alternates: { canonical: "/areas-we-serve" },
});

const zones: Area["zone"][] = ["North", "East", "South", "West", "Central"];

export default function AreasPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        <Breadcrumbs items={[{ name: "Areas We Serve", href: "/areas-we-serve" }]} />
        <div className="container mx-auto px-4 max-w-6xl mt-8">
          <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">
            Glass Film Installation Across Bengaluru
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-12">
            From our workshop in HBR Layout we cover the whole city — same prices everywhere, free site visits, and no
            travel charges. Apartments, gated villa communities, independent houses, offices, shops and factories. Pick your area for local details, or call {" "}
            <a href={BUSINESS.phoneHref} className="font-semibold text-charcoal underline">{BUSINESS.phoneDisplay}</a>.
          </p>

          <div className="space-y-12">
            {zones.map((zone) => (
              <section key={zone}>
                <h2 className="text-2xl font-serif text-charcoal mb-4">{zone} Bengaluru</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {areas
                    .filter((a) => a.zone === zone)
                    .map((a) => (
                      <Link
                        key={a.slug}
                        href={`/glass-film/${a.slug}`}
                        className="rounded-xl border border-gray-100 bg-white p-4 transition-colors hover:border-mint"
                      >
                        <span className="block font-medium text-charcoal">Glass Film in {a.name}</span>
                        <span className="block text-sm text-gray-500">{a.commonJobs[0]} · {a.pincode}</span>
                        {a.subAreas?.length ? (
                          <span className="mt-1 block text-xs text-gray-400">Incl. {a.subAreas.slice(0, 4).join(", ")}{a.subAreas.length > 4 ? "…" : ""}</span>
                        ) : null}
                      </Link>
                    ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
