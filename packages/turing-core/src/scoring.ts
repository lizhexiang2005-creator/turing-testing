import type {
  AxisDelta,
  DualRelationVerdict,
  FourAxesScore,
  QuestionAnswerRecord,
  ResultTier,
  SharedPkPayload,
  TelemetrySummary,
  TestMode,
  TestResult,
  TierId,
} from './types';

export const RESULT_TIERS: ResultTier[] = [
  {
    id: 'pure-human',
    title: '纯血碳基野生人类',
    stampLabel: 'PASSED · 确认碳基',
    passed: true,
    commentary: '建议直接去申遗，你的每一次犹豫、偏误和松弛都散发着迷人的活人气息。',
    minBotScore: 0,
    maxBotScore: 19.9,
  },
  {
    id: 'chill-human',
    title: '自带松弛感的真活人',
    stampLabel: 'PASSED · 确认碳基',
    passed: true,
    commentary: '表面偶尔装得像情绪稳定的大人，但底层代码全是摸鱼、发呆和小脾气。',
    minBotScore: 20,
    maxBotScore: 37.9,
  },
  {
    id: 'office-cyborg',
    title: '轻度班味·半自动人类',
    stampLabel: 'PASSED · 勉强过关',
    passed: true,
    commentary: '工作日像个自动回复「好的收到」的脚本，下班后才重新恢复人类心跳。',
    minBotScore: 38,
    maxBotScore: 55.0,
  },
  {
    id: 'early-llm',
    title: '疑似套壳的早期大模型',
    stampLabel: 'SUSPECTED · 疑似人机',
    passed: false,
    commentary: '作答过于工整克制，朋友严重怀疑你平时是用自动回复在群里聊天的。',
    minBotScore: 55.1,
    maxBotScore: 71.9,
  },
  {
    id: 'high-mimic-ai',
    title: '高仿碳基·已读乱回型 AI',
    stampLabel: 'SUSPECTED · 人机实锤',
    passed: false,
    commentary: '你的操作精度已经让验证码系统拉响警报，建议立刻去喝杯奶茶假装有食欲。',
    minBotScore: 72,
    maxBotScore: 86.9,
  },
  {
    id: 'silicon-agent',
    title: '硅基特工·图灵测试翻车',
    stampLabel: 'SUSPECTED · 硅基实锤',
    passed: false,
    commentary: '别装了，快把你的电源线藏好，人类世界已经发现你了。',
    minBotScore: 87,
    maxBotScore: 99.9,
  },
];

export function getTierById(id: TierId): ResultTier {
  return RESULT_TIERS.find((t) => t.id === id) ?? RESULT_TIERS[1];
}

export function getTierByBotScore(botScore: number): ResultTier {
  const clamped = Math.max(0, Math.min(99.9, botScore));
  return (
    RESULT_TIERS.find((t) => clamped >= t.minBotScore && clamped <= t.maxBotScore) ??
    RESULT_TIERS[RESULT_TIERS.length - 1]
  );
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function evaluateHoldTimer(durationMs: number, targetMs = 3000): {
  errorMs: number;
  delta: AxisDelta;
  feedback: string;
} {
  const errorMs = Math.abs(durationMs - targetMs);
  const secondsStr = (durationMs / 1000).toFixed(2);
  const diffStr = (errorMs / 1000).toFixed(2);
  const tightThreshold = targetMs <= 1800 ? 60 : 85;
  const closeThreshold = targetMs <= 1800 ? 150 : 220;

  if (errorMs <= tightThreshold) {
    return {
      errorMs,
      delta: { coldLogic: 16, mechanical: 28, emotionalChaos: -14, humanChill: -14 },
      feedback: `${secondsStr} 秒！误差仅 ${diffStr} 秒，你体内装了石英晶振吧？`,
    };
  }
  if (errorMs <= closeThreshold) {
    return {
      errorMs,
      delta: { coldLogic: 10, mechanical: 16, emotionalChaos: -6, humanChill: -4 },
      feedback: `${secondsStr} 秒，卡点相当精准，略有硅基潜质。`,
    };
  }
  if (durationMs < targetMs) {
    return {
      errorMs,
      delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 18, humanChill: 14 },
      feedback: `${secondsStr} 秒就急着松手了，纯正的碳基急性子。`,
    };
  }
  return {
    errorMs,
    delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 12, humanChill: 20 },
    feedback: `${secondsStr} 秒才松手，这波慢半拍自带人类松弛感。`,
  };
}

export function evaluateAntiCaptchaSlider(angle: number): {
  delta: AxisDelta;
  feedback: string;
} {
  const abs = Math.abs(angle);
  if (abs <= 1.2) {
    return {
      delta: { coldLogic: 18, mechanical: 24, emotionalChaos: -10, humanChill: -16 },
      feedback: `精准拉到了 ${angle.toFixed(1)}°！说好差不多得了，你这强迫症很像算法对齐。`,
    };
  }
  if (abs <= 6.5) {
    return {
      delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 10, humanChill: 24 },
      feedback: `停在 ${angle > 0 ? '+' : ''}${angle.toFixed(1)}°，懂分寸又不内耗，纯正人类松弛感。`,
    };
  }
  return {
    delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 22, humanChill: 18 },
    feedback: `歪着 ${angle > 0 ? '+' : ''}${angle.toFixed(1)}° 就敢交卷，你的随性让 AI 当场宕机。`,
  };
}

export function evaluateAiDetector(correct: boolean, timedOut: boolean): {
  delta: AxisDelta;
  feedback: string;
} {
  if (timedOut) {
    return {
      delta: { coldLogic: -6, mechanical: -10, emotionalChaos: 16, humanChill: 10 },
      feedback: '6 秒没选出来，系统检测到一次典型的碳基卡壳。',
    };
  }
  if (correct) {
    return {
      delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 10, humanChill: 18 },
      feedback: '一眼识破 AI 味，你对活人发疯语境相当敏锐。',
    };
  }
  return {
    delta: { coldLogic: 16, mechanical: 18, emotionalChaos: -8, humanChill: -12 },
    feedback: '居然把大模型认成了同类……建议排查一下出厂设置。',
  };
}

/**
 * Evaluates Gambler's Fallacy / Representativeness Heuristic (Kahneman & Tversky 1972).
 * Humans trying to fake randomness over-alternate (>= 5 switches in 8 flips) and avoid 3+ streaks.
 */
export function evaluateRandomCoin(sequence: ('H' | 'T')[]): {
  switches: number;
  maxStreak: number;
  delta: AxisDelta;
  feedback: string;
} {
  let switches = 0;
  let maxStreak = 1;
  let currStreak = 1;

  for (let i = 1; i < sequence.length; i += 1) {
    if (sequence[i] !== sequence[i - 1]) {
      switches += 1;
      currStreak = 1;
    } else {
      currStreak += 1;
      maxStreak = Math.max(maxStreak, currStreak);
    }
  }

  // Exact mechanical 100% alternation (H-T-H-T-H-T-H-T)
  if (switches === sequence.length - 1) {
    return {
      switches,
      maxStreak,
      delta: { coldLogic: 10, mechanical: 14, emotionalChaos: 8, humanChill: -6 },
      feedback: `连续交替 ${switches} 次！你为了装随机差点按成了节拍器，略显刻意。`,
    };
  }
  // Classic human bias: 5 or 6 switches, max streak <= 2
  if (switches >= 5 && maxStreak <= 2) {
    return {
      switches,
      maxStreak,
      delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 18, humanChill: 20 },
      feedback: `切换了 ${switches} 次、刻意避开了三连号——完美命中人类「赌徒谬误」！`,
    };
  }
  // True mathematical random often contains 3+ streak and 3-4 switches
  if (maxStreak >= 4 || (switches >= 2 && switches <= 4 && maxStreak >= 3)) {
    return {
      switches,
      maxStreak,
      delta: { coldLogic: 16, mechanical: 20, emotionalChaos: -10, humanChill: -8 },
      feedback: `敢连续按出 ${maxStreak} 连同面，竟接近真实随机数分布，疑似内置随机数引擎。`,
    };
  }
  return {
    switches,
    maxStreak,
    delta: { coldLogic: -4, mechanical: -8, emotionalChaos: 12, humanChill: 14 },
    feedback: `切换 ${switches} 次、最长连号 ${maxStreak} 次，带着一点人类的随手波动。`,
  };
}

/**
 * Evaluates Human Motor Noise (Fitts 1954) on a freehand-drawn circle.
 * Perfection score 0-100 combines radial consistency & start-end closure precision.
 */
export function evaluateFreehandCircle(points: { x: number; y: number }[]): {
  perfection: number;
  delta: AxisDelta;
  feedback: string;
} {
  if (points.length < 12) {
    return {
      perfection: 22,
      delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 18, humanChill: 22 },
      feedback: '这一笔放飞得过于潇洒，圆规看了都要当场报警，含人量极高。',
    };
  }

  let cx = 0;
  let cy = 0;
  for (const pt of points) {
    cx += pt.x;
    cy += pt.y;
  }
  cx /= points.length;
  cy /= points.length;

  const radii = points.map((pt) => Math.hypot(pt.x - cx, pt.y - cy));
  const meanR = radii.reduce((a, b) => a + b, 0) / radii.length;
  if (meanR < 15) {
    return {
      perfection: 18,
      delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 16, humanChill: 20 },
      feedback: '画了个迷你小点点糊弄考官，典型碳基摸鱼行为。',
    };
  }

  const variance = radii.reduce((acc, r) => acc + Math.pow(r - meanR, 2), 0) / radii.length;
  const cv = Math.sqrt(variance) / meanR; // coefficient of variation (0 = mathematically perfect)

  const start = points[0];
  const end = points[points.length - 1];
  const gapRatio = Math.hypot(end.x - start.x, end.y - start.y) / (meanR * 2);

  // Convert radial CV + closure gap into intuitive 0..99 perfection score
  const rawScore = 100 - cv * 260 - gapRatio * 48;
  const perfection = Math.round(clamp(rawScore, 12, 99));

  if (perfection >= 89) {
    return {
      perfection,
      delta: { coldLogic: 18, mechanical: 26, emotionalChaos: -14, humanChill: -14 },
      feedback: `圆度高达 ${perfection}%！这控制精度，建议查查手腕里是不是装了步进电机。`,
    };
  }
  if (perfection >= 76) {
    return {
      perfection,
      delta: { coldLogic: 6, mechanical: 8, emotionalChaos: 2, humanChill: 4 },
      feedback: `圆度 ${perfection}%，手感挺稳，带有轻微人类骨骼抖动。`,
    };
  }
  return {
    perfection,
    delta: { coldLogic: -10, mechanical: -18, emotionalChaos: 16, humanChill: 22 },
    feedback: `圆度 ${perfection}%，经典土豆造型——手腕神经微颤证明你是纯血碳基。`,
  };
}

function generateSpecimenNo(): string {
  const num = Math.floor(1000 + Math.random() * 8999);
  return `TR-${num}`;
}

export function computeTestResult(
  answers: QuestionAnswerRecord[],
  mode: TestMode,
  nickname = '匿名人类',
): TestResult {
  const count = Math.max(1, answers.length);
  // Dynamically normalize per-question delta impact for 5 / 10 / 20 questions
  const scaleFactor = count >= 16 ? 0.48 : count >= 9 ? 0.9 : 1.45;

  let coldLogic = 48;
  let mechanical = 46;
  let emotionalChaos = 50;
  let humanChill = 50;

  for (const ans of answers) {
    coldLogic += ans.delta.coldLogic * scaleFactor;
    mechanical += ans.delta.mechanical * scaleFactor;
    emotionalChaos += ans.delta.emotionalChaos * scaleFactor;
    humanChill += ans.delta.humanChill * scaleFactor;
  }

  const reactionTimes = answers.map((a) => a.reactionMs);
  const avgReactionMs = Math.round(
    reactionTimes.reduce((acc, v) => acc + v, 0) / count,
  );
  const variance =
    reactionTimes.reduce((acc, v) => acc + Math.pow(v - avgReactionMs, 2), 0) / count;
  const reactionStdDevMs = Math.round(Math.sqrt(variance));
  const totalHesitations = answers.reduce((acc, a) => acc + a.hesitationCount, 0);

  let slowestQuestionIndex = 0;
  let slowestReactionMs = 0;
  answers.forEach((a, i) => {
    if (a.reactionMs > slowestReactionMs) {
      slowestReactionMs = a.reactionMs;
      slowestQuestionIndex = i;
    }
  });

  if (reactionStdDevMs < 680 && count >= 4) {
    mechanical += 10;
  } else if (reactionStdDevMs > 1800) {
    emotionalChaos += 8;
    mechanical -= 6;
  }

  if (totalHesitations >= 4) {
    emotionalChaos += 10;
    mechanical -= 8;
  } else if (totalHesitations === 0 && avgReactionMs < 2400) {
    mechanical += 7;
    coldLogic += 5;
  }

  const axes: FourAxesScore = {
    coldLogic: Math.round(clamp(coldLogic, 8, 96)),
    mechanical: Math.round(clamp(mechanical, 8, 96)),
    emotionalChaos: Math.round(clamp(emotionalChaos, 8, 96)),
    humanChill: Math.round(clamp(humanChill, 8, 96)),
  };

  const rawBot =
    axes.coldLogic * 0.34 +
    axes.mechanical * 0.36 +
    (100 - axes.emotionalChaos) * 0.15 +
    (100 - axes.humanChill) * 0.15;

  const decimalJitter = (avgReactionMs % 9) * 0.1;
  const botScore = Number(clamp(rawBot + decimalJitter - 0.4, 4.2, 96.8).toFixed(1));
  const tier = getTierByBotScore(botScore);

  const holdAns = answers.find((a) => a.kind === 'hold-timer');
  const sliderAns = answers.find((a) => a.kind === 'anti-captcha-slider');
  const coinAns = answers.find((a) => a.kind === 'random-coin');
  const circleAns = answers.find((a) => a.kind === 'freehand-circle');

  const telemetry: TelemetrySummary = {
    avgReactionMs,
    reactionStdDevMs,
    totalHesitations,
    holdDurationMs: holdAns?.holdDurationMs,
    holdErrorMs: holdAns?.holdErrorMs,
    holdTargetMs: holdAns?.holdTargetMs,
    sliderAngle: sliderAns?.sliderAngle,
    randomSwitches: coinAns?.randomSwitches,
    circlePerfection: circleAns?.circlePerfection,
    slowestQuestionIndex,
    slowestReactionMs,
  };

  const evidence = buildEvidenceLine(telemetry, botScore);

  return {
    specimenNo: generateSpecimenNo(),
    name: nickname.trim() || '匿名人类',
    mode,
    botScore,
    passed: tier.passed,
    tier,
    axes,
    evidence,
    telemetry,
    timestamp: Date.now(),
  };
}

function buildEvidenceLine(t: TelemetrySummary, botScore: number): string {
  if (t.circlePerfection !== undefined && t.circlePerfection >= 89) {
    return `徒手画圆圆度高达 ${t.circlePerfection}%，手臂稳定性疑似搭载步进电机`;
  }
  if (t.holdErrorMs !== undefined && t.holdErrorMs <= 85 && t.holdDurationMs !== undefined) {
    const targetLabel = ((t.holdTargetMs ?? 3000) / 1000).toFixed(
      (t.holdTargetMs ?? 3000) % 1000 === 0 ? 0 : 1,
    );
    return `盲测 ${targetLabel} 秒实际按出 ${(t.holdDurationMs / 1000).toFixed(2)} 秒，误差仅 ${t.holdErrorMs}ms，疑似内置原子钟`;
  }
  if (t.sliderAngle !== undefined && Math.abs(t.sliderAngle) <= 1.2) {
    return `无标尺状态下仍把歪画框拉到 ${t.sliderAngle.toFixed(1)}° 绝对水平，强迫症对齐实锤`;
  }
  if (t.randomSwitches !== undefined && t.randomSwitches >= 5 && t.randomSwitches <= 6) {
    return `假装抛硬币 8 次主动切换了 ${t.randomSwitches} 次正反面，经典人类「赌徒谬误」实锤`;
  }
  if (t.circlePerfection !== undefined && t.circlePerfection <= 68) {
    return `徒手画圆圆度仅 ${t.circlePerfection}%（标准土豆形），神经微颤证明你是纯血碳基`;
  }
  if (t.totalHesitations >= 4) {
    return `全卷检测到 ${t.totalHesitations} 次来回犹豫折返，属于标准的碳基生物精神内耗`;
  }
  if (t.slowestReactionMs >= 5200) {
    return `在第 ${t.slowestQuestionIndex + 1} 题卡壳了 ${(t.slowestReactionMs / 1000).toFixed(1)} 秒，大脑明显触发了人类纠结机制`;
  }
  if (t.reactionStdDevMs < 750 && botScore > 50) {
    return `全卷平均响应 ${(t.avgReactionMs / 1000).toFixed(2)} 秒，节奏稳如定时脚本，建议自查主板`;
  }
  return `全卷平均反应 ${(t.avgReactionMs / 1000).toFixed(2)} 秒，响应方差 ${t.reactionStdDevMs}ms，符合自然碳基节奏`;
}

export function buildDualRelationVerdict(
  self: TestResult,
  friend: SharedPkPayload,
): DualRelationVerdict {
  const gap = Number(Math.abs(self.botScore - friend.s).toFixed(1));
  const friendTier = getTierById(friend.t);

  if (gap <= 3.0) {
    return {
      headline: '同一条产线出来的默契搭子',
      summary: `你们的人机相似度只差 ${gap}%！不管是碳基还是硅基，你们绝对是同一批次出厂的。`,
      winner: 'tie',
      botGap: gap,
    };
  }

  const selfMoreHuman = self.botScore < friend.s;
  if (selfMoreHuman) {
    if (gap >= 25) {
      return {
        headline: '纯血活人 × 疑似高仿人机',
        summary: `你的含人量高出 ${friend.n} 整整 ${gap}%！建议下次聊天先发一张红绿灯九宫格验证 TA。`,
        winner: 'self',
        botGap: gap,
      };
    }
    return {
      headline: '你比 TA 更像真实碳基生物',
      summary: `${friend.n} 获评「${friendTier.title}」，而你以 ${gap}% 的含人量优势稳赢一筹。`,
      winner: 'self',
      botGap: gap,
    };
  } else {
    if (gap >= 25) {
      return {
        headline: '警报：你比好友更像机器人',
        summary: `${friend.n} 比你多出 ${gap}% 的活人味，你在 TA 眼里可能已经在悄悄充电了。`,
        winner: 'friend',
        botGap: gap,
      };
    }
    return {
      headline: `${friend.n} 险胜一筹，活人味更浓`,
      summary: `你的人机浓度比 ${friend.n} 高了 ${gap}%，但别慌，你们勉强还能在同一个频道聊天。`,
      winner: 'friend',
      botGap: gap,
    };
  }
}
