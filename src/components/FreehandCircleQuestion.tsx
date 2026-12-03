import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Pencil } from 'lucide-react';
import type { FreehandCircleQuestion as FreehandCircleQ, QuestionAnswerRecord } from '../core/types';
import { evaluateFreehandCircle } from '../core/scoring';
import { soundEngine } from '../lib/soundEngine';

interface FreehandCircleQuestionProps {
  question: FreehandCircleQ;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

interface Pt {
  x: number;
  y: number;
}

/**
 * Pure blind freehand circle pad:
 * ZERO ideal dashed circle overlay, ZERO circularity % badge, ZERO verdict spoilers!
 * Stroke gently pulses once on release and glides directly to the next question.
 */
export function FreehandCircleQuestion({ question, onAnswer }: FreehandCircleQuestionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [points, setPoints] = useState<Pt[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shortHint, setShortHint] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement>(null);
  const mountedAtRef = useRef(performance.now());
  const retriesRef = useRef(0);
  const pointsRef = useRef<Pt[]>([]);

  useEffect(() => {
    setPoints([]);
    pointsRef.current = [];
    setIsDrawing(false);
    setSubmitted(false);
    setShortHint(null);
    mountedAtRef.current = performance.now();
    retriesRef.current = 0;
  }, [question.id]);

  const toLocalPoint = (clientX: number, clientY: number): Pt => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 440,
      y: ((clientY - rect.top) / rect.height) * 260,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (submitted) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toLocalPoint(e.clientX, e.clientY);
    pointsRef.current = [pt];
    setPoints([pt]);
    setIsDrawing(true);
    setShortHint(null);
    soundEngine.playTap();
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawing || submitted) return;
    const pt = toLocalPoint(e.clientX, e.clientY);
    const prev = pointsRef.current[pointsRef.current.length - 1];
    if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 3) {
      pointsRef.current.push(pt);
      setPoints([...pointsRef.current]);
    }
  };

  const handlePointerUp = () => {
    if (!isDrawing || submitted) return;
    setIsDrawing(false);
    const pts = pointsRef.current;

    if (pts.length < 10) {
      retriesRef.current += 1;
      setPoints([]);
      pointsRef.current = [];
      setShortHint('笔画太短啦，一笔画出一个完整的圆再松手');
      soundEngine.playTap();
      return;
    }

    setSubmitted(true);
    soundEngine.playSelect();

    const evalRes = evaluateFreehandCircle(pts);
    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'freehand-circle',
      reactionMs: Math.round(performance.now() - mountedAtRef.current),
      hesitationCount: retriesRef.current,
      delta: evalRes.delta,
      circlePerfection: evalRes.perfection,
    };

    window.setTimeout(() => {
      onAnswer(record);
    }, 260);
  };

  const pathData =
    points.length > 1
      ? points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
      : '';

  return (
    <div className="flex flex-col items-center">
      <motion.div
        animate={
          submitted && !shouldReduceMotion ? { scale: [1, 1.015, 0.99] } : { scale: 1 }
        }
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[460px] mb-4"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 440 260"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full aspect-[440/260] rounded-[22px] touch-none select-none cursor-crosshair"
          style={{
            backgroundColor: 'var(--surface-tint)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1.5px dashed var(--border-strong)',
          }}
          aria-label="徒手画圆画布"
        >
          {points.length === 0 && (
            <g opacity="0.55" style={{ color: 'var(--ink-secondary)' }}>
              <circle cx="220" cy="130" r="3" fill="currentColor" />
              <text
                x="220"
                y="162"
                textAnchor="middle"
                fill="currentColor"
                fontSize="13"
                fontFamily="var(--font-sans)"
              >
                按住直接一笔画个圆
              </text>
            </g>
          )}

          {pathData && (
            <path
              d={pathData}
              stroke="var(--accent-primary)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          )}
        </svg>
      </motion.div>

      <div className="min-h-[36px] flex items-center justify-center text-center px-2">
        {shortHint ? (
          <p className="text-[14px] font-medium" style={{ color: '#F5CB2F' }}>
            {shortHint}
          </p>
        ) : (
          <p
            className="text-[13px] flex items-center gap-1.5"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>一笔画出，松手即进入下一题</span>
          </p>
        )}
      </div>
    </div>
  );
}
