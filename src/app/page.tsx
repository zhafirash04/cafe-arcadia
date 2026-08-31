import type { Metadata } from "next";
import HomePage from "./HomePage";

export const metadata: Metadata = {
  title: "Café Arcadia - Brewed for Legends",
  description:
    "Step into a realm where beans are roasted by dragon fire and every cup tells a story of old. Welcome to the sanctuary of flavor.",
  openGraph: {
    title: "Café Arcadia - Brewed for Legends",
    description:
      "Step into a realm where beans are roasted by dragon fire and every cup tells a story of old.",
    type: "website",
    url: "https://cafearcadia.com",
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

export default function Page() {
  return <HomePage />;
}
