import React, { useEffect, useState } from 'react';
import { ACCOMMODATIONS } from '../data/hotelData';
import { useBooking } from '../context/BookingContext';
import { calculateStayNights } from '../utils/bookingLogic';

const LOWEST_PRICE = Math.min(...ACCOMMODATIONS.map((r) => r.pricePerNight));

/**
 * Phones only: keeps "Book now" within thumb reach once the hero booking bar has
 * scrolled away. Hidden while the booking form itself is on screen.
 */
export const MobileBookingBar: React.FC = () => {
  const { draft, goToBooking } = useBooking();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('hero-section');
      const booking = document.getElementById('reservation');
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 80 : window.scrollY > 600;
      let bookingOnScreen = false;
      if (booking) {
        const rect = booking.getBoundingClientRect();
        bookingOnScreen = rect.top < window.innerHeight && rect.bottom > 0;
      }
      setVisible(pastHero && !bookingOnScreen);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const room = ACCOMMODATIONS.find((r) => r.id === draft.roomId);
  const nights = calculateStayNights(draft.checkIn, draft.checkOut);

  return (
    <div
      className={`sm:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-[calc(100%+3rem)]'
      }`}
      inert={!visible}
    >
      <div className="bg-paper border-t border-teak/10 shadow-[0_-8px_30px_rgba(10,20,16,0.12)] px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-medium truncate">
            {room ? room.name : `Rooms from $${LOWEST_PRICE} a night`}
          </p>
          <p className="text-sm text-teak/70">
            {room && nights > 0
              ? `${nights} ${nights === 1 ? 'night' : 'nights'}, ${draft.guests} ${draft.guests === 1 ? 'guest' : 'guests'}`
              : 'Breakfast included'}
          </p>
        </div>
        <button type="button" onClick={goToBooking} className="btn-primary shrink-0">
          Book now
        </button>
      </div>
    </div>
  );
};
