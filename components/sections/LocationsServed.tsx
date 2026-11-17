import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { areas } from "@/lib/areas";
import { BUSINESS } from "@/lib/site";

export default function LocationsServed() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-charcoal mb-4">
            Areas We Serve in Bengaluru
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Based in HBR Layout, we install frosted film, sun control film and decorative glass film across North, East, South, West and Central Bangalore — free site visit in every area below.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {areas.map((area) => (
            <Link
              key={area.slug}
              href={`/glass-film/${area.slug}`}
              className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-mint transition-colors"
            >
              <MapPin className="text-mint-dark w-4 h-4 flex-shrink-0" />
              <span className="text-charcoal text-sm font-medium">{area.name}</span>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">Don&apos;t see your area? We cover all of Bengaluru — just ask.</p>
          <a href={BUSINESS.phoneHref} className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-charcoal rounded-full hover:bg-charcoal/90 transition-colors">
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
