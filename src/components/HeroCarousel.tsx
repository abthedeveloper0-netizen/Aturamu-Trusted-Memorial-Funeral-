"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";
import type { GalleryImage } from "@/data/gallery";

interface HeroCarouselProps {
  images: GalleryImage[];
  caption?: string;
}

export function HeroCarousel({ images, caption }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (paused || lightboxIndex !== null || images.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, lightboxIndex, images.length]);

  if (images.length === 0) return null;

  const goPrev = () => setActive((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setActive((prev) => (prev + 1) % images.length);
  const current = images[active];

  return (
    <figure
      className="space-y-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Flagship ceremonial gallery"
    >
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-900)] shadow-[var(--shadow-card-dark)]">
        {images.map((img, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={img.id}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            loading={i === 0 ? "eager" : "lazy"}
            decoding={i === 0 ? "sync" : "async"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
              i === active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            style={{ objectPosition: img.objectPosition }}
          />
        ))}

        {/* Subtle dark vignette for dignified contrast on controls */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#120d0a]/85 via-[#120d0a]/35 to-transparent"
          aria-hidden="true"
        />

        {/* Bottom Caption & Expand */}
        <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2">
          <p className="min-w-0 truncate text-xs font-medium text-[var(--color-ink-on-dark)]">
            {current.caption}
          </p>
          <button
            type="button"
            onClick={() => setLightboxIndex(active)}
            aria-label="Expand photograph"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[var(--border-dark)] bg-[#1B1410]/80 text-[var(--color-accent-gold)] transition-colors hover:border-[var(--color-accent-gold)]"
          >
            <Expand className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Prev / Next Arrows */}
        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous hero photograph"
              className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm border border-[var(--border-dark)] bg-[#1B1410]/75 text-[var(--color-ink-on-dark)] transition-colors hover:border-[var(--color-accent-gold)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next hero photograph"
              className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm border border-[var(--border-dark)] bg-[#1B1410]/75 text-[var(--color-ink-on-dark)] transition-colors hover:border-[var(--color-accent-gold)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 ? (
        <div className="grid grid-cols-5 gap-2" role="tablist" aria-label="Select flagship photograph">
          {images.map((img, i) => {
            const isSelected = i === active;
            return (
              <button
                key={img.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show slide ${i + 1}: ${img.caption}`}
                onClick={() => setActive(i)}
                className={`relative aspect-[16/10] overflow-hidden rounded-sm border transition-all ${
                  isSelected
                    ? "border-[var(--color-accent-gold)] ring-1 ring-[var(--color-accent-gold)]"
                    : "border-[var(--border-dark-subtle)] opacity-65 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt=""
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: img.objectPosition }}
                />
              </button>
            );
          })}
        </div>
      ) : null}

      {caption ? (
        <figcaption className="text-xs leading-relaxed text-[var(--color-ink-on-dark-muted)]">
          {caption}
        </figcaption>
      ) : null}

      <ImageLightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </figure>
  );
}
