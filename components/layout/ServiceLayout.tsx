import React from "react";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import QuickQuoteForm from "@/components/forms/QuickQuoteForm";
import TrustSignals from "@/components/sections/TrustSignals";
import Schema from "@/components/seo/Schema";
import LocationsServed from "@/components/sections/LocationsServed";
import PricingTable from "@/components/sections/PricingTable";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS, SITE_URL, kannadaPages, relatedServices } from "@/lib/site";

type FAQ = {
  question: string;
  answer: string;
};

type ServiceLayoutProps = {
  title: string;
  description: string;
  price: string;
  slug: string;
  imagePath: string;
  imageAlt: string;
  content: React.ReactNode;
  faqs: FAQ[];
  children?: React.ReactNode;
};

export default function ServiceLayout({
  title,
  description,
  price,
  slug,
  imagePath,
  imageAlt,
  content,
  faqs,
  children
}: ServiceLayoutProps) {
  
  const schemaData = {
    name: title,
    serviceType: title,
    url: `${SITE_URL}/${slug}`,
    description: description,
    image: `${SITE_URL}${imagePath}`,
    offers: { "@type": "Offer", price: price, priceCurrency: "INR", availability: "https://schema.org/InStock", priceSpecification: { "@type": "UnitPriceSpecification", price: price, priceCurrency: "INR", unitCode: "FTK", unitText: "per sq.ft, installed" } }
  };

  return (
    <>
      <Schema type="Service" data={schemaData} />
      <Schema type="FAQPage" data={faqs} />
      
      <Navbar />
      
      <main className="pt-24 pb-12">
        <Breadcrumbs 
          items={[
            { name: "Services", href: "/glass-film-installation-bengaluru" },
            { name: title, href: `/${slug}` }
          ]} 
        />
        
        <div className="container mx-auto px-4 max-w-7xl mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column - Content */}
            <div className="lg:col-span-2">
              <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-6 leading-tight">
                {title}
              </h1>

              {kannadaPages[slug] && (
                <Link href={`/${kannadaPages[slug]}`} lang="kn" className="-mt-3 mb-5 inline-block text-sm text-mint-dark hover:underline">
                  ಕನ್ನಡದಲ್ಲಿ ಓದಿ →
                </Link>
              )}

              {/* Above-the-fold call to action: on phones the quote form is far below the content */}
              <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-charcoal">
                  <span className="font-semibold">From ₹{price}/sq.ft installed</span>
                  <span className="text-gray-500"> · Free site visit across Bengaluru · Written quote</span>
                </p>
                <div className="flex gap-2">
                  <a
                    href={BUSINESS.phoneHref}
                    className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-charcoal px-4 py-3 text-sm font-semibold text-white"
                  >
                    <Phone className="h-4 w-4" /> Call now
                  </a>
                  <a
                    href={`${BUSINESS.whatsappHref}?text=${encodeURIComponent(`Hi, I need a quote for ${title}. I found you on frostedfilms.in/${slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white"
                  >
                    WhatsApp photos
                  </a>
                </div>
              </div>

              <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-8 shadow-lg">
                <Image 
                  src={imagePath}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 800px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="prose prose-lg max-w-none text-gray-600 mb-8">
                {content}
              </div>
              
              <TrustSignals />

              {children}

              {/* Related services — internal links */}
              <div className="mt-16">
                <h2 className="text-3xl font-serif text-charcoal mb-6">Related Services in Bengaluru</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedServices(slug).map((s) => (
                    <Link
                      key={s.slug}
                      href={`/${s.slug}`}
                      className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-5 py-4 transition-colors hover:border-mint"
                    >
                      <span className="font-medium text-charcoal">{s.label}</span>
                      <span className="text-sm text-gray-500">from ₹{s.price}/sqft</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="mt-16">
                <h2 className="text-3xl font-serif text-charcoal mb-8">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  {faqs.map((faq, index) => (
                    <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                      <h3 className="text-xl font-medium text-charcoal mb-3">{faq.question}</h3>
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Sticky Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <QuickQuoteForm serviceName={title} />
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-charcoal px-6 py-4 text-white transition-opacity hover:opacity-90"
                >
                  <Phone className="h-5 w-5" />
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/70">Call for a free site visit</span>
                    <span className="block text-lg font-semibold">{BUSINESS.phoneDisplay}</span>
                  </span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>

      <PricingTable />
      <LocationsServed />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
