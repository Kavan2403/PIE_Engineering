import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { assetPath } from "./lib/asset-path";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const socialImageUrl = siteUrl ? `${siteUrl}/og.png` : assetPath("/og.png");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020812",
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}),
  title: {
    default: "PIE Engineering & Services",
    template: "%s | PIE Engineering & Services",
  },
  description:
    "Skilled manpower, industrial fabrication, design engineering and machine rental services from Surat, Gujarat.",
  keywords: [
    "industrial fabrication Surat",
    "engineering services Gujarat",
    "skilled industrial manpower",
    "pressure vessel design",
    "welding machine rental",
  ],
  icons: {
    icon: assetPath("/pie-logo.png"),
    shortcut: assetPath("/pie-logo.png"),
  },
  openGraph: {
    title: "PIE Engineering & Services",
    description:
      "Engineering certainty into every build — manpower, fabrication, design and equipment support.",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [
      {
        url: socialImageUrl,
        width: 1672,
        height: 941,
        alt: "PIE Engineering & Services — engineering certainty into every build",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PIE Engineering & Services",
    description:
      "Engineering certainty into every build — manpower, fabrication, design and equipment support.",
    images: [socialImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
