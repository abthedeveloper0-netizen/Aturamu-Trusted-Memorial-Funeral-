import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { siteConfig } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1B1410",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.businessName} | Undertaking, 24/7 Ambulance & Funeral Care`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.tagline,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: siteConfig.businessName,
    title: `${siteConfig.businessName} — 24/7 Dispatch & Dignified Funeral Care`,
    description:
      "Immediate 24/7 medical ambulance response, dedicated hearse & interstate repatriation, mortuary care, multi-day ceremonies, and digital programmes. Quotes confirmed strictly via WhatsApp.",
    url: siteConfig.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.businessName} — 24/7 Dispatch & Funeral Care`,
    description:
      "Undertaking, 24/7 emergency ambulance, hearse repatriation, and multi-day Nigerian funeral coordination. Quotes & payments strictly via WhatsApp.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="mobile-bar-clearance flex min-h-screen flex-col antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyMobileBar />
      </body>
    </html>
  );
}
