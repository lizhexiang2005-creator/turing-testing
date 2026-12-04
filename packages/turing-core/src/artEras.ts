export type ArtEraId =
  | 'atelier'
  | 'lascaux'
  | 'song-ink'
  | 'ukiyoe'
  | 'renaissance'
  | 'impressionism'
  | 'bauhaus'
  | 'matisse'
  | 'pop-art'
  | 'mondrian'
  | 'aurora'
  | 'gallery-human'
  | 'gallery-bot';

export interface ArtEraTheme {
  id: ArtEraId;
  name: string;
  year: string;
  isDark: boolean;
  bg: string;
  bgSecondary: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  accentInk: string;
  surfaceTint: string;
  surfaceHover: string;
  border: string;
  borderStrong: string;
  glassBg: string;
  glassBorder: string;
  palette: [string, string, string]; // 3 signature art pigments
  transitionStyle: 'organic' | 'ink' | 'wave' | 'geometric' | 'pop';
}

export const ART_ERAS: Record<ArtEraId, ArtEraTheme> = {
  atelier: {
    id: 'atelier',
    name: '创世画室',
    year: 'ATELIER',
    isDark: false,
    bg: '#FAF4E8',
    bgSecondary: '#F2E8D5',
    inkPrimary: '#191716',
    inkSecondary: '#544E46',
    inkMuted: '#837A6E',
    accent: '#D94929',
    accentInk: '#FFFBF5',
    surfaceTint: 'rgba(255, 252, 245, 0.72)',
    surfaceHover: 'rgba(255, 252, 245, 0.94)',
    border: 'rgba(25, 23, 22, 0.12)',
    borderStrong: 'rgba(25, 23, 22, 0.28)',
    glassBg: 'rgba(250, 244, 232, 0.68)',
    glassBorder: 'rgba(255, 255, 255, 0.75)',
    palette: ['#1E4ED8', '#D94929', '#F2B705'],
    transitionStyle: 'organic',
  },
  lascaux: {
    id: 'lascaux',
    name: '拉斯科洞窟壁画',
    year: '30,000 BC',
    isDark: true,
    bg: '#231710',
    bgSecondary: '#352217',
    inkPrimary: '#FAF1E2',
    inkSecondary: '#D8C2A6',
    inkMuted: '#A88E71',
    accent: '#E87A3E',
    accentInk: '#1D120B',
    surfaceTint: 'rgba(48, 30, 20, 0.64)',
    surfaceHover: 'rgba(69, 43, 28, 0.84)',
    border: 'rgba(250, 241, 226, 0.16)',
    borderStrong: 'rgba(250, 241, 226, 0.34)',
    glassBg: 'rgba(35, 23, 16, 0.65)',
    glassBorder: 'rgba(250, 241, 226, 0.16)',
    palette: ['#D95D39', '#F2A65A', '#8C3B2B'],
    transitionStyle: 'organic',
  },
  'song-ink': {
    id: 'song-ink',
    name: '宋代青绿山水',
    year: '1100 AD',
    isDark: false,
    bg: '#E8EFE9',
    bgSecondary: '#D8E5DC',
    inkPrimary: '#162623',
    inkSecondary: '#3C544E',
    inkMuted: '#657D77',
    accent: '#23665E',
    accentInk: '#F4FAF6',
    surfaceTint: 'rgba(244, 249, 245, 0.72)',
    surfaceHover: 'rgba(248, 252, 249, 0.92)',
    border: 'rgba(22, 38, 35, 0.13)',
    borderStrong: 'rgba(22, 38, 35, 0.28)',
    glassBg: 'rgba(232, 239, 233, 0.68)',
    glassBorder: 'rgba(255, 255, 255, 0.7)',
    palette: ['#2D6A68', '#56987B', '#C4A265'],
    transitionStyle: 'ink',
  },
  ukiyoe: {
    id: 'ukiyoe',
    name: '浮世绘浪潮',
    year: '1831',
    isDark: true,
    bg: '#132A42',
    bgSecondary: '#1C3C5E',
    inkPrimary: '#F7F1E3',
    inkSecondary: '#C8D6E2',
    inkMuted: '#8FA7BD',
    accent: '#E85A42',
    accentInk: '#FFF9F2',
    surfaceTint: 'rgba(22, 49, 77, 0.70)',
    surfaceHover: 'rgba(30, 66, 102, 0.88)',
    border: 'rgba(247, 241, 227, 0.18)',
    borderStrong: 'rgba(247, 241, 227, 0.36)',
    glassBg: 'rgba(19, 42, 66, 0.66)',
    glassBorder: 'rgba(247, 241, 227, 0.18)',
    palette: ['#2A628F', '#E85A42', '#F2D7A0'],
    transitionStyle: 'wave',
  },
  renaissance: {
    id: 'renaissance',
    name: '文艺复兴手稿',
    year: '1500',
    isDark: false,
    bg: '#F3E8D2',
    bgSecondary: '#E8D6B5',
    inkPrimary: '#2D1F14',
    inkSecondary: '#614935',
    inkMuted: '#8C7058',
    accent: '#9E2B25',
    accentInk: '#FDF7EC',
    surfaceTint: 'rgba(251, 244, 230, 0.74)',
    surfaceHover: 'rgba(255, 250, 240, 0.94)',
    border: 'rgba(45, 31, 20, 0.14)',
    borderStrong: 'rgba(45, 31, 20, 0.30)',
    glassBg: 'rgba(243, 232, 210, 0.70)',
    glassBorder: 'rgba(255, 250, 240, 0.75)',
    palette: ['#9E2B25', '#C8963E', '#4F6B5A'],
    transitionStyle: 'geometric',
  },
  impressionism: {
    id: 'impressionism',
    name: '莫奈睡莲光影',
    year: '1899',
    isDark: false,
    bg: '#ECE9F5',
    bgSecondary: '#DCEAF0',
    inkPrimary: '#1D2238',
    inkSecondary: '#474F6E',
    inkMuted: '#727A99',
    accent: '#4860C2',
    accentInk: '#F9F8FF',
    surfaceTint: 'rgba(252, 250, 255, 0.70)',
    surfaceHover: 'rgba(255, 255, 255, 0.92)',
    border: 'rgba(29, 34, 56, 0.12)',
    borderStrong: 'rgba(29, 34, 56, 0.26)',
    glassBg: 'rgba(236, 233, 245, 0.68)',
    glassBorder: 'rgba(255, 255, 255, 0.78)',
    palette: ['#72A8B8', '#E89B9C', '#9E8FD8'],
    transitionStyle: 'organic',
  },
  bauhaus: {
    id: 'bauhaus',
    name: '包豪斯构成主义',
    year: '1923',
    isDark: false,
    bg: '#F6F1E6',
    bgSecondary: '#ECE4D3',
    inkPrimary: '#141414',
    inkSecondary: '#4A4640',
    inkMuted: '#7C756C',
    accent: '#DC3424',
    accentInk: '#FFFDF8',
    surfaceTint: 'rgba(255, 252, 246, 0.80)',
    surfaceHover: 'rgba(255, 254, 250, 0.96)',
    border: 'rgba(20, 20, 20, 0.14)',
    borderStrong: 'rgba(20, 20, 20, 0.34)',
    glassBg: 'rgba(246, 241, 230, 0.74)',
    glassBorder: 'rgba(255, 255, 255, 0.8)',
    palette: ['#DC3424', '#1B52C6', '#F2BE22'],
    transitionStyle: 'geometric',
  },
  matisse: {
    id: 'matisse',
    name: '马蒂斯野兽剪纸',
    year: '1952',
    isDark: true,
    bg: '#12337A',
    bgSecondary: '#18449E',
    inkPrimary: '#FFFBF2',
    inkSecondary: '#D6E2FF',
    inkMuted: '#99B4EB',
    accent: '#F5CB2F',
    accentInk: '#12244D',
    surfaceTint: 'rgba(13, 39, 97, 0.64)',
    surfaceHover: 'rgba(20, 56, 133, 0.86)',
    border: 'rgba(255, 251, 242, 0.20)',
    borderStrong: 'rgba(255, 251, 242, 0.42)',
    glassBg: 'rgba(18, 51, 122, 0.66)',
    glassBorder: 'rgba(255, 251, 242, 0.22)',
    palette: ['#F5CB2F', '#F05D42', '#3CC48C'],
    transitionStyle: 'organic',
  },
  'pop-art': {
    id: 'pop-art',
    name: '沃霍尔波普风暴',
    year: '1962',
    isDark: false,
    bg: '#FDF0A6',
    bgSecondary: '#FCE268',
    inkPrimary: '#141316',
    inkSecondary: '#473F24',
    inkMuted: '#73673D',
    accent: '#D91B6B',
    accentInk: '#FFF9FC',
    surfaceTint: 'rgba(255, 252, 235, 0.82)',
    surfaceHover: 'rgba(255, 255, 255, 0.96)',
    border: 'rgba(20, 19, 22, 0.16)',
    borderStrong: 'rgba(20, 19, 22, 0.36)',
    glassBg: 'rgba(253, 240, 166, 0.74)',
    glassBorder: 'rgba(255, 255, 255, 0.72)',
    palette: ['#D91B6B', '#0EA5E9', '#FF6B2B'],
    transitionStyle: 'pop',
  },
  mondrian: {
    id: 'mondrian',
    name: '蒙德里安新造型',
    year: '1930',
    isDark: false,
    bg: '#F8F7F2',
    bgSecondary: '#EEECE3',
    inkPrimary: '#141414',
    inkSecondary: '#4E4E4A',
    inkMuted: '#7E7E78',
    accent: '#1849B8',
    accentInk: '#FFFFFF',
    surfaceTint: 'rgba(255, 255, 255, 0.84)',
    surfaceHover: 'rgba(255, 255, 255, 0.98)',
    border: 'rgba(20, 20, 20, 0.15)',
    borderStrong: 'rgba(20, 20, 20, 0.38)',
    glassBg: 'rgba(248, 247, 242, 0.76)',
    glassBorder: 'rgba(255, 255, 255, 0.84)',
    palette: ['#D92B2B', '#1849B8', '#F2C529'],
    transitionStyle: 'geometric',
  },
  aurora: {
    id: 'aurora',
    name: '未来人类之光',
    year: '2026+',
    isDark: true,
    bg: '#131426',
    bgSecondary: '#1F1B38',
    inkPrimary: '#FAF7F2',
    inkSecondary: '#CDC8DE',
    inkMuted: '#928BA8',
    accent: '#FF8552',
    accentInk: '#171118',
    surfaceTint: 'rgba(28, 27, 50, 0.68)',
    surfaceHover: 'rgba(42, 39, 72, 0.88)',
    border: 'rgba(250, 247, 242, 0.16)',
    borderStrong: 'rgba(250, 247, 242, 0.34)',
    glassBg: 'rgba(19, 20, 38, 0.68)',
    glassBorder: 'rgba(250, 247, 242, 0.18)',
    palette: ['#FF8552', '#4BD49B', '#7D7AFF'],
    transitionStyle: 'wave',
  },
  'gallery-human': {
    id: 'gallery-human',
    name: '碳基艺术馆典藏',
    year: 'COLLECTION',
    isDark: false,
    bg: '#F7F1E5',
    bgSecondary: '#EDE3D0',
    inkPrimary: '#1A1816',
    inkSecondary: '#554F47',
    inkMuted: '#857C71',
    accent: '#185A41',
    accentInk: '#FAF8F3',
    surfaceTint: 'rgba(255, 253, 248, 0.86)',
    surfaceHover: 'rgba(255, 255, 255, 0.96)',
    border: 'rgba(26, 24, 22, 0.11)',
    borderStrong: 'rgba(26, 24, 22, 0.25)',
    glassBg: 'rgba(247, 241, 229, 0.72)',
    glassBorder: 'rgba(255, 255, 255, 0.8)',
    palette: ['#1D7A56', '#E55A3B', '#F0B62E'],
    transitionStyle: 'organic',
  },
  'gallery-bot': {
    id: 'gallery-bot',
    name: '硅基波普展厅',
    year: 'EXHIBITION',
    isDark: false,
    bg: '#F5EFEA',
    bgSecondary: '#EBE0D8',
    inkPrimary: '#181618',
    inkSecondary: '#574E52',
    inkMuted: '#867A80',
    accent: '#D13B2E',
    accentInk: '#FFFBF8',
    surfaceTint: 'rgba(255, 253, 251, 0.86)',
    surfaceHover: 'rgba(255, 255, 255, 0.96)',
    border: 'rgba(24, 22, 24, 0.11)',
    borderStrong: 'rgba(24, 22, 24, 0.25)',
    glassBg: 'rgba(245, 239, 234, 0.72)',
    glassBorder: 'rgba(255, 255, 255, 0.8)',
    palette: ['#D13B2E', '#2154C4', '#F0B829'],
    transitionStyle: 'pop',
  },
};

const QUESTION_TO_ERA: Record<string, ArtEraId> = {
  q01_midnight_ping: 'lascaux',
  q02_hold_3s: 'song-ink',
  q03_ai_milktea: 'ukiyoe',
  q04_tilt_frame: 'renaissance',
  q05_fake_random: 'bauhaus',
  q06_captcha_mind: 'impressionism',
  q07_delivery_discount: 'pop-art',
  q08_freehand_circle: 'matisse',
  q09_ai_sickleave: 'mondrian',
  q10_zero_likes: 'aurora',
  q11_winograd_suitcase: 'renaissance',
  q12_bouba_kiki: 'atelier',
  q13_battery_3pct: 'lascaux',
  q14_ai_breakup: 'ukiyoe',
  q15_trolley_absurd: 'bauhaus',
  q16_hold_1_5s: 'song-ink',
  q17_sunk_cost_movie: 'pop-art',
  q18_ai_poem: 'impressionism',
  q19_elevator_awkward: 'mondrian',
  q20_final_turing: 'aurora',
};

/**
 * Assigns a dedicated non-repeating Art History Era to each of the 10 session slots,
 * keeping signature visual pairings locked (Song Ink -> Hold Timer, Renaissance -> Hanging Frame,
 * Bauhaus -> Random Coin, Matisse Cobalt -> Freehand Circle).
 */
const SESSION_SLOT_ERAS: ArtEraId[] = [
  'lascaux',       // Slot 0: quick-choice
  'song-ink',      // Slot 1: hold-timer (expanding ink ripple!)
  'ukiyoe',        // Slot 2: ai-detector (tilted woodblock slips!)
  'impressionism', // Slot 3: quick-choice
  'renaissance',   // Slot 4: anti-captcha-slider (Da Vinci brass pin!)
  'pop-art',       // Slot 5: quick-choice
  'bauhaus',       // Slot 6: random-coin (Bauhaus red/blue discs!)
  'mondrian',      // Slot 7: ai-detector
  'matisse',       // Slot 8: freehand-circle (cobalt canvas + gold stroke!)
  'aurora',        // Slot 9: final quick-choice
];

export function getEraForQuestion(questionId: string, slotIndex?: number): ArtEraTheme {
  if (slotIndex !== undefined && slotIndex >= 0 && slotIndex < SESSION_SLOT_ERAS.length) {
    return ART_ERAS[SESSION_SLOT_ERAS[slotIndex]];
  }
  const id = QUESTION_TO_ERA[questionId] ?? 'atelier';
  return ART_ERAS[id];
}

export function applyEraCssVars(era: ArtEraTheme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--era-bg', era.bg);
  root.style.setProperty('--era-bg-2', era.bgSecondary);
  root.style.setProperty('--ink-primary', era.inkPrimary);
  root.style.setProperty('--ink-secondary', era.inkSecondary);
  root.style.setProperty('--ink-muted', era.inkMuted);
  root.style.setProperty('--accent-primary', era.accent);
  root.style.setProperty('--accent-cta-ink', era.accentInk);
  root.style.setProperty('--surface-tint', era.surfaceTint);
  root.style.setProperty('--surface-hover', era.surfaceHover);
  root.style.setProperty('--border-hairline', era.border);
  root.style.setProperty('--border-strong', era.borderStrong);
  root.style.setProperty('--glass-bg', era.glassBg);
  root.style.setProperty('--glass-border', era.glassBorder);
  root.style.setProperty('--pigment-1', era.palette[0]);
  root.style.setProperty('--pigment-2', era.palette[1]);
  root.style.setProperty('--pigment-3', era.palette[2]);
}
