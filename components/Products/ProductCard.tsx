'use client';

import React, { useState } from 'react';
import styles from './Products.module.css';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import { Star, Eye, ShoppingCart, Check } from 'lucide-react';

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
            onClick={onQuickView}
        >
            {/* Image Container with Hover Effects */}
            <div 
                className={styles.imageContainer}
                onMouseEnter={() => {
                    if (product.images.length > 1) {
                        setCurrentImageIndex(1);
                    }
                }}
                onMouseLeave={() => setCurrentImageIndex(0)}
            >
                <div className={styles.imageWrapper}>
                    <img
                        src={product.images[currentImageIndex]}
                        alt={product.name}
                        className={styles.productImage}
                    />
                    <div className={styles.imageOverlay}></div>
                </div>

                {product.featured && (
                    <div className={styles.badge}>
                        <Star size={12} fill="currentColor" />
                        Destacado
                    </div>
                )}

                {/* Quick Action Buttons */}
                <div className={styles.quickActions}>
                    <button 
                        className={styles.iconButton} 
                        onClick={(e) => {
                            e.stopPropagation();
                            onQuickView();
                        }}
                        title="Vista rápida"
                    >
                        <Eye size={20} />
                    </button>
                </div>
            </div>

            {/* Card Content */}
            <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                    <span className={styles.category}>{product.category}</span>
                    {product.color && (
                        <div className={styles.colorIndicator}>
                            <span className={styles.colorDot}></span>
                        </div>
                    )}
                </div>

                <h3 className={styles.productName}>{product.name}</h3>

                {product.color && (
                    <p className={styles.colorText}>{product.color}</p>
                )}

                <div className={styles.cardFooter}>
                    <div className={styles.priceSection}>
                        <span className={styles.priceLabel}>Precio</span>
                        <span className={styles.price}>{formatCurrency(product.price)}</span>
                    </div>

                    <button
                        className={`${styles.addButton} ${isAdding ? styles.adding : ''}`}
                        onClick={handleAddToCart}
                        disabled={isAdding}
                    >
                        {isAdding ? (
                            <Check size={18} strokeWidth={3} />
                        ) : (
                            <>
                                <ShoppingCart size={18} />
                                <span>Agregar</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
