import { NextResponse } from 'next/server';
import { createBooking, getBookings, calculateBookingPrice, getRoomById } from '@/lib/db';

export async function GET() {
    const bookings = getBookings();
    return NextResponse.json(bookings);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { roomId, guestName, phone, email, checkIn, checkOut, guests, notes } = body;

        // Validation
        if (!roomId || !guestName || !phone || !checkIn || !checkOut || !guests) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Check if room exists
        const room = getRoomById(roomId);
        if (!room) {
            return NextResponse.json(
                { error: 'Room not found' },
                { status: 404 }
            );
        }

        // Calculate total price
        const totalPrice = calculateBookingPrice(roomId, checkIn, checkOut);

        // Create booking
        const booking = createBooking({
            roomId,
            guestName,
            phone,
            email,
            checkIn,
            checkOut,
            guests,
            notes,
            totalPrice
        });

        return NextResponse.json({
            success: true,
            booking,
            message: 'Booking created successfully'
        });
    } catch {
        return NextResponse.json(
            { error: 'Failed to create booking' },
            { status: 500 }
        );
    }
}
