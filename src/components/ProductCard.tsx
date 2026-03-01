"use client";

import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <Link href={`/producto/${product.id}`} style={{ display: 'block', overflow: 'hidden' }}>
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                />
            </Link>
            <div className="product-info">
                <Link href={`/producto/${product.id}`}>
                    <h3>{product.name}</h3>
                </Link>
                <p className="price">€{product.price.toFixed(2)}</p>
                <button
                    className="btn btn-outline"
                    onClick={() => addToCart(product)}
                >
                    Añadir al carrito
                </button>
            </div>
        </div>
    );
}
