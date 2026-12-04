export type TestMode = 'quick' | 'deep';

export type QuestionKind =
  | 'quick-choice'
  | 'hold-timer'
  | 'anti-captcha-slider'
  | 'ai-detector'
  | 'random-coin'
  | 'freehand-circle';

export interface AxisDelta {
  coldLogic: number;      // 逻辑冷酷度 (越高越偏人机)
  mechanical: number;     // 反应机械感 (越高越偏人机)
  emotionalChaos: number; // 情绪混沌值 (越高越偏人类)
  humanChill: number;     // 碳基松弛感 (越高越偏人类)
}

export interface ChoiceOption {
  id: string;
  label: string;
  delta: AxisDelta;
}

interface BaseQuestion {
  id: string;
  prompt: string;
  subtitle?: string;
  disciplineTag: string; // e.g., "心智理论 · 1978"
  inQuickMode: boolean;
}

export interface QuickChoiceQuestion extends BaseQuestion {
  kind: 'quick-choice';
  options: ChoiceOption[];
}

export interface HoldTimerQuestion extends BaseQuestion {
  kind: 'hold-timer';
  subtitle: string;
  targetMs: number;
  maskAfterMs: number;
}

export interface AntiCaptchaSliderQuestion extends BaseQuestion {
  kind: 'anti-captcha-slider';
  subtitle: string;
  initialAngle: number;
  minAngle: number;
  maxAngle: number;
}

export interface AiDetectorQuestion extends BaseQuestion {
  kind: 'ai-detector';
  subtitle: string;
  timeLimitMs: number;
  humanMessage: {
    sender: string;
    text: string;
  };
  botMessage: {
    sender: string;
    text: string;
  };
}

export interface RandomCoinQuestion extends BaseQuestion {
  kind: 'random-coin';
  subtitle: string;
  totalTaps: number;
  leftLabel?: string;
  rightLabel?: string;
}

export interface FreehandCircleQuestion extends BaseQuestion {
  kind: 'freehand-circle';
  subtitle: string;
}

export type Question =
  | QuickChoiceQuestion
  | HoldTimerQuestion
  | AntiCaptchaSliderQuestion
  | AiDetectorQuestion
  | RandomCoinQuestion
  | FreehandCircleQuestion;

export interface QuestionAnswerRecord {
  questionId: string;
  kind: QuestionKind;
  reactionMs: number;
  hesitationCount: number;
  delta: AxisDelta;
  // Optional type-specific raw telemetry
  holdDurationMs?: number;
  holdErrorMs?: number;
  holdTargetMs?: number;
  sliderAngle?: number;
  aiDetectorCorrect?: boolean;
  aiDetectorTimedOut?: boolean;
  randomSwitches?: number;
  randomMaxStreak?: number;
  circlePerfection?: number; // 0 - 100
  choiceLabel?: string;
}

export interface FourAxesScore {
  coldLogic: number;      // 0 - 100
  mechanical: number;     // 0 - 100
  emotionalChaos: number; // 0 - 100
  humanChill: number;     // 0 - 100
}

export type TierId =
  | 'pure-human'
  | 'chill-human'
  | 'office-cyborg'
  | 'early-llm'
  | 'high-mimic-ai'
  | 'silicon-agent';

export interface ResultTier {
  id: TierId;
  title: string;
  stampLabel: string;
  passed: boolean;
  commentary: string;
  minBotScore: number;
  maxBotScore: number;
}

export interface TelemetrySummary {
  avgReactionMs: number;
  reactionStdDevMs: number;
  totalHesitations: number;
  holdDurationMs?: number;
  holdErrorMs?: number;
  holdTargetMs?: number;
  sliderAngle?: number;
  randomSwitches?: number;
  circlePerfection?: number;
  slowestQuestionIndex: number;
  slowestReactionMs: number;
}

export interface TestResult {
  specimenNo: string;
  name: string;
  mode: TestMode;
  botScore: number; // 0.0 - 99.9
  passed: boolean;
  tier: ResultTier;
  axes: FourAxesScore;
  evidence: string;
  telemetry: TelemetrySummary;
  timestamp: number;
}

export interface SharedPkPayload {
  v: 1;
  n: string;
  s: number;
  a: [number, number, number, number];
  t: TierId;
  m: TestMode;
  e: string;
  id: string;
}

export interface DualRelationVerdict {
  headline: string;
  summary: string;
  winner: 'self' | 'friend' | 'tie';
  botGap: number;
}
