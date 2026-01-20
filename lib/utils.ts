// Utility functions for Macno Design

/**
 * Format number as Colombian Peso (COP)
 */
export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

/**
 * Generate WhatsApp message from cart items
 */
export function generateWhatsAppMessage(cartItems: any[], total: number): string {
    const itemsList = cartItems
        .map((item) => {
            const colorInfo = item.color ? ` (${item.color})` : '';
            return `- ${item.name}${colorInfo} x${item.quantity} - ${formatCurrency(item.price * item.quantity)}`;
        })
        .join('\n');

    return encodeURIComponent(
        `¡Hola Macno Design! 👋\n\n` +
        `Estoy interesado en los siguientes productos:\n\n` +
        `${itemsList}\n\n` +
        `*Total: ${formatCurrency(total)} COP*\n\n` +
        `Me gustaría más información sobre:\n` +
        `- Disponibilidad\n` +
        `- Tiempos de entrega\n` +
        `- Opciones de pago\n` +
        `- Asesoría personalizada\n\n` +
        `¡Gracias!`
    );
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return function executedFunction(...args: Parameters<T>) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    return function executedFunction(...args: Parameters<T>) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

/**
 * Scroll to element smoothly
 */
export function scrollToElement(elementId: string, offset: number = 0) {
    const element = document.getElementById(elementId);
    if (element) {
        const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
}

/**
 * Check if element is in viewport
 */
export function isInViewport(element: HTMLElement, offset: number = 0): boolean {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= -offset &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Calculate parallax offset
 */
export function calculateParallax(scrollY: number, speed: number = 0.5): number {
    return scrollY * speed;
}

/**
 * Clamp number between min and max
 */
export function clamp(num: number, min: number, max: number): number {
    return Math.min(Math.max(num, min), max);
}
