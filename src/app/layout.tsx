import type { Metadata } from "next";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Café Arcadia - Brewed for Legends",
  description:
    "Step into a realm where beans are roasted by dragon fire and every cup tells a story of old. Welcome to the sanctuary of flavor.",
  keywords:
    "coffee shop, cafe, premium coffee, artisan coffee, Café Arcadia, specialty coffee",
  openGraph: {
    title: "Café Arcadia - Brewed for Legends",
    description:
      "Step into a realm where beans are roasted by dragon fire and every cup tells a story of old.",
    type: "website",
    url: SITE_URL,
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 640,
        height: 640,
        alt: "Café Arcadia - The Grand Sanctuary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Café Arcadia - Brewed for Legends",
    description: "Step into a realm where beans are roasted by dragon fire.",
    images: ["/images/hero-bg.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
