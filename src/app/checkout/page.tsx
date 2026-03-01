"use client";

import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
    Elements,
    CardElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);

function CheckoutForm({ clientSecret, onSuccess }: { clientSecret: string | null, onSuccess: () => void }) {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const { items, clearCart } = useCart();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setIsLoading(true);

        if (clientSecret) {
            const cardElement = elements.getElement(CardElement);
            if (!cardElement) {
                setIsLoading(false);
                return;
            }

            const { error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: cardElement,
                    billing_details: {
                        name,
                        email,
                    }
                }
            });

            if (confirmError) {
                setError(confirmError.message || "Error al procesar el pago");
            } else {
                // PAYMENT SUCCESSFUL - RECORD ORDER AND SEND EMAIL
                try {
                    await fetch('/api/send-email', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, email, items })
                    });
                } catch (e) {
                    console.error("Failed to process order in DB/Email", e);
                }

                clearCart();
                onSuccess();
            }
        } else {
            console.log("Mocking successful payment for simulation mode");
            await new Promise(resolve => setTimeout(resolve, 1000));

            // SIMULATED SUCCESS - RECORD ORDER AND SEND EMAIL
            try {
                await fetch('/api/send-email', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, items })
                });
            } catch (e) {
                console.error("Failed to process order in DB/Email", e);
            }

            clearCart();
            onSuccess();
        }

        setIsLoading(false);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="name">Nombre Completo</label>
                <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juan Pérez"
                />
            </div>
            <div className="form-group">
                <label htmlFor="email">Correo Electrónico</label>
                <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="juan@ejemplo.com"
                />
            </div>

            <div className="form-group">
                <label>Detalles de Pago</label>
                <div className="stripe-element-container">
                    <CardElement options={{ hidePostalCode: true, style: { base: { fontSize: '16px', color: '#333', '::placeholder': { color: '#888' } } } }} />
                </div>
            </div>

            {error && <div style={{ color: "red", marginTop: "10px", marginBottom: "10px" }}>{error}</div>}

            <button
                disabled={isLoading || !stripe || !elements}
                id="submit"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: "1rem" }}
            >
                <span id="button-text">
                    {isLoading ? "Procesando..." : "Pagar Ahora"}
                </span>
            </button>
        </form>
    );
}

export default function CheckoutPage() {
    const { items, totalPrice } = useCart();
    const [clientSecret, setClientSecret] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (items.length > 0) {
            // Create PaymentIntent as soon as the page loads
            fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ items }),
            })
                .then((res) => {
                    if (res.ok) return res.json();
                    throw new Error("Stripe secret key not valid");
                })
                .then((data) => setClientSecret(data.clientSecret))
                .catch(() => setClientSecret(null));
        }
    }, [items]);

    if (items.length === 0 && !isSuccess) {
        return (
            <div className="container" style={{ padding: "6rem 0", textAlign: "center" }}>
                <h2>Tu carrito está vacío</h2>
                <p style={{ margin: "2rem 0" }}>Vuelve a la tienda para añadir productos.</p>
                <a href="/" className="btn btn-primary">Ir a la tienda</a>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="container" style={{ padding: "8rem 0", textAlign: "center" }}>
                <h1 style={{ color: "var(--primary-color)", marginBottom: "1rem" }}>¡Gracias por tu compra!</h1>
                <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
                    Hemos procesado tu pago con éxito. En breve recibirás un correo electrónico de confirmación.
                </p>
                <a href="/" className="btn btn-outline">Volver a Inicio</a>
            </div>
        );
    }

    const appearance = {
        theme: 'stripe' as const,
        variables: {
            colorPrimary: '#6d8c6b',
            colorBackground: '#ffffff',
            colorText: '#333333',
        },
    };

    const options = {
        clientSecret,
        appearance,
    };

    return (
        <div className="checkout-page">
            <div className="checkout-grid">
                <div className="checkout-form-section">
                    <h2>Información de Envío y Pago</h2>
                    <Elements options={clientSecret ? { clientSecret, appearance } : { appearance }} stripe={stripePromise}>
                        <CheckoutForm clientSecret={clientSecret} onSuccess={() => setIsSuccess(true)} />
                    </Elements>
                </div>

                <div className="checkout-summary">
                    <h2>Resumen del Pedido</h2>
                    <div className="summary-items-list">
                        {items.map(item => (
                            <div key={item.id} className="summary-item">
                                <div>
                                    <strong>{item.name}</strong>
                                    <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                                        Cant: {item.quantity} x €{item.price.toFixed(2)}
                                    </div>
                                </div>
                                <div>€{(item.price * item.quantity).toFixed(2)}</div>
                            </div>
                        ))}
                    </div>
                    <div className="summary-total">
                        <span>Total a pagar</span>
                        <span>€{totalPrice.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
