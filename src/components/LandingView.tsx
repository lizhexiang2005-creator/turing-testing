import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import type { SharedPkPayload } from '../core/types';
import { getTierById } from '../core/scoring';
import { soundEngine } from '../lib/soundEngine';

interface LandingViewProps {
  onStart: () => void;
  friendChallenge: SharedPkPayload | null;
  onDismissChallenge: () => void;
}

export function LandingView({
  onStart,
  friendChallenge,
  onDismissChallenge,
}: LandingViewProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
        e.preventDefault();
        soundEngine.playSelect();
        onStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStart]);

  const friendTier = friendChallenge ? getTierById(friendChallenge.t) : null;

  return (
    <motion.section
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, filter: 'blur(3px)' }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      className="w-full max-w-[740px] mx-auto px-2 flex flex-col items-center text-center"
    >
      {/* Optional Friend PK Ribbon */}
      {friendChallenge && friendTier && (
        <div className="liquid-glass rounded-full pl-4 pr-2.5 py-2 mb-8 inline-flex items-center gap-3 max-w-full">
          <span className="text-[13px] sm:text-[14px] font-semibold truncate">
            {friendChallenge.n} 发起 PK · 人机度{' '}
            <span className="font-mono-data" style={{ color: 'var(--accent-primary)' }}>
              {friendChallenge.s.toFixed(1)}%
            </span>
            （{friendTier.title}）
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onDismissChallenge();
            }}
            aria-label="退出好友 PK 模式"
            className="pressable w-7 h-7 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
            style={{ backgroundColor: 'var(--surface-tint)', color: 'var(--ink-secondary)' }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Expressive Painterly Motif — Pure visual craft, no boxing */}
      <div className="relative mb-6 sm:mb-8 flex items-center justify-center">
        <svg
          width="164"
          height="106"
          viewBox="0 0 172 112"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          <motion.path
            initial={shouldReduceMotion ? undefined : { rotate: -8, scale: 0.92 }}
            animate={shouldReduceMotion ? undefined : { rotate: 0, scale: 1 }}
            transition={{ type: 'spring', duration: 0.7, bounce: 0.24 }}
            d="M22 68 C 14 34, 46 10, 78 24 C 98 32, 100 68, 76 86 C 52 104, 28 94, 22 68 Z"
            fill="#1E4ED8"
            opacity="0.92"
          />
          <motion.circle
            initial={shouldReduceMotion ? undefined : { y: 8, opacity: 0 }}
            animate={shouldReduceMotion ? undefined : { y: 0, opacity: 1 }}
            transition={{ delay: 0.08, type: 'spring', duration: 0.65, bounce: 0.22 }}
            cx="126"
            cy="42"
            r="27"
            fill="#F2B705"
          />
          <motion.path
            initial={shouldReduceMotion ? undefined : { pathLength: 0.2, opacity: 0 }}
            animate={shouldReduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.14, duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
            d="M44 58 C 66 86, 114 90, 146 60"
            stroke="#D94929"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="58" cy="46" r="4.2" fill="#FAF4E8" />
          <circle cx="118" cy="40" r="4.2" fill="#191716" />
        </svg>
      </div>

      {/* Headline */}
      <h1 className="font-serif-editorial heading-balance text-[40px] sm:text-[62px] font-black leading-[1.12] tracking-[-0.03em] mb-5 sm:whitespace-nowrap">
        <span className="relative inline-block mr-1">
          人类
          <svg
            aria-hidden="true"
            viewBox="0 0 110 14"
            fill="none"
            className="absolute -bottom-1.5 left-0 w-full h-[11px]"
            style={{ color: 'var(--accent-primary)' }}
          >
            <path
              d="M3 10.5C24 3.5 52 2.5 76 7.5C90 10.2 100 7.2 107 4.2"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
        图灵测试
      </h1>

      {/* Credible, intriguing subtitle without leaking test mechanics */}
      <p
        className="text-[16px] sm:text-[18px] leading-[1.68] max-w-[500px] mb-10 heading-balance"
        style={{ color: 'var(--ink-secondary)' }}
      >
        基于经典图灵实验与认知心理学模型，60 秒测出你的碳基含人量。
      </p>

      {/* Single Clean Sculptural Primary CTA */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playSelect();
          onStart();
        }}
        className="pressable primary-btn w-full max-w-[290px] min-h-[58px] px-8 rounded-full font-semibold text-[17px] flex items-center justify-center gap-2.5 cursor-pointer shadow-lg"
        style={{
          backgroundColor: 'var(--accent-primary)',
          color: 'var(--accent-cta-ink)',
        }}
      >
        <span>{friendChallenge ? '接受挑战 · 开始测试' : '开始图灵测试'}</span>
        <ArrowRight className="w-5 h-5" strokeWidth={2.2} />
      </button>

      <p
        className="mt-5 text-[12px] font-mono-data"
        style={{ color: 'var(--ink-muted)' }}
      >
        10 轮盲测 · 凭直觉作答 · 可与好友互测 PK
      </p>
    </motion.section>
  );
}
