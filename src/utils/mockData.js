export const USERS = {
    CLIENT: {
        id: '1',
        name: 'Carlos López',
        email: 'cliente@demo.com',
        role: 'client',
        phone: '+52 55 1234 5678',
        avatar: '👤'
    },
    BARBER: {
        id: '2',
        name: 'Juan Pérez',
        email: 'barbero@demo.com',
        role: 'barber',
        phone: '+52 55 8765 4321',
        avatar: '✂️'
    },
    ADMIN: {
        id: '3',
        name: 'Administrador',
        email: 'admin@demo.com',
        role: 'admin',
        phone: '+52 55 9999 8888',
        avatar: '👑'
    }
}

export const BARBERS = [{
        id: '1',
        name: 'Juan Pérez',
        specialty: 'Cortes Clásicos',
        rating: 4.8,
        price: 200,
        avatar: '👨‍🦰',
        bio: 'Más de 10 años de experiencia en cortes tradicionales',
        services: ['Corte Clásico', 'Afeitado', 'Corte + Barba'],
        available: true
    },
    {
        id: '2',
        name: 'Carlos Rodríguez',
        specialty: 'Estilos Modernos',
        rating: 4.9,
        price: 250,
        avatar: '🧔',
        bio: 'Especialista en estilos modernos y tendencias actuales',
        services: ['Corte Moderno', 'Diseño de Barba', 'Fade'],
        available: true
    },
    {
        id: '3',
        name: 'Miguel Torres',
        specialty: 'Barbas y Detalles',
        rating: 4.7,
        price: 180,
        avatar: '👴',
        bio: 'Maestro en el arte del afeitado con navaja',
        services: ['Afeitado con Navaja', 'Arreglo de Barba', 'Hidratación'],
        available: true
    }
]

export const SERVICES = [{
        id: '1',
        name: 'Corte Clásico',
        duration: 30,
        price: 200,
        description: 'Corte tradicional de cabello con tijera y máquina',
        icon: '✂️'
    },
    {
        id: '2',
        name: 'Afeitado con Navaja',
        duration: 20,
        price: 150,
        description: 'Afeitado profesional con navaja y productos premium',
        icon: '🪒'
    },
    {
        id: '3',
        name: 'Corte + Barba',
        duration: 45,
        price: 300,
        description: 'Corte completo con arreglo y perfilado de barba',
        icon: '🧔'
    },
    {
        id: '4',
        name: 'Arreglo de Barba',
        duration: 25,
        price: 120,
        description: 'Perfilado, hidratación y cuidado completo de barba',
        icon: '💈'
    },
    {
        id: '5',
        name: 'Corte Moderno',
        duration: 35,
        price: 250,
        description: 'Corte con técnicas modernas y diseño personalizado',
        icon: '🌟'
    },
    {
        id: '6',
        name: 'Tinte de Cabello',
        duration: 60,
        price: 400,
        description: 'Tinte profesional con productos de alta calidad',
        icon: '🎨'
    }
]

export const APPOINTMENTS = [{
        id: '1',
        clientName: 'Carlos López',
        barberName: 'Juan Pérez',
        service: 'Corte Clásico',
        date: '2024-12-15',
        time: '10:00',
        duration: 30,
        price: 200,
        status: 'confirmed',
        payment: 'paid'
    },
    {
        id: '2',
        clientName: 'Ana García',
        barberName: 'Carlos Rodríguez',
        service: 'Corte Moderno',
        date: '2024-12-15',
        time: '11:30',
        duration: 30,
        price: 250,
        status: 'pending',
        payment: 'pending'
    },
    {
        id: '3',
        clientName: 'Luis Martínez',
        barberName: 'Miguel Torres',
        service: 'Afeitado con Navaja',
        date: '2024-12-15',
        time: '14:00',
        duration: 20,
        price: 150,
        status: 'completed',
        payment: 'paid'
    },
    {
        id: '4',
        clientName: 'María Rodríguez',
        barberName: 'Juan Pérez',
        service: 'Corte + Barba',
        date: '2024-12-16',
        time: '15:30',
        duration: 45,
        price: 300,
        status: 'confirmed',
        payment: 'paid'
    },
    {
        id: '5',
        clientName: 'Pedro Sánchez',
        barberName: 'Carlos Rodríguez',
        service: 'Arreglo de Barba',
        date: '2024-12-16',
        time: '16:00',
        duration: 25,
        price: 120,
        status: 'cancelled',
        payment: 'refunded'
    }
]

export const TIME_SLOTS = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
    '18:00', '18:30'
]