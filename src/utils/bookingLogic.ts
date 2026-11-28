import { ACCOMMODATIONS, HOTEL_LOCATIONS_3D, AccommodationRoom, HotelLocation3D } from '../data/hotelData';

export interface ReservationInput {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
  guestName: string;
  guestEmail: string;
  guestPhone?: string;
  specialRequests?: string;
}

export interface PriceEstimate {
  room: AccommodationRoom;
  nights: number;
  nightlyRate: number;
  roomSubtotal: number;
  serviceAndConservationFee: number;
  complimentaryPerks: string[];
  totalEstimate: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ReservationInput, string>>;
}

export interface ConfirmedReservation {
  referenceCode: string;
  createdAtIso: string;
  input: ReservationInput;
  estimate: PriceEstimate;
}

/**
 * Calculates the number of nights between two YYYY-MM-DD date strings.
 * Returns at least 0 if dates are invalid or checkOut <= checkIn.
 */
export function calculateStayNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 0;
}

/**
 * Calculates transparent estimated stay pricing for a given room and date range.
 */
export function calculateReservationEstimate(
  roomId: string,
  checkIn: string,
  checkOut: string
): PriceEstimate {
  const room = ACCOMMODATIONS.find((r) => r.id === roomId) ?? ACCOMMODATIONS[0];
  const rawNights = calculateStayNights(checkIn, checkOut);
  const nights = rawNights > 0 ? rawNights : 1;
  const nightlyRate = room.pricePerNight;
  const roomSubtotal = nightlyRate * nights;
  // 10% heritage conservation & service charge
  const serviceAndConservationFee = Math.round(roomSubtotal * 0.1);
  const totalEstimate = roomSubtotal + serviceAndConservationFee;

  const complimentaryPerks: string[] = [
    'Daily à la carte Khmer & Artisanal Breakfast at Lotus & Ember',
    'Welcome lemongrass infusion & cold silk towel ceremony',
  ];

  if (nights >= 3) {
    complimentaryPerks.push('Complimentary 60-minute Khmer Herbal Compress Spa Ritual');
  }
  if (nights >= 5 || room.id === 'royal-riverside-suite') {
    complimentaryPerks.push('Private Historian-Guided Sunrise Bamboo Train Expedition');
  }

  return {
    room,
    nights,
    nightlyRate,
    roomSubtotal,
    serviceAndConservationFee,
    complimentaryPerks,
    totalEstimate,
  };
}

/**
 * Validates reservation inputs without silently substituting fallback values when invalid.
 */
export function validateReservationInput(input: ReservationInput): ValidationResult {
  const errors: Partial<Record<keyof ReservationInput, string>> = {};

  if (!input.checkIn || !input.checkIn.trim()) {
    errors.checkIn = 'Please select a check-in date.';
  }
  if (!input.checkOut || !input.checkOut.trim()) {
    errors.checkOut = 'Please select a check-out date.';
  }
  if (input.checkIn && input.checkOut) {
    const nights = calculateStayNights(input.checkIn, input.checkOut);
    if (nights <= 0) {
      errors.checkOut = 'Check-out date must be at least one night after check-in.';
    } else if (nights > 30) {
      errors.checkOut = 'For stays longer than 30 nights, please contact our residence concierge.';
    }
  }

  const room = ACCOMMODATIONS.find((r) => r.id === input.roomId);
  if (!room) {
    errors.roomId = 'Please select a valid accommodation.';
  } else if (input.guests < 1 || input.guests > room.maxGuests) {
    errors.guests = `${room.name} accommodates between 1 and ${room.maxGuests} guests.`;
  }

  if (!input.guestName || input.guestName.trim().length < 2) {
    errors.guestName = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.guestEmail || !emailRegex.test(input.guestEmail.trim())) {
    errors.guestEmail = 'Please enter a valid email address for your confirmation.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Generates a deterministic demonstration reservation reference code.
 */
export function generateConfirmationCode(input: ReservationInput): string {
  const cleanName = input.guestName.trim().toUpperCase().replace(/[^A-Z]/g, '');
  const prefix = (cleanName.slice(0, 2) || 'SV').padEnd(2, 'X');
  const dateHash = input.checkIn.replace(/-/g, '').slice(-4) || '1124';
  const roomNum = ACCOMMODATIONS.find((r) => r.id === input.roomId)?.number || '01';
  return `SVN-${dateHash}-${roomNum}${prefix}`;
}

/**
 * Finds a 3D hotel location by its ID or two-digit number ('01'..'05').
 */
export function getHotelLocation3D(idOrNumber: string): HotelLocation3D | undefined {
  return HOTEL_LOCATIONS_3D.find(
    (loc) => loc.id === idOrNumber || loc.number === idOrNumber
  );
}
