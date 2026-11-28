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
  /** Optional local experiences the guest would like the concierge to arrange */
  experienceIds?: string[];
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

/** Largest party any single room can host. */
export const MAX_GUESTS_PER_ROOM = Math.max(...ACCOMMODATIONS.map((r) => r.maxGuests));

/** Formats a Date as a local YYYY-MM-DD string (avoids UTC off-by-one from toISOString). */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Adds whole days to a YYYY-MM-DD string. Returns '' for invalid input. */
export function addDaysIso(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (!iso || Number.isNaN(date.getTime())) return '';
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Human-friendly date, e.g. "Sat 12 Dec 2026". Returns '' for invalid input. */
export function formatStayDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (!iso || Number.isNaN(date.getTime())) return '';
  const weekday = WEEKDAYS[date.getUTCDay()];
  const month = MONTHS[date.getUTCMonth()];
  return `${weekday} ${date.getUTCDate()} ${month} ${date.getUTCFullYear()}`;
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
    'Breakfast every morning at Lotus & Ember',
    'Welcome drink and cold towel when you arrive',
  ];

  if (nights >= 3) {
    complimentaryPerks.push('A free 60-minute Khmer herbal spa treatment (stays of 3+ nights)');
  }
  if (nights >= 5 || room.id === 'royal-riverside-suite') {
    complimentaryPerks.push('A free private sunrise bamboo train trip');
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
 * Pass `options.today` (YYYY-MM-DD) to also reject check-in dates in the past.
 */
export function validateReservationInput(
  input: ReservationInput,
  options: { today?: string } = {}
): ValidationResult {
  const errors: Partial<Record<keyof ReservationInput, string>> = {};

  if (!input.checkIn || !input.checkIn.trim()) {
    errors.checkIn = 'Choose a check-in date.';
  } else if (options.today && input.checkIn < options.today) {
    errors.checkIn = 'Check-in can’t be in the past. Choose today or a later date.';
  }
  if (!input.checkOut || !input.checkOut.trim()) {
    errors.checkOut = 'Choose a check-out date.';
  }
  if (input.checkIn && input.checkOut) {
    const nights = calculateStayNights(input.checkIn, input.checkOut);
    if (nights <= 0) {
      errors.checkOut = 'Check-out must be at least one night after check-in.';
    } else if (nights > 30) {
      errors.checkOut = 'For stays longer than 30 nights, please email or call us.';
    }
  }

  const room = ACCOMMODATIONS.find((r) => r.id === input.roomId);
  if (!room) {
    errors.roomId = 'Choose a room.';
  } else if (input.guests < 1 || input.guests > room.maxGuests) {
    errors.guests = `The ${room.name} sleeps up to ${room.maxGuests}. Choose fewer guests or a bigger room.`;
  }

  if (!input.guestName || input.guestName.trim().length < 2) {
    errors.guestName = 'Enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.guestEmail || !emailRegex.test(input.guestEmail.trim())) {
    errors.guestEmail = 'Enter a valid email address, like name@example.com.';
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
