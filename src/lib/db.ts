// Room types with availability and pricing
export interface Room {
    id: string;
    type: string;
    typeUz: string;
    typeRu: string;
    typeEn: string;
    capacity: number;
    price: number;
    amenities: string[];
    image: string;
    available: number;
}

export interface Booking {
    id: string;
    roomId: string;
    guestName: string;
    phone: string;
    email?: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    notes?: string;
    status: 'pending' | 'confirmed' | 'cancelled';
    createdAt: string;
    totalPrice: number;
}

export interface TaxiOrder {
    id: string;
    type: 'airport' | 'city' | 'custom';
    pickupLocation: string;
    dropoffLocation: string;
    guestName: string;
    phone: string;
    date: string;
    time: string;
    passengers: number;
    notes?: string;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    price: number;
    createdAt: string;
}

// Database simulation using localStorage keys
const ROOMS_KEY = 'orzu_rooms';
const BOOKINGS_KEY = 'orzu_bookings';
const TAXI_KEY = 'orzu_taxi';

// Default rooms data
const defaultRooms: Room[] = [
    {
        id: 'single',
        type: 'Single Room',
        typeUz: 'Bir kishilik xona',
        typeRu: 'Одноместный номер',
        typeEn: 'Single Room',
        capacity: 1,
        price: 350000,
        amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar'],
        image: '/double-room.png',
        available: 10
    },
    {
        id: 'double',
        type: 'Double Room',
        typeUz: 'Ikki kishilik xona',
        typeRu: 'Двухместный номер',
        typeEn: 'Double Room',
        capacity: 2,
        price: 450000,
        amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar', 'Safe'],
        image: '/double-room.png',
        available: 15
    },
    {
        id: 'triple',
        type: 'Triple Room',
        typeUz: 'Uch kishilik xona',
        typeRu: 'Трёхместный номер',
        typeEn: 'Triple Room',
        capacity: 3,
        price: 550000,
        amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar', 'Safe', 'Balcony'],
        image: '/double-room.png',
        available: 8
    },
    {
        id: 'family',
        type: 'Family Suite',
        typeUz: 'Oilaviy lyuks',
        typeRu: 'Семейный люкс',
        typeEn: 'Family Suite',
        capacity: 4,
        price: 700000,
        amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar', 'Safe', 'Balcony', 'Living Room'],
        image: '/double-room.png',
        available: 5
    }
];

// Taxi prices
export const taxiPrices = {
    airport: 150000, // Airport transfer
    city: 50000, // City ride base price
    perKm: 5000 // Per km for custom
};

// Initialize rooms if not exists
export function initializeRooms(): Room[] {
    if (typeof window === 'undefined') return defaultRooms;

    const stored = localStorage.getItem(ROOMS_KEY);
    if (!stored) {
        localStorage.setItem(ROOMS_KEY, JSON.stringify(defaultRooms));
        return defaultRooms;
    }
    return JSON.parse(stored);
}

// Get all rooms
export function getRooms(): Room[] {
    if (typeof window === 'undefined') return defaultRooms;
    return initializeRooms();
}

// Get room by ID
export function getRoomById(id: string): Room | undefined {
    return getRooms().find(room => room.id === id);
}

// Check availability for dates
export function checkAvailability(roomId: string, checkIn: string, checkOut: string): number {
    const room = getRoomById(roomId);
    if (!room) return 0;

    const bookings = getBookings().filter(b =>
        b.roomId === roomId &&
        b.status !== 'cancelled' &&
        ((b.checkIn <= checkOut && b.checkOut >= checkIn))
    );

    return Math.max(0, room.available - bookings.length);
}

// Bookings
export function getBookings(): Booking[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(BOOKINGS_KEY);
    return stored ? JSON.parse(stored) : [];
}

export function createBooking(booking: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking {
    const bookings = getBookings();
    const newBooking: Booking = {
        ...booking,
        id: `BK${Date.now()}`,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    bookings.push(newBooking);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    return newBooking;
}

export function updateBookingStatus(id: string, status: Booking['status']): Booking | null {
    const bookings = getBookings();
    const index = bookings.findIndex(b => b.id === id);

    if (index === -1) return null;

    bookings[index].status = status;
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    return bookings[index];
}

// Taxi Orders
export function getTaxiOrders(): TaxiOrder[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(TAXI_KEY);
    return stored ? JSON.parse(stored) : [];
}

export function createTaxiOrder(order: Omit<TaxiOrder, 'id' | 'createdAt' | 'status'>): TaxiOrder {
    const orders = getTaxiOrders();
    const newOrder: TaxiOrder = {
        ...order,
        id: `TX${Date.now()}`,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    localStorage.setItem(TAXI_KEY, JSON.stringify(orders));
    return newOrder;
}

export function calculateTaxiPrice(type: 'airport' | 'city' | 'custom', distance?: number): number {
    if (type === 'airport') return taxiPrices.airport;
    if (type === 'city') return taxiPrices.city;
    return taxiPrices.city + (distance || 10) * taxiPrices.perKm;
}

// Calculate booking price
export function calculateBookingPrice(roomId: string, checkIn: string, checkOut: string): number {
    const room = getRoomById(roomId);
    if (!room) return 0;

    const nights = Math.ceil(
        (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
    );

    return room.price * Math.max(1, nights);
}
