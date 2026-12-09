import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved Lessons",
  robots: { index: false, follow: false },
};

export default function BookmarksLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
