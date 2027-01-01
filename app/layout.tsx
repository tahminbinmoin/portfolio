import type { Metadata, Viewport } from "next";
import Tracker from "@/components/Tracker";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400" },
    { path: "./fonts/inter-500.woff2", weight: "500" },
    { path: "./fonts/inter-600.woff2", weight: "600" },
    { path: "./fonts/inter-700.woff2", weight: "700" },
  ],
  variable: "--f-sans",
  display: "swap",
});
const display = localFont({
  src: [
    { path: "./fonts/sg-300.woff2", weight: "300" },
    { path: "./fonts/sg-400.woff2", weight: "400" },
    { path: "./fonts/sg-500.woff2", weight: "500" },
    { path: "./fonts/sg-600.woff2", weight: "600" },
    { path: "./fonts/sg-700.woff2", weight: "700" },
  ],
  variable: "--f-display",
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
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>
        {children}
        <Tracker />
      </body>
    </html>
  );
}
