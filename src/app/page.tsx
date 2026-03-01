import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: dbProducts, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error("Error fetching products:", error);
  }

  // Use DB products if available, otherwise just use empty array (or fallback to static if you prefer)
  const displayProducts = dbProducts || [];

  return (
    <div className="home-container animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Jabones Artesanales, Naturales y Puros</h1>
          <p>Cuidado consciente para tu piel y para el planeta.</p>
          <Link href="#productos" className="btn btn-primary">
            Ver Catálogo
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section id="productos" className="section-padding container">
        <h2 className="section-title">Nuestros Jabones</h2>
        {displayProducts.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Estamos preparando nuestra próxima tanda de jabones. ¡Vuelve pronto!
          </p>
        ) : (
          <div className="products-grid">
            {displayProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
