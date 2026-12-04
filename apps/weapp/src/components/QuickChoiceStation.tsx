import { useEffect, useMemo, useRef, useState } from 'react';
import { Text, View } from '@tarojs/components';
import type {
  ArtEraTheme,
  ChoiceOption,
  QuestionAnswerRecord,
  QuickChoiceQuestion,
} from '@turing/core';
import { feedback } from '../lib/feedback';

interface QuickChoiceStationProps {
  question: QuickChoiceQuestion;
  era: ArtEraTheme;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuickChoiceStation({
  question,
  era,
  onAnswer,
}: QuickChoiceStationProps) {
  const shuffledOptions = useMemo(() => {
    const copy = [...question.options];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [question]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const startTimeRef = useRef(Date.now());
  const lockedRef = useRef(false);

  useEffect(() => {
    startTimeRef.current = Date.now();
    lockedRef.current = false;
    setSelectedId(null);
  }, [question.id]);

  const handleSelect = (opt: ChoiceOption) => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setSelectedId(opt.id);
    feedback.select();

    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'quick-choice',
      reactionMs: Math.max(150, Date.now() - startTimeRef.current),
      hesitationCount: 0,
      delta: opt.delta,
      choiceLabel: opt.label,
    };

    setTimeout(() => {
      onAnswer(record);
    }, 200);
  };

  return (
    <View className="choice-list">
      {shuffledOptions.map((opt, idx) => {
        const isSelected = selectedId === opt.id;
        const pigment = era.palette[idx % era.palette.length];
        return (
          <View
            key={opt.id}
            hoverClass="press-active"
            hoverStartTime={0}
            hoverStayTime={100}
            onClick={() => handleSelect(opt)}
            className="choice-pill"
            style={{
              backgroundColor: isSelected ? era.accent : era.surfaceTint,
              borderColor: isSelected ? era.accent : era.border,
              color: isSelected ? era.accentInk : era.inkPrimary,
            }}
          >
            <View
              className="choice-badge"
              style={{
                backgroundColor: isSelected ? 'rgba(255,255,255,0.22)' : pigment,
                color: isSelected ? era.accentInk : '#FFFDF8',
              }}
            >
              <Text>{isSelected ? '✓' : LETTERS[idx] ?? idx + 1}</Text>
            </View>
            <Text className="choice-label">{opt.label}</Text>
          </View>
        );
      })}
    </View>
  );
}
