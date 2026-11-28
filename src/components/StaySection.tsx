import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { ACCOMMODATIONS, AccommodationRoom } from '../data/hotelData';

interface StaySectionProps {
  onSelectRoomForReservation: (roomId: string) => void;
}

export const StaySection: React.FC<StaySectionProps> = ({
  onSelectRoomForReservation,
}) => {
  const [selectedRoom, setSelectedRoom] = useState<AccommodationRoom | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRoom(null);
    };
    if (selectedRoom) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedRoom]);

  const handleReserveClick = (roomId: string) => {
    setSelectedRoom(null);
    onSelectRoomForReservation(roomId);
    const el = document.getElementById('reservation');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="stay"
      className="relative bg-[#FAF8F4] text-[#101512] py-24 md:py-36 border-b border-[#101512]/8"
      aria-labelledby="stay-heading"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 md:mb-24">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#B69A69] mb-4">
              04 · The Stay
            </p>
            <h2
              id="stay-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] text-[#101512] leading-[1.05] text-balance"
            >
              Sanctuaries of Quiet Proportion.
            </h2>
          </div>

          <p className="text-sm md:text-base text-[#101512]/65 max-w-md leading-relaxed">
            Three distinct architectural typologies — each conceived around natural daylight,
            handcrafted Khmer teak, and seamless garden water views.
          </p>
        </div>

        {/* Editorial Full-Width Room Spreads (Zero repetitive card boxes) */}
        <div className="divide-y divide-[#101512]/10 border-t border-[#101512]/10">
          {ACCOMMODATIONS.map((room, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Large Photographic Canvas */}
                <div
                  className={`lg:col-span-7 overflow-hidden bg-[#E5DDD0] group ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room)}
                    className="block w-full text-left focus:outline-none"
                    aria-label={`Explore ${room.name} details`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={room.image}
                        alt={`${room.name} at Sovanora Heritage Hotel & Resort`}
                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </button>
                </div>

                {/* Minimal Editorial Description */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-4">
                      <span className="font-mono-tabular text-xs uppercase tracking-[0.24em] text-[#B69A69]">
                        {room.number} · Sanctuary
                      </span>
                      <span className="font-mono-tabular text-sm text-[#142D26] font-medium">
                        From ${room.pricePerNight}{' '}
                        <span className="text-[#101512]/50 font-normal">/ night</span>
                      </span>
                    </div>

                    <h3 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] text-[#101512] font-normal">
                      {room.name}
                    </h3>

                    <p className="mt-3 text-sm text-[#142D26] font-medium">
                      {room.tagline}
                    </p>

                    <p className="mt-4 text-sm text-[#101512]/68 leading-[1.75]">
                      {room.summary}
                    </p>

                    {/* Unboxed Metadata Strip */}
                    <div className="mt-6 pt-5 border-t border-[#101512]/10 flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-[#101512]/65">
                      <span className="font-mono-tabular">{room.sizeSqm} m²</span>
                      <span>·</span>
                      <span>Up to {room.maxGuests} Guests</span>
                      <span>·</span>
                      <span>{room.view}</span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className="group inline-flex items-center gap-2 bg-[#142D26] text-[#FAF8F4] px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#101512] transition-colors"
                    >
                      <span>Explore Room</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleReserveClick(room.id)}
                      className="inline-flex items-center gap-2 border border-[#101512]/25 text-[#101512] px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-medium hover:border-[#142D26] hover:text-[#142D26] transition-colors"
                    >
                      Reserve Suite
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Light-Mode Architectural Dossier Modal */}
      {selectedRoom && (
        <div
          className="fixed inset-0 z-50 bg-[#101512]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-modal-title"
          onClick={() => setSelectedRoom(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FAF8F4] text-[#101512] border border-[#101512]/12 shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedRoom(null)}
              className="absolute top-4 right-4 z-10 bg-[#FAF8F4]/95 hover:bg-[#142D26] text-[#101512] hover:text-[#FAF8F4] p-2.5 border border-[#101512]/12 transition-colors"
              aria-label="Close room dossier"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/8.5] w-full overflow-hidden bg-[#E5DDD0]">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#101512]/10">
                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.24em] text-[#B69A69] mb-1.5">
                    {selectedRoom.number} · Architectural Dossier
                  </p>
                  <h3
                    id="room-modal-title"
                    className="font-serif-editorial text-3xl sm:text-4xl text-[#101512]"
                  >
                    {selectedRoom.name}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="font-mono-tabular text-2xl text-[#142D26] font-medium">
                    ${selectedRoom.pricePerNight}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#101512]/55">
                    Per Night · Breakfast Included
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-6">
                <div className="md:col-span-6 space-y-4">
                  <p className="text-sm text-[#101512]/75 leading-relaxed">
                    {selectedRoom.summary}
                  </p>
                  <p className="text-xs text-[#101512]/60 leading-relaxed italic border-l border-[#B69A69] pl-4">
                    {selectedRoom.architecturalNote}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-[#101512]/70 font-mono-tabular">
                    <span>{selectedRoom.sizeSqm} m²</span>
                    <span>·</span>
                    <span>{selectedRoom.bedConfig}</span>
                    <span>·</span>
                    <span>Max {selectedRoom.maxGuests} Guests</span>
                  </div>
                </div>

                <div className="md:col-span-6">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#B69A69] mb-3 font-medium">
                    Included Sanctuary Features
                  </p>
                  <ul className="space-y-2.5">
                    {selectedRoom.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#101512]/80"
                      >
                        <Check className="w-4 h-4 text-[#142D26] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#101512]/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  className="text-xs uppercase tracking-[0.2em] text-[#101512]/60 hover:text-[#101512]"
                >
                  Return to Accommodations
                </button>
                <button
                  type="button"
                  onClick={() => handleReserveClick(selectedRoom.id)}
                  className="inline-flex items-center gap-2 bg-[#142D26] text-[#FAF8F4] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#101512] transition-colors"
                >
                  Reserve {selectedRoom.name}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
