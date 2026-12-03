import type { FourAxesScore } from '../core/types';

interface HumanAuraArtProps {
  axes: FourAxesScore;
  botScore: number;
  specimenNo: string;
  passed: boolean;
}

/** Deterministic PRNG seeded by specimen number so each user gets a one-of-a-kind abstract print */
function seededRandom(seedStr: string) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a unique Matisse × Kandinsky abstract exhibition artwork driven by
 * the user's actual 4-axis telemetry scores.
 * - High emotionalChaos / humanChill -> lush, playful organic brushstrokes & sunny pigments
 * - High coldLogic / mechanical -> crisp geometric Bauhaus arcs & cobalt precision
 */
export function HumanAuraArt({ axes, botScore, specimenNo, passed }: HumanAuraArtProps) {
  const rand = seededRandom(`${specimenNo}-${botScore}-${axes.coldLogic}`);

  const bgPaper = passed ? '#F7EFE0' : '#F4ECE6';
  const primaryPigment = passed ? '#1D6E52' : '#D13B2E';
  const secondaryPigment = passed ? '#E85A3C' : '#1E4ED8';
  const accentPigment = '#F2BD2C';
  const inkColor = '#191716';

  const chaosFactor = axes.emotionalChaos / 100;
  const logicFactor = axes.coldLogic / 100;
  const chillFactor = axes.humanChill / 100;

  const blob1X = 110 + rand() * 80;
  const blob1Y = 90 + rand() * 45;
  const blob2X = 330 + rand() * 110;
  const blob2Y = 85 + rand() * 55;
  const sunX = 240 + (rand() - 0.5) * 140;
  const sunY = 70 + rand() * 45;
  const sunR = 26 + chillFactor * 22;

  return (
    <div
      className="relative w-full aspect-[16/8.2] rounded-[16px] overflow-hidden select-none"
      style={{
        backgroundColor: bgPaper,
        border: '1px solid rgba(25, 23, 22, 0.08)',
      }}
      aria-label="根据你的测试数据专属生成的抽象艺术画"
    >
      <svg viewBox="0 0 560 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        {/* Soft background watercolor wash */}
        <ellipse
          cx={blob1X}
          cy={blob1Y + 40}
          rx={135 + chillFactor * 45}
          ry={92 + chaosFactor * 30}
          fill={secondaryPigment}
          opacity="0.22"
          transform={`rotate(${-14 + rand() * 24} ${blob1X} ${blob1Y})`}
        />

        {/* Organic Matisse cutout form (grows bolder with human chill & chaos) */}
        <path
          d={`M ${blob2X - 95} ${blob2Y + 30}
              C ${blob2X - 60} ${blob2Y - 75}, ${blob2X + 75} ${blob2Y - 68}, ${blob2X + 105} ${blob2Y + 12}
              C ${blob2X + 128} ${blob2Y + 86}, ${blob2X + 20} ${blob2Y + 125}, ${blob2X - 52} ${blob2Y + 95}
              C ${blob2X - 110} ${blob2Y + 72}, ${blob2X - 115} ${blob2Y + 60}, ${blob2X - 95} ${blob2Y + 30} Z`}
          fill={primaryPigment}
          opacity="0.88"
        />

        {/* Warm golden sun / human warmth orb */}
        <circle cx={sunX} cy={sunY} r={sunR} fill={accentPigment} opacity="0.92" />

        {/* Kandinsky crisp geometric structure (stronger when coldLogic is higher) */}
        <g stroke={inkColor} fill="none" opacity={0.42 + logicFactor * 0.45}>
          <circle
            cx={blob1X + 45}
            cy={148}
            r={38 + logicFactor * 28}
            strokeWidth="2.2"
          />
          <line
            x1={60}
            y1={215 - logicFactor * 40}
            x2={500}
            y2={75 + logicFactor * 35}
            strokeWidth="1.8"
          />
          {logicFactor > 0.45 && (
            <rect
              x={blob1X - 20}
              y={55}
              width={56}
              height={56}
              strokeWidth="2"
              transform={`rotate(${12 + rand() * 20} ${blob1X} 83)`}
            />
          )}
        </g>

        {/* Expressive freehand ink ribbon (expresses human emotional chaos!) */}
        <path
          d={`M 36 ${190 + (rand() - 0.5) * 40}
              Q ${165} ${90 - chaosFactor * 45}, ${275} ${165 + (rand() - 0.5) * 30}
              T ${518} ${135 + (rand() - 0.5) * 45}`}
          stroke={inkColor}
          strokeWidth={3.2 + chaosFactor * 1.8}
          strokeLinecap="round"
          fill="none"
          opacity="0.82"
        />

        {/* Playful small pigment dots */}
        <circle cx={blob2X - 120} cy={210} r={9} fill={secondaryPigment} opacity="0.9" />
        <circle cx={blob2X + 115} cy={62} r={7} fill={inkColor} opacity="0.72" />
        <circle cx={96} cy={78} r={11} fill={accentPigment} opacity="0.85" />
      </svg>

      {/* Tiny specimen tag in bottom-left */}
      <span
        className="font-mono-data absolute bottom-2.5 left-3 text-[10px] tracking-[0.06em] px-2 py-0.5 rounded-full"
        style={{
          backgroundColor: 'rgba(255, 252, 246, 0.82)',
          color: '#191716',
        }}
      >
        TURING · {specimenNo}
      </span>
    </div>
  );
}
