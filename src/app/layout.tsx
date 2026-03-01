import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jabones Artesanales | Cuidado Natural",
  description: "Tienda online de jabones artesanales, hechos a mano con ingredientes naturales y puros.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} ${playfair.variable}`}>
        <CartProvider>
          <Header />
          <CartDrawer />

          <main>{children}</main>

          <footer className="main-footer">
            <div className="container footer-content">
              <div className="footer-brand">
                <h3>AuraNat</h3>
                <p>Cuidado natural para tu piel.</p>
              </div>
              <div className="footer-links">
                <h4>Enlaces</h4>
                <a href="/">Inicio</a>
                <a href="/terminos">Términos de servicio</a>
                <a href="/privacidad">Privacidad</a>
              </div>
            </div>
            <div className="container">
              <p className="footer-bottom">© 2026 AuraNat. Todos los derechos reservados.</p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
