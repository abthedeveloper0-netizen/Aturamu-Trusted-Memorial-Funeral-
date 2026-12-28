"use client";

import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { formatPhoneHref, siteConfig } from "@/config/site";
import {
  relationshipCategoryLabels,
  type RelationshipCategory,
} from "@/data/tributes";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface TributeSubmitFormProps {
  honoreeName: string;
}

export function TributeSubmitForm({ honoreeName }: TributeSubmitFormProps) {
  const [authorName, setAuthorName] = useState("");
  const [relationshipCategory, setRelationshipCategory] =
    useState<RelationshipCategory>("church_community");
  const [message, setMessage] = useState("");

  const whatsAppUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    [
      `TRIBUTE SUBMISSION — ${honoreeName}`,
      `From: ${authorName.trim() || "[Your Name]"} (${relationshipCategoryLabels[relationshipCategory]})`,
      "",
      message.trim() || "[Write your tribute message here]",
    ].join("\n")
  );

  return (
    <div className="card-dark rounded-sm p-5 sm:p-6">
      <h3 className="font-serif text-2xl font-semibold text-[var(--color-ink-on-dark)]">
        Send a Tribute via WhatsApp
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
        Compose your message below and open WhatsApp to send it directly to the
        family desk for inclusion in the printed or digital programme. Do not
        include ID numbers, bank details, or private medical documents.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="tribute-author"
            className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
          >
            Your Name
          </label>
          <input
            id="tribute-author"
            type="text"
            maxLength={120}
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="e.g., Elder Kunle A."
            className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
          />
        </div>

        <div>
          <label
            htmlFor="tribute-category"
            className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
          >
            Relationship
          </label>
          <select
            id="tribute-category"
            value={relationshipCategory}
            onChange={(e) =>
              setRelationshipCategory(e.target.value as RelationshipCategory)
            }
            className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)]"
          >
            {Object.entries(relationshipCategoryLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="tribute-message"
          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
        >
          Tribute Message
        </label>
        <textarea
          id="tribute-message"
          rows={4}
          maxLength={1500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share a memory, prayer, or message for the family..."
          className="mt-1.5 w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] p-3 text-sm leading-relaxed text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-5 text-sm font-semibold text-[var(--color-parchment-100)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Send Tribute via WhatsApp</span>
        </a>

        <a
          href={formatPhoneHref(siteConfig.dispatchPhone)}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[var(--border-dark)] px-4 text-sm font-semibold text-[var(--color-ink-on-dark)] hover:border-[var(--color-accent-gold)]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call Desk</span>
        </a>
      </div>
    </div>
  );
}
