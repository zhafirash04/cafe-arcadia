"use client";

import { ThemeProvider } from "@/context/ThemeContext";
import { CartProvider } from "@/context/CartContext";
import { AmbientSoundProvider } from "@/context/AmbientSoundContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import CursorGlow from "@/components/CursorGlow";
import { ReactNode } from "react";

export default function ClientProviders({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider>
            <CartProvider>
                <AmbientSoundProvider>
                    <div className="noise-overlay" />
                    <CursorGlow />
                    <Navbar />
                    <CartSidebar />
                    {children}
                    <Footer />
                </AmbientSoundProvider>
            </CartProvider>
        </ThemeProvider>
    );
}
