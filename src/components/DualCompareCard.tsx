import { motion, useReducedMotion } from 'motion/react';
import { Crown, RotateCcw, Share2, Swords } from 'lucide-react';
import type { DualRelationVerdict, SharedPkPayload, TestResult } from '../core/types';
import { getTierById } from '../core/scoring';

interface DualCompareCardProps {
  self: TestResult;
  friend: SharedPkPayload;
  verdict: DualRelationVerdict;
  onOpenShare: () => void;
  onQuickPk: () => void;
  onRestart: () => void;
}

export function DualCompareCard({
  self,
  friend,
  verdict,
  onOpenShare,
  onQuickPk,
  onRestart,
}: DualCompareCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const friendTier = getTierById(friend.t);

  const dims = [
    { label: '逻辑冷酷', selfV: self.axes.coldLogic, friendV: friend.a[0] },
    { label: '反应机械', selfV: self.axes.mechanical, friendV: friend.a[1] },
    { label: '情绪混沌', selfV: self.axes.emotionalChaos, friendV: friend.a[2] },
    { label: '碳基松弛', selfV: self.axes.humanChill, friendV: friend.a[3] },
  ];

  const players = [
    {
      role: '我',
      name: self.name,
      score: self.botScore,
      title: self.tier.title,
      passed: self.passed,
      isWinner: verdict.winner === 'self',
      tilt: '-rotate-1',
    },
    {
      role: '好友',
      name: friend.n,
      score: friend.s,
      title: friendTier.title,
      passed: friendTier.passed,
      isWinner: verdict.winner === 'friend',
      tilt: 'rotate-1',
    },
  ];

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      className="w-full max-w-[740px] mx-auto flex flex-col items-center text-center"
    >
      <h2 className="font-serif-editorial heading-balance text-[30px] sm:text-[38px] font-black leading-[1.2] mb-2">
        {verdict.headline}
      </h2>
      <p
        className="text-[15px] sm:text-[16px] leading-[1.6] max-w-[520px] mb-7"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {verdict.summary}
      </p>

      {/* Playfully tilted exhibition diptych plaques */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5 mb-7">
        {players.map((pl) => (
          <div
            key={pl.role}
            className={`rounded-[22px] p-5 text-left ${pl.tilt}`}
            style={{
              backgroundColor: '#FFFDF8',
              color: '#191716',
              boxShadow: '0 22px 48px -16px rgba(25, 23, 22, 0.16)',
              border: pl.isWinner ? '2px solid #1D6E49' : '1px solid rgba(25, 23, 22, 0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span
                className="text-[12px] font-bold px-2.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: pl.isWinner
                    ? 'rgba(29, 110, 73, 0.12)'
                    : 'rgba(25, 23, 22, 0.06)',
                  color: pl.isWinner ? '#1D6E49' : '#625C54',
                }}
              >
                {pl.isWinner ? `${pl.role} · 活人胜出` : pl.role}
              </span>
              {pl.isWinner && <Crown className="w-4 h-4" style={{ color: '#1D6E49' }} />}
            </div>
            <div className="text-[18px] font-bold truncate mb-2">{pl.name}</div>
            <div
              className="font-mono-data text-[44px] font-bold leading-none mb-2"
              style={{ color: pl.passed ? '#1D6E49' : '#D13B2E' }}
            >
              {pl.score.toFixed(1)}%
            </div>
            <div className="font-serif-editorial text-[14px] font-bold opacity-75">
              {pl.title}
            </div>
          </div>
        ))}
      </div>

      {/* Compact open 4-dimension comparison pills */}
      <div className="w-full max-w-[540px] flex flex-col gap-3 mb-7 text-left">
        {dims.map((d) => (
          <div key={d.label} className="flex items-center gap-3 text-[13px]">
            <span className="font-medium w-16 shrink-0" style={{ color: 'var(--ink-secondary)' }}>
              {d.label}
            </span>
            <div
              className="relative flex-1 h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--surface-tint)' }}
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ width: `${d.friendV}%`, backgroundColor: 'var(--border-strong)' }}
              />
              <div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ width: `${d.selfV}%`, backgroundColor: 'var(--accent-primary)' }}
              />
            </div>
            <div className="font-mono-data text-[12px] w-24 text-right shrink-0">
              <span style={{ color: 'var(--accent-primary)' }} className="font-bold mr-2">
                我 {d.selfV}
              </span>
              <span style={{ color: 'var(--ink-muted)' }}>TA {d.friendV}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Action Pills */}
      <div className="w-full max-w-[420px] flex flex-col gap-2.5">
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
          <span>保存双人 PK 报告海报</span>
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
            <Swords className="w-4 h-4" />
            <span>复制我的 PK 链接</span>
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
            <RotateCcw className="w-4 h-4" />
            <span>再测一次</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
