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
    description: description,
    offers: {
      "@type": "Offer",
      price: price,
      priceCurrency: "INR",
      unitText: "SQFT"
    }
  };

  return (
    <>
      <Schema type="Service" data={schemaData} />
      <Schema type="FAQPage" data={faqs} />
      
      <Navbar />
      
      <main className="pt-24 pb-12">
        <Breadcrumbs 
          items={[
            { name: "Services", href: "/#services" },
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
              
              <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-8 shadow-lg">
                <Image 
                  src={imagePath}
                  alt={imageAlt}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="prose prose-lg max-w-none text-gray-600 mb-8">
                {content}
              </div>
              
              <TrustSignals />

              {children}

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
