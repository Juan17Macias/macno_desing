'use client';

import React from 'react';
import styles from './Cart.module.css';
import { CartItem as CartItemType } from '@/context/CartContext';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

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
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
