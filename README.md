# Aturamu Trusted Memorial Funeral Home — Web Application

Production-ready, mobile-first Next.js (App Router, TypeScript, Tailwind CSS v4) web application for a Nigerian funeral services, undertaking, and 24/7 ambulance / hearse repatriation provider.

> **Payment Rule:** Strictly **no on-site checkout, cart, or card processing**. Every quote, invoice, deposit, and payment confirmation occurs exclusively via **WhatsApp** (`https://wa.me/...`).

---

## Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts
- `npm run dev` — local development server
- `npm run typecheck` — TypeScript strict check
- `npm run test` — unit tests for WhatsApp deep-link builders (`node --test`)
- `npm run build` — production build
- `npm run start` — run production server

---

## 1. Updating Phone Numbers, WhatsApp & Legal Placeholders
Edit **`.env.local`** (never commit real secrets):
- `NEXT_PUBLIC_BUSINESS_NAME` — official legal / display brand name
- `NEXT_PUBLIC_DISPATCH_PHONE` / `NEXT_PUBLIC_SECONDARY_PHONE` — E.164 format (`+234...`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — digits only with country code (`234...`)
- `NEXT_PUBLIC_OFFICE_ADDRESS`, `NEXT_PUBLIC_CITY_STATE`
- `NEXT_PUBLIC_GOOGLE_MAPS_URL`, `NEXT_PUBLIC_MAP_LAT`, `NEXT_PUBLIC_MAP_LNG` (setting lat/lng unlocks the free click-to-load OpenStreetMap embed with zero paid API keys)
- `NEXT_PUBLIC_CAC_NUMBER`, `NEXT_PUBLIC_MORTUARY_LICENSE`, `NEXT_PUBLIC_NESREA_STATUS`, `NEXT_PUBLIC_LGA_PERMIT`

All defaults live in `src/config/site.ts`.

---

## 2. Swapping Fleet & Setup Photos (Zero Layout Shift)
By default, clean architectural editorial swap frames are displayed (zero broken URLs, zero graphic imagery). To display real photographs:
1. Compress images to WebP or JPG (under ~180–220 KB for fast Nigerian 3G/4G loads).
2. Place files in `public/media/` (for example: `public/media/hero-fleet.webp`).
3. Set the matching env variable in `.env.local`:
   - `NEXT_PUBLIC_MEDIA_HERO=/media/hero-fleet.webp`
   - `NEXT_PUBLIC_MEDIA_AMBULANCE=/media/ambulance.webp`
   - `NEXT_PUBLIC_MEDIA_HEARSE=/media/hearse.webp`
   - `NEXT_PUBLIC_MEDIA_INTERSTATE_FLEET=/media/interstate.webp`
   - `NEXT_PUBLIC_MEDIA_CHAPEL_SETUP=/media/setup.webp`
   - `NEXT_PUBLIC_MEDIA_CASKET_SHOWROOM=/media/showroom.webp`
   - `NEXT_PUBLIC_MEDIA_PALLBEARERS=/media/pallbearers.webp`

Slot metadata, captions, and aspect ratios live in `src/config/media.ts`. If a photo fails to load on a weak connection, it gracefully falls back to the editorial frame.

---

## 3. Updating Packages & Corridors
- **Funeral Packages:** Edit `src/data/packages.ts` (`Essential Care`, `Standard Ceremonial`, `Executive Full-Service`). By design, **no numeric prices** are displayed — every card routes directly to `"Confirm Quote & Pay via WhatsApp"`.
- **Repatriation Corridors:** Edit `src/data/corridors.ts` and control which routes are active via `NEXT_PUBLIC_CORRIDORS` in `.env.local` (comma-separated slugs). Every route automatically exposes a dedicated SEO page at `/corridors/<slug>`.
- **Ceremony Schedules:** Edit `src/data/schedules.ts` (Christian Multi-Day Rites and Traditional Ceremonies lead as primary tabs; Islamic Rapid-Release / Janazah is a dedicated secondary tab).

---

## 4. Static-First Architecture (No Database Required)
This site is **static-first with no database required**.
- Obituary notices, orders of service, and displayed tributes are loaded directly from **`src/data/tributes.ts`**.
- To add, update, or remove a service notice, edit `sampleObituaries` in `src/data/tributes.ts` and redeploy.
- Tribute submissions on notice pages compose a **pre-filled WhatsApp message** (`Send Tribute via WhatsApp`) so the family desk receives every message directly with zero database or backend API required.

---

## 5. Deploying to Vercel (Free Tier)
1. Push this repository to GitHub / GitLab.
2. Import the project into Vercel (Next.js is auto-detected).
3. Add all variables from `.env.example` into **Project Settings → Environment Variables**.
4. Deploy. Open Graph previews (`src/app/opengraph-image.tsx`), `sitemap.xml`, and `robots.txt` are generated automatically.

---

## Security & Privacy Notes
- Zero `<input type="file">` upload fields for death certificates, passports, or IDs.
- Zero `localStorage` or `sessionStorage` writes for personal inquiry data.
- Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) are set in `next.config.ts`.
