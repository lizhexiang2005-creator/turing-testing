import { View } from '@tarojs/components';
import type { ArtEraTheme } from '@turing/core';

interface ArtBackdropProps {
  era: ArtEraTheme;
  inkSpread?: number;
}

/**
 * Pure WXSS/View living art-history atmosphere for WeChat Mini Program.
 * Zero heavy SVG compatibility traps — 60fps silky pigment transitions across all 10 eras!
 */
export function ArtBackdrop({ era, inkSpread = 0 }: ArtBackdropProps) {
  const [p1, p2, p3] = era.palette;
  const rippleScale = 1 + inkSpread * 1.4;

  return (
    <View
      className="art-backdrop"
      style={{
        backgroundColor: era.bg,
      }}
    >
      {/* Top-left organic cutout pigment wash */}
      <View
        className="art-blob art-blob-tl"
        style={{
          backgroundColor: p1,
          opacity: era.isDark ? 0.28 : 0.18,
        }}
      />

      {/* Top-right warm accent orb */}
      <View
        className="art-blob art-blob-tr"
        style={{
          backgroundColor: p2,
          opacity: era.isDark ? 0.30 : 0.20,
        }}
      />

      {/* Bottom-right sunlit sweeping mass */}
      <View
        className="art-blob art-blob-br"
        style={{
          backgroundColor: p3,
          opacity: era.isDark ? 0.24 : 0.26,
        }}
      />

      {/* Live Song Dynasty watercolor ink bloom synced to blind hold */}
      {era.id === 'song-ink' && (
        <View
          className="song-ink-bloom"
          style={{
            borderColor: p1,
            backgroundColor: p1,
            opacity: 0.08 + inkSpread * 0.16,
            transform: `translate(-50%, -50%) scale(${rippleScale})`,
          }}
        />
      )}

      {/* Subtle halftone dot veil for Pop Art era */}
      {era.id === 'pop-art' && <View className="pop-halftone-layer" />}
    </View>
  );
}
