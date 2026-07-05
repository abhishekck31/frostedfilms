import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";

export default function LocationsServed() {
  const locations = [
    "HBR Layout",
    "Indiranagar",
    "Whitefield",
    "Koramangala",
    "Hebbal",
    "Yelahanka",
    "Malleswaram",
    "Jayanagar",
    "Electronic City",
    "Marathahalli",
    "BTM Layout",
    "HSR Layout",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-charcoal mb-4">
            Areas We Serve in Bengaluru
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Based in HBR Layout, we provide fast and professional glass film installation across all major neighborhoods in Bengaluru.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {locations.map((location) => (
            <div key={location} className="flex items-center gap-2 p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-100 hover:border-mint transition-colors">
              <MapPin className="text-mint w-5 h-5 flex-shrink-0" />
              <span className="text-charcoal font-medium">{location}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">Don&apos;t see your area? Contact us to check if we cover your location.</p>
          <Link href="/#contact" className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-charcoal rounded-full hover:bg-charcoal/90 transition-colors">
            Check Availability
          </Link>
        </div>
      </div>
    </section>
  );
}
