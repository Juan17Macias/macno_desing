'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './About.module.css';
import { animateCounter, setupScrollAnimations } from '@/lib/animations';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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
            // Initialize scroll animations for this section
            const revealObserver = setupScrollAnimations(sectionRef.current);
            return () => {
                observer.disconnect();
                revealObserver?.disconnect();
            };
        }

        return () => observer.disconnect();
    }, [hasAnimated]);


    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const images = [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?w=800&q=80",
        "https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800&q=80",
        "https://images.unsplash.com/photo-1616594039964-40891a90c3d9?w=800&q=80",
        "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80",
        "https://images.unsplash.com/photo-1616594039964-40891a90c3d9?w=800&q=80",
        "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80"
    ];

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const goToImage = (index: number) => {
        setCurrentImageIndex(index);
    };

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isAutoPlaying) {
            interval = setInterval(() => {
                nextImage();
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [isAutoPlaying]);

    return (
        <section id="about" ref={sectionRef} className={`${styles.about} section`}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Carousel Side */}
                    <div
                        className={styles.carouselContainer}
                        onMouseEnter={() => setIsAutoPlaying(false)}
                        onMouseLeave={() => setIsAutoPlaying(true)}
                    >
                        <div className={styles.mainImageWrapper}>
                            <img
                                src={images[currentImageIndex]}
                                alt={`Macno Design Interior ${currentImageIndex + 1}`}
                                className={styles.mainImage}
                                key={currentImageIndex} // Force re-render for animation
                            />

                            {/* Navigation Buttons */}
                            <button
                                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                                className={`${styles.navButton} ${styles.prevButton}`}
                                aria-label="Previous image"
                            >
                                <ChevronLeft size={28} strokeWidth={2.5} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                                className={`${styles.navButton} ${styles.nextButton}`}
                                aria-label="Next image"
                            >
                                <ChevronRight size={28} strokeWidth={2.5} />
                            </button>
                        </div>

                        {/* Thumbnails */}
                        <div className={styles.thumbnailsContainer}>
                            {images.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToImage(index)}
                                    className={`${styles.thumbnailBtn} ${index === currentImageIndex ? styles.active : ''}`}
                                    aria-label={`View image ${index + 1}`}
                                >
                                    <img
                                        src={img}
                                        alt={`Thumbnail ${index + 1}`}
                                        className={styles.thumbnailImg}
                                    />
                                </button>
                            ))}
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
        </section >
    );
}
