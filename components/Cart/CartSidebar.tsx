'use client';

import React from 'react';
import styles from './Cart.module.css';
import { useCart } from '@/context/CartContext';
import CartItem from './CartItem';
import Button from '../common/Button/Button';
import { formatCurrency, generateWhatsAppMessage } from '@/lib/utils';
import { X, ShoppingBag, MessageCircle } from 'lucide-react';

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
    const { cart, total } = useCart();

    const handleWhatsAppCheckout = () => {
        const message = generateWhatsAppMessage(cart, total);
        const whatsappUrl = `https://wa.me/573192435682?text=${message}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div className={styles.backdrop} onClick={onClose}></div>
            )}

            {/* Sidebar */}
            <div className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
                {/* Header */}
                <div className={styles.header}>
                    <h2 className={styles.title}>Tu Selección</h2>
                    <button className={styles.closeButton} onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                {/* Cart Items */}
                <div className={styles.items}>
                    {cart.length === 0 ? (
                        <div className={styles.empty}>
                            <ShoppingBag size={64} strokeWidth={1.5} />
                            <p>Tu carrito está vacío</p>
                            <span>Agrega productos para comenzar</span>
                        </div>
                    ) : (
                        cart.map((item) => <CartItem key={item.id} item={item} />)
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.total}>
                            <span>Subtotal:</span>
                            <span className={styles.totalAmount}>{formatCurrency(total)}</span>
                        </div>

                        <Button
                            variant="primary"
                            size="lg"
                            fullWidth
                            className={styles.checkoutButton}
                            onClick={handleWhatsAppCheckout}
                        >
                            <MessageCircle size={20} fill="currentColor" />
                            Enviar por WhatsApp
                        </Button>

                        <p className={styles.note}>
                            Nos contactaremos para confirmar disponibilidad y coordinar entrega
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}
