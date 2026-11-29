import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/jakarta-500.woff2", weight: "500" },
    { path: "./fonts/jakarta-600.woff2", weight: "600" },
    { path: "./fonts/jakarta-700.woff2", weight: "700" },
    { path: "./fonts/jakarta-800.woff2", weight: "800" },
  ],
  variable: "--f-display",
  display: "swap",
});
const body = localFont({
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400" },
    { path: "./fonts/inter-500.woff2", weight: "500" },
    { path: "./fonts/inter-600.woff2", weight: "600" },
    { path: "./fonts/inter-700.woff2", weight: "700" },
  ],
  variable: "--f-body",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "./fonts/mono-400.woff2", weight: "400" },
    { path: "./fonts/mono-500.woff2", weight: "500" },
  ],
  variable: "--f-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    images: ["/work/brand-design/logo-mistakes/01.webp"],
  },
  twitter: { card: "summary_large_image" },
  authors: [{ name: site.name }],
};

export const viewport: Viewport = { themeColor: "#0B0914" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
