import { NextResponse } from 'next/server';
import { createTaxiOrder, getTaxiOrders, calculateTaxiPrice, taxiPrices } from '@/lib/db';

export async function GET() {
    const orders = getTaxiOrders();

    return NextResponse.json({
        orders,
        prices: {
            airport: taxiPrices.airport,
            city: taxiPrices.city,
            perKm: taxiPrices.perKm
        }
    });
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { type, pickupLocation, dropoffLocation, guestName, phone, date, time, passengers, notes, distance } = body;

        // Validation
        if (!type || !pickupLocation || !dropoffLocation || !guestName || !phone || !date || !time) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Calculate price
        const price = calculateTaxiPrice(type, distance);

        // Create order
        const order = createTaxiOrder({
            type,
            pickupLocation,
            dropoffLocation,
            guestName,
            phone,
            date,
            time,
            passengers: passengers || 1,
            notes,
            price
        });

        return NextResponse.json({
            success: true,
            order,
            message: 'Taxi order created successfully'
        });
    } catch {
        return NextResponse.json(
            { error: 'Failed to create taxi order' },
            { status: 500 }
        );
    }
}
