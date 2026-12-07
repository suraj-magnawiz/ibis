"use client";

import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY >= 400);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed right-[18px] bottom-[18px] z-[998] w-[44px] h-[44px] rounded-[6px] border border-[var(--yellow-border-hover)] bg-[rgba(17,17,17,0.92)] text-[var(--yellow)] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--yellow)] hover:text-black"
    >
      <ChevronUp className="w-[22px] h-[22px]" aria-hidden="true" />
    </button>
  );
}
