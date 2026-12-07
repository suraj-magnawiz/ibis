"use client";

import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { EquipmentItem } from "@/data/equipments";
import type { LightboxImage } from "@/components/ui/LightboxModal";

interface EquipmentMarqueeSliderProps {
  items: EquipmentItem[];
  onZoom: (img: LightboxImage) => void;
}

export function EquipmentMarqueeSlider({ items, onZoom }: EquipmentMarqueeSliderProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const interactionPausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) {
      setUserPaused(true);
    }
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let rafId = 0;
    let lastTs = 0;
    const speedPxPerSec = 42;

    function normalizeLoop() {
      if (!viewport || !track) return;
      const half = track.scrollWidth / 2;
      if (half <= 0) return;
      if (viewport.scrollLeft >= half) {
        viewport.scrollLeft -= half;
      } else if (viewport.scrollLeft < 0) {
        viewport.scrollLeft += half;
      }
    }

    function step(ts: number) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      if (!userPaused && !interactionPausedRef.current && viewport) {
        viewport.scrollLeft += speedPxPerSec * dt;
        normalizeLoop();
      }
      rafId = window.requestAnimationFrame(step);
    }

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [userPaused]);

  function pauseBriefly(ms: number) {
    interactionPausedRef.current = true;
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    if (ms > 0) {
      resumeTimerRef.current = window.setTimeout(() => {
        interactionPausedRef.current = false;
      }, ms);
    }
  }

  function scrollByStep(direction: -1 | 1) {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const cardsPerStep = window.innerWidth < 768 ? 1 : 2;
    const step = firstCard
      ? (firstCard.getBoundingClientRect().width + 14) * cardsPerStep
      : cardsPerStep * 234;
    const half = track.scrollWidth / 2;

    pauseBriefly(1800);
    if (direction < 0 && viewport.scrollLeft < step && half > 0) {
      viewport.scrollLeft += half;
    }
    viewport.scrollBy({ left: direction * step, behavior: "smooth" });
    window.setTimeout(() => {
      if (half <= 0) return;
      if (viewport.scrollLeft >= half) viewport.scrollLeft -= half;
      else if (viewport.scrollLeft < 0) viewport.scrollLeft += half;
    }, 450);
  }

  function renderCard(item: EquipmentItem, isClone: boolean) {
    return (
      <article
        key={`${isClone ? "clone-" : ""}${item.id}`}
        aria-hidden={isClone || undefined}
        className="flex-none w-[220px] sm:w-[240px] lg:w-[255px] flex flex-col bg-[var(--bg-card)] border border-[var(--yellow-border)] border-t-[3px] border-t-[var(--yellow)] rounded-lg overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--yellow)]"
      >
        <figure className="m-0 flex flex-col">
          <button
            type="button"
            tabIndex={isClone ? -1 : undefined}
            onClick={() =>
              onZoom({
                src: item.image,
                alt: item.name,
                caption: item.lightboxAlt || item.name,
              })
            }
            aria-label={`Zoom ${item.name}`}
            className="group relative flex items-center justify-center w-full h-[170px] p-3 bg-[#f8fafc] border-0 cursor-zoom-in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.name}
              width={item.width}
              height={item.height}
              loading="lazy"
              className="w-full h-full object-contain pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="absolute right-2 top-2 w-[26px] h-[26px] rounded-full bg-black/85 text-[var(--yellow)] border border-[var(--yellow-border-hover)] flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100"
            >
              <Plus className="w-3.5 h-3.5" />
            </span>
          </button>
          <figcaption className="font-[family-name:var(--font-heading)] text-[0.84rem] font-bold leading-[1.3] text-[var(--yellow)] text-center px-2.5 py-2 bg-[var(--bg-charcoal)] border-t border-[var(--yellow-border)]">
            {item.name}
          </figcaption>
        </figure>
        <p className="text-[0.72rem] leading-[1.4] text-[var(--text-muted)] text-center px-2.5 pb-3 pt-1 bg-[var(--bg-charcoal)] flex-1 m-0">
          {item.sliderMeta}
        </p>
      </article>
    );
  }

  return (
    <div
      className="bg-[var(--bg-alt)] pt-6 border-b border-[var(--yellow-border)]/40"
      aria-label="IBIS Equipments Showcase Slider"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 pb-3.5">
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label="Scroll equipments left"
            className="inline-flex items-center justify-center min-w-[38px] h-9 px-3 bg-[var(--bg-card)] text-[var(--yellow)] border border-[var(--yellow-border)] rounded-[4px] font-bold text-xs cursor-pointer transition-colors hover:bg-[var(--yellow)] hover:text-black"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-pressed={userPaused}
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Play automatic equipment slider" : "Pause automatic equipment slider"}
            className={`inline-flex items-center gap-1.5 min-w-[78px] h-9 px-3 rounded-[4px] font-bold text-xs uppercase cursor-pointer border transition-colors ${
              userPaused
                ? "bg-[var(--yellow)] text-black border-[var(--yellow)]"
                : "bg-[var(--bg-card)] text-[var(--yellow)] border-[var(--yellow-border)] hover:bg-[var(--yellow)] hover:text-black"
            }`}
          >
            {userPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{userPaused ? "Play" : "Pause"}</span>
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label="Scroll equipments right"
            className="inline-flex items-center justify-center min-w-[38px] h-9 px-3 bg-[var(--bg-card)] text-[var(--yellow)] border border-[var(--yellow-border)] rounded-[4px] font-bold text-xs cursor-pointer transition-colors hover:bg-[var(--yellow)] hover:text-black"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <a
          href="#all-equipments-catalogue"
          className="inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-[var(--yellow)] bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[4px] px-3 py-1.5 no-underline transition-colors hover:bg-[var(--yellow)] hover:text-black"
        >
          <span>Browse All Equipments</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>

      <div
        ref={viewportRef}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="IBIS Filtration Equipment Showcase"
        onMouseEnter={() => {
          interactionPausedRef.current = true;
          if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
        }}
        onMouseLeave={() => {
          interactionPausedRef.current = false;
        }}
        onFocus={() => {
          interactionPausedRef.current = true;
        }}
        onBlur={() => {
          interactionPausedRef.current = false;
        }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button, a")) return;
          if (!viewportRef.current) return;
          dragStateRef.current = {
            active: true,
            startX: e.clientX,
            startScrollLeft: viewportRef.current.scrollLeft,
          };
          setIsDragging(true);
          pauseBriefly(0);
        }}
        onPointerMove={(e) => {
          if (!dragStateRef.current.active || !viewportRef.current || !trackRef.current) return;
          const dx = e.clientX - dragStateRef.current.startX;
          viewportRef.current.scrollLeft = dragStateRef.current.startScrollLeft - dx;
          const half = trackRef.current.scrollWidth / 2;
          if (half > 0) {
            if (viewportRef.current.scrollLeft >= half) viewportRef.current.scrollLeft -= half;
            else if (viewportRef.current.scrollLeft < 0) viewportRef.current.scrollLeft += half;
          }
        }}
        onPointerUp={() => {
          if (!dragStateRef.current.active) return;
          dragStateRef.current.active = false;
          setIsDragging(false);
          pauseBriefly(1200);
        }}
        onTouchStart={() => pauseBriefly(2500)}
        className={`w-full overflow-x-auto overflow-y-hidden px-4 sm:px-6 pb-7 pt-1.5 no-scrollbar select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div ref={trackRef} className="flex flex-nowrap gap-[14px] w-max">
          {items.map((item) => renderCard(item, false))}
          {items.map((item) => renderCard(item, true))}
        </div>
      </div>
    </div>
  );
}
