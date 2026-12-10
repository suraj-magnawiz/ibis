import type { Metadata } from "next";
import localFont from "next/font/local";
import { ContactFooterBand } from "@/components/layout/ContactFooterBand";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SpecialistsBanner } from "@/components/layout/SpecialistsBanner";
import { StickyCallButton } from "@/components/layout/StickyCallButton";
import { SITE_INFO } from "@/data/site";
import "./globals.css";

const openSans = localFont({
  src: [
    {
      path: "./fonts/open-sans-latin-normal.woff2",
      weight: "300 800",
      style: "normal",
    },
    {
      path: "./fonts/open-sans-latin-italic.woff2",
      weight: "300 800",
      style: "italic",
    },
  ],
  variable: "--font-open-sans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const montserrat = localFont({
  src: [
    {
      path: "./fonts/montserrat-latin-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-latin-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-montserrat",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ibis-usa.com"),
  title: {
    default: "Process Air Filtration Parts & Equipments | IBIS International",
    template: "%s | IBIS International",
  },
  description: SITE_INFO.description,
  icons: {
    icon: "/images/brand/ibis-logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={`${openSans.variable} ${montserrat.variable}`}>
      <body id="top" className="min-h-screen flex flex-col bg-black text-[var(--text-body)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:px-4 focus:py-2.5 focus:bg-[var(--yellow)] focus:text-black focus:font-bold focus:rounded"
        >
          Skip to main content
        </a>

        <SiteHeader />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <SpecialistsBanner />
        <ContactFooterBand />
        <SiteFooter />
        <StickyCallButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
