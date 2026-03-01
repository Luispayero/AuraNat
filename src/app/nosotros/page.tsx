import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sobre Nosotros | AuraNat',
    description: 'Conoce la historia detrás de AuraNat y nuestra pasión por los jabones artesanales.',
};

export default function NosotrosPage() {
    return (
        <div className="animate-fade-in">
            <div className="page-banner">
                <h1>Nuestra Historia</h1>
            </div>

            <div className="container section-padding" style={{ maxWidth: '800px' }}>
                <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                    <p style={{ marginBottom: '1.5rem' }}>
                        <strong>AuraNat</strong> nació de una pasión por volver a las raíces y cuidar nuestra piel de la forma más pura y natural posible. Cansados de los productos comerciales llenos de químicos y conservantes artificiales, decidimos crear nuestra propia línea de jabones artesanales.
                    </p>

                    <p style={{ marginBottom: '1.5rem' }}>
                        Cada uno de nuestros jabones está hecho a mano en pequeños lotes utilizando el método tradicional de saponificación en frío. Esto nos permite conservar las propiedades hidratantes de todos los aceites y mantecas naturales que utilizamos.
                    </p>

                    <h2 style={{ marginTop: '3rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Nuestros Valores</h2>
                    <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginBottom: '2rem' }}>
                        <li style={{ marginBottom: '0.5rem' }}><strong>Ingredientes Puros:</strong> Solo utilizamos aceites vegetales de alta calidad, mantecas, arcillas y aceites esenciales.</li>
                        <li style={{ marginBottom: '0.5rem' }}><strong>Sostenibilidad:</strong> Nuestros empaques son 100% reciclables y libres de plástico. Intentamos minimizar nuestra huella en cada paso del proceso.</li>
                        <li style={{ marginBottom: '0.5rem' }}><strong>Hecho a Mano:</strong> Creemos en el valor de las cosas hechas con tiempo, cuidado y atención al detalle.</li>
                    </ul>

                    <p style={{ marginBottom: '1.5rem' }}>
                        Te invitamos a probar nuestros productos y sentir la diferencia en tu piel. ¡Gracias por apoyar el comercio local y artesanal!
                    </p>
                </div>
            </div>
        </div>
    );
}
