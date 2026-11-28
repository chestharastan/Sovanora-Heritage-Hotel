import React from 'react';
import { Search } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { addDaysIso, calculateStayNights } from '../utils/bookingLogic';
import { GuestStepper } from './GuestStepper';

/** Dates + guests bar in the hero. Values are shared with the booking form below. */
export const QuickBookBar: React.FC = () => {
  const { draft, today, setCheckIn, setCheckOut, setGuests, goToBooking } = useBooking();
  const nights = calculateStayNights(draft.checkIn, draft.checkOut);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToBooking();
  };

  const labelClass = 'block text-sm text-teak/75 mb-1';
  const inputClass =
    'w-full bg-transparent text-base sm:text-lg font-medium text-teak focus:outline-none tabular-nums';

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Check availability"
      className="w-full max-w-4xl rounded-3xl bg-paper text-teak shadow-[0_20px_60px_rgba(10,20,16,0.35)] p-2"
    >
      <div className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto] items-stretch">
        <div className="px-4 py-3 rounded-2xl focus-within:bg-celadon/70 transition-colors">
          <label htmlFor="hero-checkin" className={labelClass}>
            Check-in
          </label>
          <input
            id="hero-checkin"
            type="date"
            min={today}
            value={draft.checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="px-4 py-3 rounded-2xl focus-within:bg-celadon/70 transition-colors border-l border-teak/10">
          <label htmlFor="hero-checkout" className={labelClass}>
            Check-out
            {nights > 0 && (
              <span className="text-teak/60"> ({nights} {nights === 1 ? 'night' : 'nights'})</span>
            )}
          </label>
          <input
            id="hero-checkout"
            type="date"
            min={draft.checkIn ? addDaysIso(draft.checkIn, 1) : today}
            value={draft.checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="col-span-2 lg:col-span-1 px-4 py-3 border-t lg:border-t-0 lg:border-l border-teak/10 flex lg:block items-center justify-between">
          <span id="hero-guests-label" className={`${labelClass} lg:mb-1 mb-0`}>
            Guests
          </span>
          <GuestStepper id="hero-guests" value={draft.guests} onChange={setGuests} compact />
        </div>

        <div className="col-span-2 lg:col-span-1 p-1.5 flex">
          <button type="submit" className="btn-primary w-full lg:w-auto lg:px-7 text-base">
            <Search className="w-4 h-4" aria-hidden="true" />
            Check availability
          </button>
        </div>
      </div>
    </form>
  );
};
