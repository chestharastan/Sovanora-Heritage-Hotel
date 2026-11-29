import React, { useEffect, useRef, useState } from 'react';
import { BedDouble, Check, Expand, Maximize, Trees, Users, X } from 'lucide-react';
import { ACCOMMODATIONS, AccommodationRoom } from '../data/hotelData';
import { useBooking } from '../context/BookingContext';
import { setScrollLocked } from '../utils/motion';
import { CountUp, ImageReveal, Reveal, SplitText, useDialogEnter } from './Reveal';

// Short facts sit side by side on cards; the longer ones get a full line.
const roomFacts = (room: AccommodationRoom) => [
  { icon: Users, text: `Sleeps up to ${room.maxGuests}`, wide: false },
  { icon: Maximize, text: `${room.sizeSqm} m²`, wide: false },
  { icon: BedDouble, text: room.bedConfig, wide: true },
  { icon: Trees, text: room.view, wide: true },
];

/** Room facts: a compact grid on cards, a simple list in the details dialog. */
const RoomFacts: React.FC<{ room: AccommodationRoom; compact?: boolean }> = ({ room, compact }) => (
  <ul
    className={
      compact
        ? 'grid grid-cols-2 gap-x-5 gap-y-3 text-[0.925rem] text-teak/80'
        : 'space-y-2 text-[0.95rem] text-teak/80'
    }
  >
    {roomFacts(room).map(({ icon: Icon, text, wide }) => (
      <li key={text} data-anim className={`flex items-start gap-2.5 ${compact && wide ? 'col-span-2' : ''}`}>
        <Icon className="w-4 h-4 mt-[3px] text-jade shrink-0" aria-hidden="true" />
        <span>{text}</span>
      </li>
    ))}
  </ul>
);

export const StaySection: React.FC = () => {
  const { draft, selectRoom, goToBooking } = useBooking();
  const [openRoom, setOpenRoom] = useState<AccommodationRoom | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useDialogEnter(backdropRef, panelRef, openRoom !== null);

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

        {/* Phones: stacked cards. Tablets and small laptops: wide cards with the photo
            beside the details. Large screens: three cards side by side. */}
        <Reveal as="ul" stagger={0.14} className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
          {ACCOMMODATIONS.map((room) => {
            const isSelected = draft.roomId === room.id;
            return (
              <li key={room.id}>
                <article
                  className={`lift group h-full flex flex-col md:flex-row xl:flex-col rounded-3xl bg-paper overflow-hidden border transition-colors ${
                    isSelected ? 'border-silk ring-2 ring-silk/40' : 'border-teak/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => openDetails(room, e.currentTarget)}
                    className="relative block shrink-0 overflow-hidden bg-celadon-deep aspect-[4/3] md:aspect-auto md:w-[46%] md:min-h-[340px] xl:w-full xl:min-h-0 xl:aspect-[4/3]"
                    aria-label={`See photos and details of the ${room.name}`}
                  >
                    <ImageReveal radius={0} className="absolute inset-0">
                      <img
                        data-reveal-img
                        src={room.image}
                        alt=""
                        className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                        loading="lazy"
                      />
                    </ImageReveal>
                    <span
                      className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/60 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Price on the photo: slides in from the left and counts up */}
                    <Reveal as="span" variant="left" delay={0.35} className="absolute left-4 bottom-4">
                      <span className="inline-flex items-baseline gap-1.5 rounded-full bg-paper/92 backdrop-blur px-4 py-2 text-teak shadow-sm">
                        <CountUp value={room.pricePerNight} prefix="$" fromZeroOnView className="text-xl font-semibold tabular-nums" />
                        <span className="text-sm text-teak/70">per night</span>
                      </span>
                    </Reveal>

                    <span
                      className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-night/55 backdrop-blur px-3 py-1.5 text-sm text-paper opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
                      aria-hidden="true"
                    >
                      <Expand className="w-3.5 h-3.5" />
                      Details
                    </span>

                    {isSelected && (
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-sm font-medium text-jade shadow animate-fade-scale-in">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        In your booking
                      </span>
                    )}
                  </button>

                  <Reveal
                    items="[data-anim]"
                    stagger={0.07}
                    delay={0.2}
                    className="p-6 lg:p-8 flex flex-col flex-1"
                  >
                    <h3 data-anim className="text-[1.75rem] leading-tight">
                      {room.name}
                    </h3>
                    <p data-anim className="mt-2 text-teak/75">
                      {room.tagline}
                    </p>

                    <div className="mt-6">
                      <RoomFacts room={room} compact />
                    </div>

                    <Reveal variant="line" delay={0.55} className="mt-auto pt-7">
                      <span className="block h-px bg-teak/12" />
                    </Reveal>

                    <div data-anim className="pt-6 flex flex-wrap gap-3">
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
                  </Reveal>
                </article>
              </li>
            );
          })}
        </Reveal>
      </div>

      {openRoom && (
        <div
          ref={backdropRef}
          className="fixed inset-0 z-[60] bg-night/70 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6"
          onClick={() => setOpenRoom(null)}
        >
          <div
            ref={panelRef}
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
              className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-full bg-paper/95 text-teak shadow transition-transform duration-300 hover:rotate-90 hover:bg-celadon"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] bg-celadon overflow-hidden">
              <img
                src={openRoom.image}
                alt={`Inside the ${openRoom.name}`}
                className="w-full h-full object-cover animate-settle"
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

              <Reveal immediate delay={0.15} stagger={0.1} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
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
              </Reveal>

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
