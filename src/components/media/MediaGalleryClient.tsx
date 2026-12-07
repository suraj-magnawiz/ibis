"use client";

import { Plus, Video } from "lucide-react";
import { useState } from "react";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { MEDIA_GALLERY_ITEMS } from "@/data/media";

export function MediaGalleryClient() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const currentItem = activeIndex !== null ? MEDIA_GALLERY_ITEMS[activeIndex] : null;

  return (
    <>
      <section className="bg-[var(--bg-charcoal)] py-14 sm:py-16">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div className="text-center max-w-[780px] mx-auto mb-10">
            <h2 className="text-[26px] sm:text-[32px] text-[var(--yellow)] mb-3">
              Gallery of Some of Our Machines
            </h2>
            <p className="text-[16.5px] text-[var(--text-body)] m-0">
              Click any photo below to enlarge and browse the machine gallery slideshow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {MEDIA_GALLERY_ITEMS.map((item, idx) => (
              <figure
                key={item.id}
                className="m-0 bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-lg overflow-hidden shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-[var(--yellow)]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Enlarge ${item.caption}`}
                  className="group relative block w-full h-[220px] p-0 bg-black border-0 cursor-zoom-in overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 w-8 h-8 rounded-full bg-black/80 text-[var(--yellow)] border border-[var(--yellow-border-hover)] flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="px-3 py-2.5 text-center text-[13px] font-semibold text-[var(--text-body)] border-t border-[var(--yellow-border)]/40">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Videos Coming Soon Card */}
          <div className="mt-12 bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-xl p-8 text-center max-w-[760px] mx-auto">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--yellow)]/15 text-[var(--yellow)] border border-[var(--yellow-border)] mb-3">
              <Video className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-[22px] text-[var(--yellow)] mb-2">Videos (Coming Soon)</h3>
            <p className="text-[16px] text-[var(--text-muted)] m-0">
              Machine walkthroughs and process-air system demonstrations are being prepared. In the meantime, explore our{" "}
              <a href="/equipments" className="font-bold underline">
                Equipments Catalogue
              </a>{" "}
              or contact our engineering team for technical drawings.
            </p>
          </div>
        </div>
      </section>

      <LightboxModal
        image={
          currentItem
            ? { src: currentItem.src, alt: currentItem.alt, caption: currentItem.caption }
            : null
        }
        onClose={() => setActiveIndex(null)}
        hasNavigation
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === null ? 0 : (prev - 1 + MEDIA_GALLERY_ITEMS.length) % MEDIA_GALLERY_ITEMS.length
          )
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev === null ? 0 : (prev + 1) % MEDIA_GALLERY_ITEMS.length
          )
        }
      />
    </>
  );
}
