"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/home";

interface AccordionGroupProps {
  items: FaqItem[];
  singleOpen?: boolean;
}

function AccordionColumn({ items, singleOpen = true }: AccordionGroupProps) {
  const initialOpen = items.filter((i) => i.defaultOpen).map((i) => i.id);
  const [openIds, setOpenIds] = useState<string[]>(
    singleOpen ? (initialOpen[0] ? [initialOpen[0]] : []) : initialOpen
  );

  function toggle(id: string) {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (singleOpen) {
        return isOpen ? [] : [id];
      }
      return isOpen ? prev.filter((x) => x !== id) : [...prev, id];
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className={`rounded-[4px] border transition-colors duration-200 overflow-hidden ${
              isOpen
                ? "bg-[var(--bg-alt)] border-[var(--yellow-border-hover)]"
                : "bg-[var(--bg-card)] border-[var(--yellow-border)]"
            }`}
          >
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${item.id}-panel`}
                id={`${item.id}-btn`}
                onClick={() => toggle(item.id)}
                className={`w-full flex items-center justify-between gap-4 px-5 py-5 text-left font-bold italic text-[17px] sm:text-[18px] bg-transparent border-0 cursor-pointer transition-colors ${
                  isOpen ? "text-[var(--yellow)]" : "text-white hover:text-[var(--yellow)]"
                }`}
              >
                <span>{item.question}</span>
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
              id={`${item.id}-panel`}
              role="region"
              aria-labelledby={`${item.id}-btn`}
              hidden={!isOpen}
              className="px-5 pb-5 text-[16px] leading-[1.65] text-[var(--text-body)]"
            >
              <p className="m-0">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface FaqAccordionProps {
  leftItems: FaqItem[];
  rightItems?: FaqItem[];
  singleOpenPerColumn?: boolean;
}

export function FaqAccordion({
  leftItems,
  rightItems,
  singleOpenPerColumn = true,
}: FaqAccordionProps) {
  if (!rightItems) {
    const mid = Math.ceil(leftItems.length / 2);
    const col1 = leftItems.slice(0, mid);
    const col2 = leftItems.slice(mid);
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        <AccordionColumn items={col1} singleOpen={singleOpenPerColumn} />
        <AccordionColumn items={col2} singleOpen={singleOpenPerColumn} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
      <AccordionColumn items={leftItems} singleOpen={singleOpenPerColumn} />
      <AccordionColumn items={rightItems} singleOpen={singleOpenPerColumn} />
    </div>
  );
}
