import React, { useMemo, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Plus } from 'lucide-react';
import { ACCOMMODATIONS, BRAND_INFO, EXPERIENCES } from '../data/hotelData';
import { useBooking } from '../context/BookingContext';
import {
  addDaysIso,
  calculateReservationEstimate,
  calculateStayNights,
  ConfirmedReservation,
  formatStayDate,
  generateConfirmationCode,
  ReservationInput,
  validateReservationInput,
} from '../utils/bookingLogic';
import { GuestStepper } from './GuestStepper';
import { CountUp, Reveal, SplitText } from './Reveal';
import { scrollToElement } from '../utils/motion';

type FieldErrors = Partial<Record<keyof ReservationInput, string>>;

/** Where to send focus for each field when the form has errors, in page order. */
const ERROR_TARGETS: Array<[keyof ReservationInput, string]> = [
  ['checkIn', '#res-checkin'],
  ['checkOut', '#res-checkout'],
  ['roomId', 'input[name="room"]:not(:disabled)'],
  ['guests', 'input[name="room"]:checked'],
  ['guestName', '#res-name'],
  ['guestEmail', '#res-email'],
];

const ErrorText: React.FC<{ id: string; message?: string }> = ({ id, message }) =>
  message ? (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-[0.95rem] text-alert">
      <AlertCircle className="w-4 h-4 mt-1 shrink-0" aria-hidden="true" />
      {message}
    </p>
  ) : null;

const Step: React.FC<{ n: number; title: string; children: React.ReactNode }> = ({
  n,
  title,
  children,
}) => (
  // aria-labelledby instead of <legend>: legends ignore padding and sit on the divider line.
  <fieldset aria-labelledby={`step-${n}-title`} className="py-8 first:pt-0 last:pb-0">
    <h3 id={`step-${n}-title`} className="flex items-center gap-3 text-2xl">
      <span
        className="w-9 h-9 rounded-full bg-jade text-paper font-sans text-base font-semibold inline-flex items-center justify-center"
        aria-hidden="true"
      >
        {n}
      </span>
      <span>
        <span className="sr-only">Step {n}: </span>
        {title}
      </span>
    </h3>
    <div className="mt-5">{children}</div>
  </fieldset>
);

export const ReservationSection: React.FC = () => {
  const { draft, today, setCheckIn, setCheckOut, setGuests, selectRoom, toggleExperience } =
    useBooking();

  const [contact, setContact] = useState({
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    specialRequests: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmedReservation | null>(null);

  const input: ReservationInput = {
    checkIn: draft.checkIn,
    checkOut: draft.checkOut,
    guests: draft.guests,
    roomId: draft.roomId,
    experienceIds: draft.experienceIds,
    ...contact,
  };

  // Errors appear after the first attempt and then update live as the guest fixes them.
  const errors: FieldErrors = submitted ? validateReservationInput(input, { today }).errors : {};
  const errorCount = Object.keys(errors).length;

  const room = ACCOMMODATIONS.find((r) => r.id === draft.roomId) ?? null;
  const nights = calculateStayNights(draft.checkIn, draft.checkOut);
  const estimate = useMemo(
    () => calculateReservationEstimate(draft.roomId, draft.checkIn, draft.checkOut),
    [draft.roomId, draft.checkIn, draft.checkOut]
  );
  const roomTooSmall = room !== null && draft.guests > room.maxGuests;
  const chosenExperiences = EXPERIENCES.filter((e) => draft.experienceIds.includes(e.id));

  const updateContact = (field: keyof typeof contact, value: string) =>
    setContact((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const result = validateReservationInput(input, { today });
    if (!result.valid) {
      const first = ERROR_TARGETS.find(([field]) => result.errors[field]);
      const target = first ? document.querySelector<HTMLElement>(first[1]) : null;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setConfirmation({
      referenceCode: generateConfirmationCode(input),
      createdAtIso: new Date().toISOString(),
      input: { ...input },
      estimate,
    });
    setSubmitted(false);
    window.requestAnimationFrame(() => {
      const section = document.getElementById('reservation');
      if (section) scrollToElement(section);
      document.getElementById('confirmation-heading')?.focus({ preventScroll: true });
    });
  };

  const startNewBooking = () => {
    setConfirmation(null);
    setContact({ guestName: '', guestEmail: '', guestPhone: '', specialRequests: '' });
  };

  const labelClass = 'block font-medium mb-1.5';
  const optional = <span className="font-normal text-teak/60">(optional)</span>;
  const describedBy = (field: keyof ReservationInput) =>
    errors[field] ? `err-${field}` : undefined;

  return (
    <section id="reservation" className="bg-paper py-20 md:py-28" aria-labelledby="reservation-heading">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12">
        <div className="max-w-2xl mb-10 md:mb-14">
          <SplitText
            id="reservation-heading"
            tabIndex={-1}
            text="Book your stay"
            className="text-4xl sm:text-5xl leading-[1.1] focus:outline-none"
          />
          <Reveal delay={0.15} as="p" className="mt-4 text-[1.0625rem] text-teak/80">
            Three quick steps. You don’t pay anything now. Prefer to talk? Call{' '}
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s/g, '')}`}
              className="text-jade underline underline-offset-4 whitespace-nowrap"
            >
              {BRAND_INFO.phone}
            </a>
            .
          </Reveal>
        </div>

        {confirmation ? (
          <Confirmation
            confirmation={confirmation}
            onEdit={() => setConfirmation(null)}
            onNew={startNewBooking}
          />
        ) : (
          <Reveal stagger={0.15} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <form
              id="booking-form"
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 rounded-3xl bg-white border border-teak/10 p-5 sm:p-8 divide-y divide-teak/10"
            >
              {/* Step 1 */}
              <Step n={1} title="Dates and guests">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="res-checkin" className={labelClass}>
                      Check-in
                    </label>
                    <input
                      id="res-checkin"
                      type="date"
                      min={today}
                      value={draft.checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      aria-invalid={Boolean(errors.checkIn)}
                      aria-describedby={describedBy('checkIn')}
                      className="field tabular-nums"
                    />
                    <ErrorText id="err-checkIn" message={errors.checkIn} />
                  </div>
                  <div>
                    <label htmlFor="res-checkout" className={labelClass}>
                      Check-out
                      {nights > 0 && (
                        <span className="font-normal text-teak/65">
                          {' '}
                          ({nights} {nights === 1 ? 'night' : 'nights'})
                        </span>
                      )}
                    </label>
                    <input
                      id="res-checkout"
                      type="date"
                      min={draft.checkIn ? addDaysIso(draft.checkIn, 1) : today}
                      value={draft.checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      aria-invalid={Boolean(errors.checkOut)}
                      aria-describedby={describedBy('checkOut')}
                      className="field tabular-nums"
                    />
                    <ErrorText id="err-checkOut" message={errors.checkOut} />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span id="res-guests-label" className="font-medium">
                    Guests
                  </span>
                  <GuestStepper id="res-guests" value={draft.guests} onChange={setGuests} />
                </div>
                <p className="mt-2 text-[0.95rem] text-teak/65">
                  Our biggest suite sleeps 4. For larger groups, please call us.
                </p>
              </Step>

              {/* Step 2 */}
              <Step n={2} title="Choose a room">
                <div className="space-y-3">
                  {ACCOMMODATIONS.map((option) => {
                    const fits = draft.guests <= option.maxGuests;
                    const checked = draft.roomId === option.id;
                    const total = calculateReservationEstimate(
                      option.id,
                      draft.checkIn,
                      draft.checkOut
                    ).totalEstimate;
                    return (
                      <label
                        key={option.id}
                        className={`relative flex items-center gap-3 sm:gap-4 rounded-2xl border p-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-silk has-[:focus-visible]:outline-offset-2 ${
                          checked
                            ? 'border-jade bg-celadon/60 ring-1 ring-jade'
                            : fits
                              ? 'border-teak/15 hover:border-jade/60 cursor-pointer'
                              : 'border-teak/10 opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <input
                          type="radio"
                          name="room"
                          value={option.id}
                          checked={checked}
                          disabled={!fits && !checked}
                          onChange={() => selectRoom(option.id)}
                          aria-describedby={checked && roomTooSmall ? 'room-warning' : undefined}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`shrink-0 w-5 h-5 rounded-full border-2 inline-flex items-center justify-center ${
                            checked ? 'border-jade' : 'border-teak/30'
                          }`}
                        >
                          {checked && <span className="w-2.5 h-2.5 rounded-full bg-jade animate-fade-scale-in" />}
                        </span>
                        <img
                          src={option.image}
                          alt=""
                          className="w-20 h-16 sm:w-28 sm:h-20 rounded-xl object-cover shrink-0"
                          loading="lazy"
                        />
                        <span className="flex-1 min-w-0">
                          <span className="block font-medium text-[1.0625rem] leading-snug">
                            {option.name}
                          </span>
                          <span className="block text-sm text-teak/70">
                            Sleeps up to {option.maxGuests}, {option.sizeSqm} m²
                          </span>
                          {!fits && (
                            <span className="block text-sm text-alert">
                              Too small for {draft.guests} guests
                            </span>
                          )}
                        </span>
                        <span className="text-right shrink-0">
                          <span className="block font-medium text-[1.0625rem] tabular-nums">
                            ${option.pricePerNight}
                            <span className="text-sm font-normal text-teak/70"> /night</span>
                          </span>
                          {nights > 0 && (
                            <span className="block text-sm text-teak/70 tabular-nums">
                              <CountUp value={total} prefix="$" /> total
                            </span>
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {roomTooSmall && room && (
                  <p id="room-warning" className="mt-3 flex items-start gap-1.5 text-[0.95rem] text-alert">
                    <AlertCircle className="w-4 h-4 mt-1 shrink-0" aria-hidden="true" />
                    The {room.name} sleeps up to {room.maxGuests}. Choose fewer guests or a bigger room.
                  </p>
                )}
                {!roomTooSmall && <ErrorText id="err-roomId" message={errors.roomId} />}
              </Step>

              {/* Step 3 */}
              <Step n={3} title="Your details">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="res-name" className={labelClass}>
                      Full name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      autoComplete="name"
                      value={contact.guestName}
                      onChange={(e) => updateContact('guestName', e.target.value)}
                      aria-invalid={Boolean(errors.guestName)}
                      aria-describedby={describedBy('guestName')}
                      className="field"
                    />
                    <ErrorText id="err-guestName" message={errors.guestName} />
                  </div>
                  <div>
                    <label htmlFor="res-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={contact.guestEmail}
                      onChange={(e) => updateContact('guestEmail', e.target.value)}
                      aria-invalid={Boolean(errors.guestEmail)}
                      aria-describedby={errors.guestEmail ? 'err-guestEmail' : 'email-hint'}
                      className="field"
                    />
                    {errors.guestEmail ? (
                      <ErrorText id="err-guestEmail" message={errors.guestEmail} />
                    ) : (
                      <p id="email-hint" className="mt-1.5 text-sm text-teak/65">
                        We’ll send your confirmation here.
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="res-phone" className={labelClass}>
                      Phone {optional}
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      autoComplete="tel"
                      value={contact.guestPhone}
                      onChange={(e) => updateContact('guestPhone', e.target.value)}
                      className="field"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <p id="res-trips-label" className="font-medium">
                    Add a local trip {optional}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-labelledby="res-trips-label">
                    {EXPERIENCES.map((exp) => {
                      const added = draft.experienceIds.includes(exp.id);
                      return (
                        <button
                          key={exp.id}
                          type="button"
                          aria-pressed={added}
                          onClick={() => toggleExperience(exp.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.95rem] transition-colors ${
                            added
                              ? 'bg-jade text-paper border-jade'
                              : 'border-teak/20 hover:border-jade'
                          }`}
                        >
                          {added ? (
                            <Check className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          )}
                          {exp.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="res-requests" className={labelClass}>
                    Anything we should know? {optional}
                  </label>
                  <textarea
                    id="res-requests"
                    rows={3}
                    placeholder="Arrival time, airport pickup, dietary needs…"
                    value={contact.specialRequests}
                    onChange={(e) => updateContact('specialRequests', e.target.value)}
                    className="field resize-y"
                  />
                </div>
              </Step>
            </form>

            {/* Summary + the one submit button */}
            <aside
              className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-white border border-teak/10 overflow-hidden"
              aria-labelledby="summary-heading"
            >
              <div className="p-5 sm:p-7">
                <div className="flex items-center gap-4">
                  {room && (
                    <img
                      src={room.image}
                      alt=""
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                  )}
                  <div>
                    <h3 id="summary-heading" className="text-2xl">
                      Your stay
                    </h3>
                    <p className={room ? 'font-medium' : 'text-teak/70'}>
                      {room ? room.name : 'No room chosen yet'}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[0.975rem]">
                  <dt className="text-teak/70">Check-in</dt>
                  <dd className="text-right">{formatStayDate(draft.checkIn) || 'Not set'}</dd>
                  <dt className="text-teak/70">Check-out</dt>
                  <dd className="text-right">{formatStayDate(draft.checkOut) || 'Not set'}</dd>
                  <dt className="text-teak/70">Guests</dt>
                  <dd className="text-right">{draft.guests}</dd>
                  {chosenExperiences.length > 0 && (
                    <>
                      <dt className="text-teak/70">Trips</dt>
                      <dd className="text-right">
                        {chosenExperiences.map((e) => e.title).join(', ')}
                      </dd>
                    </>
                  )}
                </dl>

                {room && nights > 0 ? (
                  <div className="mt-5 pt-5 border-t border-teak/10 space-y-2 text-[0.975rem]">
                    <div className="flex justify-between gap-4">
                      <span className="text-teak/75">
                        ${estimate.nightlyRate} × {nights} {nights === 1 ? 'night' : 'nights'}
                      </span>
                      <CountUp value={estimate.roomSubtotal} prefix="$" className="tabular-nums" />
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-teak/75">Service charge (10%)</span>
                      <CountUp value={estimate.serviceAndConservationFee} prefix="$" className="tabular-nums" />
                    </div>
                    <div className="flex justify-between items-baseline gap-4 pt-3 mt-1 border-t border-teak/10">
                      <span className="font-medium">Total</span>
                      <CountUp value={estimate.totalEstimate} prefix="$" className="text-3xl font-medium tabular-nums" />
                    </div>
                    <p className="text-sm text-teak/60 text-right">US dollars</p>
                  </div>
                ) : (
                  <p className="mt-5 rounded-xl bg-celadon px-4 py-3 text-[0.95rem] text-teak/80">
                    {room ? 'Pick your dates to see the total.' : 'Choose a room to see the total price.'}
                  </p>
                )}

                {room && (
                  <div className="mt-5">
                    <p className="font-medium">Included free</p>
                    <ul className="mt-2 space-y-1.5">
                      {estimate.complimentaryPerks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2 text-[0.95rem] text-teak/80">
                          <Check className="w-4 h-4 text-jade shrink-0 mt-1" aria-hidden="true" />
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {errorCount > 0 && (
                  <p role="alert" className="mt-6 flex items-start gap-2 rounded-xl bg-alert/8 px-4 py-3 text-[0.95rem] text-alert">
                    <AlertCircle className="w-4 h-4 mt-1 shrink-0" aria-hidden="true" />
                    {errorCount === 1
                      ? 'One thing needs fixing above.'
                      : `${errorCount} things need fixing above.`}
                  </p>
                )}

                <button type="submit" form="booking-form" className="btn-primary w-full mt-6 py-4 text-base">
                  Request booking
                </button>
                <p className="mt-3 text-sm text-center text-teak/65">
                  Nothing is charged now. We’ll email you to confirm.
                </p>
              </div>
            </aside>
          </Reveal>
        )}
      </div>
    </section>
  );
};

const Confirmation: React.FC<{
  confirmation: ConfirmedReservation;
  onEdit: () => void;
  onNew: () => void;
}> = ({ confirmation, onEdit, onNew }) => {
  const { input, estimate, referenceCode } = confirmation;
  const firstName = input.guestName.trim().split(/\s+/)[0];
  const trips = EXPERIENCES.filter((e) => input.experienceIds?.includes(e.id));

  return (
    <div className="max-w-3xl rounded-3xl bg-white border border-teak/10 p-6 sm:p-10">
      <CheckCircle2 className="w-12 h-12 text-jade" aria-hidden="true" />
      <h3 id="confirmation-heading" tabIndex={-1} className="mt-4 text-3xl sm:text-4xl focus:outline-none">
        Booking requested
      </h3>
      <p className="mt-3 text-[1.0625rem] text-teak/80 max-w-[60ch]">
        Thank you, {firstName}. We’ve got your request for the {estimate.room.name} and will email{' '}
        <span className="font-medium text-teak">{input.guestEmail}</span> to confirm.
      </p>

      <p className="mt-6 inline-flex flex-wrap items-baseline gap-x-3 rounded-xl bg-celadon px-4 py-3">
        <span className="text-teak/75">Your reference</span>
        <span className="text-xl font-semibold tracking-wide tabular-nums">{referenceCode}</span>
      </p>

      <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
        <div>
          <dt className="text-sm text-teak/65">Room</dt>
          <dd className="mt-0.5 font-medium">{estimate.room.name}</dd>
        </div>
        <div>
          <dt className="text-sm text-teak/65">Guests</dt>
          <dd className="mt-0.5 font-medium">{input.guests}</dd>
        </div>
        <div>
          <dt className="text-sm text-teak/65">Dates</dt>
          <dd className="mt-0.5 font-medium">
            {formatStayDate(input.checkIn)} to {formatStayDate(input.checkOut)}
            <span className="block font-normal text-teak/70">
              {estimate.nights} {estimate.nights === 1 ? 'night' : 'nights'}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-teak/65">Total</dt>
          <dd className="mt-0.5 font-medium tabular-nums">
            ${estimate.totalEstimate}
            <span className="block font-normal text-teak/70">Including 10% service charge</span>
          </dd>
        </div>
        {trips.length > 0 && (
          <div className="sm:col-span-2">
            <dt className="text-sm text-teak/65">Trips to arrange</dt>
            <dd className="mt-0.5 font-medium">{trips.map((t) => t.title).join(', ')}</dd>
          </div>
        )}
      </dl>

      <div className="mt-8 pt-6 border-t border-teak/10">
        <h4 className="font-medium">What happens next</h4>
        <ol className="mt-3 space-y-2 list-decimal pl-5 text-teak/80 marker:text-jade">
          <li>We check your dates and email you to confirm the booking.</li>
          <li>Reply to that email with any questions. We can also arrange your airport transfer.</li>
          <li>Nothing is charged today.</li>
        </ol>
      </div>

      <p className="mt-6 text-sm text-teak/60">
        This is a demo website, so no real booking has been sent.
      </p>

      <div className="mt-8 flex flex-col-reverse sm:flex-row gap-3">
        <button type="button" onClick={onEdit} className="btn-secondary">
          Edit request
        </button>
        <button type="button" onClick={onNew} className="btn-primary">
          Start a new booking
        </button>
      </div>
    </div>
  );
};
