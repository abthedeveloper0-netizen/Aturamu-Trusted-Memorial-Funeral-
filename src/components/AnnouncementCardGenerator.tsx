"use client";

import { useEffect, useRef, useState } from "react";
import { Download, MessageCircle, Share2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  buildAnnouncementShareMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

type CardFormat = "square" | "portrait";
type NoticeStyle = "christian" | "traditional" | "islamic";

export interface AnnouncementCardDefaults {
  style?: NoticeStyle;
  honoreeName?: string;
  lifeSpan?: string;
  serviceDateLabel?: string;
  venueSummary?: string;
  dressCodeNote?: string;
  rsvpContact?: string;
  pageUrl?: string;
}

const headingPresets: Record<NoticeStyle, string> = {
  christian: "CALL TO GLORY",
  traditional: "TRANSITION TO ETERNAL REST",
  islamic: "JANAZAH & BURIAL NOTICE",
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawAnnouncementCard(
  canvas: HTMLCanvasElement,
  data: {
    format: CardFormat;
    style: NoticeStyle;
    honoreeName: string;
    lifeSpan: string;
    serviceDateLabel: string;
    venueSummary: string;
    dressCodeNote: string;
    rsvpContact: string;
    businessName: string;
  }
) {
  const width = 1080;
  const height = data.format === "portrait" ? 1350 : 1080;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Deep espresso ground
  ctx.fillStyle = "#1B1410";
  ctx.fillRect(0, 0, width, height);

  // Subtle inner panel surface
  const pad = 48;
  ctx.fillStyle = "#241B15";
  ctx.fillRect(pad, pad, width - pad * 2, height - pad * 2);

  // Double antique gold hairline borders
  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 3;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  ctx.strokeStyle = "rgba(197, 160, 89, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(pad + 18, pad + 18, width - (pad + 18) * 2, height - (pad + 18) * 2);

  ctx.textAlign = "center";
  const centerX = width / 2;
  const innerWidth = width - 220;

  // Top notice label
  let y = data.format === "portrait" ? 168 : 138;
  ctx.fillStyle = "#C5A059";
  ctx.font = "600 28px Georgia, serif";
  ctx.fillText(headingPresets[data.style], centerX, y);

  // Ornamental hairline
  y += 38;
  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 110, y);
  ctx.lineTo(centerX + 110, y);
  ctx.stroke();

  // Name
  y += data.format === "portrait" ? 102 : 84;
  ctx.fillStyle = "#F5EFE6";
  ctx.font = "700 66px Georgia, serif";
  const nameLines = wrapCanvasText(
    ctx,
    data.honoreeName || "Full Name of Honoree",
    innerWidth
  ).slice(0, 2);
  for (const line of nameLines) {
    ctx.fillText(line, centerX, y);
    y += 78;
  }

  // Lifespan
  ctx.fillStyle = "#C5A059";
  ctx.font = "500 34px Georgia, serif";
  ctx.fillText(data.lifeSpan || "Year – Year", centerX, y + 6);
  y += data.format === "portrait" ? 106 : 76;

  // Divider band
  ctx.strokeStyle = "rgba(245, 239, 230, 0.2)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(140, y);
  ctx.lineTo(width - 140, y);
  ctx.stroke();

  // Schedule block
  y += data.format === "portrait" ? 84 : 66;
  ctx.fillStyle = "#C5A059";
  ctx.font = "600 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("SERVICE SCHEDULE", centerX, y);

  y += 48;
  ctx.fillStyle = "#F5EFE6";
  ctx.font = "600 32px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  const dateLines = wrapCanvasText(
    ctx,
    data.serviceDateLabel || "Dates & Times",
    innerWidth
  ).slice(0, 2);
  for (const line of dateLines) {
    ctx.fillText(line, centerX, y);
    y += 42;
  }

  // Venue block
  y += data.format === "portrait" ? 56 : 38;
  ctx.fillStyle = "#C5A059";
  ctx.font = "600 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("VENUE", centerX, y);

  y += 48;
  ctx.fillStyle = "#E8DFD2";
  ctx.font = "400 29px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  const venueLines = wrapCanvasText(
    ctx,
    data.venueSummary || "Church / Mosque / Family Compound Address",
    innerWidth
  ).slice(0, 3);
  for (const line of venueLines) {
    ctx.fillText(line, centerX, y);
    y += 38;
  }

  // Optional dress code / aso-ebi
  if (data.dressCodeNote.trim()) {
    y += data.format === "portrait" ? 52 : 30;
    ctx.fillStyle = "#C2B6A6";
    ctx.font = "italic 25px Georgia, serif";
    const dressLines = wrapCanvasText(
      ctx,
      data.dressCodeNote,
      innerWidth
    ).slice(0, 2);
    for (const line of dressLines) {
      ctx.fillText(line, centerX, y);
      y += 34;
    }
  }

  // Footer anchor
  const footerY = height - 118;
  ctx.strokeStyle = "rgba(197, 160, 89, 0.38)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(140, footerY - 56);
  ctx.lineTo(width - 140, footerY - 56);
  ctx.stroke();

  if (data.rsvpContact.trim()) {
    ctx.fillStyle = "#F5EFE6";
    ctx.font = "500 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.fillText(data.rsvpContact.slice(0, 68), centerX, footerY - 12);
  }

  ctx.fillStyle = "#C5A059";
  ctx.font = "600 22px Georgia, serif";
  ctx.fillText(data.businessName, centerX, footerY + 32);
}

export function AnnouncementCardGenerator({
  defaults,
}: {
  defaults?: AnnouncementCardDefaults;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [format, setFormat] = useState<CardFormat>("portrait");
  const [style, setStyle] = useState<NoticeStyle>(
    defaults?.style ?? "christian"
  );
  const [honoreeName, setHonoreeName] = useState(
    defaults?.honoreeName ?? "Pa Chief Adewale Ogunsola"
  );
  const [lifeSpan, setLifeSpan] = useState(defaults?.lifeSpan ?? "1944 – 2026");
  const [serviceDateLabel, setServiceDateLabel] = useState(
    defaults?.serviceDateLabel ?? "Thu 14 Jan – Sun 17 Jan 2027"
  );
  const [venueSummary, setVenueSummary] = useState(
    defaults?.venueSummary ?? "St. Jude's Parish Hall, Ado-Ekiti & Ikere-Ekiti"
  );
  const [dressCodeNote, setDressCodeNote] = useState(
    defaults?.dressCodeNote ?? "Attire / Aso-Ebi: Ivory with Champagne Gold"
  );
  const [rsvpContact, setRsvpContact] = useState(
    defaults?.rsvpContact ?? "RSVP via Family WhatsApp Coordinator"
  );
  const [statusMessage, setStatusMessage] = useState<string>("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawAnnouncementCard(canvas, {
      format,
      style,
      honoreeName,
      lifeSpan,
      serviceDateLabel,
      venueSummary,
      dressCodeNote,
      rsvpContact,
      businessName: siteConfig.businessName,
    });
  }, [
    format,
    style,
    honoreeName,
    lifeSpan,
    serviceDateLabel,
    venueSummary,
    dressCodeNote,
    rsvpContact,
  ]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      setStatusMessage("Preview unavailable. Share the text link on WhatsApp instead.");
      return;
    }
    try {
      const link = document.createElement("a");
      const safeName = (honoreeName || "service-notice")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      link.download = `${safeName}-${format}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      setStatusMessage("Announcement card downloaded as PNG.");
    } catch {
      setStatusMessage(
        "Download was blocked by this browser. Take a screenshot or share the text notice via WhatsApp."
      );
    }
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    const shareText = buildAnnouncementShareMessage({
      businessName: siteConfig.businessName,
      honoreeName,
      lifeSpan,
      serviceDateLabel,
      venueSummary,
      pageUrl: defaults?.pageUrl,
    });

    if (canvas && typeof navigator !== "undefined" && navigator.share) {
      try {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/png")
        );
        if (blob) {
          const file = new File([blob], "service-notice.png", {
            type: "image/png",
          });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: `Service Notice — ${honoreeName}`,
              text: shareText,
              files: [file],
            });
            setStatusMessage("Shared directly.");
            return;
          }
        }
        await navigator.share({
          title: `Service Notice — ${honoreeName}`,
          text: shareText,
        });
        setStatusMessage("Notice text shared.");
        return;
      } catch {
        setStatusMessage("Share cancelled. You can download PNG or open WhatsApp.");
        return;
      }
    }

    handleDownload();
  };

  const whatsappTextUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    buildAnnouncementShareMessage({
      businessName: siteConfig.businessName,
      honoreeName,
      lifeSpan,
      serviceDateLabel,
      venueSummary,
      pageUrl: defaults?.pageUrl,
    })
  );

  return (
    <div className="card-light rounded-sm p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 lg:col-span-6">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[var(--color-ink-on-light)] sm:text-3xl">
              WhatsApp Announcement Card Maker
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
              Generated entirely inside your browser (zero server upload, works
              on slow connections). Export a crisp PNG sized for WhatsApp groups
              or Status updates.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="card-format"
                className="block text-xs font-semibold text-[var(--color-ink-on-light)]"
              >
                Card Size
              </label>
              <select
                id="card-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as CardFormat)}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
              >
                <option value="portrait">Portrait (1080×1350)</option>
                <option value="square">Square (1080×1080)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="card-style"
                className="block text-xs font-semibold text-[var(--color-ink-on-light)]"
              >
                Header Style
              </label>
              <select
                id="card-style"
                value={style}
                onChange={(e) => setStyle(e.target.value as NoticeStyle)}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
              >
                <option value="christian">Call to Glory</option>
                <option value="traditional">Transition to Eternal Rest</option>
                <option value="islamic">Janazah & Burial Notice</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="card-name"
              className="block text-xs font-semibold text-[var(--color-ink-on-light)]"
            >
              Honoree Full Name
            </label>
            <input
              id="card-name"
              type="text"
              value={honoreeName}
              onChange={(e) => setHonoreeName(e.target.value)}
              maxLength={80}
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="card-lifespan"
                className="block text-xs font-semibold text-[var(--color-ink-on-light)]"
              >
                Years
              </label>
              <input
                id="card-lifespan"
                type="text"
                value={lifeSpan}
                onChange={(e) => setLifeSpan(e.target.value)}
                maxLength={32}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
              />
            </div>
            <div>
              <label
                htmlFor="card-rsvp"
                className="block text-xs font-semibold text-[var(--color-ink-on-light)]"
              >
                RSVP Line
              </label>
              <input
                id="card-rsvp"
                type="text"
                value={rsvpContact}
                onChange={(e) => setRsvpContact(e.target.value)}
                maxLength={68}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="card-dates"
              className="block text-xs font-semibold text-[var(--color-ink-on-light)]"
            >
              Service Dates & Times
            </label>
            <input
              id="card-dates"
              type="text"
              value={serviceDateLabel}
              onChange={(e) => setServiceDateLabel(e.target.value)}
              maxLength={90}
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
            />
          </div>

          <div>
            <label
              htmlFor="card-venue"
              className="block text-xs font-semibold text-[var(--color-ink-on-light)]"
            >
              Venue Summary
            </label>
            <input
              id="card-venue"
              type="text"
              value={venueSummary}
              onChange={(e) => setVenueSummary(e.target.value)}
              maxLength={120}
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
            />
          </div>

          <div>
            <label
              htmlFor="card-dress"
              className="block text-xs font-semibold text-[var(--color-ink-on-light)]"
            >
              Optional Dress Code / Aso-Ebi Note
            </label>
            <input
              id="card-dress"
              type="text"
              value={dressCodeNote}
              onChange={(e) => setDressCodeNote(e.target.value)}
              maxLength={90}
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
            />
          </div>

          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[var(--color-espresso-950)] px-4 text-sm font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-espresso-900)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PNG</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[var(--color-accent-bronze)] bg-transparent px-4 text-sm font-semibold text-[var(--color-ink-on-light)] hover:bg-[#EDE5D8]"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>Share Card</span>
            </button>

            <a
              href={whatsappTextUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-4 text-sm font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-whatsapp-hover)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Text to WhatsApp</span>
            </a>
          </div>

          {statusMessage ? (
            <p
              role="status"
              aria-live="polite"
              className="text-xs font-medium text-[var(--color-accent-bronze)]"
            >
              {statusMessage}
            </p>
          ) : null}
        </div>

        {/* Live Canvas Preview */}
        <div className="flex flex-col items-center justify-center lg:col-span-6">
          <div className="w-full max-w-[400px] overflow-hidden rounded-sm border border-[var(--border-light-gold)] bg-[#1B1410] p-2 shadow-[var(--shadow-card-light)]">
            <canvas
              ref={canvasRef}
              aria-label={`Live preview of service announcement card for ${honoreeName}`}
              className="h-auto w-full rounded-[2px]"
            />
          </div>
          <p className="mt-2.5 text-xs text-[var(--color-ink-on-light-muted)]">
            Preview scales automatically; exported PNG renders at full{" "}
            {format === "portrait" ? "1080×1350" : "1080×1080"} resolution.
          </p>
        </div>
      </div>
    </div>
  );
}
