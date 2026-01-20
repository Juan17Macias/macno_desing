'use client';

import React, { useState, useEffect } from 'react';
import styles from './ProductModal.module.css';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';

interface ProductModalProps {
    product: Product;
    onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isAdding, setIsAdding] = useState(false);
    const [isFading, setIsFading] = useState(false);
    const { addToCart } = useCart();

    // Prevent body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const handleImageChange = (index: number) => {
        if (index === currentImageIndex) return;
        setIsFading(true);
        setTimeout(() => {
            setCurrentImageIndex(index);
            setIsFading(false);
        }, 300);
    };

    const nextImage = () => {
        const next = (currentImageIndex + 1) % product.images.length;
        handleImageChange(next);
    };

    const prevImage = () => {
        const prev = (currentImageIndex - 1 + product.images.length) % product.images.length;
        handleImageChange(prev);
    };

    const handleAddToCart = () => {
        setIsAdding(true);
        addToCart({
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.images[0],
            color: product.color,
            description: product.description,
        });
        setTimeout(() => {
            setIsAdding(false);
            onClose();
        }, 1000);
    };

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className={styles.overlay} onClick={handleBackdropClick}>
            <div className={styles.modal}>
                <button className={styles.closeButton} onClick={onClose} aria-label="Cerrar">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <div className={styles.content}>
                    {/* Gallery Section */}
                    <div className={styles.gallery}>
                        <div className={styles.mainImageContainer}>
                            <img
                                src={product.images[currentImageIndex]}
                                alt={`${product.name} - Vista ${currentImageIndex + 1}`}
                                className={`${styles.mainImage} ${isFading ? styles.fading : ''}`}
                            />

                            {product.images.length > 1 && (
                                <>
                                    <button className={`${styles.navButton} ${styles.prevButton}`} onClick={prevImage}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    <button className={`${styles.navButton} ${styles.nextButton}`} onClick={nextImage}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </>
                            )}
                        </div>

                        {product.images.length > 1 && (
                            <div className={styles.thumbnails}>
                                {product.images.map((img, idx) => (
                                    <div
                                        key={idx}
                                        className={`${styles.thumbnail} ${idx === currentImageIndex ? styles.active : ''}`}
                                        onClick={() => handleImageChange(idx)}
                                    >
                                        <img src={img} alt={`Miniatura ${idx + 1}`} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info Section */}
                    <div className={styles.info}>
                        <span className={styles.category}>{product.category}</span>
                        <h2 className={styles.title}>{product.name}</h2>
                        <div className={styles.price}>{formatCurrency(product.price)}</div>

                        <p className={styles.description}>{product.description}</p>

                        <div className={styles.specs}>
                            {product.dimensions && (
                                <div className={styles.specRow}>
                                    <span className={styles.specLabel}>Medidas:</span>
                                    <span className={styles.specValue}>{product.dimensions}</span>
                                </div>
                            )}

                            {product.materials && (
                                <div className={styles.specRow}>
                                    <span className={styles.specLabel}>Material:</span>
                                    <span className={styles.specValue}>{product.materials}</span>
                                </div>
                            )}

                            {product.colors && (
                                <div className={styles.specRow}>
                                    <span className={styles.specLabel}>Colores:</span>
                                    <div className={`${styles.specValue} ${styles.colors}`}>
                                        {product.colors.map((color, i) => (
                                            <div
                                                key={i}
                                                className={styles.colorDot}
                                                style={{ backgroundColor: getColorCode(color) }}
                                                title={color}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className={styles.actions}>
                            <button
                                className={`${styles.addToCartButton} ${isAdding ? styles.adding : ''}`}
                                onClick={handleAddToCart}
                                disabled={isAdding}
                            >
                                {isAdding ? (
                                    <>
                                        <span>✓ Agregado al Carrito</span>
                                    </>
                                ) : (
                                    <>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        Agregar al Carrito
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Helper to estimate color codes for demo purposes
function getColorCode(colorName: string): string {
    const map: Record<string, string> = {
        'Gris': '#808080',
        'Gris Claro': '#d3d3d3',
        'Gris Oscuro': '#404040',
        'Gris Carbón': '#333333',
        'Beige': '#F5F5DC',
        'Blanco': '#FFFFFF',
        'Azul': '#0000FF',
        'Azul Marino': '#000080',
        'Verde': '#008000',
        'Verde Salvia': '#9DC183',
        'Terracota': '#E2725B',
        'Mix Neutros': '#C0C0C0',
        'Mix Terracota': '#E2725B',
        'Mix Verdes': '#556B2F'
    };
    return map[colorName] || '#CCCCCC';
}
