import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Merchant's Desk - Checkout | Café Arcadia",
  description:
    "Complete your order at Café Arcadia. This is a demo experience — no payment is processed and no order is dispatched.",
  openGraph: {
    title: "Merchant's Desk - Checkout | Café Arcadia",
    description:
      "Complete your order at Café Arcadia. This is a demo experience — no payment is processed and no order is dispatched.",
    type: "website",
    url: `${SITE_URL}/checkout`,
    images: [
      {
        url: "/images/latte-art.jpg",
        width: 640,
        height: 640,
        alt: "Golden Knight latte art at Café Arcadia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Merchant's Desk - Checkout | Café Arcadia",
    description:
      "Complete your order at Café Arcadia. This is a demo experience — no payment is processed.",
    images: ["/images/latte-art.jpg"],
  },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
