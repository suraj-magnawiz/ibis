"use client";

import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { EQUIPMENT_SUPPORT_CARDS } from "@/data/home";

export function EquipmentSupportExplorerV2() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Selector Rail */}
      <div
        role="tablist"
        aria-label="Equipment Support Categories"
        className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3"
      >
        {EQUIPMENT_SUPPORT_CARDS.map((card, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={card.number}
              type="button"
              role="tab"
              id={`equip-tab-${card.number}`}
              aria-selected={isActive}
              aria-controls={`equip-panel-${card.number}`}
              onClick={() => setActiveIndex(idx)}
              className={`group flex items-center justify-between gap-3 w-full p-4 sm:p-5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[var(--bg-card)] border-[var(--yellow-border-hover)] border-l-4 border-l-[var(--yellow)] text-white shadow-[0_12px_30px_rgba(0,0,0,0.55)]"
                  : "bg-black/60 border-white/10 text-[var(--text-body)] hover:bg-[var(--bg-card)] hover:border-[var(--yellow-border)]"
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`flex-none w-10 h-10 rounded-lg flex items-center justify-center font-extrabold text-[14px] tabular-nums transition-colors ${
                    isActive
                      ? "bg-[var(--yellow)] text-black"
                      : "bg-[var(--bg-card-hover)] text-[var(--yellow)] border border-[var(--yellow-border)]"
                  }`}
                >
                  {card.number}
                </span>
                <span className="font-bold italic text-[17px] sm:text-[18px] leading-snug text-current">
                  {card.title}
                </span>
              </div>
              <ChevronRight
                className={`w-5 h-5 flex-none transition-transform duration-200 ${
                  isActive
                    ? "text-[var(--yellow)] translate-x-0.5"
                    : "text-[var(--text-muted)] group-hover:text-[var(--yellow)]"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Detail Stage */}
      <div className="lg:col-span-8">
        <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--yellow-border)] p-6 sm:p-8 lg:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
          {EQUIPMENT_SUPPORT_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex;
            const splitTypes = card.types
              ? card.types.split("•").map((t) => t.trim()).filter(Boolean)
              : [];

            return (
              <div
                key={card.number}
                role="tabpanel"
                id={`equip-panel-${card.number}`}
                aria-labelledby={`equip-tab-${card.number}`}
                hidden={!isActive}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                  <div className="flex items-center gap-3.5">
                    <span className="flex-none w-10 h-10 rounded-lg bg-[var(--yellow)] text-black flex items-center justify-center font-extrabold text-[15px] tabular-nums">
                      {card.number}
                    </span>
                    <h3 className="text-[24px] sm:text-[28px] text-white m-0">
                      {card.title}
                    </h3>
                  </div>

                  {card.href && (
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--yellow)] no-underline hover:text-[var(--yellow-light)]"
                    >
                      <span>Explore Equipments Catalogue</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                {card.items && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {card.items.map((it) => (
                      <div
                        key={it.label}
                        className="bg-black/60 border border-white/10 rounded-xl p-5 transition-colors hover:border-[var(--yellow-border)]"
                      >
                        <h4 className="m-0 mb-2 text-[17px] text-[var(--yellow-light)] not-italic font-bold flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[0.45em] w-2 h-2 rounded-full bg-[var(--yellow)] shrink-0 shadow-[0_0_0_3px_var(--yellow-glow)]"
                          />
                          <span>{it.label}</span>
                        </h4>
                        <p className="m-0 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--text-body)]">
                          {it.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {splitTypes.length > 0 && (
                  <div className="flex flex-wrap gap-2.5 mb-5">
                    {splitTypes.map((typeName) => (
                      <span
                        key={typeName}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/70 border border-[var(--yellow-border)] text-[var(--yellow-light)] text-[15px] font-bold italic"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[var(--yellow)]"
                        />
                        {typeName}
                      </span>
                    ))}
                  </div>
                )}

                {card.description && (
                  <div className="bg-black/50 border border-white/10 rounded-xl p-6 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)]">
                    <p className="m-0">{card.description}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
