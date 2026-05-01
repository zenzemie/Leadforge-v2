/**
 * LeadForge AI - Booking API Endpoint
 * POST /api/booking - Schedule demo booking
 */

import { NextRequest, NextResponse } from 'next/server';
import { createBooking, createCalendlyBooking, generateBookingConfirmationEmail } from '@/lib/booking-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, company, industry, message, preferredTime, timezone } = body;
    
    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required', success: false },
        { status: 400 }
      );
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format', success: false },
        { status: 400 }
      );
    }
    
    // Create the booking
    const bookingRequest = { name, email, phone, company, industry, message, preferredTime, timezone };
    
    // Use Cal.com as primary, fall back to Calendly
    let bookingResponse = await createBooking(bookingRequest);
    if (!bookingResponse.success) {
      bookingResponse = await createCalendlyBooking(bookingRequest);
    }
    
    if (!bookingResponse.success) {
      return NextResponse.json({
        success: false,
        error: bookingResponse.error || 'Failed to create booking',
      }, { status: 500 });
    }
    
    // Generate confirmation email content
    const emailContent = generateBookingConfirmationEmail(bookingRequest, bookingResponse);
    
    // In production: Send email via SendGrid/Postmark
    console.log('Booking confirmation email:', emailContent);
    
    return NextResponse.json({
      success: true,
      bookingId: bookingResponse.bookingId,
      bookingUrl: bookingResponse.bookingUrl,
      scheduledTime: bookingResponse.scheduledTime,
      emailSubject: emailContent.subject,
      message: 'Demo scheduled successfully! Check your email for confirmation.',
    });
    
  } catch (error) {
    console.error('Booking API error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: error instanceof Error ? error.message : 'Failed to schedule demo',
      },
      { status: 500 }
    );
  }
}

// GET endpoint to check available slots
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');
  const timezone = searchParams.get('timezone') || 'America/New_York';
  
  if (!date) {
    return NextResponse.json(
      { error: 'Date is required (YYYY-MM-DD format)' },
      { status: 400 }
    );
  }
  
  const { getAvailableSlots } = await import('@/lib/booking-service');
  const slots = await getAvailableSlots(date, timezone);
  
  return NextResponse.json({
    date,
    timezone,
    slots: slots.filter(s => s.available),
  });
}