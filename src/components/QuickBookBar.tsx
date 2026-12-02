import React, { useRef } from 'react';
import { useBooking } from '../context/BookingContext';
import { addDaysIso, calculateStayNights, formatStayDate } from '../utils/bookingLogic';
import { GuestStepper } from './GuestStepper';

/** "Wed 16 Dec" — the year adds nothing for a stay a few weeks out. */
const shortDate = (iso: string) => formatStayDate(iso).replace(/ \d{4}$/, '') || 'Choose';

interface DateFieldProps {
  id: string;
  label: React.ReactNode;
  value: string;
  min: string;
  onChange: (value: string) => void;
}

/**
 * The date reads as type ("Wed 16 Dec"); the real date input sits over it, invisible,
 * so a tap or click opens the device's own date picker and keyboards still work.
 */
const DateField: React.FC<DateFieldProps> = ({ id, label, value, min, onChange }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  return (
    <div className="relative border-b border-paper/30 pb-2.5 transition-colors focus-within:border-silk hover:border-paper/70">
      <label htmlFor={id} className="block text-sm text-paper/70">
        {label}
      </label>
      <span aria-hidden="true" className="mt-1.5 block font-display text-[1.75rem] leading-none text-paper">
        {shortDate(value)}
      </span>
      <input
        ref={inputRef}
        id={id}
        type="date"
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onClick={() => {
          try {
            inputRef.current?.showPicker?.();
          } catch {
            /* the browser opens its own picker */
          }
        }}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
    </div>
  );
};

/** The booking strip at the foot of the hero. Values are shared with the booking form below. */
export const QuickBookBar: React.FC = () => {
  const { draft, today, setCheckIn, setCheckOut, setGuests, goToBooking } = useBooking();
  const nights = calculateStayNights(draft.checkIn, draft.checkOut);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToBooking();
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Check availability"
      className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto] gap-x-6 lg:gap-x-10 gap-y-5 items-end text-paper"
    >
      <DateField id="hero-checkin" label="Check-in" value={draft.checkIn} min={today} onChange={setCheckIn} />
      <DateField
        id="hero-checkout"
        label={
          <>
            Check-out
            {nights > 0 && (
              <span className="text-paper/55">
                {' '}
                ({nights} {nights === 1 ? 'night' : 'nights'})
              </span>
            )}
          </>
        }
        value={draft.checkOut}
        min={draft.checkIn ? addDaysIso(draft.checkIn, 1) : today}
        onChange={setCheckOut}
      />
      <div className="col-span-2 sm:col-span-1 pb-1">
        <span id="hero-guests-label" className="block text-sm text-paper/70 mb-2">
          Guests
        </span>
        <GuestStepper id="hero-guests" value={draft.guests} onChange={setGuests} tone="light" />
      </div>
      <button type="submit" className="btn-primary col-span-2 sm:col-span-1 h-14 px-8 text-base self-end">
        Check availability
      </button>
    </form>
  );
};
