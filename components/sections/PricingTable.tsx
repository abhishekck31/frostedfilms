import React from "react";
import Link from "next/link";

export default function PricingTable() {
  const services = [
    {
      name: "Frosted Film",
      price: "100",
      useCase: "Basic privacy for homes & offices",
      link: "/frosted-film-bengaluru",
      popular: false,
    },
    {
      name: "Office Cabin Lines",
      price: "115",
      useCase: "Professional look for meeting rooms",
      link: "/office-cabin-frosted-film-bengaluru",
      popular: true,
    },
    {
      name: "Sun Protection",
      price: "105",
      useCase: "Reduce heat & UV rays",
      link: "/sun-control-film-bengaluru",
      popular: false,
    },
    {
      name: "One Way Vision",
      price: "130",
      useCase: "Daytime privacy & heat control",
      link: "/one-way-vision-film-bengaluru",
      popular: false,
    },
    {
      name: "Decorative Glass",
      price: "125",
      useCase: "Aesthetic patterns for interiors",
      link: "/decorative-glass-film-bengaluru",
      popular: false,
    },
    {
      name: "Black Out Film",
      price: "110",
      useCase: "100% light blocking for bedrooms/labs",
      link: "/blackout-film-bengaluru",
      popular: false,
    },
    {
      name: "Digital Printing",
      price: "135",
      useCase: "Custom branding & logos on glass",
      link: "/digital-printing-glass-film-bengaluru",
      popular: false,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-charcoal mb-4">
            Transparent Pricing
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Honest, per-square-foot pricing with no hidden charges. Professional installation included.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <thead className="bg-charcoal text-white">
              <tr>
                <th className="py-4 px-6 font-semibold">Service Type</th>
                <th className="py-4 px-6 font-semibold">Price (per sq.ft)</th>
                <th className="py-4 px-6 font-semibold hidden md:table-cell">Best For</th>
                <th className="py-4 px-6 font-semibold text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {services.map((service) => (
                <tr key={service.name} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-medium text-charcoal flex items-center gap-2">
                      {service.name}
                      {service.popular && (
                        <span className="text-xs bg-mint/10 text-mint px-2 py-1 rounded-full font-semibold">
                          POPULAR
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6 font-semibold text-mint">
                    ₹{service.price}
                  </td>
                  <td className="py-4 px-6 text-gray-500 hidden md:table-cell">
                    {service.useCase}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <Link 
                      href={service.link}
                      className="text-sm font-medium text-charcoal hover:text-mint transition-colors inline-flex items-center gap-1"
                    >
                      View Service
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
