import React, { useEffect, useMemo, useState } from 'react';
import { Check, ArrowRight, RotateCcw } from 'lucide-react';
import { ACCOMMODATIONS, BRAND_INFO } from '../data/hotelData';
import {
  calculateReservationEstimate,
  ConfirmedReservation,
  generateConfirmationCode,
  ReservationInput,
  validateReservationInput,
} from '../utils/bookingLogic';

interface ReservationSectionProps {
  preselectedRoomId?: string;
}

function getDefaultDates() {
  const today = new Date();
  const checkInDate = new Date(today.getTime() + 14 * 86400000);
  const checkOutDate = new Date(today.getTime() + 17 * 86400000);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { checkIn: fmt(checkInDate), checkOut: fmt(checkOutDate) };
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  preselectedRoomId,
}) => {
  const defaults = useMemo(() => getDefaultDates(), []);

  const [form, setForm] = useState<ReservationInput>({
    checkIn: defaults.checkIn,
    checkOut: defaults.checkOut,
    guests: 2,
    roomId: preselectedRoomId || ACCOMMODATIONS[1].id,
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ReservationInput, string>>>({});
  const [confirmation, setConfirmation] = useState<ConfirmedReservation | null>(null);

  useEffect(() => {
    if (!preselectedRoomId) return;
    const room = ACCOMMODATIONS.find((r) => r.id === preselectedRoomId);
    if (!room) return;
    setForm((prev) => ({
      ...prev,
      roomId: room.id,
      guests: Math.min(prev.guests, room.maxGuests),
    }));
    setConfirmation(null);
  }, [preselectedRoomId]);

  const estimate = useMemo(
    () => calculateReservationEstimate(form.roomId, form.checkIn, form.checkOut),
    [form.roomId, form.checkIn, form.checkOut]
  );

  const selectedRoom = estimate.room;

  const updateField = <K extends keyof ReservationInput>(
    field: K,
    value: ReservationInput[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'roomId') {
        const nextRoom = ACCOMMODATIONS.find((r) => r.id === value);
        if (nextRoom && next.guests > nextRoom.maxGuests) {
          next.guests = nextRoom.maxGuests;
        }
      }
      return next;
    });
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateReservationInput(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const code = generateConfirmationCode(form);
    setConfirmation({
      referenceCode: code,
      createdAtIso: new Date().toISOString(),
      input: { ...form },
      estimate,
    });
    setErrors({});
  };

  const handleReset = () => {
    setConfirmation(null);
    setForm((prev) => ({
      ...prev,
      guestName: '',
      guestEmail: '',
      guestPhone: '',
      specialRequests: '',
    }));
  };

  return (
    <section
      id="reservation"
      className="relative bg-[#FAF8F4] text-[#101512] py-24 md:py-36"
      aria-labelledby="reservation-heading"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-14 md:mb-16">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#B69A69] mb-4">
            09 · Private Reservations
          </p>
          <h2
            id="reservation-heading"
            className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] text-[#101512] leading-[1.05] text-balance"
          >
            Your Story Begins at Sovanora.
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#101512]/65 leading-relaxed">
            Compose your dates and sanctuary preference below. Our concierge responds personally
            with airport transfers and private itinerary options.
          </p>
        </div>

        {confirmation ? (
          /* Interactive Demonstration Confirmation Folio */
          <div className="bg-[#F4F0E8] border border-[#142D26]/20 p-8 sm:p-12 max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#101512]/12">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.24em] text-[#142D26] font-medium mb-1">
                  Reservation Request Confirmed
                </p>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#101512]">
                  We Look Forward to Welcoming You, {confirmation.input.guestName}.
                </h3>
              </div>
              <div className="bg-[#142D26] text-[#FAF8F4] px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D8CCB7]">
                  Reference
                </p>
                <p className="font-mono-tabular text-base font-medium">
                  {confirmation.referenceCode}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-7 border-b border-[#101512]/12 text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#101512]/50 mb-1">
                  Sanctuary
                </p>
                <p className="font-serif-editorial text-xl text-[#101512]">
                  {confirmation.estimate.room.name}
                </p>
                <p className="text-xs text-[#101512]/60 mt-0.5">
                  {confirmation.input.guests}{' '}
                  {confirmation.input.guests === 1 ? 'Guest' : 'Guests'}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#101512]/50 mb-1">
                  Dates
                </p>
                <p className="font-mono-tabular text-sm text-[#101512]">
                  {confirmation.input.checkIn} → {confirmation.input.checkOut}
                </p>
                <p className="text-xs text-[#101512]/60 mt-0.5">
                  {confirmation.estimate.nights}{' '}
                  {confirmation.estimate.nights === 1 ? 'Night' : 'Nights'}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#101512]/50 mb-1">
                  Estimated Total
                </p>
                <p className="font-mono-tabular text-2xl text-[#142D26] font-medium">
                  ${confirmation.estimate.totalEstimate}
                </p>
                <p className="text-xs text-[#101512]/60 mt-0.5">
                  Includes 10% conservation & service
                </p>
              </div>
            </div>

            <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#101512]/62 max-w-md leading-relaxed">
                Demonstration booking confirmation for {BRAND_INFO.fullName}. No payment has been
                charged and no external reservation was transmitted.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 border border-[#101512]/25 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#101512] hover:bg-[#142D26] hover:text-[#FAF8F4] hover:border-[#142D26] transition-colors shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Modify Request
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 bg-[#F4F0E8] border border-[#101512]/10 p-6 sm:p-10 space-y-6"
            >
              {/* Accommodation Selection */}
              <div>
                <label className="block text-[11px] uppercase tracking-[0.22em] text-[#101512]/70 mb-3 font-medium">
                  Select Accommodation
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ACCOMMODATIONS.map((room) => {
                    const active = form.roomId === room.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => updateField('roomId', room.id)}
                        className={`text-left p-4 border transition-colors ${
                          active
                            ? 'bg-[#142D26] text-[#FAF8F4] border-[#142D26]'
                            : 'bg-[#FAF8F4] text-[#101512] border-[#101512]/12 hover:border-[#142D26]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span
                            className={`font-mono-tabular text-[10px] ${
                              active ? 'text-[#D8CCB7]' : 'text-[#B69A69]'
                            }`}
                          >
                            {room.number}
                          </span>
                          <span className="font-mono-tabular text-xs font-medium">
                            ${room.pricePerNight}
                          </span>
                        </div>
                        <p className="font-serif-editorial text-lg leading-tight">
                          {room.name}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dates & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="res-checkin"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#101512]/70 mb-2"
                  >
                    Check-In
                  </label>
                  <input
                    id="res-checkin"
                    type="date"
                    value={form.checkIn}
                    onChange={(e) => updateField('checkIn', e.target.value)}
                    className="w-full bg-[#FAF8F4] border border-[#101512]/16 px-3.5 py-2.5 text-sm font-mono-tabular text-[#101512] focus:outline-none focus:border-[#142D26]"
                  />
                  {errors.checkIn && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.checkIn}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-checkout"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#101512]/70 mb-2"
                  >
                    Check-Out
                  </label>
                  <input
                    id="res-checkout"
                    type="date"
                    value={form.checkOut}
                    onChange={(e) => updateField('checkOut', e.target.value)}
                    className="w-full bg-[#FAF8F4] border border-[#101512]/16 px-3.5 py-2.5 text-sm font-mono-tabular text-[#101512] focus:outline-none focus:border-[#142D26]"
                  />
                  {errors.checkOut && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.checkOut}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#101512]/70 mb-2"
                  >
                    Guests (Max {selectedRoom.maxGuests})
                  </label>
                  <select
                    id="res-guests"
                    value={form.guests}
                    onChange={(e) => updateField('guests', Number(e.target.value))}
                    className="w-full bg-[#FAF8F4] border border-[#101512]/16 px-3.5 py-2.5 text-sm font-mono-tabular text-[#101512] focus:outline-none focus:border-[#142D26]"
                  >
                    {Array.from({ length: selectedRoom.maxGuests }, (_, i) => i + 1).map(
                      (count) => (
                        <option key={count} value={count}>
                          {count} {count === 1 ? 'Guest' : 'Guests'}
                        </option>
                      )
                    )}
                  </select>
                  {errors.guests && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.guests}</p>
                  )}
                </div>
              </div>

              {/* Guest Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#101512]/70 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    placeholder="Sophea Chan"
                    value={form.guestName}
                    onChange={(e) => updateField('guestName', e.target.value)}
                    className="w-full bg-[#FAF8F4] border border-[#101512]/16 px-3.5 py-2.5 text-sm text-[#101512] placeholder:text-[#101512]/35 focus:outline-none focus:border-[#142D26]"
                  />
                  {errors.guestName && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.guestName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#101512]/70 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    placeholder="guest@example.com"
                    value={form.guestEmail}
                    onChange={(e) => updateField('guestEmail', e.target.value)}
                    className="w-full bg-[#FAF8F4] border border-[#101512]/16 px-3.5 py-2.5 text-sm text-[#101512] placeholder:text-[#101512]/35 focus:outline-none focus:border-[#142D26]"
                  />
                  {errors.guestEmail && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.guestEmail}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-requests"
                  className="block text-[11px] uppercase tracking-[0.2em] text-[#101512]/70 mb-2"
                >
                  Private Notes & Experiences (Optional)
                </label>
                <textarea
                  id="res-requests"
                  rows={3}
                  placeholder="Arrival timing, Bamboo Train sunrise ride, dietary notes..."
                  value={form.specialRequests || ''}
                  onChange={(e) => updateField('specialRequests', e.target.value)}
                  className="w-full bg-[#FAF8F4] border border-[#101512]/16 px-3.5 py-2.5 text-sm text-[#101512] placeholder:text-[#101512]/35 focus:outline-none focus:border-[#142D26]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#101512]/55">
                  Interactive booking demonstration — no payment required.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#142D26] text-[#FAF8F4] px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#101512] transition-colors"
                >
                  <span>Request Reservation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* Right Live Tariff Summary Folio */}
            <aside className="lg:col-span-5 bg-[#F4F0E8] border border-[#101512]/10 overflow-hidden">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E5DDD0]">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#B69A69] mb-1">
                  Stay Summary · {selectedRoom.number}
                </p>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#101512]">
                  {selectedRoom.name}
                </h3>
                <p className="text-xs text-[#101512]/60 mt-1">
                  {selectedRoom.sizeSqm} m² · {selectedRoom.view}
                </p>

                <div className="mt-6 pt-5 border-t border-[#101512]/12 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-[#101512]/75">
                    <span>
                      ${estimate.nightlyRate} × {estimate.nights}{' '}
                      {estimate.nights === 1 ? 'night' : 'nights'}
                    </span>
                    <span className="font-mono-tabular">${estimate.roomSubtotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#101512]/75">
                    <span>Heritage Conservation & Service (10%)</span>
                    <span className="font-mono-tabular">
                      ${estimate.serviceAndConservationFee}
                    </span>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#101512]/12 flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#101512]">
                      Estimated Total
                    </span>
                    <span className="font-mono-tabular text-2xl font-medium text-[#142D26]">
                      ${estimate.totalEstimate}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#101512]/12">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#B69A69] mb-3 font-medium">
                    Included Privileges
                  </p>
                  <ul className="space-y-2">
                    {estimate.complimentaryPerks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-2 text-xs text-[#101512]/72 leading-relaxed"
                      >
                        <Check className="w-3.5 h-3.5 text-[#142D26] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};
