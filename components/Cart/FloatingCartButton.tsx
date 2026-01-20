'use client';

import React, { useState } from 'react';
import styles from './Cart.module.css';
import { useCart } from '@/context/CartContext';
import CartSidebar from './CartSidebar';

export default function FloatingCartButton() {
    const [isOpen, setIsOpen] = useState(false);
    const { itemCount } = useCart();

    return (
        <>
            <button
                className={styles.floatingButton}
                onClick={() => setIsOpen(true)}
                aria-label="Abrir carrito"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                {itemCount > 0 && (
                    <span className={styles.badge}>{itemCount}</span>
                )}
            </button>

            <CartSidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}
