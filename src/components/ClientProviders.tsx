"use client";

import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import CursorGlow from "@/components/CursorGlow";
import { ReactNode } from "react";

export default function ClientProviders({ children }: { children: ReactNode }) {
    return (
        <CartProvider>
            <div className="noise-overlay" />
            <CursorGlow />
            <Navbar />
            <CartSidebar />
            {children}
            <Footer />
        </CartProvider>
    );
}
