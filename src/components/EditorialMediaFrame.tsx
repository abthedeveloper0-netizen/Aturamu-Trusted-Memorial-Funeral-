"use client";

import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { mediaSlots, type MediaSlotId } from "@/config/media";

interface EditorialMediaFrameProps {
  slotId: MediaSlotId;
  tone?: "dark" | "light";
  priority?: boolean;
  caption?: string;
  compact?: boolean;
}

export function EditorialMediaFrame({
  slotId,
  tone = "dark",
  priority = false,
  caption,
  compact = false,
}: EditorialMediaFrameProps) {
  const slot = mediaSlots[slotId];
  const [failed, setFailed] = useState(false);

  const hasValidImage = Boolean(slot.src && !failed);
  const isLight = tone === "light";

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden rounded-sm ${slot.aspectClass} ${
          isLight
            ? "border border-[var(--border-light-gold)] bg-[#EDE5D8]"
            : "border border-[var(--border-dark)] bg-[#221914]"
        }`}
      >
        {hasValidImage ? (
          <img
            src={slot.src}
            alt={slot.alt}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`${slot.alt} (photo swap slot ready)`}
            className={`flex h-full w-full flex-col justify-between p-5 sm:p-6 ${
              isLight ? "media-slot-pattern-light" : "media-slot-pattern"
            }`}
          >
            {/* Architectural corner rules */}
            <div className="flex items-start justify-between gap-3">
              <span
                className={`inline-flex items-center gap-2 text-xs font-medium tracking-wide ${
                  isLight
                    ? "text-[var(--color-accent-bronze)]"
                    : "text-[var(--color-accent-gold)]"
                }`}
              >
                <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {slot.slotLabel}
              </span>
              <span
                className={`h-px w-10 shrink-0 self-center ${
                  isLight ? "bg-[#C5A059]" : "bg-[#C5A059]/60"
                }`}
                aria-hidden="true"
              />
            </div>

            <div className={compact ? "space-y-1.5" : "space-y-2.5"}>
              <p
                className={`font-serif font-semibold leading-snug ${
                  compact ? "text-lg" : "text-xl sm:text-2xl"
                } ${
                  isLight
                    ? "text-[var(--color-ink-on-light)]"
                    : "text-[var(--color-ink-on-dark)]"
                }`}
              >
                Photograph Slot Ready
              </p>
              <p
                className={`max-w-[46ch] text-xs sm:text-sm leading-relaxed ${
                  isLight
                    ? "text-[var(--color-ink-on-light-muted)]"
                    : "text-[var(--color-ink-on-dark-muted)]"
                }`}
              >
                {slot.recommendedShot}
              </p>
            </div>

            <div
              className={`flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs ${
                isLight
                  ? "border-[var(--border-light)] text-[var(--color-ink-on-light-muted)]"
                  : "border-[var(--border-dark-subtle)] text-[var(--color-ink-on-dark-muted)]"
              }`}
            >
              <span>{slot.recommendedDimensions}</span>
              <span
                className={`font-medium ${
                  isLight
                    ? "text-[var(--color-accent-bronze)]"
                    : "text-[var(--color-accent-gold)]"
                }`}
              >
                {slot.envKey}
              </span>
            </div>
          </div>
        )}
      </div>

      {caption ? (
        <figcaption
          className={`mt-2.5 text-xs leading-relaxed ${
            isLight
              ? "text-[var(--color-ink-on-light-muted)]"
              : "text-[var(--color-ink-on-dark-muted)]"
          }`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
