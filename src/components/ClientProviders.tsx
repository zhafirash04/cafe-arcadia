"use client";

import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import { ReactNode } from "react";

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <CartSidebar />
      {children}
      <Footer />
    </CartProvider>
  );
}
