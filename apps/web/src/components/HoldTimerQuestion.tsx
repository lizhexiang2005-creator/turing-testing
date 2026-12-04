import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { HoldTimerQuestion as HoldTimerQ, QuestionAnswerRecord } from '@turing/core';
import { evaluateHoldTimer } from '@turing/core';
import { soundEngine } from '../lib/soundEngine';

interface HoldTimerQuestionProps {
  question: HoldTimerQ;
  onAnswer: (record: QuestionAnswerRecord) => void;
  onInkSpread?: (val: number) => void;
}

/**
 * Pure blind time-estimation disc:
 * ZERO visible stopwatch digits, ZERO mid-test verdict spoilers!
 * Instead, holding radiates organic watercolor ripples across the canvas;
 * releasing smoothly locks in and glides directly to the next question.
 */
export function HoldTimerQuestion({
  question,
  onAnswer,
  onInkSpread,
}: HoldTimerQuestionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'holding' | 'locked'>('idle');
  const [shortHint, setShortHint] = useState<string | null>(null);

  const mountedAtRef = useRef(performance.now());
  const holdStartRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const retriesRef = useRef(0);

  const cleanupRaf = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => {
    mountedAtRef.current = performance.now();
    setPhase('idle');
    setShortHint(null);
    onInkSpread?.(0);
    return () => {
      cleanupRaf();
      onInkSpread?.(0);
    };
  }, [question.id, onInkSpread]);

  const targetSecLabel = (question.targetMs / 1000).toFixed(
    question.targetMs % 1000 === 0 ? 0 : 1,
  );

  const startHold = () => {
    if (phase !== 'idle') return;
    setShortHint(null);
    setPhase('holding');
    const start = performance.now();
    holdStartRef.current = start;
    soundEngine.playHoldPulse(0);

    const tick = () => {
      if (holdStartRef.current === null) return;
      const nowElapsed = performance.now() - holdStartRef.current;
      const maxHoldMs = Math.max(6800, question.targetMs * 1.9);
      onInkSpread?.(Math.min(1, nowElapsed / (question.targetMs * 1.4)));
      if (nowElapsed >= maxHoldMs) {
        endHold();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const endHold = () => {
    if (holdStartRef.current === null) return;
    const durationMs = Math.round(performance.now() - holdStartRef.current);
    holdStartRef.current = null;
    cleanupRaf();

    if (durationMs < 320) {
      retriesRef.current += 1;
      setPhase('idle');
      onInkSpread?.(0);
      setShortHint(`按得太短了，再按住凭感觉默数 ${targetSecLabel} 秒`);
      soundEngine.playTap();
      return;
    }

    setPhase('locked');
    soundEngine.playSelect();

    const evalRes = evaluateHoldTimer(durationMs, question.targetMs);
    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'hold-timer',
      reactionMs: Math.round(performance.now() - mountedAtRef.current),
      hesitationCount: retriesRef.current,
      delta: evalRes.delta,
      holdDurationMs: durationMs,
      holdErrorMs: evalRes.errorMs,
      holdTargetMs: question.targetMs,
    };

    // Crisp, immediate glide to next question — no spoiler wait!
    window.setTimeout(() => {
      onAnswer(record);
    }, 240);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        if (phase === 'idle') startHold();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (holdStartRef.current !== null) endHold();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [phase]);

  return (
    <div className="flex flex-col items-center py-6">
      <div className="relative flex items-center justify-center">
        {/* Expanding blind watercolor ripples while holding */}
        {phase === 'holding' && !shouldReduceMotion && (
          <>
            <span
              aria-hidden="true"
              className="hold-ripple-ring pointer-events-none absolute w-[178px] h-[178px] rounded-full"
              style={{ border: '2px solid var(--accent-primary)' }}
            />
            <span
              aria-hidden="true"
              className="hold-ripple-ring pointer-events-none absolute w-[178px] h-[178px] rounded-full"
              style={{
                border: '1.5px solid var(--accent-primary)',
                animationDelay: '0.65s',
              }}
            />
          </>
        )}

        {/* Sculptural Blind Hold Disc */}
        <motion.button
          type="button"
          disabled={phase === 'locked'}
          onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            startHold();
          }}
          onPointerUp={() => endHold()}
          onPointerCancel={() => endHold()}
          animate={
            shouldReduceMotion
              ? undefined
              : phase === 'holding'
              ? { scale: 0.92 }
              : phase === 'locked'
              ? { scale: 1.04 }
              : { scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="relative z-10 w-[178px] h-[178px] rounded-full flex flex-col items-center justify-center select-none touch-none cursor-pointer"
          style={{
            backgroundColor:
              phase === 'holding' || phase === 'locked'
                ? 'var(--accent-primary)'
                : 'var(--surface-tint)',
            color:
              phase === 'holding' || phase === 'locked'
                ? 'var(--accent-cta-ink)'
                : 'var(--ink-primary)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1.5px solid var(--border-strong)',
            boxShadow:
              phase === 'holding'
                ? '0 24px 52px -12px rgba(35, 102, 94, 0.42)'
                : '0 14px 36px -12px rgba(22, 38, 35, 0.16)',
            transition: 'background-color 220ms ease, color 220ms ease, box-shadow 260ms ease',
          }}
        >
          <span className="font-serif-editorial text-[26px] font-bold leading-none mb-2">
            {phase === 'idle' ? '按住' : phase === 'holding' ? '默数中' : '已记录'}
          </span>
          <span className="text-[12px] opacity-80">
            {phase === 'idle'
              ? `感受 ${targetSecLabel} 秒`
              : phase === 'holding'
              ? '觉得够了就松手'
              : '进入下一题'}
          </span>
        </motion.button>
      </div>

      {/* Minimal hint */}
      <div className="min-h-[36px] mt-7 flex items-center justify-center text-center px-2">
        {shortHint ? (
          <p className="text-[14px] font-medium" style={{ color: 'var(--signal-bot)' }}>
            {shortHint}
          </p>
        ) : (
          <p className="text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
            <span className="hidden sm:inline">
              按住上方圆环，或直接长按键盘 <span className="font-mono-data font-semibold">Space</span> 空格键
            </span>
            <span className="sm:hidden">用手指按住圆环，凭感觉松手</span>
          </p>
        )}
      </div>
    </div>
  );
}
