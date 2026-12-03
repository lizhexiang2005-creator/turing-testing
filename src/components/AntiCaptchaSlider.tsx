import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Check, MoveHorizontal } from 'lucide-react';
import type { AntiCaptchaSliderQuestion as AntiCaptchaQ, QuestionAnswerRecord } from '../core/types';
import { evaluateAntiCaptchaSlider } from '../core/scoring';
import { soundEngine } from '../lib/soundEngine';

interface AntiCaptchaSliderProps {
  question: AntiCaptchaQ;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

/**
 * Pure blind direct-manipulation hanging frame:
 * ZERO ruler, ZERO slider, ZERO angle spoilers before OR after confirming.
 * Uses spring-damped rotation so the painting settles physically on its brass pin.
 */
export function AntiCaptchaSlider({ question, onAnswer }: AntiCaptchaSliderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [angle, setAngle] = useState(question.initialAngle);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const rawAngle = useMotionValue(question.initialAngle);
  const springAngle = useSpring(rawAngle, { stiffness: 260, damping: 18, mass: 0.7 });

  const nailRef = useRef<HTMLSpanElement>(null);
  const mountedAtRef = useRef(performance.now());
  const grabOffsetRef = useRef(0);
  const lastAngleRef = useRef(question.initialAngle);
  const lastDirRef = useRef(0);
  const reversalsRef = useRef(0);
  const lastTickBucketRef = useRef(Math.round(question.initialAngle / 3));

  useEffect(() => {
    setAngle(question.initialAngle);
    rawAngle.jump(question.initialAngle);
    setIsDragging(false);
    setHasInteracted(false);
    setSubmitted(false);
    mountedAtRef.current = performance.now();
    lastAngleRef.current = question.initialAngle;
    lastDirRef.current = 0;
    reversalsRef.current = 0;
    lastTickBucketRef.current = Math.round(question.initialAngle / 3);
  }, [question.id, question.initialAngle, rawAngle]);

  const updateAngle = (rawNext: number) => {
    const clamped = Math.max(-32, Math.min(32, Math.round(rawNext * 2) / 2));
    const diff = clamped - lastAngleRef.current;
    const dir = diff > 0 ? 1 : diff < 0 ? -1 : 0;
    if (dir !== 0 && lastDirRef.current !== 0 && dir !== lastDirRef.current) {
      reversalsRef.current += 1;
    }
    if (dir !== 0) lastDirRef.current = dir;
    lastAngleRef.current = clamped;

    const bucket = Math.round(clamped / 3);
    if (bucket !== lastTickBucketRef.current) {
      lastTickBucketRef.current = bucket;
      soundEngine.playSliderTick();
    }
    setAngle(clamped);
    rawAngle.set(clamped);
    setHasInteracted(true);
  };

  const getPointerAngleFromNail = (clientX: number, clientY: number): number => {
    if (!nailRef.current) return 0;
    const rect = nailRef.current.getBoundingClientRect();
    const pivotX = rect.left + rect.width / 2;
    const pivotY = rect.top + rect.height / 2;
    const dx = clientX - pivotX;
    const dy = Math.max(24, clientY - pivotY);
    return (-Math.atan2(dx, dy) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (submitted || isDragging) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pointerAngle = getPointerAngleFromNail(e.clientX, e.clientY);
    grabOffsetRef.current = lastAngleRef.current - pointerAngle;
    setIsDragging(true);
    soundEngine.playTap();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || submitted) return;
    const pointerAngle = getPointerAngleFromNail(e.clientX, e.clientY);
    updateAngle(pointerAngle + grabOffsetRef.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
  };

  const handleConfirm = () => {
    if (submitted) return;
    setSubmitted(true);
    setIsDragging(false);
    soundEngine.playSelect();

    const evalRes = evaluateAntiCaptchaSlider(lastAngleRef.current);
    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'anti-captcha-slider',
      reactionMs: Math.round(performance.now() - mountedAtRef.current),
      hesitationCount: Math.min(5, Math.floor(reversalsRef.current / 2)),
      delta: evalRes.delta,
      sliderAngle: lastAngleRef.current,
    };

    window.setTimeout(() => {
      onAnswer(record);
    }, 220);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitted) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        updateAngle(lastAngleRef.current + 1.5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        updateAngle(lastAngleRef.current - 1.5);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleConfirm();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitted]);

  return (
    <div className="flex flex-col items-center">
      {/* Directly draggable hanging painting with physical damped spring settle */}
      <div className="w-full h-[238px] flex flex-col items-center justify-start pt-3 relative mb-4 select-none">
        <span
          ref={nailRef}
          aria-hidden="true"
          className="relative z-20 w-3.5 h-3.5 rounded-full"
          style={{
            backgroundColor: '#A67C37',
            border: '2px solid #2D1F14',
            boxShadow: '0 2px 6px rgba(45, 31, 20, 0.35)',
          }}
        />

        <motion.div
          role="slider"
          tabIndex={0}
          aria-label="直接拖动调整画框倾斜角度"
          aria-valuemin={-32}
          aria-valuemax={32}
          aria-valuenow={angle}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="flex flex-col items-center -mt-1.5 touch-none outline-none"
          style={{
            transformOrigin: 'top center',
            rotate: shouldReduceMotion ? angle : isDragging ? rawAngle : springAngle,
            cursor: submitted ? 'default' : isDragging ? 'grabbing' : 'grab',
          }}
        >
          <svg
            width="116"
            height="36"
            viewBox="0 0 116 36"
            fill="none"
            aria-hidden="true"
            style={{ color: '#6E5136' }}
          >
            <path d="M58 2L14 36M58 2L102 36" stroke="currentColor" strokeWidth="1.6" />
          </svg>

          <div
            className="w-[186px] h-[142px] rounded-[5px] p-3 flex items-center justify-center"
            style={{
              backgroundColor: '#FCF6E9',
              border: `5px solid ${isDragging ? '#9E2B25' : '#4A331E'}`,
              boxShadow: isDragging
                ? '0 26px 46px -10px rgba(45, 31, 20, 0.34)'
                : '0 18px 34px -8px rgba(45, 31, 20, 0.26)',
              transform: isDragging ? 'scale(1.035)' : 'scale(1)',
              transition:
                'transform 180ms var(--ease-out), border-color 180ms ease, box-shadow 180ms ease',
            }}
          >
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ border: '1.5px solid #C8963E' }}
            >
              <svg
                width="86"
                height="66"
                viewBox="0 0 74 56"
                fill="none"
                aria-hidden="true"
                style={{ color: '#2D1F14' }}
              >
                <path
                  d="M17 21L21 8L31 16H43L53 8L57 21C60 25 61 30 61 35C61 45 50 51 37 51C24 51 13 45 13 35C13 30 14 25 17 21Z"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <circle cx="29" cy="31" r="2.2" fill="currentColor" />
                <circle cx="45" cy="30.5" r="2.2" fill="currentColor" />
                <path
                  d="M32.5 37.5C34 39.2 35.8 39.6 37 39.2C38.5 39.7 40.3 39.1 41.5 37.3"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M8 32L15 33M8 37L15 36.5M66 32L59 33M66 37L59 36.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      <p
        className="text-[13px] flex items-center gap-1.5 mb-5"
        style={{ color: 'var(--ink-secondary)' }}
      >
        <MoveHorizontal className="w-4 h-4 opacity-75" />
        <span>
          {hasInteracted ? '觉得舒服就点下方确认' : '直接按住画框左右摆动，凭手感停下'}
        </span>
      </p>

      <button
        type="button"
        disabled={submitted}
        onClick={handleConfirm}
        className="pressable primary-btn w-full max-w-[300px] min-h-[54px] px-7 rounded-full font-semibold text-[16px] flex items-center justify-center gap-2 cursor-pointer shadow-md"
        style={{
          backgroundColor: 'var(--accent-primary)',
          color: 'var(--accent-cta-ink)',
        }}
      >
        <Check className="w-4 h-4" strokeWidth={2.4} />
        <span>差不多得了，就这样</span>
      </button>
    </div>
  );
}
