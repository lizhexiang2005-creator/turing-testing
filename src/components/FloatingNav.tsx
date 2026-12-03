import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../lib/soundEngine';

interface FloatingNavProps {
  stage: 'landing' | 'quiz' | 'analysis' | 'result';
  currentIndex: number;
  totalCount: number;
  muted: boolean;
  onToggleMute: () => void;
  onReset: () => void;
}

export function FloatingNav({
  stage,
  currentIndex,
  totalCount,
  muted,
  onToggleMute,
  onReset,
}: FloatingNavProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 px-5 sm:px-8 pointer-events-none"
      style={{ paddingTop: 'max(18px, env(safe-area-inset-top))' }}
    >
      <nav
        aria-label="主导航"
        className="w-full max-w-[960px] mx-auto flex items-center justify-between gap-4"
      >
        {/* Left: Clean borderless, boxless cool logo mark + wordmark */}
        <button
          type="button"
          onClick={() => {
            if (stage !== 'landing') {
              soundEngine.playTap();
              onReset();
            }
          }}
          className="pressable pointer-events-auto group flex items-center gap-2.5 py-1 cursor-pointer"
          aria-label="返回 TURING 图灵盲测首页"
        >
          {/* Sleek custom geometric Turing mark: human pulse meets binary split */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 17.25 6.75 21.5 12 21.5V2.5Z"
              fill="currentColor"
            />
            <circle
              cx="16.2"
              cy="9.2"
              r="3.1"
              fill="var(--accent-primary)"
            />
            <path
              d="M14.5 16.2C16.6 16.2 18.8 15.1 19.8 13.4"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="flex items-baseline gap-2">
            <span className="font-mono-data text-[15px] font-extrabold tracking-[0.14em]">
              TURING
            </span>
            <span
              className="font-mono-data text-[15px] font-medium tracking-[0.14em] opacity-65"
              style={{ color: 'var(--ink-secondary)' }}
            >
              TESTING
            </span>
          </span>
        </button>

        {/* Right: Quiet progress counter (in quiz) + clean borderless icon buttons */}
        <div className="pointer-events-auto flex items-center gap-2">
          {stage === 'quiz' && (
            <span
              className="font-mono-data text-[13px] font-semibold mr-1.5"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
          )}

          {(stage === 'quiz' || stage === 'result') && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onReset();
              }}
              aria-label="重新开始"
              title="返回首页"
              className="pressable icon-btn flex items-center justify-center w-9 h-9 rounded-full cursor-pointer"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <RotateCcw className="w-[18px] h-[18px]" strokeWidth={1.9} />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? '开启微音效' : '静音'}
            title={muted ? '开启微音效' : '静音'}
            className="pressable icon-btn flex items-center justify-center w-9 h-9 rounded-full cursor-pointer"
            style={{ color: muted ? 'var(--ink-muted)' : 'var(--ink-primary)' }}
          >
            {muted ? (
              <VolumeX className="w-[18px] h-[18px]" strokeWidth={1.9} />
            ) : (
              <Volume2 className="w-[18px] h-[18px]" strokeWidth={1.9} />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
