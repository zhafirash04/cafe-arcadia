import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Codex - Catalog of Brews | Café Arcadia",
  description:
    "Browse the Codex of Café Arcadia: legendary roasts, potent elixirs, cold brews, and seasonal drinks forged for legends.",
  openGraph: {
    title: "The Codex - Catalog of Brews | Café Arcadia",
    description:
      "Browse the Codex of Café Arcadia: legendary roasts, potent elixirs, cold brews, and seasonal drinks forged for legends.",
    type: "website",
    url: `${SITE_URL}/codex`,
    images: [
      {
        url: "/images/products/cloud-walker.jpg",
        width: 768,
        height: 768,
        alt: "Cloud Walker - nitrogen-infused cold brew",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Codex - Catalog of Brews | Café Arcadia",
    description:
      "Browse the Codex of Café Arcadia: legendary roasts, potent elixirs, cold brews, and seasonal drinks.",
    images: ["/images/products/cloud-walker.jpg"],
  },
};

export default function CodexLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
