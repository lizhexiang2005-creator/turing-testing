import { soundEngine } from '../lib/soundEngine';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}

/**
 * Emil Design Engineering clip-path technique:
 * Clipped active overlay sits at z-20 above the base buttons (pointer-events-none)
 * so active labels render with full contrast during the synchronized color sweep.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: SegmentedControlProps<T>) {
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const count = options.length;
  const segmentPct = 100 / count;
  const leftInset = activeIndex * segmentPct;
  const rightInset = 100 - (activeIndex + 1) * segmentPct;

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="relative grid p-1 rounded-full w-full select-none"
      style={{
        gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
        backgroundColor: 'var(--surface-tint)',
        border: '1px solid var(--border-hairline)',
      }}
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          role="tab"
          type="button"
          aria-selected={opt.value === value}
          onClick={() => {
            if (opt.value !== value) {
              soundEngine.playTap();
              onChange(opt.value);
            }
          }}
          className="relative z-10 flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-full text-[14px] font-medium cursor-pointer"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <span>{opt.label}</span>
          {opt.hint && (
            <span className="font-mono-data text-[11px] opacity-75">{opt.hint}</span>
          )}
        </button>
      ))}

      {/* Clipped active overlay pill on z-20 so contrast is crisp! */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 z-20 grid rounded-full"
        style={{
          gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
          backgroundColor: 'var(--ink-primary)',
          clipPath: `inset(0 ${rightInset}% 0 ${leftInset}% round 999px)`,
          transition: 'clip-path 220ms var(--ease-out)',
        }}
      >
        {options.map((opt) => (
          <div
            key={opt.value}
            className="flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-[14px] font-semibold"
            style={{ color: 'var(--era-bg)' }}
          >
            <span>{opt.label}</span>
            {opt.hint && (
              <span className="font-mono-data text-[11px] opacity-90">{opt.hint}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
