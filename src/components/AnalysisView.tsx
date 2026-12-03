import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import type { TestResult } from '../core/types';
import { soundEngine } from '../lib/soundEngine';

interface AnalysisViewProps {
  result: TestResult;
  onComplete: () => void;
}

export function AnalysisView({ result, onComplete }: AnalysisViewProps) {
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  const lines = [
    '校准经典图灵实验基准模型',
    '综合评估你的直觉倾向与行为特征',
    `生成专属判定档案 ${result.specimenNo}`,
  ];

  useEffect(() => {
    soundEngine.playAnalysisTick(0);
    const t1 = window.setTimeout(() => {
      setStep(1);
      soundEngine.playAnalysisTick(1);
    }, 430);
    const t2 = window.setTimeout(() => {
      setStep(2);
      soundEngine.playAnalysisTick(2);
    }, 880);
    const t3 = window.setTimeout(() => {
      setStep(3);
      onComplete();
    }, 1400);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <motion.section
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, filter: 'blur(3px)' }}
      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
      className="w-full max-w-[480px] mx-auto text-center px-3"
      aria-live="polite"
    >
      <div className="flex items-center justify-center gap-3 mb-6" aria-hidden="true">
        {['var(--pigment-1)', 'var(--pigment-2)', 'var(--pigment-3)'].map((bg, i) => (
          <motion.span
            key={bg}
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 0.9,
              delay: i * 0.16,
              ease: 'easeInOut',
            }}
            className="w-3.5 h-3.5 rounded-full"
            style={{ backgroundColor: bg }}
          />
        ))}
      </div>

      <h2 className="font-serif-editorial text-[26px] sm:text-[30px] font-bold mb-6">
        正在演算你的人机相似度…
      </h2>

      <ul className="flex flex-col gap-3 text-left max-w-[400px] mx-auto">
        {lines.map((line, idx) => {
          const done = step > idx;
          return (
            <li
              key={line}
              className="flex items-center gap-3 text-[13px] px-4 py-2.5 rounded-full"
              style={{
                backgroundColor: step >= idx ? 'var(--surface-tint)' : 'transparent',
                color: step >= idx ? 'var(--ink-primary)' : 'var(--ink-muted)',
                opacity: step >= idx ? 1 : 0.35,
                transition: 'opacity 180ms ease, background-color 180ms ease',
              }}
            >
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: done ? 'var(--accent-primary)' : 'transparent',
                  border: `1.5px solid ${done ? 'var(--accent-primary)' : 'var(--border-strong)'}`,
                  color: done ? 'var(--accent-cta-ink)' : 'var(--ink-muted)',
                }}
              >
                {done ? (
                  <Check className="w-3 h-3" strokeWidth={2.8} />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                )}
              </span>
              <span className="font-mono-data leading-[1.4]">{line}</span>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}
