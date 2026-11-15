import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTopButton from "@/components/BackToTopButton";
import { LearningStateProvider } from "@/components/LearningStateProvider";

export const metadata: Metadata = {
  title: "W3Schools Learning Platform",
  description: "Learn programming with interactive tutorials, exercises, saved lessons, and progress tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          // Applies the saved (or system) theme before first paint to avoid a flash of light theme.
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("w3school.theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <LearningStateProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTopButton />
        </LearningStateProvider>
      </body>
    </html>
  );
}
