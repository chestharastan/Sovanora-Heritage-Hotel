import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { MAX_GUESTS_PER_ROOM } from '../utils/bookingLogic';

interface GuestStepperProps {
  id: string;
  value: number;
  onChange: (value: number) => void;
  /** Compact variant for the hero bar */
  compact?: boolean;
}

/** A − 2 + control. Easier to use on phones than a select. */
export const GuestStepper: React.FC<GuestStepperProps> = ({ id, value, onChange, compact }) => {
  const size = compact ? 'w-8 h-8' : 'w-10 h-10';
  const buttonClass = `${size} shrink-0 inline-flex items-center justify-center rounded-full border border-teak/20 text-teak transition-colors hover:border-jade hover:bg-jade/5 disabled:opacity-35 disabled:hover:border-teak/20 disabled:hover:bg-transparent`;

  return (
    <div className="flex items-center gap-3" role="group" aria-labelledby={`${id}-label`}>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="One fewer guest"
      >
        <Minus className="w-4 h-4" />
      </button>
      <output
        id={id}
        aria-live="polite"
        className={`min-w-[4.5rem] text-center ${compact ? 'text-base' : 'text-lg'} font-medium tabular-nums`}
      >
        {value} {value === 1 ? 'guest' : 'guests'}
      </output>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_GUESTS_PER_ROOM}
        aria-label="One more guest"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
