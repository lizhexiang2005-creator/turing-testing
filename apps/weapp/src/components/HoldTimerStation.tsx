import { useEffect, useRef, useState } from 'react';
import { Text, View } from '@tarojs/components';
import {
  evaluateHoldTimer,
  type ArtEraTheme,
  type HoldTimerQuestion,
  type QuestionAnswerRecord,
} from '@turing/core';
import { feedback } from '../lib/feedback';

interface HoldTimerStationProps {
  question: HoldTimerQuestion;
  era: ArtEraTheme;
  onAnswer: (record: QuestionAnswerRecord) => void;
  onInkSpread?: (val: number) => void;
}

export function HoldTimerStation({
  question,
  era,
  onAnswer,
  onInkSpread,
}: HoldTimerStationProps) {
  const [phase, setPhase] = useState<'idle' | 'holding' | 'locked'>('idle');
  const [shortHint, setShortHint] = useState<string | null>(null);

  const mountedAtRef = useRef(Date.now());
  const holdStartRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const retriesRef = useRef(0);

  const clearLoop = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    mountedAtRef.current = Date.now();
    setPhase('idle');
    setShortHint(null);
    onInkSpread?.(0);
    return () => {
      clearLoop();
      onInkSpread?.(0);
    };
  }, [question.id, onInkSpread]);

  const targetSecLabel = (question.targetMs / 1000).toFixed(
    question.targetMs % 1000 === 0 ? 0 : 1,
  );

  const handleTouchStart = () => {
    if (phase !== 'idle') return;
    setShortHint(null);
    setPhase('holding');
    const start = Date.now();
    holdStartRef.current = start;
    feedback.holdStart();

    const maxHoldMs = Math.max(6800, question.targetMs * 1.9);
    timerRef.current = setInterval(() => {
      if (holdStartRef.current === null) return;
      const elapsed = Date.now() - holdStartRef.current;
      onInkSpread?.(Math.min(1, elapsed / (question.targetMs * 1.4)));
      if (elapsed >= maxHoldMs) {
        handleTouchEnd();
      }
    }, 50);
  };

  const handleTouchEnd = () => {
    if (holdStartRef.current === null) return;
    const durationMs = Date.now() - holdStartRef.current;
    holdStartRef.current = null;
    clearLoop();

    if (durationMs < 320) {
      retriesRef.current += 1;
      setPhase('idle');
      onInkSpread?.(0);
      setShortHint(`按得太短了，再按住凭感觉默数 ${targetSecLabel} 秒`);
      feedback.tap();
      return;
    }

    setPhase('locked');
    feedback.select();

    const evalRes = evaluateHoldTimer(durationMs, question.targetMs);
    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'hold-timer',
      reactionMs: Date.now() - mountedAtRef.current,
      hesitationCount: retriesRef.current,
      delta: evalRes.delta,
      holdDurationMs: durationMs,
      holdErrorMs: evalRes.errorMs,
      holdTargetMs: question.targetMs,
    };

    setTimeout(() => {
      onAnswer(record);
    }, 240);
  };

  const active = phase === 'holding' || phase === 'locked';

  return (
    <View className="hold-stage">
      <View className="hold-disc-wrap">
        {phase === 'holding' && (
          <>
            <View className="hold-ripple" style={{ borderColor: era.accent }} />
            <View
              className="hold-ripple hold-ripple-delay"
              style={{ borderColor: era.accent }}
            />
          </>
        )}

        <View
          catchMove
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className={`hold-disc ${phase === 'holding' ? 'is-holding' : ''}`}
          style={{
            backgroundColor: active ? era.accent : era.surfaceTint,
            color: active ? era.accentInk : era.inkPrimary,
            borderColor: era.borderStrong,
          }}
        >
          <Text className="hold-disc-title">
            {phase === 'idle' ? '按住' : phase === 'holding' ? '默数中' : '已记录'}
          </Text>
          <Text className="hold-disc-sub">
            {phase === 'idle'
              ? `感受 ${targetSecLabel} 秒`
              : phase === 'holding'
              ? '觉得够了就松手'
              : '进入下一题'}
          </Text>
        </View>
      </View>

      <Text
        className="station-hint"
        style={{ color: shortHint ? '#D13B2E' : era.inkSecondary }}
      >
        {shortHint ?? '用手指按住圆环，凭内心默数松手'}
      </Text>
    </View>
  );
}
