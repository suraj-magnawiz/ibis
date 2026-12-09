"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "@/data/home";

export function HeroShowcaseV2() {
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
    <div
      className="relative rounded-2xl border border-[var(--yellow-border)] bg-[var(--bg-card)] p-2.5 sm:p-3 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Industrial Filtration Equipment"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      {/* Decorative architectural corner brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-[var(--yellow)] rounded-tl-2xl z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px w-6 h-6 border-t-2 border-r-2 border-[var(--yellow)] rounded-tr-2xl z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px w-6 h-6 border-b-2 border-l-2 border-[var(--yellow)] rounded-bl-2xl z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-[var(--yellow)] rounded-br-2xl z-10"
      />

      {/* Main Image Viewport */}
      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black">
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
                sizes="(max-width: 1024px) 100vw, 48vw"
                priority={idx === 0}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.42) 100%)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Controls & Thumbnail Strip */}
      <div className="mt-3 flex flex-col sm:flex-row items-center gap-3">
        <div className="grid grid-cols-5 gap-2 flex-1 w-full">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === current;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`View slide ${idx + 1}`}
                aria-current={active ? "true" : undefined}
                className={`relative aspect-[16/10] rounded-md overflow-hidden border transition-all duration-200 cursor-pointer bg-black ${
                  active
                    ? "border-[var(--yellow)] ring-1 ring-[var(--yellow)] opacity-100"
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
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold tracking-widest text-[var(--text-muted)] tabular-nums px-1">
            <span className="text-[var(--yellow)]">0{current + 1}</span> / 0{HERO_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full border border-[var(--yellow-border)] bg-black/80 text-[var(--yellow)] hover:bg-[var(--yellow)] hover:text-black hover:border-[var(--yellow)] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full border border-[var(--yellow-border)] bg-black/80 text-[var(--yellow)] hover:bg-[var(--yellow)] hover:text-black hover:border-[var(--yellow)] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
