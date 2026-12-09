"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { IbisButton } from "@/components/ui/IbisButton";
import { HERO_SLIDES } from "@/data/home";

export function HeroCinematicV3() {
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
      aria-label="Featured Industrial Filtration Equipment"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      className="relative bg-black overflow-hidden border-b border-[var(--yellow-border)] min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[650px] flex flex-col justify-between"
    >
      {/* Full-Bleed Background Slide Layer */}
      <div className="absolute inset-0 z-[1] bg-black">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === current;
          return (
            <div
              key={slide.src}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                active ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={idx === 0}
                className={`object-cover object-center transition-transform duration-[7000ms] ease-out ${
                  active ? "scale-[1.03]" : "scale-100"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Responsive Directional Contrast Scrims */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.78) 55%, rgba(0,0,0,0.96) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.82) 40%, rgba(0,0,0,0.38) 70%, rgba(0,0,0,0.2) 100%), linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.9) 100%)",
        }}
      />

      {/* Foreground Hero Content */}
      <div className="relative z-[3] flex-1 flex items-center w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[760px] text-left">
          <div
            aria-hidden="true"
            className="w-14 h-1 bg-[var(--yellow)] rounded-full mb-5"
          />

          <h1 className="m-0 text-[var(--yellow)] text-[clamp(26px,4.2vw,54px)] leading-[1.06] font-black italic uppercase tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">
            EFFICIENT PROCESS AIR FILTRATION AND DUST COLLECTION SYSTEMS
          </h1>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <IbisButton href="#contact-section" size="md">
              Get a Quote
            </IbisButton>
            <IbisButton
              href="/equipments"
              variant="outline"
              size="md"
              className="bg-black/55 backdrop-blur-sm"
            >
              Browse Equipments
            </IbisButton>
          </div>
        </div>
      </div>

      {/* Bottom Glass Filmstrip Bar */}
      <div className="relative z-[3] border-t border-white/15 bg-black/75 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3.5">
          <div className="grid grid-cols-5 gap-2 sm:gap-2.5 w-full sm:flex-1 sm:max-w-[520px]">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === current;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  aria-current={active ? "true" : undefined}
                  className={`relative h-10 sm:h-12 rounded-md overflow-hidden border transition-all duration-200 cursor-pointer bg-black ${
                    active
                      ? "border-[var(--yellow)] opacity-100 ring-1 ring-[var(--yellow)]"
                      : "border-white/15 opacity-55 hover:opacity-90 hover:border-[var(--yellow-border-hover)]"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--yellow)] z-[2]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto shrink-0">
            <span className="text-xs font-bold tracking-widest text-[var(--text-muted)] tabular-nums">
              <span className="text-[var(--yellow)]">0{current + 1}</span> / 0{HERO_SLIDES.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                aria-label="Previous slide"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[var(--yellow-border)] bg-black/80 text-[var(--yellow)] hover:bg-[var(--yellow)] hover:text-black hover:border-[var(--yellow)] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                aria-label="Next slide"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[var(--yellow-border)] bg-black/80 text-[var(--yellow)] hover:bg-[var(--yellow)] hover:text-black hover:border-[var(--yellow)] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
