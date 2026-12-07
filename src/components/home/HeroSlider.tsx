"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "@/data/home";
import { WaveDivider } from "@/components/ui/WaveDivider";

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (index: number) => {
    setCurrent((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative w-full bg-black border-b border-[rgba(253,224,71,0.16)] overflow-hidden"
      aria-label="Featured Industrial Filtration Equipment"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[40vw] lg:min-h-[440px] lg:max-h-[680px] bg-black">
        <div className="relative w-full h-full">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === current;
            return (
              <div
                key={slide.src}
                role="img"
                aria-label={slide.alt}
                aria-hidden={!active}
                className={`absolute inset-0 bg-cover bg-center bg-no-repeat bg-[#0b0b0b] transition-opacity duration-[850ms] ease-in-out ${
                  active ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
                }`}
                style={{ backgroundImage: `url('${slide.src}')` }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0) 35%, rgba(0, 0, 0, 0.32) 100%)",
                  }}
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goTo(current - 1)}
          aria-label="Previous slide"
          className="absolute left-2.5 sm:left-[22px] top-1/2 -translate-y-1/2 z-15 w-[42px] h-[42px] sm:w-[52px] sm:h-[52px] rounded-full border border-[rgba(253,224,71,0.35)] bg-black/55 text-[var(--yellow)] flex items-center justify-center cursor-pointer opacity-85 transition-all duration-200 hover:opacity-100 hover:bg-[var(--yellow)] hover:text-black hover:border-[var(--yellow)]"
        >
          <ChevronLeft className="w-7 h-7" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => goTo(current + 1)}
          aria-label="Next slide"
          className="absolute right-2.5 sm:right-[22px] top-1/2 -translate-y-1/2 z-15 w-[42px] h-[42px] sm:w-[52px] sm:h-[52px] rounded-full border border-[rgba(253,224,71,0.35)] bg-black/55 text-[var(--yellow)] flex items-center justify-center cursor-pointer opacity-85 transition-all duration-200 hover:opacity-100 hover:bg-[var(--yellow)] hover:text-black hover:border-[var(--yellow)]"
        >
          <ChevronRight className="w-7 h-7" aria-hidden="true" />
        </button>
      </div>

      <WaveDivider variant="hero" />
    </section>
  );
}
