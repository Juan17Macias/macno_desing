import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-playfair',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Macno Design | Diseño de Interiores Premium en Bogotá',
    description: 'Transforma tu espacio con elegancia y propósito. Diseño interior moderno, refacción de muebles y fabricación de mobiliario de alta calidad. +10 años de experiencia en Bogotá, Colombia.',
    keywords: 'diseño de interiores, muebles, Bogotá, Colombia, refacción, mobiliario, decoración',
    authors: [{ name: 'Macno Design' }],
    openGraph: {
        title: 'Macno Design | Diseño de Interiores Premium',
        description: 'Transforma tu espacio con elegancia y propósito',
        type: 'website',
        locale: 'es_CO',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
            <body>
                <CartProvider>
                    {children}
                </CartProvider>
            </body>
        </html>
    );
}
