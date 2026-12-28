"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";
import type { GalleryImage } from "@/data/gallery";

interface MediaCarouselProps {
  images: GalleryImage[];
  label: string;
  tone?: "dark" | "light";
  aspectClass?: "aspect-[4/3]" | "aspect-[3/2]" | "aspect-[16/10]";
  caption?: string;
}

export function MediaCarousel({
  images,
  label,
  tone = "light",
  aspectClass = "aspect-[4/3]",
  caption,
}: MediaCarouselProps) {
  const [active, setActive] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const pointerStartX = useRef<number | null>(null);

  if (images.length === 0) return null;

  const isDark = tone === "dark";
  const current = images[active];
  const useAmbientContain =
    current.orientation === "portrait" ||
    current.orientation === "square" ||
    Boolean(current.lowRes);

  const goPrev = () => setActive((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setActive((prev) => (prev + 1) % images.length);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <figure className="space-y-2.5">
      <div
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className={`relative ${aspectClass} w-full select-none overflow-hidden rounded-sm border bg-[#1B1410] ${
          isDark ? "border-[var(--border-dark)]" : "border-[var(--border-light-gold)]"
        }`}
      >
        {/* Blurred ambient backdrop for portrait/square/low-res images */}
        {useAmbientContain ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
            />
            <div
              className="absolute inset-0 bg-[#1B1410]/45"
              aria-hidden="true"
            />
          </>
        ) : null}

        {/* Active Foreground Image (never stretched) */}
        <button
          type="button"
          onClick={() => setLightboxIndex(active)}
          aria-label={`Expand ${current.alt}`}
          className="relative z-[1] flex h-full w-full items-center justify-center focus-visible:outline-offset-[-3px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            loading="lazy"
            className={`h-full w-full transition-opacity duration-300 ${
              useAmbientContain
                ? current.lowRes
                  ? "max-h-[82%] max-w-[82%] rounded-sm border border-[#C5A059]/35 object-contain shadow-lg"
                  : "object-contain p-1.5"
                : "object-cover"
            }`}
            style={{ objectPosition: current.objectPosition }}
          />
        </button>

        {/* Subtle Bottom Bar */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-16 bg-gradient-to-t from-[#120d0a]/85 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-3 bottom-2 z-[3] flex items-center justify-between gap-2">
          <p className="min-w-0 truncate text-xs font-medium text-[#F5EFE6]">
            {current.caption}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1.5">
            <span className="tabular-nums rounded-sm bg-[#120d0a]/75 px-1.5 py-0.5 text-[11px] font-semibold text-[#C5A059]">
              {active + 1}/{images.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(active)}
              aria-label="Open full-size image"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#C5A059]/50 bg-[#1B1410]/85 text-[#C5A059] hover:border-[#C5A059]"
            >
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </span>
        </div>

        {/* Prev / Next Controls */}
        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-2 top-1/2 z-[3] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm border border-[#C5A059]/45 bg-[#1B1410]/80 text-[#F5EFE6] transition-colors hover:border-[#C5A059]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-2 top-1/2 z-[3] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm border border-[#C5A059]/45 bg-[#1B1410]/80 text-[#F5EFE6] transition-colors hover:border-[#C5A059]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {/* Dot Indicators */}
      {images.length > 1 ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" role="tablist" aria-label={`${label} slides`}>
            {images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === active
                    ? "w-6 bg-[#C5A059]"
                    : isDark
                      ? "w-2.5 bg-[#F5EFE6]/30 hover:bg-[#F5EFE6]/60"
                      : "w-2.5 bg-[#1B1410]/25 hover:bg-[#1B1410]/50"
                }`}
              />
            ))}
          </div>
          <span
            className={`text-[11px] ${
              isDark ? "text-[var(--color-ink-on-dark-muted)]" : "text-[var(--color-ink-on-light-muted)]"
            }`}
          >
            Swipe or use arrow keys
          </span>
        </div>
      ) : null}

      {caption ? (
        <figcaption
          className={`text-xs leading-relaxed ${
            isDark
              ? "text-[var(--color-ink-on-dark-muted)]"
              : "text-[var(--color-ink-on-light-muted)]"
          }`}
        >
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
