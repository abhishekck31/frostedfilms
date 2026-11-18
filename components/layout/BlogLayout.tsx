import React from "react";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Schema from "@/components/seo/Schema";
import { BUSINESS, SITE_URL, servicePages } from "@/lib/site";

type FAQ = { question: string; answer: string };

type BlogLayoutProps = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-11-18" */
  date: string;
  readMinutes: number;
  breadcrumb: string;
  content: React.ReactNode;
  faqs: FAQ[];
  /** Service page slugs to recommend at the end of the article. */
  related: string[];
};

export default function BlogLayout({
  slug,
  title,
  description,
  date,
  readMinutes,
  breadcrumb,
  content,
  faqs,
  related,
}: BlogLayoutProps) {
  const url = `${SITE_URL}/blog/${slug}`;
  const posting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: `${SITE_URL}/opengraph-image`,
    datePublished: `${date}T00:00:00+05:30`,
    dateModified: `${date}T00:00:00+05:30`,
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: BUSINESS.name, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#business` },
    about: { "@type": "Place", name: "Bengaluru" },
  };

  const relatedPages = related
    .map((s) => servicePages.find((p) => p.slug === s))
    .filter((p): p is (typeof servicePages)[number] => Boolean(p));

  return (
    <>
      <Schema type="FAQPage" data={faqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(posting) }} />
      <Navbar />
      <main className="pt-24 pb-16">
        <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: breadcrumb, href: `/blog/${slug}` }]} />

        <article className="container mx-auto px-4 max-w-3xl mt-8 prose prose-lg">
          <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">{title}</h1>
          <p className="text-sm text-gray-400 mb-8 uppercase tracking-wider font-semibold">
            Published {new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} • {readMinutes} min read
          </p>

          {content}

          <div className="not-prose my-12 rounded-2xl bg-charcoal p-8 text-white">
            <p className="text-2xl font-serif mb-2">Get a free site visit in Bengaluru</p>
            <p className="text-white/70 mb-6">
              Send photos and rough sizes of your glass on WhatsApp for a quick estimate, or call us to book a visit. We bring samples and give you a written quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={BUSINESS.phoneHref} className="flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-charcoal">
                <Phone className="h-5 w-5" /> Call {BUSINESS.phoneDisplay}
              </a>
              <a href={BUSINESS.whatsappHref} className="flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold">
                <MessageCircle className="h-5 w-5" /> WhatsApp photos
              </a>
            </div>
          </div>

          {relatedPages.length > 0 && (
            <>
              <h2>Services Mentioned in This Guide</h2>
              <ul>
                {relatedPages.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/${p.slug}`}>{p.label} in Bengaluru</Link> — from ₹{p.price}/sq.ft
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2>Frequently Asked Questions</h2>
          {faqs.map((f) => (
            <div key={f.question}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
