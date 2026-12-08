import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "W3Schools Learning Platform",
    short_name: "W3Clone",
    description:
      "Learn programming with interactive tutorials, exercises, saved lessons, and progress tracking.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    background_color: "#ffffff",
    theme_color: "#059669",
    lang: "en",
    orientation: "portrait-primary",
    categories: ["education", "productivity"],
    icons: [
      {
        src: "/icons/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/maskable-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Continue learning",
        short_name: "Learn",
        description: "Open the Python tutorial",
        url: "/tutorials/python/python-intro",
        icons: [
          {
            src: "/icons/icon.svg",
            sizes: "any",
            type: "image/svg+xml",
          },
        ],
      },
      {
        name: "Student hub",
        short_name: "Student",
        description: "Learning methods, courses, and advanced paths",
        url: "/courses",
      },
      {
        name: "Practice exercises",
        short_name: "Practice",
        description: "Solve interactive exercises",
        url: "/exercises",
      },
      {
        name: "My progress",
        short_name: "Progress",
        description: "Review your learning progress",
        url: "/progress",
      },
    ],
  };
}
