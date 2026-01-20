'use client';

import React, { useState } from 'react';
import styles from './Products.module.css';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import { products, categories } from '@/lib/products';

import { setupScrollAnimations } from '@/lib/animations';

export default function ProductGrid() {
    const [selectedCategory, setSelectedCategory] = useState('Todas');
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const gridRef = React.useRef<HTMLDivElement>(null);

    const filteredProducts =
        selectedCategory === 'Todas'
            ? products
            : products.filter((p) => p.category === selectedCategory);

    React.useEffect(() => {
        let observer: IntersectionObserver | undefined;
        // Small timeout to ensure DOM is ready and animations don't conflict
        const timer = setTimeout(() => {
            if (gridRef.current) {
                observer = setupScrollAnimations(gridRef.current);
            }
        }, 50);

        return () => {
            if (observer) observer.disconnect();
            clearTimeout(timer);
        };
    }, [filteredProducts]);

    return (
        <section id="products" className={`${styles.products} section`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={`${styles.title} scroll-reveal`}>
                        Catálogo de Productos
                    </h2>
                    <p className={`${styles.subtitle} scroll-reveal`}>
                        Descubre nuestra colección de muebles y accesorios
                    </p>
                </div>

                {/* Category Filters */}
                <div className={styles.filters}>
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={`${styles.filterButton} ${selectedCategory === category ? styles.active : ''
                                }`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className={styles.grid} ref={gridRef}>
                    {filteredProducts.map((product, index) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            index={index}
                            onQuickView={() => setSelectedProduct(product)}
                        />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className={styles.empty}>
                        <p>No hay productos en esta categoría</p>
                    </div>
                )}
            </div>

            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </section>
    );
}
