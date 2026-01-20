'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './About.module.css';
import { animateCounter } from '@/lib/animations';

export default function About() {
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const yearsRef = useRef<HTMLSpanElement>(null);
    const projectsRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated) {
                        setHasAnimated(true);

                        // Animate counters
                        if (yearsRef.current) {
                            animateCounter(yearsRef.current, 0, 10, 2000);
                        }
                        if (projectsRef.current) {
                            animateCounter(projectsRef.current, 0, 500, 2500);
                        }
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [hasAnimated]);

    return (
        <section id="about" ref={sectionRef} className={`${styles.about} section`}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Image Side */}
                    <div className={styles.imageContainer}>
                        <div className={styles.imageWrapper}>
                            <img
                                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
                                alt="Macno Design Interior"
                                className={styles.image}
                            />
                            <div className={styles.imageOverlay}></div>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className={styles.content}>
                        <h2 className={`${styles.title} scroll-reveal`}>
                            La Experiencia de una Década
                        </h2>

                        <p className={`${styles.description} scroll-reveal`}>
                            En <strong>Macno Design</strong>, transformamos espacios en experiencias.
                            Con más de 10 años de trayectoria, hemos perfeccionado el arte de crear
                            ambientes que reflejan la personalidad y necesidades de cada cliente.
                        </p>

                        <p className={`${styles.description} scroll-reveal`}>
                            Cada proyecto es una historia única. Desde la asesoría inicial hasta la
                            instalación final, nos comprometemos con la excelencia, utilizando
                            materiales de primera calidad y técnicas artesanales que garantizan
                            durabilidad y belleza atemporal.
                        </p>

                        {/* Statistics */}
                        <div className={styles.stats}>
                            <div className={`${styles.stat} scroll-reveal stagger-1`}>
                                <div className={styles.statNumber}>
                                    <span ref={yearsRef}>10</span>+
                                </div>
                                <div className={styles.statLabel}>Años de Experiencia</div>
                            </div>

                            <div className={`${styles.stat} scroll-reveal stagger-2`}>
                                <div className={styles.statNumber}>
                                    <span ref={projectsRef}>500</span>+
                                </div>
                                <div className={styles.statLabel}>Proyectos Completados</div>
                            </div>

                            <div className={`${styles.stat} scroll-reveal stagger-3`}>
                                <div className={styles.statNumber}>100%</div>
                                <div className={styles.statLabel}>Materiales Premium</div>
                            </div>

                            <div className={`${styles.stat} scroll-reveal stagger-4`}>
                                <div className={styles.statNumber}>∞</div>
                                <div className={styles.statLabel}>Diseños Únicos</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
