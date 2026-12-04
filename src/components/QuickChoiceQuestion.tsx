import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import type { ArtEraTheme } from '../core/artEras';
import type { ChoiceOption, QuestionAnswerRecord, QuickChoiceQuestion as QuickChoiceQ } from '../core/types';
import { soundEngine } from '../lib/soundEngine';

interface QuickChoiceQuestionProps {
  question: QuickChoiceQ;
  era: ArtEraTheme;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuickChoiceQuestion({ question, era, onAnswer }: QuickChoiceQuestionProps) {
  const shouldReduceMotion = useReducedMotion();

  // Randomize option order per question mount so players cannot game A/B/C/D positions
  const shuffledOptions = useMemo(() => {
    const copy = [...question.options];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [question]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viaKeyboard, setViaKeyboard] = useState(false);
  const startTimeRef = useRef<number>(performance.now());
  const hoveredIdsRef = useRef<string[]>([]);
  const lockedRef = useRef(false);

  useEffect(() => {
    startTimeRef.current = performance.now();
    hoveredIdsRef.current = [];
    lockedRef.current = false;
    setSelectedId(null);
    setViaKeyboard(false);
  }, [question.id]);

  const commitChoice = (option: ChoiceOption, isKeyboard: boolean) => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setSelectedId(option.id);
    setViaKeyboard(isKeyboard);
    soundEngine.playSelect();

    const reactionMs = Math.max(150, Math.round(performance.now() - startTimeRef.current));
    const switches = Math.max(0, hoveredIdsRef.current.length - 2);
    const hesitationCount = switches >= 2 ? Math.min(4, Math.floor(switches / 2)) : 0;

    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'quick-choice',
      reactionMs,
      hesitationCount,
      delta: option.delta,
      choiceLabel: option.label,
    };

    const delay = isKeyboard ? 70 : 210;
    window.setTimeout(() => {
      onAnswer(record);
    }, delay);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lockedRef.current) return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < shuffledOptions.length) {
        e.preventDefault();
        commitChoice(shuffledOptions[idx], true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shuffledOptions]);

  const handleHoverOption = (optionId: string) => {
    const arr = hoveredIdsRef.current;
    if (arr[arr.length - 1] !== optionId) {
      arr.push(optionId);
    }
  };

  const delays = [0, 0.035, 0.065, 0.09];

  return (
    <div className="flex flex-col gap-3">
      {shuffledOptions.map((opt, idx) => {
        const isSelected = selectedId === opt.id;
        const pigment = era.palette[idx % era.palette.length];
        return (
          <motion.button
            key={opt.id}
            type="button"
            disabled={selectedId !== null}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.24,
              delay: shouldReduceMotion ? 0 : delays[idx] ?? 0,
              ease: [0.23, 1, 0.32, 1],
            }}
            onMouseEnter={() => handleHoverOption(opt.id)}
            onClick={() => commitChoice(opt, false)}
            className={`pressable art-choice relative overflow-hidden w-full min-h-[60px] px-5 py-3.5 rounded-full text-left flex items-center justify-between gap-3.5 cursor-pointer ${
              viaKeyboard ? '!transition-none' : ''
            }`}
            style={{
              backgroundColor: isSelected ? 'var(--accent-primary)' : undefined,
              borderColor: isSelected ? 'var(--accent-primary)' : undefined,
              color: isSelected ? 'var(--accent-cta-ink)' : 'var(--ink-primary)',
            }}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span
                className="font-mono-data w-7 h-7 rounded-full text-[12px] font-bold flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: isSelected ? 'rgba(255,255,255,0.22)' : pigment,
                  color: isSelected ? 'var(--accent-cta-ink)' : '#FFFDF8',
                }}
              >
                {isSelected ? (
                  <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                ) : (
                  LETTERS[idx] ?? idx + 1
                )}
              </span>
              <span className="text-[15px] sm:text-[16px] font-medium leading-[1.45]">
                {opt.label}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
