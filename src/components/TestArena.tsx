import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ArtEraTheme } from '../core/artEras';
import type { Question, QuestionAnswerRecord } from '../core/types';
import { QuickChoiceQuestion } from './QuickChoiceQuestion';
import { HoldTimerQuestion } from './HoldTimerQuestion';
import { AntiCaptchaSlider } from './AntiCaptchaSlider';
import { AiDetectorQuestion } from './AiDetectorQuestion';
import { RandomCoinQuestion } from './RandomCoinQuestion';
import { FreehandCircleQuestion } from './FreehandCircleQuestion';

interface TestArenaProps {
  question: Question;
  era: ArtEraTheme;
  index: number;
  total: number;
  onAnswer: (record: QuestionAnswerRecord) => void;
  onInkSpread?: (val: number) => void;
}

function getEraMotionVariants(style: ArtEraTheme['transitionStyle'], reduce: boolean) {
  if (reduce) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    };
  }
  switch (style) {
    case 'ink':
      return {
        initial: { opacity: 0, scale: 0.96, filter: 'blur(4px)' },
        animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
        exit: { opacity: 0, scale: 1.015, filter: 'blur(3px)' },
      };
    case 'wave':
      return {
        initial: { opacity: 0, y: 20, rotate: -0.6 },
        animate: { opacity: 1, y: 0, rotate: 0 },
        exit: { opacity: 0, y: -12, filter: 'blur(2px)' },
      };
    case 'geometric':
      return {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -18, filter: 'blur(2px)' },
      };
    case 'pop':
      return {
        initial: { opacity: 0, scale: 0.94, rotate: 0.9 },
        animate: { opacity: 1, scale: 1, rotate: 0 },
        exit: { opacity: 0, scale: 0.97, filter: 'blur(2px)' },
      };
    default:
      return {
        initial: { opacity: 0, y: 14, scale: 0.975 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -10, filter: 'blur(2px)' },
      };
  }
}

export function TestArena({
  question,
  era,
  index,
  total,
  onAnswer,
  onInkSpread,
}: TestArenaProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    onInkSpread?.(0);
  }, [question.id, onInkSpread]);

  const variants = getEraMotionVariants(era.transitionStyle, Boolean(shouldReduceMotion));

  return (
    <div className="w-full max-w-[660px] mx-auto px-1 sm:px-2">
      <AnimatePresence mode="wait">
        {/* Pure blind Turing arena — ZERO visible timers, ZERO discipline spoilers, asymmetric crisp motion */}
        <motion.div
          key={question.id}
          initial={variants.initial}
          animate={{
            ...variants.animate,
            transition: { duration: 0.27, ease: [0.22, 1, 0.36, 1] },
          }}
          exit={{
            ...variants.exit,
            transition: { duration: 0.17, ease: [0.4, 0, 1, 1] },
          }}
          className="w-full"
        >
          {/* Clean Question Prompt */}
          <div className="mb-8 sm:mb-9">
            <h2 className="font-serif-editorial heading-balance text-[28px] sm:text-[36px] font-bold leading-[1.28] mb-2.5">
              {question.prompt}
            </h2>
            {question.subtitle && (
              <p className="text-[15px] sm:text-[16px]" style={{ color: 'var(--ink-secondary)' }}>
                {question.subtitle}
              </p>
            )}
          </div>

          {/* 6 Interactive Turing Test Stations (all 100% blind, zero mid-test spoilers) */}
          {question.kind === 'quick-choice' && (
            <QuickChoiceQuestion question={question} era={era} onAnswer={onAnswer} />
          )}
          {question.kind === 'hold-timer' && (
            <HoldTimerQuestion
              question={question}
              onAnswer={onAnswer}
              onInkSpread={onInkSpread}
            />
          )}
          {question.kind === 'anti-captcha-slider' && (
            <AntiCaptchaSlider question={question} onAnswer={onAnswer} />
          )}
          {question.kind === 'ai-detector' && (
            <AiDetectorQuestion question={question} onAnswer={onAnswer} />
          )}
          {question.kind === 'random-coin' && (
            <RandomCoinQuestion question={question} onAnswer={onAnswer} />
          )}
          {question.kind === 'freehand-circle' && (
            <FreehandCircleQuestion question={question} onAnswer={onAnswer} />
          )}

          {/* Quiet silk-thread progress indicator (no numbers or distractions) */}
          <div
            className="mt-10 h-[2px] w-full rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--border-hairline)' }}
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${((index + 1) / total) * 100}%`,
                backgroundColor: 'var(--accent-primary)',
                transition: 'width 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
