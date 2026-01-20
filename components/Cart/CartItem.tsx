'use client';

import React from 'react';
import styles from './Cart.module.css';
import { CartItem as CartItemType } from '@/context/CartContext';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';

interface CartItemProps {
    item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeFromCart } = useCart();

    const handleIncrease = () => {
        updateQuantity(item.id, item.quantity + 1);
    };

    const handleDecrease = () => {
        if (item.quantity > 1) {
            updateQuantity(item.id, item.quantity - 1);
        }
    };

    const handleRemove = () => {
        if (confirm(`¿Eliminar "${item.name}" del carrito?`)) {
            removeFromCart(item.id);
        }
    };

    return (
        <div className={styles.cartItem}>
            <div className={styles.itemImage}>
                <img src={item.image} alt={item.name} />
            </div>

            <div className={styles.itemDetails}>
                <h4 className={styles.itemName}>{item.name}</h4>
                <div className={styles.itemMeta}>
                    {item.color && <span>{item.color}</span>}
                    <span>•</span>
                    <span>{item.category}</span>
                </div>
                <div className={styles.itemPrice}>{formatCurrency(item.price)}</div>

                <div className={styles.itemActions}>
                    <div className={styles.quantity}>
                        <button
                            className={styles.quantityButton}
                            onClick={handleDecrease}
                            disabled={item.quantity <= 1}
                        >
                            −
                        </button>
                        <span className={styles.quantityValue}>{item.quantity}</span>
                        <button className={styles.quantityButton} onClick={handleIncrease}>
                            +
                        </button>
                    </div>

                    <button className={styles.removeButton} onClick={handleRemove}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
