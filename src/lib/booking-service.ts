/**
 * LeadForge AI - Booking Integration Service
 * Supports Cal.com (open-source Calendly alternative)
 */

export interface BookingRequest {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  industry?: string;
  message?: string;
  preferredTime?: string;
  timezone?: string;
}

export interface BookingResponse {
  success: boolean;
  bookingUrl?: string;
  bookingId?: string;
  scheduledTime?: string;
  error?: string;
}

// Cal.com API integration
// Note: In production, use environment variables for API keys
const CAL_COM_API_KEY = process.env.CAL_COM_API_KEY || '';
const CAL_COM_BASE_URL = process.env.CAL_COM_BASE_URL || 'https://api.cal.com/v1';

export async function createBooking(request: BookingRequest): Promise<BookingResponse> {
  try {
    // If Cal.com is configured, use their API
    if (CAL_COM_API_KEY) {
      return await createCalComBooking(request);
    }
    
    // Otherwise, return a mock booking URL for demo purposes
    // In production, replace this with actual calendar integration
    return createMockBooking(request);
  } catch (error) {
    console.error('Booking creation failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create booking',
    };
  }
}

// Cal.com booking via their API
async function createCalComBooking(request: BookingRequest): Promise<BookingResponse> {
  const { name, email, phone, company, message } = request;
  
  // Step 1: Create a booking via Cal.com API
  // Note: This is a simplified version - in production you'd first check available slots
  const response = await fetch(`${CAL_COM_BASE_URL}/bookings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apiKey: CAL_COM_API_KEY,
    },
    body: JSON.stringify({
      eventTypeSlug: 'leadforge-demo', // Your demo event type slug
      start: request.preferredTime || getNextAvailableSlot(),
      name,
      email,
      phone,
      notes: JSON.stringify({ company, industry: request.industry, message }),
      timeZone: request.timezone || 'America/New_York',
    }),
  });
  
  if (!response.ok) {
    throw new Error(`Cal.com API error: ${response.status}`);
  }
  
  const booking = await response.json();
  
  return {
    success: true,
    bookingUrl: booking.confirmationPageUrl || `https://cal.com/bookings/${booking.id}`,
    bookingId: booking.id,
    scheduledTime: booking.start,
  };
}

// Mock booking for development/demo
function createMockBooking(request: BookingRequest): BookingResponse {
  // Generate a unique booking reference
  const bookingId = `LF-${Date.now().toString(36).toUpperCase()}`;
  const scheduledTime = request.preferredTime || getNextAvailableSlot();
  
  return {
    success: true,
    bookingUrl: `https://cal.com/demo/leadforge?bookingId=${bookingId}`,
    bookingId,
    scheduledTime,
  };
}

// Get next available 30-minute slot (for demo purposes)
function getNextAvailableSlot(): string {
  const now = new Date();
  const slot = new Date(now);
  slot.setMinutes(slot.getMinutes() + 30);
  slot.setSeconds(0);
  slot.setMilliseconds(0);
  return slot.toISOString();
}

// Alternative: Use Calendly if preferred
export async function createCalendlyBooking(request: BookingRequest): Promise<BookingResponse> {
  const CALENDLY_API_KEY = process.env.CALENDLY_API_KEY || '';
  const CALENDLY_EVENT_TYPE_SLUG = process.env.CALENDLY_EVENT_TYPE_SLUG || 'leadforge-demo';
  
  if (!CALENDLY_API_KEY) {
    return createMockBooking(request);
  }
  
  try {
    const response = await fetch('https://api.calendly.com/scheduling_links', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${CALENDLY_API_KEY}`,
      },
      body: JSON.stringify({
        event_type: `https://api.calendly.com/event_types/${CALENDLY_EVENT_TYPE_SLUG}`,
        max_event_count: 1,
      }),
    });
    
    const data = await response.json();
    
    return {
      success: true,
      bookingUrl: data.resource?.booking_url || data.scheduling_url,
      bookingId: data.resource?.uuid,
      scheduledTime: request.preferredTime || getNextAvailableSlot(),
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Calendly booking failed',
    };
  }
}

// Generate booking confirmation email content
export function generateBookingConfirmationEmail(request: BookingRequest, response: BookingResponse): {
  subject: string;
  body: string;
} {
  return {
    subject: 'Your LeadForge AI Demo is Confirmed! 📅',
    body: `
Hi ${request.name},

Your demo has been scheduled! 🎉

📅 Date: ${response.scheduledTime ? new Date(response.scheduledTime).toLocaleString() : 'To be confirmed'}
🔗 Join Link: ${response.bookingUrl}

Before we chat, here are a few things you might want to think about:
- What's your biggest challenge with lead generation right now?
- How many team members would use this system?
- Any specific features you're most interested in?

Also, feel free to check out our case studies at https://leadforge.ai/case-studies

See you soon!

Best,
The LeadForge AI Team

P.S. Can't make it? Reply to reschedule - no pressure!
    `.trim(),
  };
}

// Check booking availability (for UI integration)
export interface TimeSlot {
  time: string;
  available: boolean;
}

export async function getAvailableSlots(date: string, timezone: string = 'America/New_York'): Promise<TimeSlot[]> {
  // In production, query actual calendar for availability
  // For now, return mock slots
  const slots: TimeSlot[] = [];
  const baseDate = new Date(date);
  
  for (let hour = 9; hour <= 17; hour++) {
    for (const minute of [0, 30]) {
      const slotTime = new Date(baseDate);
      slotTime.setHours(hour, minute, 0, 0);
      
      // Mock availability - in production, check against actual calendar
      slots.push({
        time: slotTime.toISOString(),
        available: Math.random() > 0.3, // 70% available for demo
      });
    }
  }
  
  return slots;
}