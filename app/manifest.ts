import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Draft — the internet, on your desk",
    short_name: "Draft",
    description:
      "A desk that reads the internet for you and files a brief on schedule. Private by default, publishable when it's good, subscribable when it matters.",
    start_url: "/inbox",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#faf8f4",
    theme_color: "#faf8f4",
    categories: ["news", "productivity", "education"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Inbox",
        short_name: "Inbox",
        url: "/inbox",
        description: "Read the latest briefs",
      },
      {
        name: "My desks",
        short_name: "Desks",
        url: "/desks",
        description: "Manage your desks",
      },
      {
        name: "Discover",
        short_name: "Discover",
        url: "/discover",
        description: "Browse public desks",
      },
    ],
  };
}
