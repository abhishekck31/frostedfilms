import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Schema from "@/components/seo/Schema";
import { BUSINESS, SITE_URL } from "@/lib/site";
import { getWork, workSrc } from "@/lib/work";

type FAQ = { question: string; answer: string };

type KannadaLayoutProps = {
  /** Path without leading slash, e.g. "kn/frosted-film-bengaluru" */
  path: string;
  /** Matching English page slug, for the language switch link. */
  englishSlug: string;
  title: string;
  description: string;
  price: string;
  imageId: string;
  imageAlt: string;
  content: React.ReactNode;
  faqs: FAQ[];
};

export default function KannadaLayout({
  path,
  englishSlug,
  title,
  description,
  price,
  imageId,
  imageAlt,
  content,
  faqs,
}: KannadaLayoutProps) {
  const photo = getWork(imageId);
  return (
    <>
      <Schema
        type="Service"
        data={{
          name: title,
          serviceType: title,
          url: `${SITE_URL}/${path}`,
          description,
          inLanguage: "kn",
          offers: { "@type": "Offer", price: price, priceCurrency: "INR", availability: "https://schema.org/InStock", priceSpecification: { "@type": "UnitPriceSpecification", price: price, priceCurrency: "INR", unitCode: "FTK", unitText: "per sq.ft, installed" } },
        }}
      />
      <Schema type="FAQPage" data={faqs} />
      <Navbar />

      <main lang="kn" className="pt-24 pb-12">
        <Breadcrumbs items={[{ name: title, href: `/${path}` }]} />

        <div className="container mx-auto px-4 max-w-4xl mt-8">
          <Link href={`/${englishSlug}`} lang="en" className="text-sm text-mint-dark hover:underline">
            Read in English →
          </Link>

          <h1 className="mt-3 text-4xl md:text-5xl font-serif text-charcoal mb-6 leading-tight">{title}</h1>

          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-charcoal">
              ಬೆಲೆ <strong>₹{price} / ಚದರ ಅಡಿ</strong>ಯಿಂದ ಆರಂಭ · ಉಚಿತ ಸೈಟ್ ಭೇಟಿ
            </p>
            <div className="flex gap-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-4 py-2 text-white hover:opacity-90"
              >
                <Phone className="h-4 w-4" /> ಕರೆ ಮಾಡಿ
              </a>
              <a
                href={`${BUSINESS.whatsappHref}?text=${encodeURIComponent(`ನಮಸ್ಕಾರ, ${title} ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು`)}`}
                className="inline-flex items-center rounded-xl border border-gray-200 px-4 py-2 text-charcoal hover:border-mint"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mb-8 aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={workSrc(photo.id)}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 900px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none text-gray-600 mb-10">{content}</div>

          <h2 className="text-3xl font-serif text-charcoal mb-6">ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು</h2>
          <div className="space-y-4 mb-10">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-gray-100 bg-gray-50 p-6">
                <h3 className="mb-2 text-xl font-medium text-charcoal">{faq.question}</h3>
                <p className="leading-relaxed text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-charcoal p-8 text-center text-white">
            <p className="mb-2 text-lg">ಬೆಂಗಳೂರಿನ ಯಾವುದೇ ಭಾಗದಲ್ಲಿ ಉಚಿತ ಸೈಟ್ ಭೇಟಿ</p>
            <a href={BUSINESS.phoneHref} className="text-2xl font-semibold">
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-2 text-sm text-white/70">ಸೋಮ–ಶನಿ, ಬೆಳಿಗ್ಗೆ 9 – ಸಂಜೆ 6 · HBR ಲೇಔಟ್, ಬೆಂಗಳೂರು</p>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton message={`ನಮಸ್ಕಾರ, ${title} ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು`} />
    </>
  );
}
