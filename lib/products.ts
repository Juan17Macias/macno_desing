// Product data for Macno Design

export interface Product {
    id: string;
    name: string;
    category: 'Salas' | 'Comedores' | 'Recámaras' | 'Oficina' | 'Accesorios';
    price: number;
    images: string[];
    color?: string;
    colors?: string[];
    description: string;
    dimensions?: string;
    materials?: string;
    featured?: boolean;
}

export const products: Product[] = [
    // SALAS
    {
        id: 'sala-001',
        name: 'Sofá Tipo Nube',
        category: 'Salas',
        price: 2500000,
        images: [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
            'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800',
        ],
        color: 'Gris',
        colors: ['Gris', 'Beige', 'Blanco'],
        description: 'Sofá ultra cómodo estilo nube con diseño moderno y elegante. Tapizado en tela premium de alta resistencia.',
        dimensions: '220cm x 95cm x 85cm',
        materials: 'Estructura de madera, espuma de alta densidad, tapizado en tela premium',
        featured: true,
    },
    {
        id: 'sala-002',
        name: 'Poltrona Moderna',
        category: 'Salas',
        price: 850000,
        images: [
            'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
        ],
        color: 'Beige',
        colors: ['Beige', 'Gris Oscuro', 'Verde Salvia'],
        description: 'Poltrona individual con diseño ergonómico y acabados de lujo.',
        dimensions: '85cm x 90cm x 95cm',
        materials: 'Estructura de madera, tapizado en terciopelo',
        featured: true,
    },
    {
        id: 'sala-003',
        name: 'Sala en L Premium',
        category: 'Salas',
        price: 4200000,
        images: [
            'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800',
            'https://images.unsplash.com/photo-1550254478-ead40cc54513?w=800',
        ],
        color: 'Gris Carbón',
        colors: ['Gris Carbón', 'Beige', 'Azul Marino'],
        description: 'Sala seccional en L ideal para espacios amplios. Diseño modular y versátil.',
        dimensions: '300cm x 200cm x 85cm',
        materials: 'Estructura reforzada, espuma premium, tapizado italiano',
    },
    {
        id: 'sala-004',
        name: 'Sofá Cama Multifuncional',
        category: 'Salas',
        price: 1950000,
        images: [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
        ],
        color: 'Gris Claro',
        colors: ['Gris Claro', 'Azul', 'Verde'],
        description: 'Sofá convertible en cama con sistema de apertura fácil.',
        dimensions: '200cm x 90cm x 85cm',
        materials: 'Estructura metálica, colchón incluido',
    },

    // COMEDORES
    {
        id: 'comedor-001',
        name: 'Mesa Comedor 6 Puestos',
        category: 'Comedores',
        price: 1800000,
        images: [
            'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
            'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
        ],
        description: 'Mesa de comedor rectangular en madera maciza con acabado natural.',
        dimensions: '180cm x 90cm x 75cm',
        materials: 'Madera maciza de roble, barniz ecológico',
        featured: true,
    },
    {
        id: 'comedor-002',
        name: 'Comedor 4 Puestos Moderno',
        category: 'Comedores',
        price: 1350000,
        images: [
            'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=800',
        ],
        description: 'Set completo con mesa y 4 sillas tapizadas en diseño minimalista.',
        dimensions: '120cm x 80cm x 75cm',
        materials: 'Madera y metal, sillas tapizadas',
    },
    {
        id: 'comedor-003',
        name: 'Mesa Auxiliar Redonda',
        category: 'Comedores',
        price: 450000,
        images: [
            'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800',
        ],
        description: 'Mesa auxiliar redonda perfecta para espacios pequeños.',
        dimensions: '80cm diámetro x 75cm',
        materials: 'Madera y base metálica',
    },

    // RECÁMARAS
    {
        id: 'recamara-001',
        name: 'Cama King Size Elegante',
        category: 'Recámaras',
        price: 2800000,
        images: [
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
            'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800',
        ],
        color: 'Gris Tapizado',
        colors: ['Gris Tapizado', 'Beige', 'Azul Marino'],
        description: 'Cama king size con cabecera tapizada y diseño contemporáneo.',
        dimensions: '200cm x 200cm x 120cm (cabecera)',
        materials: 'Estructura de madera, cabecera tapizada en lino',
        featured: true,
    },
    {
        id: 'recamara-002',
        name: 'Mesa de Noche Minimalista',
        category: 'Recámaras',
        price: 380000,
        images: [
            'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
        ],
        description: 'Mesa de noche con cajón y diseño limpio.',
        dimensions: '50cm x 40cm x 55cm',
        materials: 'Madera y herrajes metálicos',
    },
    {
        id: 'recamara-003',
        name: 'Cabecera Tapizada Premium',
        category: 'Recámaras',
        price: 950000,
        images: [
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
        ],
        color: 'Beige',
        colors: ['Beige', 'Gris', 'Verde Salvia'],
        description: 'Cabecera tapizada independiente con diseño elegante.',
        dimensions: '160cm x 120cm',
        materials: 'Tapizado en terciopelo, acolchado premium',
    },

    // OFICINA
    {
        id: 'oficina-001',
        name: 'Escritorio Ejecutivo',
        category: 'Oficina',
        price: 1650000,
        images: [
            'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
        ],
        description: 'Escritorio amplio con cajones y acabados de lujo.',
        dimensions: '150cm x 70cm x 75cm',
        materials: 'Madera maciza, herrajes de bronce',
        featured: true,
    },
    {
        id: 'oficina-002',
        name: 'Silla Ergonómica Premium',
        category: 'Oficina',
        price: 780000,
        images: [
            'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800',
        ],
        description: 'Silla de oficina con soporte lumbar y ajustes múltiples.',
        dimensions: '60cm x 60cm x 110-120cm',
        materials: 'Malla transpirable, base metálica',
    },
    {
        id: 'oficina-003',
        name: 'Librero Modular',
        category: 'Oficina',
        price: 1200000,
        images: [
            'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800',
        ],
        description: 'Librero de pared con diseño modular y versátil.',
        dimensions: '180cm x 30cm x 200cm',
        materials: 'Madera y metal',
    },

    // ACCESORIOS
    {
        id: 'accesorio-001',
        name: 'Cojines Decorativos Set x4',
        category: 'Accesorios',
        price: 180000,
        images: [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
        ],
        colors: ['Mix Neutros', 'Mix Terracota', 'Mix Verdes'],
        description: 'Set de 4 cojines decorativos en diferentes texturas.',
        dimensions: '45cm x 45cm cada uno',
        materials: 'Fundas en lino y terciopelo',
    },
    {
        id: 'accesorio-002',
        name: 'Lámpara de Piso Moderna',
        category: 'Accesorios',
        price: 520000,
        images: [
            'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
        ],
        description: 'Lámpara de piso con diseño arquitectónico.',
        dimensions: '150cm altura',
        materials: 'Metal y pantalla de lino',
    },
    {
        id: 'accesorio-003',
        name: 'Tapete Artesanal',
        category: 'Accesorios',
        price: 650000,
        images: [
            'https://images.unsplash.com/photo-1600166898405-da9535204843?w=800',
        ],
        description: 'Tapete tejido a mano con diseño geométrico.',
        dimensions: '200cm x 150cm',
        materials: 'Lana y algodón',
    },
];

export const categories = [
    'Todas',
    'Salas',
    'Comedores',
    'Recámaras',
    'Oficina',
    'Accesorios',
] as const;

export function getProductsByCategory(category: string): Product[] {
    if (category === 'Todas') return products;
    return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
    return products.filter((p) => p.featured);
}

export function getProductById(id: string): Product | undefined {
    return products.find((p) => p.id === id);
}
