import { useEffect, useRef, useState } from 'react';
import { Text, View } from '@tarojs/components';
import {
  evaluateRandomCoin,
  type ArtEraTheme,
  type QuestionAnswerRecord,
  type RandomCoinQuestion,
} from '@turing/core';
import { feedback } from '../lib/feedback';

interface RandomCoinStationProps {
  question: RandomCoinQuestion;
  era: ArtEraTheme;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

export function RandomCoinStation({ question, era, onAnswer }: RandomCoinStationProps) {
  const [sequence, setSequence] = useState<('H' | 'T')[]>([]);
  const mountedAtRef = useRef(Date.now());
  const lockedRef = useRef(false);

  useEffect(() => {
    setSequence([]);
    mountedAtRef.current = Date.now();
    lockedRef.current = false;
  }, [question.id]);

  const leftLabel = question.leftLabel ?? '正';
  const rightLabel = question.rightLabel ?? '反';

  const pushSide = (side: 'H' | 'T') => {
    if (lockedRef.current) return;
    const next = [...sequence, side];
    setSequence(next);

    if (next.length < question.totalTaps) {
      feedback.tap();
      return;
    }

    lockedRef.current = true;
    feedback.select();
    const evalRes = evaluateRandomCoin(next);

    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'random-coin',
      reactionMs: Date.now() - mountedAtRef.current,
      hesitationCount: 0,
      delta: evalRes.delta,
      randomSwitches: evalRes.switches,
      randomMaxStreak: evalRes.maxStreak,
    };

    setTimeout(() => {
      onAnswer(record);
    }, 240);
  };

  return (
    <View className="coin-stage">
      <View className="coin-slots">
        {Array.from({ length: question.totalTaps }).map((_, idx) => {
          const val = sequence[idx];
          const isH = val === 'H';
          return (
            <View
              key={idx}
              className={`coin-slot ${val ? 'is-filled' : ''}`}
              style={{
                backgroundColor: val
                  ? isH
                    ? '#DC3424'
                    : '#1B52C6'
                  : era.surfaceTint,
                color: val ? '#FFFDF8' : era.inkMuted,
                borderColor: val ? 'transparent' : era.borderStrong,
              }}
            >
              <Text>{val ? (isH ? leftLabel : rightLabel) : idx + 1}</Text>
            </View>
          );
        })}
      </View>

      <View className="coin-buttons">
        <View
          hoverClass="press-active"
          hoverStartTime={0}
          hoverStayTime={80}
          onClick={() => pushSide('H')}
          className="coin-disc coin-disc-red"
        >
          <Text className="coin-disc-text">{leftLabel}</Text>
        </View>
        <View
          hoverClass="press-active"
          hoverStartTime={0}
          hoverStayTime={80}
          onClick={() => pushSide('T')}
          className="coin-disc coin-disc-blue"
        >
          <Text className="coin-disc-text">{rightLabel}</Text>
        </View>
      </View>

      <Text className="station-hint" style={{ color: era.inkSecondary }}>
        还剩 {Math.max(0, question.totalTaps - sequence.length)} 次
      </Text>
    </View>
  );
}
