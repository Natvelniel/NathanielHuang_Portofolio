import type { Metadata } from "next";
import {
  Schibsted_Grotesk,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { ChapterRail } from "@/components/layout/ChapterRail";
import { Footer } from "@/components/layout/Footer";
import { RouteTransitionProvider } from "@/components/ui/RouteTransitionProvider";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { CursorRing } from "@/components/ui/CursorRing";

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-schibsted-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nathaniel Christian Susanto | The Curious Builder",
    template: "%s | The Curious Builder",
  },
  description:
    "Explore the projects, technical interests, and work of Nathaniel Christian Susanto, an Information Systems student focused on software development, analytical thinking, and product building.",
  openGraph: {
    title: "Nathaniel Christian Susanto | The Curious Builder",
    description:
      "Curious by Nature. Building with Purpose. Verified software projects, capabilities, and intellectual curiosity.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Nathaniel Christian Susanto — The Curious Builder portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathaniel Christian Susanto | The Curious Builder",
    description:
      "Curious by Nature. Building with Purpose. Software & Product Builder at UKDW Yogyakarta.",
    images: ["/images/og-cover.png"],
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
      className={`${schibstedGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-basalt text-ink-light">
        <noscript>
          <style>{`[data-hero-plate-img]{opacity:1!important;transform:none!important;filter:none!important;}[data-hero-veil]{display:none!important;}`}</style>
        </noscript>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        <ToastProvider>
          <SmoothScrollProvider>
            <RouteTransitionProvider>
              <CursorRing />
              <Navigation />
              <ChapterRail />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </RouteTransitionProvider>
          </SmoothScrollProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
