"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/home";

interface FaqColumnV3Props {
  items: FaqItem[];
}

function FaqColumnV3({ items }: FaqColumnV3Props) {
  const initialOpen = items.find((i) => i.defaultOpen)?.id ?? null;
  const [openId, setOpenId] = useState<string | null>(initialOpen);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="flex flex-col">
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div
            key={item.id}
            className={`border-b border-white/10 first:border-t transition-colors duration-200 ${
              isOpen ? "border-l-2 border-l-[var(--yellow)] pl-4 sm:pl-5" : ""
            }`}
          >
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${item.id}-panel-v3`}
                id={`${item.id}-btn-v3`}
                onClick={() => toggle(item.id)}
                className={`w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer transition-colors ${
                  isOpen ? "text-[var(--yellow)]" : "text-white hover:text-[var(--yellow)]"
                }`}
              >
                <span className="font-bold italic text-[17px] sm:text-[18px] leading-snug">
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className={`relative w-9 h-9 sm:w-10 sm:h-10 flex-none rounded-full border flex items-center justify-center transition-all duration-200 ${
                    isOpen
                      ? "bg-[var(--yellow)] border-[var(--yellow)] text-black"
                      : "bg-black/60 border-[var(--yellow-border)] text-[var(--yellow)]"
                  }`}
                >
                  <span className="absolute w-3.5 h-[2px] bg-current" />
                  <span
                    className={`absolute w-[2px] h-3.5 bg-current transition-all duration-200 ${
                      isOpen ? "opacity-0 scale-y-0" : "opacity-100 scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>

            <div
              id={`${item.id}-panel-v3`}
              role="region"
              aria-labelledby={`${item.id}-btn-v3`}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-6 pr-2 sm:pr-8 text-[15px] sm:text-[16px] leading-[1.7] text-[var(--text-body)]">
                  <p className="m-0">{item.answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface FaqGridV3Props {
  leftItems: FaqItem[];
  rightItems: FaqItem[];
}

export function FaqGridV3({ leftItems, rightItems }: FaqGridV3Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-0 items-start">
      <FaqColumnV3 items={leftItems} />
      <FaqColumnV3 items={rightItems} />
    </div>
  );
}
