"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";

interface ImageLightboxProps {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ImageLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const isOpen = index !== null && images.length > 0;
  const safeIndex = index !== null ? index : 0;
  const current = isOpen ? images[safeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((safeIndex + 1) % images.length);
      if (e.key === "ArrowLeft")
        onNavigate((safeIndex - 1 + images.length) % images.length);
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, safeIndex, images.length, onClose, onNavigate]);

  if (!isOpen || !current) return null;

  const prev = () => onNavigate((safeIndex - 1 + images.length) % images.length);
  const next = () => onNavigate((safeIndex + 1) % images.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="fixed inset-0 z-[100] flex flex-col bg-[#120d0a]/96 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-3 text-[var(--color-ink-on-dark)]"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="tabular-nums text-xs font-semibold tracking-wider text-[var(--color-accent-gold)]">
          {safeIndex + 1} / {images.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-900)] text-[var(--color-ink-on-dark)] transition-colors hover:border-[var(--color-accent-gold)]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Stage */}
      <div
        className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 ? (
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-dark)] bg-[#1B1410]/85 text-[var(--color-ink-on-dark)] transition-colors hover:border-[var(--color-accent-gold)] sm:left-3"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}

        <div className="flex max-h-full w-full items-center justify-center px-12 sm:px-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            className="max-h-[72vh] w-auto max-w-full rounded-sm border border-[var(--border-dark)] bg-[#1B1410] object-contain shadow-2xl"
          />
        </div>

        {images.length > 1 ? (
          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="absolute right-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-dark)] bg-[#1B1410]/85 text-[var(--color-ink-on-dark)] transition-colors hover:border-[var(--color-accent-gold)] sm:right-3"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Caption */}
      <div
        className="mx-auto mt-3 w-full max-w-3xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-serif text-base text-[var(--color-ink-on-dark)] sm:text-lg">
          {current.caption}
        </p>
        {current.lowRes ? (
          <p className="mt-1 text-xs text-[var(--color-accent-gold)]">
            Archive mobile resolution — displayed without upscaling to preserve clarity.
          </p>
        ) : null}
      </div>
    </div>
  );
}
