import React, { useEffect, useRef, useState } from 'react';
import { BedDouble, Check, Maximize, Trees, Users, X } from 'lucide-react';
import { ACCOMMODATIONS, AccommodationRoom } from '../data/hotelData';
import { useBooking } from '../context/BookingContext';
import { setScrollLocked } from '../utils/motion';
import { ImageReveal, Reveal, SplitText } from './Reveal';

const RoomFacts: React.FC<{ room: AccommodationRoom }> = ({ room }) => (
  <ul className="space-y-2 text-[0.95rem] text-teak/80">
    <li className="flex items-center gap-2.5">
      <Users className="w-4 h-4 text-jade shrink-0" aria-hidden="true" />
      Sleeps up to {room.maxGuests}
    </li>
    <li className="flex items-center gap-2.5">
      <BedDouble className="w-4 h-4 text-jade shrink-0" aria-hidden="true" />
      {room.bedConfig}
    </li>
    <li className="flex items-center gap-2.5">
      <Maximize className="w-4 h-4 text-jade shrink-0" aria-hidden="true" />
      {room.sizeSqm} m²
    </li>
    <li className="flex items-center gap-2.5">
      <Trees className="w-4 h-4 text-jade shrink-0" aria-hidden="true" />
      {room.view}
    </li>
  </ul>
);

export const StaySection: React.FC = () => {
  const { draft, selectRoom, goToBooking } = useBooking();
  const [openRoom, setOpenRoom] = useState<AccommodationRoom | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!openRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenRoom(null);
    };
    window.addEventListener('keydown', onKeyDown);
    setScrollLocked(true);
    closeButtonRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setScrollLocked(false);
      lastTriggerRef.current?.focus({ preventScroll: true });
    };
  }, [openRoom]);

  const openDetails = (room: AccommodationRoom, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setOpenRoom(room);
  };

  const handleBook = (roomId: string) => {
    lastTriggerRef.current = null;
    setOpenRoom(null);
    selectRoom(roomId);
    goToBooking();
  };

  return (
    <section id="stay" className="bg-celadon py-20 md:py-28" aria-labelledby="stay-heading">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12">
        <div className="max-w-2xl mb-10 md:mb-14">
          <SplitText id="stay-heading" text="Rooms and villas" className="text-4xl sm:text-5xl leading-[1.1]" />
          <Reveal delay={0.15}>
            <p className="mt-4 text-[1.0625rem] text-teak/80">
              Three ways to stay. Prices are per room, per night, and always include breakfast.
            </p>
          </Reveal>
        </div>

        <Reveal stagger={0.14} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {ACCOMMODATIONS.map((room) => {
            const isSelected = draft.roomId === room.id;
            return (
              <article
                key={room.id}
                className={`flex flex-col rounded-2xl bg-paper overflow-hidden border transition-colors ${
                  isSelected ? 'border-silk ring-2 ring-silk/40' : 'border-teak/10'
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => openDetails(room, e.currentTarget)}
                  className="relative block aspect-[4/3] overflow-hidden bg-celadon-deep group"
                  aria-label={`See photos and details of the ${room.name}`}
                >
                  <ImageReveal radius={0} className="w-full h-full">
                    <img
                      data-reveal-img
                      src={room.image}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </ImageReveal>
                  {isSelected && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-sm font-medium text-jade shadow">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      In your booking
                    </span>
                  )}
                </button>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-[1.75rem] leading-tight">{room.name}</h3>
                  <p className="mt-2 text-teak/75">{room.tagline}</p>

                  <div className="mt-5">
                    <RoomFacts room={room} />
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="pt-5 border-t border-teak/10 flex items-baseline gap-1.5">
                      <span className="text-3xl font-medium text-teak tabular-nums">
                        ${room.pricePerNight}
                      </span>
                      <span className="text-teak/70">per night</span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => handleBook(room.id)}
                        className="btn-primary flex-1"
                      >
                        Book this room
                      </button>
                      <button
                        type="button"
                        onClick={(e) => openDetails(room, e.currentTarget)}
                        className="btn-secondary"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>

      {openRoom && (
        <div
          className="fixed inset-0 z-[60] bg-night/70 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6"
          onClick={() => setOpenRoom(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-modal-title"
            data-lenis-prevent
            className="relative w-full max-w-3xl max-h-[92svh] overflow-y-auto overscroll-contain bg-paper rounded-t-3xl sm:rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpenRoom(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-full bg-paper/95 text-teak shadow hover:bg-celadon"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] bg-celadon">
              <img
                src={openRoom.image}
                alt={`Inside the ${openRoom.name}`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 id="room-modal-title" className="text-3xl sm:text-4xl leading-tight">
                    {openRoom.name}
                  </h3>
                  <p className="mt-2 text-teak/75 max-w-[52ch]">{openRoom.summary}</p>
                </div>
                <p className="text-right">
                  <span className="block text-3xl font-medium tabular-nums">
                    ${openRoom.pricePerNight}
                  </span>
                  <span className="text-sm text-teak/70">per night, with breakfast</span>
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-medium mb-3">The room</h4>
                  <RoomFacts room={openRoom} />
                  <p className="mt-4 text-[0.95rem] text-teak/70">{openRoom.architecturalNote}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-3">What’s included</h4>
                  <ul className="space-y-2.5">
                    {openRoom.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[0.95rem] text-teak/80">
                        <Check className="w-4 h-4 text-jade shrink-0 mt-1" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-teak/10 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
                <button type="button" onClick={() => setOpenRoom(null)} className="btn-secondary">
                  Back to rooms
                </button>
                <button
                  type="button"
                  onClick={() => handleBook(openRoom.id)}
                  className="btn-primary"
                >
                  Book this room
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
