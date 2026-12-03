import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import type { AiDetectorQuestion as AiDetectorQ, QuestionAnswerRecord } from '../core/types';
import { evaluateAiDetector } from '../core/scoring';
import { soundEngine } from '../lib/soundEngine';

interface AiDetectorQuestionProps {
  question: AiDetectorQ;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

/**
 * Pure blind AI-vs-Human statement picker:
 * ZERO countdown bar, ZERO "真人类 / AI味" reveal badges, ZERO verdict spoilers!
 * Reaction speed is still captured silently in the background.
 */
export function AiDetectorQuestion({ question, onAnswer }: AiDetectorQuestionProps) {
  const shouldReduceMotion = useReducedMotion();
  const items = useMemo(() => {
    const humanFirst = Math.random() > 0.5;
    const list = [
      { key: 'human', isHuman: true, ...question.humanMessage },
      { key: 'bot', isHuman: false, ...question.botMessage },
    ];
    return humanFirst ? list : [list[1], list[0]];
  }, [question]);

  const [pickedKey, setPickedKey] = useState<string | null>(null);
  const mountedAtRef = useRef(performance.now());
  const lockedRef = useRef(false);

  useEffect(() => {
    mountedAtRef.current = performance.now();
    lockedRef.current = false;
    setPickedKey(null);
  }, [question]);

  const commitChoice = (key: string, isKeyboard: boolean) => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setPickedKey(key);
    soundEngine.playSelect();

    const picked = items.find((i) => i.key === key);
    const correct = Boolean(picked?.isHuman);
    const reactionMs = Math.round(performance.now() - mountedAtRef.current);
    const evalRes = evaluateAiDetector(correct, false);

    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'ai-detector',
      reactionMs,
      hesitationCount: reactionMs > 6500 ? 1 : 0,
      delta: evalRes.delta,
      aiDetectorCorrect: correct,
      aiDetectorTimedOut: false,
    };

    const delay = isKeyboard ? 80 : 220;
    window.setTimeout(() => {
      onAnswer(record);
    }, delay);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lockedRef.current) return;
      if (e.key === '1') {
        e.preventDefault();
        commitChoice(items[0].key, true);
      } else if (e.key === '2') {
        e.preventDefault();
        commitChoice(items[1].key, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [items]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
      {items.map((item, idx) => {
        const isPicked = pickedKey === item.key;
        return (
          <motion.button
            key={item.key}
            type="button"
            disabled={pickedKey !== null}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.26,
              delay: shouldReduceMotion ? 0 : idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={() => commitChoice(item.key, false)}
            className={`pressable p-5 sm:p-6 rounded-[22px] text-left cursor-pointer flex flex-col justify-between min-h-[164px] ${
              idx === 0 ? 'slip-tilted-left' : 'slip-tilted-right'
            }`}
            style={{
              backgroundColor: isPicked ? 'var(--accent-primary)' : 'var(--surface-tint)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: `1.5px solid ${
                isPicked ? 'var(--accent-primary)' : 'var(--border-strong)'
              }`,
              color: isPicked ? 'var(--accent-cta-ink)' : 'var(--ink-primary)',
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <span
                className="font-mono-data text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"
                style={{
                  backgroundColor: isPicked
                    ? 'rgba(255,255,255,0.22)'
                    : 'var(--accent-primary)',
                  color: 'var(--accent-cta-ink)',
                }}
              >
                {isPicked && <Check className="w-3 h-3" strokeWidth={2.8} />}
                <span>{idx === 0 ? '样本 A' : '样本 B'}</span>
              </span>
            </div>
            <p className="font-serif-editorial text-[16px] leading-[1.62] font-semibold">
              “{item.text}”
            </p>
          </motion.button>
        );
      })}
    </div>
  );
}
