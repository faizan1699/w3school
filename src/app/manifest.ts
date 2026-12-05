import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "W3Schools Learning Platform",
    short_name: "W3Clone",
    description:
      "Learn programming with interactive tutorials, exercises, saved lessons, and progress tracking.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#059669",
    lang: "en",
    orientation: "portrait-primary",
    categories: ["education", "productivity"],
    scope: "/",
  };
}

// claymorphism: applied to src\app\manifest.ts
