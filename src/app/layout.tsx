import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <LearningStateProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LearningStateProvider>
      </body>
    </html>
  );
}
