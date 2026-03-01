import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Política de Privacidad | AuraNat',
    description: 'Cómo procesamos y protegemos tus datos personales.',
};

export default function PrivacidadPage() {
    return (
        <div className="animate-fade-in">
            <div className="page-banner legal-banner">
                <h1>Política de Privacidad</h1>
            </div>

            <div className="container section-padding" style={{ maxWidth: '800px' }}>
                <div style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
                    <p style={{ marginBottom: '2rem' }}><em>Última actualización: 1 de enero de 2026.</em></p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>1. Información que recopilamos</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Para poder procesar tus pedidos de jabones artesanales, recopilamos la siguiente información personal: tu nombre, dirección de correo electrónico, dirección de envío y los detalles básicos de pago necesarios para procesar la transacción a través de nuestro proveedor de pagos (Stripe). No almacenamos números completos de tarjetas de crédito en nuestros servidores.
                    </p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>2. Cómo utilizamos tu información</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Utilizamos tu información exclusivamente para:
                        <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginTop: '0.5rem' }}>
                            <li>Procesar y enviar tus pedidos.</li>
                            <li>Enviarte correos de confirmación y actualizaciones de envío.</li>
                            <li>Responder a tus consultas de servicio al cliente.</li>
                        </ul>
                    </p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>3. Compartir información</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Solo compartimos tu información con los terceros estrictamente necesarios para cumplir con nuestro servicio:
                        <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginTop: '0.5rem' }}>
                            <li><strong>Stripe:</strong> para el procesamiento seguro de pagos.</li>
                            <li><strong>Resend:</strong> para enviarte los correos electrónicos operativos.</li>
                            <li><strong>Empresas de logística:</strong> para el envío a tu domicilio.</li>
                        </ul>
                        No vendemos, alquilamos ni cedemos tus datos a otras empresas para fines de marketing.
                    </p>

                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>4. Tus Derechos</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Tienes derecho a acceder, corregir o solicitar la eliminación de tus datos personales. Para ejercer estos derechos, simplemente envíanos un correo a privacidad@auranat.com.
                    </p>
                </div>
            </div>
        </div>
    );
}
