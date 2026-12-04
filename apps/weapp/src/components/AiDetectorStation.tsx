import { useEffect, useMemo, useRef, useState } from 'react';
import { Text, View } from '@tarojs/components';
import {
  evaluateAiDetector,
  type AiDetectorQuestion,
  type ArtEraTheme,
  type QuestionAnswerRecord,
} from '@turing/core';
import { feedback } from '../lib/feedback';

interface AiDetectorStationProps {
  question: AiDetectorQuestion;
  era: ArtEraTheme;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

export function AiDetectorStation({ question, era, onAnswer }: AiDetectorStationProps) {
  const items = useMemo(() => {
    const humanFirst = Math.random() > 0.5;
    const list = [
      { key: 'human', isHuman: true, ...question.humanMessage },
      { key: 'bot', isHuman: false, ...question.botMessage },
    ];
    return humanFirst ? list : [list[1], list[0]];
  }, [question]);

  const [pickedKey, setPickedKey] = useState<string | null>(null);
  const mountedAtRef = useRef(Date.now());
  const lockedRef = useRef(false);

  useEffect(() => {
    mountedAtRef.current = Date.now();
    lockedRef.current = false;
    setPickedKey(null);
  }, [question]);

  const handlePick = (key: string) => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setPickedKey(key);
    feedback.select();

    const picked = items.find((i) => i.key === key);
    const correct = Boolean(picked?.isHuman);
    const reactionMs = Date.now() - mountedAtRef.current;
    const evalRes = evaluateAiDetector(correct, false);

    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'ai-detector',
      reactionMs,
      hesitationCount: reactionMs > 6500 ? 1 : 0,
      delta: evalRes.delta,
      aiDetectorCorrect: correct,
      aiDetectorTimedOut: false,
    };

    setTimeout(() => {
      onAnswer(record);
    }, 210);
  };

  return (
    <View className="slip-stack">
      {items.map((item, idx) => {
        const isPicked = pickedKey === item.key;
        return (
          <View
            key={item.key}
            hoverClass="press-active"
            hoverStartTime={0}
            hoverStayTime={100}
            onClick={() => handlePick(item.key)}
            className={`quote-slip ${idx === 0 ? 'slip-left' : 'slip-right'}`}
            style={{
              backgroundColor: isPicked ? era.accent : era.surfaceTint,
              borderColor: isPicked ? era.accent : era.borderStrong,
              color: isPicked ? era.accentInk : era.inkPrimary,
            }}
          >
            <View
              className="slip-tag"
              style={{
                backgroundColor: isPicked ? 'rgba(255,255,255,0.22)' : era.accent,
                color: era.accentInk,
              }}
            >
              <Text>{idx === 0 ? '样本 A' : '样本 B'}</Text>
            </View>
            <Text className="slip-text">“{item.text}”</Text>
          </View>
        );
      })}
    </View>
  );
}
