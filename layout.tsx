import "./globals.css";
import { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/cart/CartContext";

export const metadata = {
  title: "AdizeStore — Zapatillas que rinden",
  description: "E-commerce de ejemplo en Next.js con carrito y Tailwind",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <CartProvider>
          <Navbar />
          <main className="container py-8">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
