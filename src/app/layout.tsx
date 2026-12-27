import type { Metadata } from "next";
import { Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { RouteTransitionProvider } from "@/components/ui/RouteTransitionProvider";

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-schibsted-grotesk",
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
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathaniel Christian Susanto | The Curious Builder",
    description:
      "Curious by Nature. Building with Purpose. Software & Product Builder at UKDW Yogyakarta.",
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
      className={`${schibstedGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-basalt text-ink-light">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <RouteTransitionProvider>
          <Navigation />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </RouteTransitionProvider>
      </body>
    </html>
  );
}
