import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTopButton from "@/components/BackToTopButton";
import KeyboardShortcutsHelp from "@/components/KeyboardShortcutsHelp";
import { LearningStateProvider } from "@/components/LearningStateProvider";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import OfflineBanner from "@/components/OfflineBanner";
import InstallPrompt from "@/components/InstallPrompt";
import CacheWarmup from "@/components/CacheWarmup";
import StructuredData from "@/components/StructuredData";
import { AUTHOR } from "@/data/author";

export const metadata: Metadata = {
  metadataBase: new URL(AUTHOR.repo),
  applicationName: "W3Schools Learning Platform",
  title: {
    default: "W3Schools Learning Platform",
    template: "%s | W3Schools Learning Platform",
  },
  description:
    "Learn programming with interactive tutorials, exercises, saved lessons, and progress tracking.",
  authors: [{ name: AUTHOR.name, url: AUTHOR.github }],
  creator: AUTHOR.name,
  publisher: AUTHOR.name,
  keywords: [
    "programming tutorials",
    "learn to code",
    "JavaScript",
    "Python",
    "machine learning",
    "LLM engineering",
    "student learning hub",
  ],
  other: {
    author: AUTHOR.name,
    github: AUTHOR.github,
    contact: AUTHOR.email,
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "W3Clone",
    statusBarStyle: "default",
  },
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icons/apple-touch-icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "W3Schools Learning Platform",
    description:
      "Learn programming with interactive tutorials, exercises, saved lessons, and progress tracking.",
    type: "website",
    siteName: "W3Schools Learning Platform",
  },
  twitter: {
    card: "summary",
    title: "W3Schools Learning Platform",
    description:
      "Learn programming with interactive tutorials, exercises, saved lessons, and progress tracking.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          // Applies the saved (or system) theme before first paint to avoid a flash of light theme.
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("w3school.theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){}`,
          }}
        />
        <StructuredData />
      </head>
      <body className="min-h-screen flex flex-col bg-gradient-to-b from-white via-slate-50/60 to-white text-slate-900 antialiased">
        <LearningStateProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
          >
            Skip to content
          </a>
          <Navbar />
          <OfflineBanner />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTopButton />
          <KeyboardShortcutsHelp />
          <ServiceWorkerRegister />
          <CacheWarmup />
          <InstallPrompt />
        </LearningStateProvider>
      </body>
    </html>
  );
}
