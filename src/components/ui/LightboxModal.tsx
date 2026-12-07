"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasNavigation?: boolean;
}

export function LightboxModal({
  image,
  onClose,
  onPrev,
  onNext,
  hasNavigation = false,
}: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!image) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (hasNavigation && e.key === "ArrowLeft" && onPrev) onPrev();
      if (hasNavigation && e.key === "ArrowRight" && onNext) onNext();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose, onPrev, onNext, hasNavigation]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ibis-lightbox-caption"
    >
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[960px] max-h-[90vh] flex flex-col rounded-xl bg-[var(--bg-card)] border border-[var(--yellow-border-hover)] p-4 sm:p-5 shadow-2xl">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute right-3 top-3 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--yellow)] text-black hover:bg-[var(--yellow-light)] border-0 cursor-pointer transition-colors shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {hasNavigation && onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/80 text-[var(--yellow)] border border-[var(--yellow-border-hover)] hover:bg-[var(--yellow)] hover:text-black cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {hasNavigation && onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/80 text-[var(--yellow)] border border-[var(--yellow-border-hover)] hover:bg-[var(--yellow)] hover:text-black cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center justify-center h-[65vh] max-h-[680px] rounded-lg bg-[#f8fafc] p-3 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        <p
          id="ibis-lightbox-caption"
          className="text-center font-bold text-sm sm:text-base text-[var(--yellow)] pt-3.5 m-0"
        >
          {image.caption || image.alt}
        </p>
      </div>
    </div>
  );
}
