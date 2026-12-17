import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DevStudio AI - Mobile Developer Studio",
    short_name: "DevStudio",
    description:
      "Control Antigravity, Claude Code, and Gemini CLI on your Mac or Windows PC from your mobile phone.",
    start_url: "/chat",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#06b6d4",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}

