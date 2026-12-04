import { useEffect, useRef, useState } from 'react';
import Taro from '@tarojs/taro';
import { Text, View } from '@tarojs/components';
import {
  evaluateAntiCaptchaSlider,
  type AntiCaptchaSliderQuestion,
  type ArtEraTheme,
  type QuestionAnswerRecord,
} from '@turing/core';
import { feedback } from '../lib/feedback';

interface TiltFrameStationProps {
  question: AntiCaptchaSliderQuestion;
  era: ArtEraTheme;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

/**
 * Pure blind direct-manipulation hanging painting for WeChat Mini Program:
 * Grab and drag the painting directly around its brass pin pivot with haptic detents!
 * ZERO slider, ZERO ruler, ZERO degree spoilers!
 */
export function TiltFrameStation({ question, era, onAnswer }: TiltFrameStationProps) {
  const [angle, setAngle] = useState(question.initialAngle);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const mountedAtRef = useRef(Date.now());
  const pivotRef = useRef<{ x: number; y: number }>({ x: 187, y: 260 });
  const grabOffsetRef = useRef(0);
  const lastAngleRef = useRef(question.initialAngle);
  const lastDirRef = useRef(0);
  const reversalsRef = useRef(0);
  const lastBucketRef = useRef(Math.round(question.initialAngle / 3));

  useEffect(() => {
    setAngle(question.initialAngle);
    setIsDragging(false);
    setHasInteracted(false);
    setSubmitted(false);
    mountedAtRef.current = Date.now();
    lastAngleRef.current = question.initialAngle;
    lastDirRef.current = 0;
    reversalsRef.current = 0;
    lastBucketRef.current = Math.round(question.initialAngle / 3);

    // Measure actual brass pin coordinates on screen
    const timer = setTimeout(() => {
      Taro.createSelectorQuery()
        .select('#brassPinPivot')
        .boundingClientRect((rect: any) => {
          if (rect) {
            pivotRef.current = {
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
            };
          }
        })
        .exec();
    }, 80);
    return () => clearTimeout(timer);
  }, [question.id, question.initialAngle]);

  const calcTouchAngle = (clientX: number, clientY: number) => {
    const dx = clientX - pivotRef.current.x;
    const dy = Math.max(24, clientY - pivotRef.current.y);
    return (-Math.atan2(dx, dy) * 180) / Math.PI;
  };

  const handleTouchStart = (e: any) => {
    if (submitted) return;
    const touch = e.touches?.[0];
    if (!touch) return;
    const pointerAngle = calcTouchAngle(touch.clientX, touch.clientY);
    grabOffsetRef.current = lastAngleRef.current - pointerAngle;
    setIsDragging(true);
    feedback.tap();
  };

  const handleTouchMove = (e: any) => {
    if (!isDragging || submitted) return;
    const touch = e.touches?.[0];
    if (!touch) return;
    const pointerAngle = calcTouchAngle(touch.clientX, touch.clientY);
    const rawNext = pointerAngle + grabOffsetRef.current;
    const clamped = Math.max(-32, Math.min(32, Math.round(rawNext * 2) / 2));

    const diff = clamped - lastAngleRef.current;
    const dir = diff > 0 ? 1 : diff < 0 ? -1 : 0;
    if (dir !== 0 && lastDirRef.current !== 0 && dir !== lastDirRef.current) {
      reversalsRef.current += 1;
    }
    if (dir !== 0) lastDirRef.current = dir;
    lastAngleRef.current = clamped;

    const bucket = Math.round(clamped / 3);
    if (bucket !== lastBucketRef.current) {
      lastBucketRef.current = bucket;
      feedback.detent();
    }

    setAngle(clamped);
    setHasInteracted(true);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleConfirm = () => {
    if (submitted) return;
    setSubmitted(true);
    setIsDragging(false);
    feedback.select();

    const evalRes = evaluateAntiCaptchaSlider(lastAngleRef.current);
    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'anti-captcha-slider',
      reactionMs: Date.now() - mountedAtRef.current,
      hesitationCount: Math.min(5, Math.floor(reversalsRef.current / 2)),
      delta: evalRes.delta,
      sliderAngle: lastAngleRef.current,
    };

    setTimeout(() => {
      onAnswer(record);
    }, 210);
  };

  return (
    <View className="tilt-stage">
      <View className="tilt-canvas">
        {/* Brass pin pivot */}
        <View id="brassPinPivot" className="brass-pin" />

        {/* Directly draggable swinging frame */}
        <View
          catchMove
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className={`hanging-assembly ${isDragging ? 'is-dragging' : ''}`}
          style={{
            transform: `rotate(${angle}deg)`,
          }}
        >
          <View className="hanging-twine">
            <View className="twine-left" />
            <View className="twine-right" />
          </View>

          <View
            className={`gilded-frame ${isDragging ? 'is-active' : ''}`}
          >
            <View className="gilded-inner">
              {/* Minimalist pure-CSS quirky cat portrait */}
              <View className="cat-head">
                <View className="cat-ear cat-ear-l" />
                <View className="cat-ear cat-ear-r" />
                <View className="cat-eyes">
                  <View className="cat-eye" />
                  <View className="cat-eye" />
                </View>
                <View className="cat-smile" />
              </View>
            </View>
          </View>
        </View>
      </View>

      <Text className="station-hint" style={{ color: era.inkSecondary }}>
        {hasInteracted ? '觉得顺眼就点下方确认' : '直接按住画框左右摆动，凭手感停下'}
      </Text>

      <View
        hoverClass="press-active"
        hoverStartTime={0}
        hoverStayTime={100}
        onClick={handleConfirm}
        className="cta-pill"
        style={{
          backgroundColor: era.accent,
          color: era.accentInk,
          marginTop: '28rpx',
        }}
      >
        <Text>差不多得了，就这样</Text>
      </View>
    </View>
  );
}
