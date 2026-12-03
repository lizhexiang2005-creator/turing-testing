import { useEffect } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import type { ArtEraTheme } from '../core/artEras';

interface ArtEraBackdropProps {
  era: ArtEraTheme;
  /** Optional 0..1 live intensity signal (e.g., while pressing the Song Ink hold pad!) */
  inkSpread?: number;
}

/**
 * Full-bleed living art-history backdrop.
 * Every era paints its own organic shapes, brushwork, geometry, and pigment atmosphere
 * using pure hardware-accelerated SVG & radial pigment washes with gentle spring parallax.
 */
export function ArtEraBackdrop({ era, inkSpread = 0 }: ArtEraBackdropProps) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const px = useSpring(mouseX, { stiffness: 60, damping: 22 });
  const py = useSpring(mouseY, { stiffness: 60, damping: 22 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 28;
      const ny = (e.clientY / window.innerHeight - 0.5) * 22;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [shouldReduceMotion, mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      style={{
        backgroundColor: era.bg,
        transition: 'background-color 620ms cubic-bezier(0.23, 1, 0.32, 1)',
      }}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={era.id}
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.035 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.985 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          style={shouldReduceMotion ? undefined : { x: px, y: py }}
          className="absolute -inset-10"
        >
          <div className="w-full h-full era-ambient-float">
            <EraArtwork era={era} inkSpread={inkSpread} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function EraArtwork({ era, inkSpread }: { era: ArtEraTheme; inkSpread: number }) {
  switch (era.id) {
    case 'atelier':
    case 'gallery-human':
    case 'gallery-bot':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {/* Warm soft studio sunlight wash */}
          <defs>
            <radialGradient id="sunWash" cx="78%" cy="18%" r="58%">
              <stop offset="0%" stopColor={era.palette[2]} stopOpacity="0.22" />
              <stop offset="100%" stopColor={era.bg} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cobaltWash" cx="15%" cy="82%" r="52%">
              <stop offset="0%" stopColor={era.palette[0]} stopOpacity="0.16" />
              <stop offset="100%" stopColor={era.bg} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#sunWash)" />
          <rect width="1440" height="900" fill="url(#cobaltWash)" />

          {/* Matisse-inspired freeform paper cutouts floating gracefully at margins */}
          <path
            d="M-40 160 C 90 95, 220 145, 210 275 C 202 380, 95 415, 18 390 C -50 368, -95 230, -40 160 Z"
            fill={era.palette[0]}
            opacity="0.18"
          />
          <path
            d="M1210 60 C 1330 20, 1465 95, 1480 230 C 1495 360, 1365 440, 1260 390 C 1170 345, 1110 100, 1210 60 Z"
            fill={era.palette[1]}
            opacity="0.18"
          />
          <path
            d="M1110 660 C 1190 570, 1365 565, 1435 670 C 1500 770, 1410 920, 1270 915 C 1130 910, 1035 745, 1110 660 Z"
            fill={era.palette[2]}
            opacity="0.26"
          />
          {/* Hand-drawn organic charcoal arc */}
          <path
            d="M85 730 C 210 610, 315 745, 245 860"
            stroke={era.palette[1]}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.26"
          />
          <circle cx="1195" cy="485" r="14" fill={era.palette[0]} opacity="0.24" />
        </svg>
      );

    case 'lascaux':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id="fireGlow" cx="50%" cy="62%" r="55%">
              <stop offset="0%" stopColor="#F2A65A" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#D95D39" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#231710" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#fireGlow)" />
          {/* Ochre cave rock contours */}
          <path
            d="M-40 650 Q 240 520, 480 610 T 1040 580 T 1500 660 L 1500 940 L -40 940 Z"
            fill="#3B2316"
            opacity="0.55"
          />
          {/* Primitive minimalist ochre cave-art antlers, spiral sun, and handprint motif on margins */}
          <g stroke="#E89A58" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.30">
            <path d="M125 220 C 165 180, 210 190, 238 228 M185 190 L 175 135 M175 135 L 152 118 M175 135 L 198 112" />
            <path d="M1210 210 C 1250 185, 1300 205, 1292 250 C 1285 288, 1230 296, 1218 262 C 1210 238, 1238 225, 1255 240" />
            <path d="M150 680 L 165 620 M165 620 L 145 585 M165 620 L 170 578 M165 620 L 192 590" />
          </g>
          {/* Scattered ochre dots like cave paintings */}
          {[
            [115, 310, 5],
            [138, 326, 4],
            [162, 318, 6],
            [1260, 640, 6],
            [1288, 624, 4],
            [1312, 646, 5],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#D95D39" opacity="0.38" />
          ))}
        </svg>
      );

    case 'song-ink': {
      const rippleScale = 1 + inkSpread * 1.45;
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="songSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EFF4EE" />
              <stop offset="100%" stopColor="#D7E5DC" />
            </linearGradient>
            <linearGradient id="jadeMtn1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2D6A68" stopOpacity="0.40" />
              <stop offset="100%" stopColor="#2D6A68" stopOpacity="0.03" />
            </linearGradient>
            <linearGradient id="jadeMtn2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#56987B" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#56987B" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#songSky)" />

          {/* Expanding Song Dynasty ink-wash ripples synced to hold-timer! */}
          <g
            style={{
              transformOrigin: '720px 460px',
              transform: `scale(${rippleScale})`,
              transition: inkSpread > 0 ? 'transform 120ms linear' : 'transform 420ms cubic-bezier(0.23,1,0.32,1)',
            }}
          >
            <circle
              cx="720"
              cy="460"
              r="180"
              fill="#2D6A68"
              opacity={0.04 + inkSpread * 0.09}
            />
            <circle
              cx="720"
              cy="460"
              r="290"
              stroke="#2D6A68"
              strokeWidth="1.5"
              fill="none"
              opacity={0.10 + inkSpread * 0.20}
            />
          </g>

          {/* Misty layered blue-green Song mountains */}
          <path
            d="M-60 660 C 160 470, 340 530, 560 610 C 780 690, 990 450, 1240 520 C 1360 555, 1440 580, 1500 560 L 1500 940 L -60 940 Z"
            fill="url(#jadeMtn1)"
          />
          <path
            d="M-60 760 C 210 610, 440 710, 740 650 C 1020 595, 1220 710, 1500 660 L 1500 940 L -60 940 Z"
            fill="url(#jadeMtn2)"
          />
          {/* Subtle gold seal moon */}
          <circle cx="1220" cy="190" r="46" fill="#C4A265" opacity="0.22" />
        </svg>
      );
    }

    case 'ukiyoe':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {/* Crimson setting sun of Edo woodblock print */}
          <circle cx="1185" cy="210" r="105" fill="#E85A42" opacity="0.34" />
          <circle cx="1185" cy="210" r="142" stroke="#F2D7A0" strokeWidth="1.5" fill="none" opacity="0.18" />

          {/* Sweeping Hokusai wave arcs */}
          <path
            d="M-80 640 C 140 430, 340 440, 490 610 C 620 755, 860 720, 1080 570 C 1240 460, 1380 510, 1520 620 L 1520 960 L -80 960 Z"
            fill="#1D446B"
            opacity="0.72"
          />
          <path
            d="M-80 710 C 170 530, 390 565, 580 710 C 760 845, 1040 730, 1270 630 C 1380 582, 1460 610, 1520 660"
            stroke="#F7F1E3"
            strokeWidth="3.5"
            fill="none"
            opacity="0.28"
          />
          <path
            d="M-60 775 C 220 625, 480 680, 740 770 C 980 855, 1220 740, 1500 715"
            stroke="#F2D7A0"
            strokeWidth="2"
            strokeDasharray="10 12"
            fill="none"
            opacity="0.25"
          />
        </svg>
      );

    case 'renaissance':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id="parchmentGlow" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FFF9EC" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E4D1AE" stopOpacity="0.25" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#parchmentGlow)" />
          {/* Da Vinci Vitruvian off-center manuscript lines (no dead-center cheat plumb line!) */}
          <g stroke="#6E5136" strokeWidth="1.2" fill="none" opacity="0.18">
            <circle cx="1140" cy="360" r="290" />
            <circle cx="1140" cy="360" r="200" strokeDasharray="6 6" />
            <path d="M110 640 A 180 180 0 0 1 290 460 A 110 110 0 0 1 400 570 A 68 68 0 0 1 332 638" />
          </g>
          <circle cx="1220" cy="230" r="56" fill="#C8963E" opacity="0.16" />
          <circle cx="210" cy="700" r="78" fill="#9E2B25" opacity="0.10" />
        </svg>
      );

    case 'impressionism':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <filter id="monetBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="55" />
            </filter>
          </defs>
          {/* Soft painterly Monet waterlily light dabs */}
          <g filter="url(#monetBlur)">
            <ellipse cx="220" cy="240" rx="280" ry="180" fill="#72A8B8" opacity="0.45" />
            <ellipse cx="1210" cy="210" rx="290" ry="190" fill="#E89B9C" opacity="0.42" />
            <ellipse cx="1120" cy="740" rx="310" ry="190" fill="#9E8FD8" opacity="0.40" />
            <ellipse cx="290" cy="730" rx="260" ry="170" fill="#A6D1B8" opacity="0.42" />
            <ellipse cx="720" cy="140" rx="220" ry="120" fill="#F7D59C" opacity="0.38" />
          </g>
        </svg>
      );

    case 'bauhaus':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {/* Playful Bauhaus geometric composition around perimeter */}
          <circle cx="135" cy="175" r="145" fill="#DC3424" opacity="0.22" />
          <path d="M1260 60 L 1460 60 L 1460 360 Z" fill="#1B52C6" opacity="0.22" />
          <path d="M1120 790 A 180 180 0 0 1 1480 790 Z" fill="#F2BE22" opacity="0.34" />
          <line x1="90" y1="680" x2="290" y2="880" stroke="#141414" strokeWidth="6" opacity="0.16" />
          <circle cx="240" cy="720" r="24" fill="#1B52C6" opacity="0.28" />
          <rect x="1220" y="420" width="90" height="16" fill="#141414" opacity="0.16" />
        </svg>
      );

    case 'matisse':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {/* Joyful cobalt-blue Matisse paper cutouts */}
          <path
            d="M35 120 C 120 140, 165 250, 95 330 C 175 345, 220 430, 130 500 C 50 560, -45 480, -30 370 C -15 260, -40 100, 35 120 Z"
            fill="#F5CB2F"
            opacity="0.28"
          />
          <path
            d="M1240 80 C 1340 45, 1460 120, 1455 245 C 1450 370, 1330 420, 1255 345 C 1185 275, 1150 115, 1240 80 Z"
            fill="#F05D42"
            opacity="0.32"
          />
          <path
            d="M1140 620 C 1245 550, 1390 610, 1420 735 C 1450 860, 1290 930, 1185 870 C 1095 820, 1055 680, 1140 620 Z"
            fill="#3CC48C"
            opacity="0.28"
          />
          <circle cx="235" cy="740" r="68" fill="#F05D42" opacity="0.24" />
        </svg>
      );

    case 'pop-art':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <pattern id="halftone" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="11" cy="11" r="2.6" fill="#D91B6B" opacity="0.16" />
            </pattern>
          </defs>
          <rect width="1440" height="900" fill="url(#halftone)" />
          {/* Playful Pop Art color bursts at corners */}
          <circle cx="110" cy="140" r="170" fill="#0EA5E9" opacity="0.24" />
          <circle cx="1340" cy="770" r="210" fill="#D91B6B" opacity="0.20" />
          <path
            d="M1260 110 L 1285 160 L 1340 168 L 1298 205 L 1308 260 L 1260 232 L 1212 260 L 1222 205 L 1180 168 L 1235 160 Z"
            fill="#FF6B2B"
            opacity="0.32"
          />
        </svg>
      );

    case 'mondrian':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {/* Perimeter-only Mondrian accents so center stays open and serene */}
          <rect x="0" y="0" width="150" height="190" fill="#D92B2B" opacity="0.22" />
          <rect x="1270" y="670" width="170" height="230" fill="#1849B8" opacity="0.22" />
          <rect x="0" y="720" width="210" height="180" fill="#F2C529" opacity="0.30" />
          <line x1="150" y1="0" x2="150" y2="900" stroke="#141414" strokeWidth="3" opacity="0.14" />
          <line x1="1270" y1="0" x2="1270" y2="900" stroke="#141414" strokeWidth="3" opacity="0.14" />
          <line x1="0" y1="190" x2="150" y2="190" stroke="#141414" strokeWidth="3" opacity="0.14" />
          <line x1="1270" y1="670" x2="1440" y2="670" stroke="#141414" strokeWidth="3" opacity="0.14" />
        </svg>
      );

    case 'aurora':
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <filter id="auroraBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="65" />
            </filter>
          </defs>
          <g filter="url(#auroraBlur)">
            <ellipse cx="260" cy="220" rx="340" ry="200" fill="#FF8552" opacity="0.24" />
            <ellipse cx="1180" cy="260" rx="360" ry="220" fill="#7D7AFF" opacity="0.26" />
            <ellipse cx="760" cy="800" rx="420" ry="210" fill="#4BD49B" opacity="0.20" />
          </g>
        </svg>
      );
  }
}
