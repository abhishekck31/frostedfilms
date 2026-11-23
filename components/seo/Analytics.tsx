"use client";

import Script from "next/script";
import { useEffect } from "react";

// Google Analytics 4 plus lead tracking. Does nothing until NEXT_PUBLIC_GA_ID
// (e.g. "G-XXXXXXXXXX") is set in the hosting environment variables.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;

    // Every call or WhatsApp tap anywhere on the site is sent to GA4 with the page it
    // came from, so you can see which landing pages actually produce enquiries.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest("a");
      if (!link || !window.gtag) return;
      const href = link.getAttribute("href") ?? "";
      const method = href.startsWith("tel:") ? "phone_call" : href.includes("wa.me") ? "whatsapp" : null;
      if (!method) return;
      window.gtag("event", "generate_lead", {
        method,
        page_path: window.location.pathname,
        link_text: link.textContent?.trim().slice(0, 60),
      });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
