import React from 'react';
import styles from './Services.module.css';
import ServiceCard from './ServiceCard';
import WaveDivider from '../UI/WaveDivider';
import { Armchair, Hammer, Sparkles } from 'lucide-react';

const services = [
    {
        id: 1,
        title: 'Asesoría en Diseño de Interiores',
        icon: <Armchair size={48} strokeWidth={1.5} />,
        description: 'Convertimos tus ideas en espacios con alma',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
        benefits: [
            'Consulta personalizada',
            'Renders 3D realistas',
            'Selección de materiales',
            'Paleta de colores profesional',
        ],
    },
    {
        id: 2,
        title: 'Refacción de Muebles',
        icon: <Hammer size={48} strokeWidth={1.5} />,
        description: 'Tus muebles tienen historia, nosotros les damos un nuevo capítulo',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80',
        benefits: [
            'Restauración profesional',
            'Tapizado premium',
            'Renovación estructural',
            'Acabados personalizados',
        ],
    },
    {
        id: 3,
        title: 'Muebles Nuevos',
        icon: <Sparkles size={48} strokeWidth={1.5} />,
        description: 'Cada pieza nace con una visión: transformar espacios',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
        benefits: [
            'Diseños exclusivos',
            'Fabricación artesanal',
            'Materiales de primera',
            'Garantía de calidad',
        ],
    },
];

export default function Services() {
    return (
        <section id="services" className={`${styles.services} section`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={`${styles.title} scroll-reveal`}>
                        Nuestros Servicios
                    </h2>
                    <p className={`${styles.subtitle} scroll-reveal`}>
                        Soluciones integrales para transformar tu espacio
                    </p>
                </div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section >
    );
}
