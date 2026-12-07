import { Phone } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function StickyCallButton() {
  return (
    <a
      href={SITE_INFO.phoneHref}
      aria-label={`Call ${SITE_INFO.phoneDisplay}`}
      className="fixed right-0 bottom-[68px] sm:bottom-[75px] z-[999] inline-flex items-center justify-center gap-2 sm:gap-2.5 bg-[var(--yellow)] text-black px-3.5 sm:px-4.5 py-3 sm:py-3.5 rounded-l-[35px] text-[15px] sm:text-[17px] font-bold leading-[1.2] whitespace-nowrap no-underline shadow-[0_4px_18px_rgba(253,224,71,0.28)] transition-all duration-200 hover:bg-[var(--yellow-light)] hover:text-black hover:-translate-x-0.5"
    >
      <Phone className="w-[19px] h-[19px] sm:w-[22px] sm:h-[22px] fill-black shrink-0" aria-hidden="true" />
      <span>{SITE_INFO.phoneInternational}</span>
    </a>
  );
}
