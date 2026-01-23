import React from 'react';
import styles from './Footer.module.css';
import Image from 'next/image';
import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Brand */}
                    <div className={styles.brand}>
                        <div className={styles.logo}>
                            <Image src="/logo.png" alt="Macno Design" width={120} height={40} />
                        </div>
                        <p className={styles.tagline}>
                            "Diseño con alma y propósito"
                        </p>
                        <p className={styles.description}>
                            Transformamos espacios con elegancia, calidad y dedicación.
                            Más de 10 años creando ambientes únicos en Bogotá.
                        </p>
                    </div>

                    {/* Services */}
                    <div className={styles.column}>
                        <h3>Servicios</h3>
                        <ul>
                            <li><a href="#services">Asesoría en Diseño</a></li>
                            <li><a href="#services">Refacción de Muebles</a></li>
                            <li><a href="#services">Muebles Nuevos</a></li>
                            <li><a href="#products">Catálogo</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className={styles.column}>
                        <h3>Empresa</h3>
                        <ul>
                            <li><a href="#about">Nosotros</a></li>
                            <li><a href="#projects">Proyectos</a></li>
                            <li><a href="#testimonials">Testimonios</a></li>
                            <li><a href="#contact">Contacto</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className={styles.column}>
                        <h3>Contacto</h3>
                        <ul>
                            <li>
                                <a href="https://wa.me/573192435682" target="_blank" rel="noopener noreferrer">
                                    WhatsApp
                                </a>
                            </li>
                            <li>
                                <a href="mailto:Macnodesign@gmail.com">Email</a>
                            </li>
                            <li>Calle 76 No. 52-48</li>
                            <li>Bogotá, Colombia</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className={styles.bottom}>
                    <div className={styles.social}>
                        <a href="#" aria-label="Instagram">
                            <Instagram size={20} />
                        </a>
                        <a href="#" aria-label="Facebook">
                            <Facebook size={20} />
                        </a>
                    </div>

                    <div className={styles.copyright}>
                        <p>© {currentYear} Macno Design - Bogotá, Colombia</p>
                        <div className={styles.legal}>
                            <a href="#">Términos y Condiciones</a>
                            <span>•</span>
                            <a href="#">Política de Privacidad</a>
                        </div>
                    </div>

                    <div className={styles.badge}>
                        Hecho con ❤️ en Bogotá
                    </div>
                </div>
            </div>
        </footer>
    );
}
