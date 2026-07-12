import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tangorides.ph";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tango Rides PH | Premium Bicycle Tours in the Philippines",
    template: "%s | Tango Rides PH",
  },
  description:
    "Discover Manila and beyond through premium small-group bicycle tours, authentic local stories, and unforgettable routes.",
  keywords: [
    "Philippines bicycle tours",
    "Manila bike tour",
    "BGC bike tour",
    "Tagaytay cycling tour",
    "small group tours Philippines",
    "Tango Rides PH",
  ],
  authors: [{ name: "Tango Rides PH" }],
  creator: "Tango Rides PH",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "/",
    siteName: "Tango Rides PH",
    title: "Tango Rides PH | Premium Bicycle Tours in the Philippines",
    description:
      "Discover Manila and beyond through premium small-group bicycle tours, authentic local stories, and unforgettable routes.",
    images: [{ url: "/images/hero.png", width: 1536, height: 1024, alt: "Tango Rides PH cycling along Manila Bay" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tango Rides PH | Premium Bicycle Tours in the Philippines",
    description: "Premium small-group bicycle experiences through Manila and beyond.",
    images: ["/images/hero.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
