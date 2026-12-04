import { useEffect } from 'react';
import Taro from '@tarojs/taro';
import { Canvas, Text, View } from '@tarojs/components';
import type { FourAxesScore } from '@turing/core';
import { paintGenerativeAura } from '../lib/weappPoster';

interface HumanAuraCanvasProps {
  axes: FourAxesScore;
  botScore: number;
  specimenNo: string;
  passed: boolean;
}

export function HumanAuraCanvas({
  axes,
  botScore,
  specimenNo,
  passed,
}: HumanAuraCanvasProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const query = Taro.createSelectorQuery();
      query
        .select('#auraCardCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res || !res[0] || !res[0].node) return;
          const canvas = res[0].node;
          const width = res[0].width || 300;
          const height = res[0].height || 160;
          const dpr = Taro.getWindowInfo?.().pixelRatio || 2;
          canvas.width = width * dpr;
          canvas.height = height * dpr;
          const ctx = canvas.getContext('2d');
          ctx.scale(dpr, dpr);
          paintGenerativeAura(ctx, 0, 0, width, height, axes, botScore, specimenNo, passed, 14);
        });
    }, 60);

    return () => clearTimeout(timer);
  }, [axes, botScore, specimenNo, passed]);

  return (
    <View className="aura-canvas-wrap">
      <Canvas
        type="2d"
        id="auraCardCanvas"
        className="aura-canvas"
      />
      <Text className="aura-plate-tag">TURING · {specimenNo}</Text>
    </View>
  );
}
