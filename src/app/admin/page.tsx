"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [activeTab, setActiveTab] = useState<'inventory' | 'orders'>('inventory');
    const [products, setProducts] = useState<any[]>([]);
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingStock, setUpdatingStock] = useState<string | null>(null);

    useEffect(() => {
        const savedAuth = localStorage.getItem("admin_auth");
        if (savedAuth === "true") {
            setIsAuthenticated(true);
            fetchData();
        } else {
            setLoading(false);
        }
    }, []);

    async function fetchData() {
        setLoading(true);
        try {
            // Fetch products
            const { data: pData } = await supabase
                .from('products')
                .select('*')
                .order('name');
            setProducts(pData || []);

            // Fetch orders and their items
            const { data: oData, error: oError } = await supabase
                .from('orders')
                .select(`
                    *,
                    order_items (*)
                `)
                .order('created_at', { ascending: false });

            if (oError) console.error("Error fetching orders:", oError);
            setOrders(oData || []);
        } catch (err) {
            console.error("Fetch error:", err);
        } finally {
            setLoading(false);
        }
    }

    async function handleUpdateStock(productId: string, newStock: number) {
        setUpdatingStock(productId);
        const { error } = await supabase
            .from('products')
            .update({ stock: newStock })
            .eq('id', productId);

        if (error) {
            alert("Error al actualizar stock: " + error.message);
        } else {
            setProducts(products.map(p => p.id === productId ? { ...p, stock: newStock } : p));
        }
        setUpdatingStock(null);
    }

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const correctPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
        if (password && password === correctPassword) {
            setIsAuthenticated(true);
            localStorage.setItem("admin_auth", "true");
            fetchData();
        } else {
            alert("Contraseña incorrecta o no configurada");
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem("admin_auth");
    };

    if (loading && isAuthenticated) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Cargando Panel...</div>;

    if (!isAuthenticated) {
        return (
            <div className="container" style={{ padding: '8rem 1rem', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ color: 'var(--primary-color)' }}>Acceso Admin</h1>
                    <p>Introduce la contraseña para gestionar la tienda.</p>
                </div>
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }}
                        autoFocus
                    />
                    <button type="submit" className="btn btn-primary">Entrar</button>
                </form>
            </div>
        );
    }

    return (
        <div className="admin-container container animate-fade-in" style={{ padding: '2rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.8rem' }}>Panel de Control AuraNat</h1>
                    <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#888', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: '0.8rem' }}>
                        Cerrar Sesión
                    </button>
                </div>
                <div className="admin-tabs" style={{ display: 'flex', gap: '0.5rem', background: '#f5f5f5', padding: '0.4rem', borderRadius: '12px' }}>
                    <button
                        className={`btn ${activeTab === 'inventory' ? 'btn-primary' : 'btn-outline'}`}
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                        onClick={() => setActiveTab('inventory')}
                    >
                        📦 Inventario
                    </button>
                    <button
                        className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline'}`}
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                        onClick={() => setActiveTab('orders')}
                    >
                        🧾 Pedidos
                    </button>
                </div>
            </div>

            {activeTab === 'inventory' && (
                <div className="admin-card section-padding" style={{ background: 'white', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', padding: '1.5rem' }}>
                    <h2>Gestión de Stock</h2>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
                                    <th style={{ padding: '1rem' }}>Jabón</th>
                                    <th style={{ padding: '1rem' }}>Precio</th>
                                    <th style={{ padding: '1rem' }}>Stock Actual</th>
                                    <th style={{ padding: '1rem' }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <img src={product.image} alt="" style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                                            <strong>{product.name}</strong>
                                        </td>
                                        <td style={{ padding: '1rem' }}>€{product.price.toFixed(2)}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.2rem 0.6rem',
                                                borderRadius: '20px',
                                                fontSize: '0.85rem',
                                                background: product.stock < 10 ? '#ffebee' : '#e8f5e9',
                                                color: product.stock < 10 ? '#c62828' : '#2e7d32'
                                            }}>
                                                {product.stock} unidades
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                <input
                                                    type="number"
                                                    defaultValue={product.stock}
                                                    style={{ width: '60px', padding: '0.3rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                                    id={`stock-${product.id}`}
                                                />
                                                <button
                                                    className="btn btn-primary"
                                                    style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
                                                    disabled={updatingStock === product.id}
                                                    onClick={() => {
                                                        const val = (document.getElementById(`stock-${product.id}`) as HTMLInputElement).value;
                                                        handleUpdateStock(product.id, parseInt(val));
                                                    }}
                                                >
                                                    {updatingStock === product.id ? '...' : 'Actualizar'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'orders' && (
                <div className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {orders.length === 0 ? (
                        <p style={{ textAlign: 'center', padding: '3rem' }}>No hay pedidos todavía.</p>
                    ) : (
                        orders.map(order => (
                            <div key={order.id} style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                                    <div>
                                        <h3 style={{ margin: 0 }}>Pedido #{order.id.slice(0, 8)}</h3>
                                        <span style={{ color: '#888', fontSize: '0.85rem' }}>{new Date(order.created_at).toLocaleString()}</span>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{
                                            background: '#e3f2fd', color: '#1565c0', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase'
                                        }}>
                                            {order.status}
                                        </span>
                                        <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginTop: '0.5rem' }}>€{order.total.toFixed(2)}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#666' }}>CLIENTE</h4>
                                        <div><strong>{order.customer_name}</strong></div>
                                        <div style={{ fontSize: '0.9rem' }}>{order.customer_email}</div>
                                    </div>
                                    <div>
                                        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#666' }}>PRODUCTOS</h4>
                                        <ul style={{ margin: 0, padding: 0, listStyle: 'none', fontSize: '0.9rem' }}>
                                            {order.order_items?.map((item: any) => (
                                                <li key={item.id} style={{ marginBottom: '0.3rem' }}>
                                                    • {item.name} ({item.quantity}x)
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
