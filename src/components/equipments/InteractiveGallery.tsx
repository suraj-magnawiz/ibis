"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import type { GalleryViewItem } from "@/data/equipments";
import type { LightboxImage } from "@/components/ui/LightboxModal";

interface InteractiveGalleryProps {
  views: GalleryViewItem[];
  onZoom: (img: LightboxImage) => void;
  compactStage?: boolean;
  thumbCols?: 2 | 3 | 4 | 5;
  enableInletTabs?: boolean;
}

export function InteractiveGallery({
  views,
  onZoom,
  compactStage = false,
  thumbCols = 4,
  enableInletTabs = false,
}: InteractiveGalleryProps) {
  const [filter, setFilter] = useState<"all" | "turbo" | "manifold">("all");
  const filteredViews = enableInletTabs
    ? views.filter((v) => filter === "all" || v.group === filter)
    : views;

  const [selectedId, setSelectedId] = useState<string>(views[0]?.id ?? "");
  const activeView =
    filteredViews.find((v) => v.id === selectedId) || filteredViews[0] || views[0];

  const colClass =
    thumbCols === 2
      ? "grid-cols-2"
      : thumbCols === 3
        ? "grid-cols-3"
        : thumbCols === 5
          ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          : "grid-cols-2 sm:grid-cols-4";

  return (
    <div className="w-full">
      {enableInletTabs && (
        <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label="MAC Inlet Configuration Views">
          {[
            { id: "all", label: "All MAC Views" },
            { id: "turbo", label: "Turbo Inlet" },
            { id: "manifold", label: "Manifold Inlet" },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  const next = tab.id as "all" | "turbo" | "manifold";
                  setFilter(next);
                  const first = views.find((v) => next === "all" || v.group === next);
                  if (first) setSelectedId(first.id);
                }}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wide rounded-[4px] border cursor-pointer transition-colors ${
                  active
                    ? "bg-[var(--yellow)] text-black border-[var(--yellow)]"
                    : "bg-[var(--bg-card)] text-[var(--yellow)] border-[var(--yellow-border)] hover:border-[var(--yellow)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {activeView && (
        <figure className="m-0 bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() =>
              onZoom({
                src: activeView.src,
                alt: activeView.alt,
                caption: activeView.caption,
              })
            }
            aria-label={`Enlarge ${activeView.caption}`}
            className={`group relative flex items-center justify-center w-full p-4 bg-[#f8fafc] border-0 cursor-zoom-in ${
              compactStage ? "h-[265px] sm:h-[310px]" : "h-[280px] sm:h-[360px]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeView.src}
              alt={activeView.alt}
              width={activeView.width}
              height={activeView.height}
              className="w-full h-full object-contain"
            />
            <span
              aria-hidden="true"
              className="absolute right-2.5 top-2.5 w-7 h-7 rounded-full bg-black/85 text-[var(--yellow)] border border-[var(--yellow-border-hover)] flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100"
            >
              <Plus className="w-4 h-4" />
            </span>
          </button>
          <figcaption className="font-[family-name:var(--font-heading)] text-[0.84rem] font-bold text-[var(--yellow)] text-center px-3 py-2.5 bg-[var(--bg-charcoal)] border-t border-[var(--yellow-border)]">
            {activeView.caption}
          </figcaption>
        </figure>
      )}

      <div className={`grid ${colClass} gap-2.5 mt-3.5`} role="list">
        {filteredViews.map((view) => {
          const isActive = activeView?.id === view.id;
          return (
            <button
              key={view.id}
              type="button"
              onClick={() => setSelectedId(view.id)}
              aria-label={`View ${view.label}`}
              className={`flex flex-col items-center justify-between p-1.5 rounded-[4px] border-2 cursor-pointer transition-all duration-200 ${
                isActive
                  ? "bg-[var(--bg-card)] border-[var(--yellow)] shadow-[0_0_0_2px_rgba(253,224,71,0.2)]"
                  : "bg-[var(--bg-card)] border-[var(--yellow-border)] hover:border-[var(--yellow-light)] hover:-translate-y-0.5"
              }`}
            >
              <div className="w-full h-[62px] bg-[#f8fafc] rounded-[2px] p-1 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={view.src}
                  alt={view.alt}
                  width={view.width}
                  height={view.height}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="block w-full mt-1.5 pt-1 border-t border-white/10 font-[family-name:var(--font-heading)] text-[0.66rem] font-bold leading-[1.2] text-[var(--yellow-light)] text-center">
                {view.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
