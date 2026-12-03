import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Check, Pencil, RotateCcw, Share2, Swords } from 'lucide-react';
import type { TestResult } from '../core/types';
import { soundEngine } from '../lib/soundEngine';
import { HumanAuraArt } from './HumanAuraArt';

interface ResultPassCardProps {
  result: TestResult;
  onNicknameChange: (name: string) => void;
  onOpenShare: () => void;
  onQuickPk: () => void;
  onRestart: () => void;
  playStampOnMount?: boolean;
}

export function ResultPassCard({
  result,
  onNicknameChange,
  onOpenShare,
  onQuickPk,
  onRestart,
  playStampOnMount = true,
}: ResultPassCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const stampedRef = useRef(false);

  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(result.name);

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotX = useSpring(rawRotX, { stiffness: 150, damping: 18 });
  const rotY = useSpring(rawRotY, { stiffness: 150, damping: 18 });

  useEffect(() => {
    setDraftName(result.name);
  }, [result.name]);

  useEffect(() => {
    if (!playStampOnMount || stampedRef.current) return;
    stampedRef.current = true;
    const timer = window.setTimeout(() => {
      soundEngine.playStamp(result.passed);
    }, 260);
    return () => window.clearTimeout(timer);
  }, [playStampOnMount, result.passed]);

  useEffect(() => {
    if (editingName && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingName]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rawRotY.set((nx - 0.5) * 10);
    rawRotX.set(-(ny - 0.5) * 10);
  };

  const handlePointerLeave = () => {
    rawRotX.set(0);
    rawRotY.set(0);
  };

  const commitName = () => {
    setEditingName(false);
    const cleaned = draftName.trim().slice(0, 16) || '匿名人类';
    setDraftName(cleaned);
    if (cleaned !== result.name) {
      soundEngine.playTap();
      onNicknameChange(cleaned);
    }
  };

  const stampColor = result.passed ? '#1D6E49' : '#D13B2E';
  const stampSoft = result.passed ? 'rgba(29, 110, 73, 0.12)' : 'rgba(209, 59, 46, 0.12)';

  const axes = [
    { label: '逻辑冷酷', value: result.axes.coldLogic, dot: '#1E4ED8' },
    { label: '反应机械', value: result.axes.mechanical, dot: '#D13B2E' },
    { label: '情绪混沌', value: result.axes.emotionalChaos, dot: '#E88B2B' },
    { label: '碳基松弛', value: result.axes.humanChill, dot: '#1D6E49' },
  ];

  const dateStr = new Date(result.timestamp).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  return (
    <div className="w-full max-w-[880px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-10 items-center">
      {/* LEFT: Tactile Collectible Museum Art Print (Asymmetric tilted gallery plate!) */}
      <div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="md:col-span-6 flex justify-center"
        style={{ perspective: 1100 }}
      >
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: -1.2 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.2 }
              : { type: 'spring', duration: 0.56, bounce: 0.2 }
          }
          style={
            shouldReduceMotion
              ? undefined
              : { rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }
          }
          className="relative w-full max-w-[400px] rounded-[24px] p-4 sm:p-5"
          aria-label="专属生成的碳基抽象画典藏展票"
        >
          {/* Warm cream gallery paper mat */}
          <div
            className="rounded-[22px] p-4 sm:p-5 relative overflow-hidden"
            style={{
              backgroundColor: '#FFFDF8',
              color: '#191716',
              boxShadow: '0 28px 60px -16px rgba(25, 23, 22, 0.22), 0 2px 6px rgba(25, 23, 22, 0.06)',
              border: '1px solid rgba(25, 23, 22, 0.08)',
            }}
          >
            {/* Unique Generative Abstract Painting */}
            <HumanAuraArt
              axes={result.axes}
              botScore={result.botScore}
              specimenNo={result.specimenNo}
              passed={result.passed}
            />

            {/* Museum Print Caption Plate beneath artwork */}
            <div className="mt-4 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono-data text-[11px] opacity-55 mb-1">
                  {result.specimenNo} · {dateStr}
                </div>
                <div className="font-serif-editorial text-[20px] font-black leading-tight truncate">
                  {result.tier.title}
                </div>
                <div className="text-[12px] opacity-65 mt-1">
                  测试对象：{result.name}
                </div>
              </div>

              {/* Tilted Double-Ring Circular Rubber Stamp */}
              <motion.div
                initial={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.45, rotate: -24 }
                }
                animate={{ opacity: 1, scale: 1, rotate: -10 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.18 }
                    : { delay: 0.26, type: 'spring', stiffness: 360, damping: 20 }
                }
                className="shrink-0 w-[76px] h-[76px] rounded-full flex items-center justify-center select-none"
                style={{
                  color: stampColor,
                  backgroundColor: stampSoft,
                  border: `2px solid ${stampColor}`,
                }}
              >
                <div
                  className="w-[66px] h-[66px] rounded-full flex flex-col items-center justify-center text-center"
                  style={{ border: `1px dashed ${stampColor}` }}
                >
                  <span className="font-mono-data text-[8px] font-bold tracking-[0.08em]">
                    {result.passed ? 'PASSED' : 'BOT'}
                  </span>
                  <span className="font-serif-editorial text-[13px] font-black leading-tight">
                    {result.passed ? '确认碳基' : '疑似人机'}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* RIGHT: Open Unboxed Editorial Curator Verdict & Actions directly on Art Canvas! */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
        className="md:col-span-6 flex flex-col text-left px-1"
      >
        {/* Inline Editable Nickname */}
        <div className="mb-3 flex items-center gap-2">
          <span className="text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
            受测者：
          </span>
          {editingName ? (
            <div className="flex items-center gap-1.5">
              <input
                ref={inputRef}
                type="text"
                value={draftName}
                maxLength={16}
                onChange={(e) => setDraftName(e.target.value)}
                onBlur={commitName}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitName();
                  if (e.key === 'Escape') {
                    setDraftName(result.name);
                    setEditingName(false);
                  }
                }}
                aria-label="修改持证人署名"
                className="w-[160px] h-8 px-2.5 rounded-full text-[14px] font-bold"
                style={{
                  backgroundColor: 'var(--surface-hover)',
                  border: '1.5px solid var(--accent-primary)',
                  color: 'var(--ink-primary)',
                }}
              />
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={commitName}
                aria-label="保存署名"
                className="pressable w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-cta-ink)',
                }}
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setEditingName(true);
              }}
              className="pressable group inline-flex items-center gap-1.5 text-[15px] font-bold px-2.5 py-0.5 rounded-full cursor-pointer"
              style={{ backgroundColor: 'var(--surface-tint)' }}
            >
              <span>{result.name}</span>
              <Pencil className="w-3 h-3 opacity-55 group-hover:opacity-100" />
            </button>
          )}
        </div>

        {/* Expressive Score + Human Purity */}
        <div className="flex items-baseline gap-4 mb-2">
          <div className="font-mono-data text-[56px] sm:text-[66px] font-bold leading-none tracking-[-0.04em]">
            {result.botScore.toFixed(1)}
            <span className="text-[28px] font-semibold ml-0.5">%</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[12px] font-semibold" style={{ color: 'var(--ink-secondary)' }}>
              人机相似度
            </span>
            <span
              className="font-mono-data text-[15px] font-bold"
              style={{ color: stampColor }}
            >
              含人量 {(100 - result.botScore).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Curator Commentary */}
        <h2 className="font-serif-editorial heading-balance text-[26px] sm:text-[30px] font-black leading-[1.24] mt-1 mb-2">
          {result.tier.title}
        </h2>
        <p
          className="text-[15px] leading-[1.65] mb-5"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {result.tier.commentary}
        </p>

        {/* 4 Organic Pigment Dimension Pills (NO dashboard box table!) */}
        <div className="flex flex-wrap gap-2 mb-5">
          {axes.map((axis) => (
            <span
              key={axis.label}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-medium"
              style={{
                backgroundColor: 'var(--surface-tint)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: axis.dot }}
              />
              <span style={{ color: 'var(--ink-secondary)' }}>{axis.label}</span>
              <span className="font-mono-data font-bold">{axis.value}</span>
            </span>
          ))}
        </div>

        {/* Behavioral Evidence — quiet editorial line */}
        <p
          className="text-[14px] leading-[1.6] pl-3.5 mb-6"
          style={{
            borderLeft: '2.5px solid var(--accent-primary)',
            color: 'var(--ink-secondary)',
          }}
        >
          <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
            行为铁证：
          </span>
          {result.evidence}
        </p>

        {/* Sculptural Organic Action Pills */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onOpenShare}
            className="pressable primary-btn w-full min-h-[54px] px-6 rounded-full font-semibold text-[15px] flex items-center justify-center gap-2 cursor-pointer shadow-md"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-cta-ink)',
            }}
          >
            <Share2 className="w-4 h-4" strokeWidth={2.2} />
            <span>保存测试报告 / 分享</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onQuickPk}
              className="pressable secondary-btn min-h-[46px] px-4 rounded-full font-medium text-[14px] flex items-center justify-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-tint)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            >
              <Swords className="w-4 h-4" strokeWidth={1.9} />
              <span>拉好友 PK</span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              className="pressable secondary-btn min-h-[46px] px-4 rounded-full font-medium text-[14px] flex items-center justify-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-tint)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.9} />
              <span>再测一次</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
