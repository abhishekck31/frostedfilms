import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/site";

// Sticky call / WhatsApp bar on phones — most local leads come from a tap-to-call.
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[95] grid grid-cols-2 border-t border-gray-200 bg-white/95 backdrop-blur md:hidden">
      <a
        href={BUSINESS.phoneHref}
        className="flex h-14 items-center justify-center gap-2 bg-charcoal text-sm font-semibold text-white"
        aria-label={`Call FrostedFilms on ${BUSINESS.phoneDisplay}`}
      >
        <Phone className="h-4 w-4" />
        Call Now
      </a>
      <a
        href={`${BUSINESS.whatsappHref}?text=${encodeURIComponent("Hi, I need a quote for glass film installation")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 items-center justify-center gap-2 bg-[#25D366] text-sm font-semibold text-white"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp Quote
      </a>
    </div>
  );
}
