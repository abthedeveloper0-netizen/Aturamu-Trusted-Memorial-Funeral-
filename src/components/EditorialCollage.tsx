"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";
import type { GalleryImage } from "@/data/gallery";

interface EditorialCollageProps {
  images: GalleryImage[];
}

/**
 * Balanced bento/collage grid that respects mixed aspect ratios:
 * - Landscape photos sit inside wide 4:3 tiles
 * - Portrait & square photos sit inside taller 3:4 tiles with center-top focus
 *   so faces, uniforms, and casket hardware are never awkwardly cropped.
 */
export function EditorialCollage({ images }: EditorialCollageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {images.map((img, i) => {
          const isLandscape = img.orientation === "landscape";
          // First landscape spans 2 columns on tablet & 6 cols on desktop;
          // portrait/square tiles pair nicely in 3-col / 4-col slots.
          const spanClass = isLandscape
            ? "sm:col-span-2 lg:col-span-6"
            : i === images.length - 1
              ? "lg:col-span-6"
              : "lg:col-span-3";

          const aspectClass = isLandscape
            ? "aspect-[4/3]"
            : i === images.length - 1
              ? "aspect-[4/3] sm:aspect-[1/1] lg:aspect-[4/3]"
              : "aspect-[3/4]";

          const useAmbientContain =
            !isLandscape && i === images.length - 1 && img.orientation === "square";

          return (
            <figure key={img.id} className={`group flex flex-col ${spanClass}`}>
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`View larger: ${img.alt}`}
                className={`relative ${aspectClass} w-full overflow-hidden rounded-sm border border-[var(--border-light-gold)] bg-[#1B1410] text-left shadow-[var(--shadow-card-light)]`}
              >
                {useAmbientContain ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
                    />
                    <div
                      className="absolute inset-0 bg-[#1B1410]/40"
                      aria-hidden="true"
                    />
                  </>
                ) : null}

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  className={`relative z-[1] h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                    useAmbientContain ? "object-contain p-2" : "object-cover"
                  }`}
                  style={{ objectPosition: img.objectPosition }}
                />

                <span
                  className="absolute right-2.5 top-2.5 z-[2] inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#C5A059]/60 bg-[#1B1410]/80 text-[#C5A059] opacity-90 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" />
                </span>

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-[#120d0a]/85 via-[#120d0a]/45 to-transparent px-3 pb-2.5 pt-8"
                  aria-hidden="true"
                >
                  <p className="text-xs font-medium leading-snug text-[#F5EFE6]">
                    {img.caption}
                  </p>
                </div>
              </button>
            </figure>
          );
        })}
      </div>

      <ImageLightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
