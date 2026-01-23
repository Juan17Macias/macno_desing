'use client';

import React, { useState, useEffect } from 'react';
import styles from './ProductModal.module.css';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import { X, ChevronLeft, ChevronRight, ShoppingCart, Check } from 'lucide-react';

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
                    <X size={24} />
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
                                        <ChevronLeft size={24} strokeWidth={2.5} />
                                    </button>
                                    <button className={`${styles.navButton} ${styles.nextButton}`} onClick={nextImage}>
                                        <ChevronRight size={24} strokeWidth={2.5} />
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
                                        <Check size={20} strokeWidth={2.5} />
                                        <span>Agregado al Carrito</span>
                                    </>
                                ) : (
                                    <>
                                        <ShoppingCart size={20} />
                                        <span>Agregar al Carrito</span>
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
