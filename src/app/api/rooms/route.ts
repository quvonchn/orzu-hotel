import { NextResponse } from 'next/server';
import { getRooms, checkAvailability } from '@/lib/db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');

    const rooms = getRooms();

    // If dates provided, add availability info
    if (checkIn && checkOut) {
        const roomsWithAvailability = rooms.map(room => ({
            ...room,
            availableCount: checkAvailability(room.id, checkIn, checkOut)
        }));
        return NextResponse.json(roomsWithAvailability);
    }

    return NextResponse.json(rooms);
}
