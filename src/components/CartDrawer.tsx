"use client";

import { useCart } from "@/context/CartContext";

export function CartDrawer() {
    const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, totalPrice } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            <div
                className="cart-overlay"
                onClick={() => setIsCartOpen(false)}
            ></div>

            <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2>Tu Carrito</h2>
                    <button
                        className="close-cart"
                        onClick={() => setIsCartOpen(false)}
                    >
                        ✕
                    </button>
                </div>

                <div className="cart-items">
                    {items.length === 0 ? (
                        <p className="empty-cart">Tu carrito está vacío.</p>
                    ) : (
                        items.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-img" style={{ objectFit: 'cover' }} />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <p className="cart-item-price">€{item.price.toFixed(2)}</p>

                                    <div className="quantity-controls">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >
                                            -
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <button
                                    className="remove-item"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    <span title="Eliminar">🗑️</span>
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total:</span>
                            <span>€{totalPrice.toFixed(2)}</span>
                        </div>
                        <button
                            className="btn btn-primary checkout-btn"
                            onClick={() => {
                                setIsCartOpen(false);
                                window.location.href = '/checkout';
                            }}
                        >
                            Proceder al Pago
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
