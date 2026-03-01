"use client";

import { use, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProductDetailPage(props: { params: Promise<{ id: string }> }) {
    const params = use(props.params);
    const router = useRouter();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProduct() {
            setLoading(true);
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('id', params.id)
                .single();

            if (error || !data) {
                console.error("Error fetching product:", error);
                router.push("/");
                return;
            }

            // Convert ingredients string back to array for the view
            const ingredientsArray = typeof data.ingredients === 'string'
                ? data.ingredients.split(',').map((i: string) => i.trim())
                : [];

            setProduct({ ...data, ingredients: ingredientsArray });
            setLoading(false);
        }

        fetchProduct();
    }, [params.id, router]);

    if (loading) return <div className="container section-padding" style={{ textAlign: 'center' }}>Cargando...</div>;
    if (!product) return null;

    return (
        <div className="container section-padding animate-fade-in product-detail-page">
            <Link href="/#productos" className="back-link">
                ← Volver al catálogo
            </Link>

            <div className="product-detail-grid">
                <div className="product-detail-image-container">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-detail-image"
                    />
                </div>

                <div className="product-detail-info">
                    <h1>{product.name}</h1>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <p className="product-price" style={{ marginBottom: 0 }}>€{product.price.toFixed(2)}</p>
                        <span style={{
                            fontSize: '0.9rem',
                            color: product.stock > 0 ? 'var(--success-color)' : 'var(--error-color)',
                            fontWeight: 600
                        }}>
                            {product.stock > 0 ? `En stock (${product.stock} unidades)` : 'Agotado'}
                        </span>
                    </div>

                    <div className="product-description">
                        <p>{product.description}</p>
                    </div>

                    <div className="product-ingredients">
                        <h3>Ingredientes Principales:</h3>
                        <ul>
                            {product.ingredients.map((ing: string, index: number) => (
                                <li key={index}>{ing}</li>
                            ))}
                        </ul>
                    </div>

                    <button
                        className="btn btn-primary add-to-cart-large"
                        onClick={() => addToCart(product)}
                        disabled={product.stock <= 0}
                    >
                        {product.stock > 0 ? 'Añadir al carrito' : 'Agotado'}
                    </button>
                </div>
            </div>
        </div>
    );
}
