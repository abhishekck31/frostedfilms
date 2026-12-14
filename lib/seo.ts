import type { Metadata } from "next";

/**
 * Gives a page its own Open Graph and Twitter title, description and URL.
 *
 * Without this every page inherits the homepage's social tags from app/layout.tsx, so a
 * link to any service, area or blog page shared on WhatsApp, Facebook or LinkedIn shows
 * the homepage title. A page-level openGraph replaces the inherited one entirely, so the
 * share image from app/opengraph-image.tsx is listed again here.
 */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "FrostedFilms — Frosted, Sun Control & Decorative Glass Film in Bengaluru",
};

export function withSocial(meta: Metadata): Metadata {
  const title = typeof meta.title === "string" ? meta.title : undefined;
  const description = meta.description ?? undefined;
  const canonical = meta.alternates?.canonical;
  const url = typeof canonical === "string" ? canonical : canonical?.toString();

  return {
    ...meta,
    openGraph: {
      title,
      description,
      url,
      siteName: "FrostedFilms",
      locale: url?.startsWith("/kn/") ? "kn_IN" : "en_IN",
      type: url?.startsWith("/blog/") ? "article" : "website",
      images: [SHARE_IMAGE],
      ...meta.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SHARE_IMAGE.url],
      ...meta.twitter,
    },
  };
}
