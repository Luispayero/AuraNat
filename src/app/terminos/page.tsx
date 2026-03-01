import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Términos de Servicio | AuraNat',
    description: 'Términos y condiciones de uso de nuestra tienda online.',
};

export default function TerminosPage() {
    return (
        <div className="animate-fade-in">
            <div className="page-banner legal-banner">
                <h1>Términos de Servicio</h1>
            </div>

            <div className="container section-padding" style={{ maxWidth: '800px' }}>
                <div style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
                    <p style={{ marginBottom: '2rem' }}><em>Última actualización: 1 de enero de 2026.</em></p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>1. Introducción</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Bienvenido a AuraNat. Al acceder y utilizar nuestro sitio web para comprar nuestros jabones artesanales, aceptas cumplir con los siguientes Términos de Servicio. Si no estás de acuerdo con estos términos, no deberías usar nuestro sitio web.
                    </p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>2. Productos Artesanales</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Nuestros productos son elaborados a mano. Debido a la naturaleza artesanal de los jabones, los colores, formas y tamaños pueden variar ligeramente de las fotos mostradas en la web. Esto no es un defecto, sino una señal de autenticidad.
                    </p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>3. Compras y Pagos</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Todos los precios están en Euros (€) e incluyen los impuestos correspondientes. Nos reservamos el derecho de modificar los precios en cualquier momento. El pago se realiza de forma segura a través de nuestra pasarela de pagos integrada (Stripe).
                    </p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>4. Envíos y Devoluciones</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Los pedidos normalmente se procesan en 1-3 días laborables. Los tiempos de envío varían según la ubicación. Por motivos de higiene, no aceptamos devoluciones de jabones usados o abiertos, salvo que el producto llegue dañado o equivocado.
                    </p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>5. Contacto</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Para cualquier consulta relacionada con estos términos, por favor contáctanos a soporte@auranat.com.
                    </p>
                </div>
            </div>
        </div>
    );
}
