import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { ACCOMMODATIONS } from '../data/hotelData';
import { addDaysIso, MAX_GUESTS_PER_ROOM, toIsoDate } from '../utils/bookingLogic';
import { scrollToElement } from '../utils/motion';

/**
 * The parts of a booking a guest can pick anywhere on the page (hero date bar,
 * room cards, experiences) before they reach the booking form.
 */
export interface BookingDraft {
  checkIn: string;
  checkOut: string;
  guests: number;
  /** '' until the guest chooses a room */
  roomId: string;
  experienceIds: string[];
}

interface BookingContextValue {
  draft: BookingDraft;
  today: string;
  setCheckIn: (value: string) => void;
  setCheckOut: (value: string) => void;
  setGuests: (value: number) => void;
  selectRoom: (roomId: string) => void;
  toggleExperience: (experienceId: string) => void;
  /** Scrolls to the booking form and moves keyboard focus to it. */
  goToBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

function initialDraft(): BookingDraft {
  const today = new Date();
  const checkIn = toIsoDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14));
  return {
    checkIn,
    checkOut: addDaysIso(checkIn, 3),
    guests: 2,
    roomId: '',
    experienceIds: [],
  };
}

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [draft, setDraft] = useState<BookingDraft>(initialDraft);
  const today = useMemo(() => toIsoDate(new Date()), []);

  const setCheckIn = useCallback((value: string) => {
    setDraft((prev) => {
      const next = { ...prev, checkIn: value };
      // Keep check-out after check-in so the guest never lands on a zero-night stay.
      if (value && (!prev.checkOut || prev.checkOut <= value)) {
        next.checkOut = addDaysIso(value, 1);
      }
      return next;
    });
  }, []);

  const setCheckOut = useCallback((value: string) => {
    setDraft((prev) => ({ ...prev, checkOut: value }));
  }, []);

  const setGuests = useCallback((value: number) => {
    const clamped = Math.max(1, Math.min(MAX_GUESTS_PER_ROOM, Math.round(value) || 1));
    setDraft((prev) => ({ ...prev, guests: clamped }));
  }, []);

  const selectRoom = useCallback((roomId: string) => {
    if (!ACCOMMODATIONS.some((r) => r.id === roomId)) return;
    setDraft((prev) => ({ ...prev, roomId }));
  }, []);

  const toggleExperience = useCallback((experienceId: string) => {
    setDraft((prev) => ({
      ...prev,
      experienceIds: prev.experienceIds.includes(experienceId)
        ? prev.experienceIds.filter((id) => id !== experienceId)
        : [...prev.experienceIds, experienceId],
    }));
  }, []);

  const goToBooking = useCallback(() => {
    const section = document.getElementById('reservation');
    if (!section) return;
    scrollToElement(section);
    const heading = document.getElementById('reservation-heading');
    heading?.focus({ preventScroll: true });
  }, []);

  const value = useMemo(
    () => ({
      draft,
      today,
      setCheckIn,
      setCheckOut,
      setGuests,
      selectRoom,
      toggleExperience,
      goToBooking,
    }),
    [draft, today, setCheckIn, setCheckOut, setGuests, selectRoom, toggleExperience, goToBooking]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used inside <BookingProvider>');
  }
  return ctx;
}
