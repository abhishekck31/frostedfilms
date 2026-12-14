import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { blogPosts } from "@/lib/site";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Glass Film Guides & Price Guides for Bengaluru | FrostedFilms Blog",
  description:
    "Honest guides on frosted film, sun control film and office glass film in Bengaluru — prices, comparisons and how to choose.",
  alternates: { canonical: "/blog" },
});

export default function BlogIndexPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        <Breadcrumbs items={[{ name: "Blog", href: "/blog" }]} />
        <div className="container mx-auto px-4 max-w-4xl mt-8">
          <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Glass Film Guides for Bengaluru</h1>
          <p className="text-lg text-gray-600 mb-12">Prices, comparisons and practical advice from our installation team.</p>
          <div className="space-y-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block rounded-2xl border border-gray-100 bg-white p-6 transition-colors hover:border-mint"
              >
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
                  {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                </p>
                <h2 className="text-2xl font-serif text-charcoal mb-2">{post.title}</h2>
                <p className="text-gray-600">{post.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
