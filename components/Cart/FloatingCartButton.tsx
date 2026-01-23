'use client';

import React, { useState } from 'react';
import styles from './Cart.module.css';
import { useCart } from '@/context/CartContext';
import CartSidebar from './CartSidebar';
import { ShoppingBag } from 'lucide-react';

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
                <ShoppingBag size={24} />
                {itemCount > 0 && (
                    <span className={styles.badge}>{itemCount}</span>
                )}
            </button>

            <CartSidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}
