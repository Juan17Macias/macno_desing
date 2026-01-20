'use client';

import React, { useEffect, useRef } from 'react';
import styles from './Hero.module.css';
import Button from '../common/Button/Button';
import { scrollToElement } from '@/lib/utils';

export default function Hero() {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        // Typing effect for title
        if (titleRef.current) {
            const text = titleRef.current.textContent || '';
            titleRef.current.textContent = '';
            titleRef.current.style.opacity = '1';

            let index = 0;
            const interval = setInterval(() => {
                if (titleRef.current && index < text.length) {
                    titleRef.current.textContent += text.charAt(index);
                    index++;
                } else {
                    clearInterval(interval);
                    // Show subtitle after title completes
                    if (subtitleRef.current) {
                        subtitleRef.current.style.opacity = '1';
                        subtitleRef.current.style.transform = 'translateY(0)';
                    }
                }
            }, 50);

            return () => clearInterval(interval);
        }
    }, []);

    const handleScrollDown = () => {
        scrollToElement('about', 80);
    };

    const handleCTA = () => {
        scrollToElement('contact', 80);
    };

    return (
        <section className={styles.hero}>
            {/* Video Background */}
            <div className={styles.videoContainer}>
                <div className={styles.videoPlaceholder}>
                    {/* Placeholder for video - you can replace with actual video */}
                    <img
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
                        alt="Interior Design"
                        className={styles.backgroundImage}
                    />
                </div>
                <div className={styles.overlay}></div>
            </div>

            {/* Content */}
            <div className={styles.content}>
                <div className={styles.logoContainer}>
                    <img src="/logo.png" alt="Macno Design" className={styles.logo} />
                </div>

                <h1 ref={titleRef} className={styles.title} style={{ opacity: 0 }}>
                    Transforma tu espacio con elegancia y propósito
                </h1>

                <p
                    ref={subtitleRef}
                    className={styles.subtitle}
                    style={{ opacity: 0, transform: 'translateY(20px)' }}
                >
                    Diseño interior moderno donde cada detalle importa
                </p>

                <div className={styles.ctaContainer}>
                    <Button
                        variant="primary"
                        size="lg"
                        className={`${styles.ctaButton} glass`}
                        onClick={handleCTA}
                    >
                        Agenda tu Asesoría Gratuita
                    </Button>
                </div>

                <div className={styles.scrollIndicator} onClick={handleScrollDown}>
                    <div className={styles.mouse}>
                        <div className={styles.wheel}></div>
                    </div>
                    <p>Descubre más</p>
                </div>
            </div>
        </section>
    );
}
