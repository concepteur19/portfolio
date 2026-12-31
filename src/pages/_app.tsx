import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Atkinson_Hyperlegible_Next, Kalam } from "next/font/google";
import { ThemeProvider } from "@/contexts/themeContext";
import React from "react";
import profileImg from "@/assets/images/pro.jpeg";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/base/PageMeta";
import Analytics from "@/components/analytics/Analytics";
import type { PageMetaView } from "@/content/seo";

// Downloaded at build time and served by the site as woff2, with metric fallbacks
// so the layout does not jump while they load (spec 004, research R2).
// next/font has no metrics for Atkinson Hyperlegible Next: the metric-matched fallback
// "Atkinson Fallback" is declared in globals.css instead.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-atkinson",
  adjustFontFallback: false,
  fallback: ["Atkinson Fallback", "Arial", "sans-serif"],
});

const kalam = Kalam({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-kalam",
});

export default function App({ Component, pageProps }: AppProps<{ meta?: PageMetaView }>) {
  return (
    <ThemeProvider>
      {pageProps.meta && <PageMeta meta={pageProps.meta} />}
      <div
        className={`${atkinson.variable} ${kalam.variable} flex min-h-screen w-full flex-col font-sans bg-paper text-graphite`}
      >
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:font-bold focus:text-paper"
        >
          Aller au contenu
        </a>
        <Navbar src={profileImg} />
        <main id="contenu" className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8">
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
      <Analytics />
    </ThemeProvider>
  );
}
