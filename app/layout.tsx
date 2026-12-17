import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TranslationProvider } from "@/lib/i18n/context";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://devstudio.bugunai.com"),
  title: {
    default: "DevStudio AI — Mobile-First AI Developer Studio",
    template: "%s | DevStudio AI",
  },
  description:
    "Control Antigravity, Claude Code, and Gemini CLI on your Mac or Windows PC straight from your phone. Zero port forwarding, one-tap mobile approvals.",
  applicationName: "DevStudio AI",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DevStudio",
  },
  openGraph: {
    type: "website",
    url: "https://devstudio.bugunai.com",
    siteName: "DevStudio AI",
    title: "DevStudio AI — Control Local AI Coding Agents From Your Phone",
    description:
      "Develop, review screenshots, build, and deploy your projects on Mac or Windows right from your mobile browser.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevStudio AI — Pocket AI Staff Engineer",
    description:
      "Run Antigravity, Claude Code, and Gemini CLI on your PC/Mac from your phone with one-tap approvals.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030712",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-black">
        <TranslationProvider>
          {children}
          <Toaster richColors position="top-right" theme="dark" />
        </TranslationProvider>
      </body>
    </html>
  );
}
