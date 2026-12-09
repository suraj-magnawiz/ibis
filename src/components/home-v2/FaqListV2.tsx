"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/home";

interface FaqListV2Props {
  items: FaqItem[];
}

export function FaqListV2({ items }: FaqListV2Props) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="flex flex-col gap-3.5">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const numberLabel = String(idx + 1).padStart(2, "0");

        return (
          <div
            key={item.id}
            className={`rounded-xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "bg-[var(--bg-alt)] border-[var(--yellow-border-hover)] border-l-4 border-l-[var(--yellow)] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                : "bg-[var(--bg-card)] border-white/10 hover:border-[var(--yellow-border)]"
            }`}
          >
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${item.id}-panel-v2`}
                id={`${item.id}-btn-v2`}
                onClick={() => toggle(item.id)}
                className={`w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left font-bold italic text-[17px] sm:text-[18px] bg-transparent border-0 cursor-pointer transition-colors ${
                  isOpen ? "text-[var(--yellow)]" : "text-white hover:text-[var(--yellow)]"
                }`}
              >
                <span className="flex items-baseline gap-3.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className="flex-none text-xs not-italic font-extrabold tracking-widest text-[var(--yellow)]/80 tabular-nums"
                  >
                    {numberLabel}
                  </span>
                  <span>{item.question}</span>
                </span>

                <span className="relative flex-none w-[18px] h-[18px]" aria-hidden="true">
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[14px] h-[2px] bg-[var(--yellow)]" />
                  <span
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[14px] bg-[var(--yellow)] transition-all duration-200 ${
                      isOpen ? "opacity-0 scale-y-0" : "opacity-100 scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>

            <div
              id={`${item.id}-panel-v2`}
              role="region"
              aria-labelledby={`${item.id}-btn-v2`}
              hidden={!isOpen}
              className="px-5 sm:px-6 pb-5 sm:pl-[3.25rem] text-[16px] leading-[1.68] text-[var(--text-body)]"
            >
              <p className="m-0">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
