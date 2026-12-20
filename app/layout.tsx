import type { Metadata, Viewport } from "next";
import Tracker from "@/components/Tracker";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "./fonts/host-400.woff2", weight: "400" },
    { path: "./fonts/host-500.woff2", weight: "500" },
    { path: "./fonts/host-600.woff2", weight: "600" },
    { path: "./fonts/host-700.woff2", weight: "700" },
  ],
  variable: "--f-sans",
  display: "swap",
});
const serif = localFont({
  src: [{ path: "./fonts/serif-400i.woff2", weight: "400", style: "italic" }],
  variable: "--f-serif",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "./fonts/gmono-400.woff2", weight: "400" },
    { path: "./fonts/gmono-500.woff2", weight: "500" },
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
    images: ["/work/carousels/brand-design/logo-mistakes/01.webp"],
  },
  twitter: { card: "summary_large_image" },
  authors: [{ name: site.name }],
};

export const viewport: Viewport = { themeColor: "#0E0E0F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        {children}
        <Tracker />
      </body>
    </html>
  );
}
