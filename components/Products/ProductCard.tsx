'use client';

import React, { useState } from 'react';
import styles from './Products.module.css';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
    product: Product;
    index: number;
    onQuickView: () => void;
}

export default function ProductCard({ product, index, onQuickView }: ProductCardProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isAdding, setIsAdding] = useState(false);
    const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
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

        setTimeout(() => setIsAdding(false), 1000);
    };

    return (
        <div
            className={`${styles.card} scroll-reveal`}
            style={{ animationDelay: `${index * 100}ms` }}
            onMouseEnter={() => {
                if (product.images.length > 1) {
                    setCurrentImageIndex(1);
                }
            }}
            onMouseLeave={() => setCurrentImageIndex(0)}
        >
            {/* Image */}
            <div className={styles.imageContainer}>
                <img
                    src={product.images[currentImageIndex]}
                    alt={product.name}
                    className={styles.productImage}
                />

                {product.featured && (
                    <span className={styles.badge}>Destacado</span>
                )}

                <div className={styles.overlay}>
                    <button className={styles.quickViewButton} onClick={onQuickView}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                        Ver Detalles
                    </button>
                </div>
            </div>

            {/* Info */}
            <div className={styles.cardInfo}>
                <div className={styles.category}>{product.category}</div>
                <h3 className={styles.productName}>{product.name}</h3>

                {product.color && (
                    <div className={styles.colorInfo}>
                        <span className={styles.colorDot}></span>
                        {product.color}
                    </div>
                )}

                <div className={styles.priceRow}>
                    <span className={styles.price}>{formatCurrency(product.price)}</span>
                </div>

                <button
                    className={`${styles.addButton} ${isAdding ? styles.adding : ''}`}
                    onClick={handleAddToCart}
                    disabled={isAdding}
                >
                    {isAdding ? '✓ Agregado' : '+ Agregar'}
                </button>
            </div>
        </div>
    );
}
