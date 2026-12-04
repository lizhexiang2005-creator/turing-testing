import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { QuestionAnswerRecord, RandomCoinQuestion as RandomCoinQ } from '../core/types';
import { evaluateRandomCoin } from '../core/scoring';
import { soundEngine } from '../lib/soundEngine';

interface RandomCoinQuestionProps {
  question: RandomCoinQ;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

/**
 * Pure blind pseudo-randomness tapper:
 * Crisp 3D coin flip into 8 slots, ZERO Gambler's Fallacy spoiler at the end!
 */
export function RandomCoinQuestion({ question, onAnswer }: RandomCoinQuestionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [sequence, setSequence] = useState<('H' | 'T')[]>([]);
  const mountedAtRef = useRef(performance.now());
  const lockedRef = useRef(false);

  useEffect(() => {
    setSequence([]);
    mountedAtRef.current = performance.now();
    lockedRef.current = false;
  }, [question.id]);

  const pushSide = (side: 'H' | 'T') => {
    if (lockedRef.current) return;
    const next = [...sequence, side];
    setSequence(next);

    if (next.length < question.totalTaps) {
      soundEngine.playTap();
      return;
    }

    lockedRef.current = true;
    soundEngine.playSelect();
    const evalRes = evaluateRandomCoin(next);

    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'random-coin',
      reactionMs: Math.round(performance.now() - mountedAtRef.current),
      hesitationCount: 0,
      delta: evalRes.delta,
      randomSwitches: evalRes.switches,
      randomMaxStreak: evalRes.maxStreak,
    };

    window.setTimeout(() => {
      onAnswer(record);
    }, 260);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lockedRef.current) return;
      if (e.key === '1' || e.key === 'ArrowLeft' || e.key.toLowerCase() === 'f') {
        e.preventDefault();
        pushSide('H');
      } else if (e.key === '2' || e.key === 'ArrowRight' || e.key.toLowerCase() === 'j') {
        e.preventDefault();
        pushSide('T');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sequence]);

  const leftLabel = question.leftLabel ?? '正';
  const rightLabel = question.rightLabel ?? '反';

  return (
    <div className="flex flex-col items-center py-2">
      {/* 8-Slot Strip with crisp 3D coin-flip micro-spin */}
      <div
        className="flex items-center justify-center gap-2 sm:gap-2.5 mb-9 flex-wrap"
        style={{ perspective: 600 }}
      >
        {Array.from({ length: question.totalTaps }).map((_, idx) => {
          const val = sequence[idx];
          const isH = val === 'H';
          return (
            <motion.div
              key={idx}
              initial={false}
              animate={
                val
                  ? shouldReduceMotion
                    ? { opacity: 1 }
                    : { rotateY: [88, 0], scale: [0.88, 1.05, 1], opacity: 1 }
                  : { rotateY: 0, scale: 1, opacity: 0.45 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-serif-editorial text-[16px] font-bold select-none"
              style={{
                backgroundColor: val
                  ? isH
                    ? '#DC3424'
                    : '#1B52C6'
                  : 'var(--surface-tint)',
                color: val ? '#FFFDF8' : 'var(--ink-muted)',
                border: val ? 'none' : '1.5px dashed var(--border-strong)',
              }}
            >
              {val ? (isH ? leftLabel : rightLabel) : idx + 1}
            </motion.div>
          );
        })}
      </div>

      {/* Two Sculptural Coin Tap Discs */}
      <div className="flex items-center justify-center gap-6 sm:gap-9 mb-6">
        <button
          type="button"
          disabled={sequence.length >= question.totalTaps}
          onClick={() => pushSide('H')}
          className="pressable w-[124px] h-[124px] sm:w-[138px] sm:h-[138px] rounded-full flex items-center justify-center cursor-pointer shadow-lg"
          style={{
            backgroundColor: '#DC3424',
            color: '#FFFDF8',
          }}
        >
          <span className="font-serif-editorial text-[34px] font-black leading-none">
            {leftLabel}
          </span>
        </button>

        <button
          type="button"
          disabled={sequence.length >= question.totalTaps}
          onClick={() => pushSide('T')}
          className="pressable w-[124px] h-[124px] sm:w-[138px] sm:h-[138px] rounded-full flex items-center justify-center cursor-pointer shadow-lg"
          style={{
            backgroundColor: '#1B52C6',
            color: '#FFFDF8',
          }}
        >
          <span className="font-serif-editorial text-[34px] font-black leading-none">
            {rightLabel}
          </span>
        </button>
      </div>

      <p className="font-mono-data text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
        还剩 {Math.max(0, question.totalTaps - sequence.length)} 次
      </p>
    </div>
  );
}
