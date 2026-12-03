import { useEffect, useState } from 'react';
import { Drawer } from 'vaul';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Copy, Download, Link2, X } from 'lucide-react';
import { toast } from 'sonner';
import type { DualRelationVerdict, SharedPkPayload, TestResult } from '../core/types';
import { buildShareCopy, buildShareUrl } from '../core/shareCodec';
import {
  renderDualPoster,
  renderSinglePoster,
  triggerDownloadDataUrl,
} from '../lib/posterCanvas';
import { soundEngine } from '../lib/soundEngine';

interface ShareSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  result: TestResult;
  friendChallenge: SharedPkPayload | null;
  dualVerdict: DualRelationVerdict | null;
  activeTab: 'single' | 'dual';
}

function useIsMobile() {
  const [mobile, setMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = () => setMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return mobile;
}

export function ShareSheet({
  open,
  onOpenChange,
  result,
  friendChallenge,
  dualVerdict,
  activeTab,
}: ShareSheetProps) {
  const isMobile = useIsMobile();
  const shouldReduceMotion = useReducedMotion();
  const [posterUrl, setPosterUrl] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    const dataUrl =
      activeTab === 'dual' && friendChallenge && dualVerdict
        ? renderDualPoster(result, friendChallenge, dualVerdict)
        : renderSinglePoster(result);
    setPosterUrl(dataUrl);
  }, [open, result, friendChallenge, dualVerdict, activeTab]);

  useEffect(() => {
    if (!open || isMobile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, isMobile, onOpenChange]);

  const handleDownloadPoster = () => {
    if (!posterUrl) return;
    soundEngine.playSelect();
    const suffix = activeTab === 'dual' ? 'pk-report' : result.specimenNo.toLowerCase();
    triggerDownloadDataUrl(posterUrl, `turing-${suffix}.png`);
    toast.success('高清测试海报已保存');
  };

  const handleCopyPkLink = async () => {
    soundEngine.playSelect();
    const shareUrl = buildShareUrl(result);
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('PK 挑战链接已复制，发给好友测测谁更活人');
    } catch {
      toast.error('复制受限，请手动复制链接');
    }
  };

  const handleCopySocialCopy = async () => {
    soundEngine.playSelect();
    const shareUrl = buildShareUrl(result);
    const copyText = buildShareCopy(result, shareUrl);
    try {
      await navigator.clipboard.writeText(copyText);
      toast.success('发圈文案和挑战链接已复制');
    } catch {
      toast.error('剪贴板受限，请稍后重试');
    }
  };

  const body = (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-serif-editorial text-[20px] font-bold">
            {activeTab === 'dual' ? '双人含人量 PK 报告' : '分享你的图灵测试报告'}
          </h3>
          <p className="text-[12px] mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
            1080×1440 Retina 高清图 · 适配朋友圈与小红书
          </p>
        </div>
        {!isMobile && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenChange(false);
            }}
            aria-label="关闭分享窗口"
            className="pressable icon-btn w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Live Canvas Poster Preview */}
      <div
        className="w-full rounded-[18px] p-3 flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: 'rgba(25, 23, 22, 0.05)' }}
      >
        {posterUrl ? (
          <img
            src={posterUrl}
            alt="人类资格证典藏艺术海报预览"
            className="max-h-[295px] sm:max-h-[320px] w-auto rounded-[12px] shadow-lg"
          />
        ) : (
          <div
            className="h-[260px] flex items-center justify-center text-[13px]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            正在绘制你的专属海报…
          </div>
        )}
      </div>

      {/* Action Pills */}
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={handleDownloadPoster}
          className="pressable primary-btn w-full min-h-[52px] px-5 rounded-full font-semibold text-[15px] flex items-center justify-center gap-2 cursor-pointer"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--accent-cta-ink)',
          }}
        >
          <Download className="w-4 h-4" strokeWidth={2.2} />
          <span>保存高清报告海报 (PNG)</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyPkLink}
            className="pressable secondary-btn min-h-[46px] px-3 rounded-full font-medium text-[14px] flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-tint)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <Link2 className="w-4 h-4" />
            <span>复制 PK 链接</span>
          </button>

          <button
            type="button"
            onClick={handleCopySocialCopy}
            className="pressable secondary-btn min-h-[46px] px-3 rounded-full font-medium text-[14px] flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-tint)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <Copy className="w-4 h-4" />
            <span>复制发圈文案</span>
          </button>
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Drawer.Root open={open} onOpenChange={onOpenChange}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-50 bg-black/35" />
          <Drawer.Content
            className="liquid-glass fixed bottom-0 left-0 right-0 z-50 rounded-t-[28px] px-5 pt-3 pb-7 outline-none"
            style={{ paddingBottom: 'max(28px, env(safe-area-inset-bottom))' }}
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1.5 w-11 rounded-full"
              style={{ backgroundColor: 'var(--border-strong)' }}
            />
            <Drawer.Title className="sr-only">分享人类资格证艺术海报</Drawer.Title>
            {body}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/35"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="分享人类资格证艺术海报"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="liquid-glass relative z-10 w-full max-w-[460px] rounded-[26px] p-6 origin-center"
          >
            {body}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
