import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Providers } from "@/components/layout/providers";
import { CursorLight } from "@/components/work/cursor-light";
import { profile } from "@/data/profile";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";
import { heroIntroScript } from "@/lib/hero-intro";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "dielli.dev",
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    profile.name,
    "Software Engineer",
    "Full-stack Developer",
    "Mobile Developer",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "NestJS",
    "TypeScript",
    "Kosovo",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "dielli.dev",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0a09" },
    { media: "(prefers-color-scheme: light)", color: "#fbf8f3" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Runs before first paint, straight from the server HTML: sets the theme
          class and, on the first visit of a session, html[data-hero="play"] so the
          hero text is hidden until it starts typing (no flash). It lives here in the
          root layout's <head>, never inside a client component.
        */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + heroIntroScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="bg-sun text-accent-fg sr-only z-[70] rounded-md px-3 py-2 font-mono text-sm focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <div aria-hidden="true" className="bg-grid pointer-events-none fixed inset-0 -z-10" />
        <CursorLight />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
