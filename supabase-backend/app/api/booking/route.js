import { NextResponse } from 'next/server'
import { bookingService } from '../../../services/bookingService'

export const dynamic = 'force-dynamic';

/**
 * POST /api/booking
 * Handles new booking requests
 */
export async function POST(request) {
  try {
    const body = await request.json()
    const { house_id, date } = body

    // Basic validation
    if (!house_id || !date) {
      return NextResponse.json(
        { error: 'Missing required fields: house_id and date' },
        { status: 400 }
      )
    }

    // Call service layer
    const booking = await bookingService.createBooking(house_id, date)

    return NextResponse.json(
      { message: 'Booking created successfully', booking },
      { status: 201 }
    )
  } catch (error) {
    console.error('API Error (Booking):', error.message)

    const status = error.message === 'Authentication required' ? 401 : 500
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status }
    )
  }
}
