import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

const description =
  "Mohammed Baqur builds products and the films that launch them. Full-stack engineer and motion designer who makes every frame in code.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.baqur.in"),
  title: "Mohammed Baqur | Products, and the films that launch them",
  description,
  openGraph: {
    title: "Mohammed Baqur",
    description,
    url: "https://www.baqur.in",
    siteName: "baqur.in",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Mohammed Baqur", description, images: ["/og.jpg"] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#07080c", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
