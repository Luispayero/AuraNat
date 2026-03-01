"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function Header() {
    const { totalItems, setIsCartOpen } = useCart();

    return (
        <header className="main-header">
            <div className="container header-container">
                <div className="logo">
                    <Link href="/">Aura<span>Nat</span></Link>
                </div>
                <nav className="main-nav">
                    <Link href="/">Inicio</Link>
                    <Link href="/#productos">Catálogo</Link>
                    <Link href="/nosotros">Nosotros</Link>
                </nav>
                <div className="header-actions">
                    <button
                        className="cart-btn"
                        onClick={() => setIsCartOpen(true)}
                    >
                        Carrito (<span>{totalItems}</span>)
                    </button>
                </div>
            </div>
        </header>
    );
}
