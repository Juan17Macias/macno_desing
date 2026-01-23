'use client';

import React, { useState } from 'react';
import styles from './Services.module.css';

interface Service {
    id: number;
    title: string;
    icon: React.ReactNode;
    description: string;
    image: string;
    benefits: string[];
}

interface ServiceCardProps {
    service: Service;
    index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`${styles.card} scroll-reveal`}
            style={{ animationDelay: `${index * 150}ms` }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Background Image */}
            <div className={styles.cardImage}>
                <img src={service.image} alt={service.title} />
                <div className={styles.cardOverlay}></div>
            </div>

            {/* Content */}
            <div className={styles.cardContent}>
                <div className={styles.iconContainer}>
                    <span className={styles.icon}>{service.icon}</span>
                </div>

                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDescription}>{service.description}</p>

                {/* Benefits List - Shows on hover */}
                <div className={`${styles.benefits} ${isHovered ? styles.benefitsVisible : ''}`}>
                    <ul>
                        {service.benefits.map((benefit, idx) => (
                            <li key={idx}>
                                <span className={styles.checkmark}>✓</span>
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>

                <button className={styles.cardButton}>
                    Conoce Más
                </button>
            </div>

            {/* Animated Border */}
            <div className={styles.animatedBorder}></div>
        </div>
    );
}
