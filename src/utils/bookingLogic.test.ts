import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateStayNights,
  calculateReservationEstimate,
  validateReservationInput,
  generateConfirmationCode,
  getHotelLocation3D,
} from './bookingLogic';

test('calculateStayNights computes accurate nights between valid dates', () => {
  assert.equal(calculateStayNights('2026-12-01', '2026-12-04'), 3);
  assert.equal(calculateStayNights('2026-12-10', '2026-12-11'), 1);
  assert.equal(calculateStayNights('2026-12-10', '2026-12-10'), 0);
  assert.equal(calculateStayNights('2026-12-10', '2026-12-08'), 0);
  assert.equal(calculateStayNights('', '2026-12-08'), 0);
});

test('calculateReservationEstimate computes room rates, fees, and multi-night perks', () => {
  const deluxeEstimate = calculateReservationEstimate(
    'deluxe-garden-room',
    '2026-12-01',
    '2026-12-03'
  );
  assert.equal(deluxeEstimate.nights, 2);
  assert.equal(deluxeEstimate.nightlyRate, 95);
  assert.equal(deluxeEstimate.roomSubtotal, 190);
  assert.equal(deluxeEstimate.serviceAndConservationFee, 19);
  assert.equal(deluxeEstimate.totalEstimate, 209);

  const villaEstimate = calculateReservationEstimate(
    'heritage-pool-villa',
    '2026-12-01',
    '2026-12-05'
  );
  assert.equal(villaEstimate.nights, 4);
  assert.equal(villaEstimate.nightlyRate, 165);
  assert.equal(villaEstimate.roomSubtotal, 660);
  assert.equal(villaEstimate.totalEstimate, 726);
  assert.equal(
    villaEstimate.complimentaryPerks.some((p) => p.includes('Spa Ritual')),
    true
  );

  const royalEstimate = calculateReservationEstimate(
    'royal-riverside-suite',
    '2026-12-01',
    '2026-12-02'
  );
  assert.equal(royalEstimate.nightlyRate, 220);
  assert.equal(royalEstimate.totalEstimate, 242);
});

test('validateReservationInput enforces dates, guest capacity, name, and email', () => {
  const validResult = validateReservationInput({
    checkIn: '2026-12-10',
    checkOut: '2026-12-14',
    guests: 2,
    roomId: 'heritage-pool-villa',
    guestName: 'Sophea Chan',
    guestEmail: 'sophea.chan@example.com',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});

  const invalidResult = validateReservationInput({
    checkIn: '2026-12-14',
    checkOut: '2026-12-12',
    guests: 4,
    roomId: 'deluxe-garden-room', // maxGuests is 2
    guestName: 'A',
    guestEmail: 'not-an-email',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.checkOut);
  assert.ok(invalidResult.errors.guests);
  assert.ok(invalidResult.errors.guestName);
  assert.ok(invalidResult.errors.guestEmail);
});

test('generateConfirmationCode and getHotelLocation3D return deterministic results', () => {
  const code = generateConfirmationCode({
    checkIn: '2026-12-15',
    checkOut: '2026-12-18',
    guests: 2,
    roomId: 'royal-riverside-suite',
    guestName: 'Arun Sok',
    guestEmail: 'arun@example.com',
  });
  assert.equal(code, 'SVN-1215-03AR');

  const poolLoc = getHotelLocation3D('03');
  assert.ok(poolLoc);
  assert.equal(poolLoc.title, 'Swimming Pool');

  const lobbyLoc = getHotelLocation3D('main-lobby');
  assert.ok(lobbyLoc);
  assert.equal(lobbyLoc.number, '01');
});

import {
  clampProgress,
  computeVideoTimeFromProgress,
  computeHeroOverlayState,
} from './scrollVideo';

test('scrollVideo maps scroll progress accurately forward and backward', () => {
  assert.equal(clampProgress(-0.5), 0);
  assert.equal(clampProgress(1.4), 1);
  assert.equal(clampProgress(Number.NaN), 0);

  // 10s video: progress 0 -> 0s, 0.5 -> ~4.98s, 1.0 -> 9.96s (safe final frame)
  assert.equal(computeVideoTimeFromProgress(0, 10), 0);
  assert.equal(computeVideoTimeFromProgress(0.5, 10), 4.98);
  assert.equal(computeVideoTimeFromProgress(1, 10), 9.96);
  assert.equal(computeVideoTimeFromProgress(0.5, 0), 0);

  // Reverse scroll returns lower timestamp
  const tDown = computeVideoTimeFromProgress(0.8, 10);
  const tUp = computeVideoTimeFromProgress(0.3, 10);
  assert.ok(tUp < tDown);
});

test('computeHeroOverlayState keeps opening visible at top and clears mid-scroll', () => {
  const start = computeHeroOverlayState(0);
  assert.equal(start.openingOpacity, 1);
  assert.equal(start.midCaptionOpacity, 0);
  assert.equal(start.activeChapter, 'opening');

  const mid = computeHeroOverlayState(0.5);
  assert.equal(mid.openingOpacity, 0);
  assert.equal(mid.midCaptionOpacity, 1);
  assert.equal(mid.activeChapter, 'architecture');

  const end = computeHeroOverlayState(0.95);
  assert.equal(end.openingOpacity, 0);
  assert.equal(end.closingCaptionOpacity, 1);
  assert.equal(end.activeChapter, 'stillness');
});

