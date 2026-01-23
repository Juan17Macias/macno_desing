'use client';

import React, { useState } from 'react';
import styles from './Contact.module.css';
import Input from '../common/Input/Input';
import Button from '../common/Button/Button';
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Mail, Clock, Check } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setFormData({ name: '', email: '', phone: '', service: '', message: '' });
            setSubmitted(false);
        }, 3000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className={`${styles.contact} section`}>
            <div className="container">
                <div className={styles.header}>
                    <span className={`${styles.badge} scroll-reveal`}>Hablemos</span>
                    <h2 className={`${styles.title} scroll-reveal`}>
                        ¿Listo para transformar tu espacio?
                    </h2>
                    <p className={`${styles.subtitle} scroll-reveal`}>
                        Cuéntanos tu proyecto y hagámoslo realidad juntos
                    </p>
                </div>

                <div className={styles.mainGrid}>
                    {/* Formulario Principal - Lado Izquierdo */}
                    <div className={`${styles.formSection} scroll-reveal`}>
                        <div className={styles.formHeader}>
                            <h3>Envíanos un mensaje</h3>
                            <p>Responderemos en menos de 24 horas</p>
                        </div>

                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.formGrid}>
                                <div className={styles.formGroup}>
                                    <Input
                                        label="Nombre Completo"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <Input
                                        label="Teléfono"
                                        name="phone"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <Input
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Servicio de Interés</label>
                                <div className={styles.selectWrapper}>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        required
                                        className={styles.select}
                                    >
                                        <option value="">Selecciona una opción</option>
                                        <option value="asesoria">Asesoría en Diseño</option>
                                        <option value="refaccion">Refacción de Muebles</option>
                                        <option value="muebles">Muebles Nuevos</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <Input
                                    label="Cuéntanos sobre tu proyecto"
                                    name="message"
                                    multiline
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                fullWidth
                                loading={isSubmitting}
                            >
                                {submitted ? (
                                    <>
                                        <Check size={20} />
                                        Mensaje Enviado
                                    </>
                                ) : (
                                    <>
                                        <Mail size={20} />
                                        Enviar Consulta
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>

                    {/* Información de Contacto - Lado Derecho */}
                    <div className={styles.infoSection}>
                        {/* Tarjeta de Contacto Directo */}
                        <div className={`${styles.directContact} scroll-reveal stagger-1`}>
                            <div className={styles.directContactHeader}>
                                <div className={styles.directContactIcon}>
                                    <MessageCircle size={32} />
                                </div>
                                <div>
                                    <h3>Contacto Directo</h3>
                                    <p>Estamos disponibles para ti</p>
                                </div>
                            </div>

                            <div className={styles.contactMethods}>
                                <a 
                                    href="https://wa.me/573192435682" 
                                    className={styles.contactMethod}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <div className={styles.methodIcon}>
                                        <Phone size={24} />
                                    </div>
                                    <div className={styles.methodInfo}>
                                        <span className={styles.methodLabel}>WhatsApp</span>
                                        <span className={styles.methodValue}>+57 319 243 5682</span>
                                    </div>
                                </a>

                                <a 
                                    href="mailto:Macnodesign@gmail.com" 
                                    className={styles.contactMethod}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <div className={styles.methodIcon}>
                                        <Mail size={24} />
                                    </div>
                                    <div className={styles.methodInfo}>
                                        <span className={styles.methodLabel}>Email</span>
                                        <span className={styles.methodValue}>Macnodesign@gmail.com</span>
                                    </div>
                                </a>
                            </div>
                        </div>

                        {/* Información Adicional */}
                        <div className={`${styles.infoCards} scroll-reveal stagger-2`}>
                            <div className={styles.miniCard}>
                                <MapPin size={28} />
                                <div>
                                    <h4>Ubicación</h4>
                                    <p>Calle 76 No. 52-48<br />Bogotá, Colombia</p>
                                </div>
                            </div>

                            <div className={styles.miniCard}>
                                <Clock size={28} />
                                <div>
                                    <h4>Horarios</h4>
                                    <p>Lun-Vie: 8am - 6pm<br />Sábado: 9am - 2pm</p>
                                </div>
                            </div>
                        </div>

                        {/* Redes Sociales */}
                        <div className={`${styles.socialSection} scroll-reveal stagger-3`}>
                            <h4>Síguenos en redes</h4>
                            <div className={styles.socialLinks}>
                                <a href="#" aria-label="Instagram" className={styles.socialLink}>
                                    <Instagram size={20} />
                                    <span>Instagram</span>
                                </a>
                                <a href="#" aria-label="Facebook" className={styles.socialLink}>
                                    <Facebook size={20} />
                                    <span>Facebook</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/573192435682"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
                aria-label="Contactar por WhatsApp"
            >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
            </a>
        </section>
    );
}
