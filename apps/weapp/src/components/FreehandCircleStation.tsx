import { useEffect, useRef, useState } from 'react';
import Taro from '@tarojs/taro';
import { Canvas, Text, View } from '@tarojs/components';
import {
  evaluateFreehandCircle,
  type ArtEraTheme,
  type FreehandCircleQuestion,
  type QuestionAnswerRecord,
} from '@turing/core';
import { feedback } from '../lib/feedback';

interface FreehandCircleStationProps {
  question: FreehandCircleQuestion;
  era: ArtEraTheme;
  onAnswer: (record: QuestionAnswerRecord) => void;
}

interface Pt {
  x: number;
  y: number;
}

export function FreehandCircleStation({
  question,
  era,
  onAnswer,
}: FreehandCircleStationProps) {
  const [hasStroke, setHasStroke] = useState(false);
  const [shortHint, setShortHint] = useState<string | null>(null);

  const canvasNodeRef = useRef<any>(null);
  const ctxRef = useRef<any>(null);
  const rectRef = useRef<{ left: number; top: number; width: number; height: number }>({
    left: 0,
    top: 0,
    width: 310,
    height: 220,
  });
  const pointsRef = useRef<Pt[]>([]);
  const drawingRef = useRef(false);
  const submittedRef = useRef(false);
  const mountedAtRef = useRef(Date.now());
  const retriesRef = useRef(0);

  const clearCanvas = () => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    ctx.clearRect(0, 0, rectRef.current.width, rectRef.current.height);
  };

  useEffect(() => {
    setHasStroke(false);
    setShortHint(null);
    pointsRef.current = [];
    drawingRef.current = false;
    submittedRef.current = false;
    mountedAtRef.current = Date.now();
    retriesRef.current = 0;

    const timer = setTimeout(() => {
      Taro.createSelectorQuery()
        .select('#circleDrawCanvas')
        .fields({ node: true, size: true, rect: true })
        .exec((res) => {
          if (!res || !res[0] || !res[0].node) return;
          const node = res[0].node;
          const w = res[0].width || 310;
          const h = res[0].height || 220;
          const dpr = Taro.getWindowInfo?.().pixelRatio || 2;
          node.width = w * dpr;
          node.height = h * dpr;
          const ctx = node.getContext('2d');
          ctx.scale(dpr, dpr);
          ctx.strokeStyle = era.accent;
          ctx.lineWidth = 4.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          canvasNodeRef.current = node;
          ctxRef.current = ctx;
          rectRef.current = {
            left: res[0].left || 0,
            top: res[0].top || 0,
            width: w,
            height: h,
          };
          clearCanvas();
        });
    }, 80);

    return () => clearTimeout(timer);
  }, [question.id, era.accent]);

  const toLocal = (e: any): Pt | null => {
    const t = e.touches?.[0];
    if (!t) return null;
    if (typeof t.x === 'number' && typeof t.y === 'number') {
      return { x: t.x, y: t.y };
    }
    return {
      x: t.clientX - rectRef.current.left,
      y: t.clientY - rectRef.current.top,
    };
  };

  const handleTouchStart = (e: any) => {
    if (submittedRef.current) return;
    const pt = toLocal(e);
    if (!pt) return;
    drawingRef.current = true;
    pointsRef.current = [pt];
    setHasStroke(true);
    setShortHint(null);
    feedback.tap();

    const ctx = ctxRef.current;
    if (ctx) {
      clearCanvas();
      ctx.strokeStyle = era.accent;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
    }
  };

  const handleTouchMove = (e: any) => {
    if (!drawingRef.current || submittedRef.current) return;
    const pt = toLocal(e);
    if (!pt) return;
    const prev = pointsRef.current[pointsRef.current.length - 1];
    if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 3) {
      pointsRef.current.push(pt);
      const ctx = ctxRef.current;
      if (ctx) {
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      }
    }
  };

  const handleTouchEnd = () => {
    if (!drawingRef.current || submittedRef.current) return;
    drawingRef.current = false;
    const pts = pointsRef.current;

    if (pts.length < 10) {
      retriesRef.current += 1;
      pointsRef.current = [];
      setHasStroke(false);
      clearCanvas();
      setShortHint('笔画太短啦，一笔画出一个完整的圆再松手');
      feedback.tap();
      return;
    }

    submittedRef.current = true;
    feedback.select();

    const evalRes = evaluateFreehandCircle(pts);
    const record: QuestionAnswerRecord = {
      questionId: question.id,
      kind: 'freehand-circle',
      reactionMs: Date.now() - mountedAtRef.current,
      hesitationCount: retriesRef.current,
      delta: evalRes.delta,
      circlePerfection: evalRes.perfection,
    };

    setTimeout(() => {
      onAnswer(record);
    }, 260);
  };

  return (
    <View className="circle-stage">
      <View
        className="circle-pad-wrap"
        style={{
          backgroundColor: era.surfaceTint,
          borderColor: era.borderStrong,
        }}
      >
        {!hasStroke && (
          <View className="circle-pad-guide">
            <View className="circle-pad-dot" style={{ backgroundColor: era.inkSecondary }} />
            <Text style={{ color: era.inkSecondary }}>按住直接一笔画个圆</Text>
          </View>
        )}
        <Canvas
          type="2d"
          id="circleDrawCanvas"
          disableScroll
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className="circle-pad-canvas"
        />
      </View>

      <Text
        className="station-hint"
        style={{ color: shortHint ? '#F5CB2F' : era.inkSecondary }}
      >
        {shortHint ?? '一笔画出，松手即进入下一题'}
      </Text>
    </View>
  );
}
