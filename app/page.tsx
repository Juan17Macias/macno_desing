'use client';

import { useEffect } from 'react';
import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Services from '@/components/Services/Services';
import ProductGrid from '@/components/Products/ProductGrid';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';
import FloatingCartButton from '@/components/Cart/FloatingCartButton';
import { setupScrollAnimations } from '@/lib/animations';

export default function Home() {
    useEffect(() => {
        // Setup scroll animations
        const observer = setupScrollAnimations();

        return () => {
            if (observer) observer.disconnect();
        };
    }, []);

    return (
        <main>
            <Hero />
            <About />
            <Services />
            <ProductGrid />
            <Contact />
            <Footer />
            <FloatingCartButton />
        </main>
    );
}
