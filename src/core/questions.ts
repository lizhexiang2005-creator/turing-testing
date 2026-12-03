import type { Question, TestMode } from './types';

export const QUESTION_BANK: Question[] = [
  // Q01 — 心智理论 (Theory of Mind, Premack & Woodruff 1978)
  {
    id: 'q01_midnight_ping',
    kind: 'quick-choice',
    inQuickMode: true,
    disciplineTag: '心智理论 · 1978',
    prompt: '凌晨 1:47，不太熟的朋友突然发来一句「在吗」',
    subtitle: '凭第一秒的本能反应选一个',
    options: [
      {
        id: 'a',
        label: '秒回「在的，请问有什么事？」',
        delta: { coldLogic: 18, mechanical: 16, emotionalChaos: -10, humanChill: -12 },
      },
      {
        id: 'b',
        label: '装没看到，明天中午回「刚醒，咋啦」',
        delta: { coldLogic: -4, mechanical: -8, emotionalChaos: 8, humanChill: 20 },
      },
      {
        id: 'c',
        label: '疯狂脑补是不是要借钱，盯着屏幕干瞪眼 3 分钟',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 22, humanChill: -4 },
      },
      {
        id: 'd',
        label: '反手回一句「不在」并附带离谱表情包',
        delta: { coldLogic: -8, mechanical: -12, emotionalChaos: 16, humanChill: 18 },
      },
    ],
  },

  // Q02 — 标量预期理论与韦伯定律 (Scalar Expectancy Theory, Gibbon 1977)
  {
    id: 'q02_hold_3s',
    kind: 'hold-timer',
    inQuickMode: true,
    disciplineTag: '时间知觉心理物理学 · 1977',
    prompt: '盲测时间感：凭直觉按住圆环，刚好 3 秒后松手',
    subtitle: '不显示计时器，全凭内心默数',
    targetMs: 3000,
    maskAfterMs: 600,
  },

  // Q03 — 格赖斯合作原则与语用幽默 (Gricean Implicature, 1975)
  {
    id: 'q03_ai_milktea',
    kind: 'ai-detector',
    inQuickMode: true,
    disciplineTag: '格赖斯语用学 · 1975',
    prompt: '买到一杯难喝到怀疑人生的奶茶，哪条评价是真人类写的？',
    subtitle: '凭第一眼语感直觉点选',
    timeLimitMs: 6000,
    botMessage: {
      sender: '样本 A',
      text: '这款饮品的甜度与茶底融合得颇具个性，虽然在口感层次上与传统预期略有偏差，但依然是一次值得记录的味觉探索。',
    },
    humanMessage: {
      sender: '样本 B',
      text: '喝了一口直接沉默，像洗脚水里泡了半块甜腻橡皮，但花了 22 块我还是含泪吸完了。',
    },
  },

  // Q04 — 满意原则与具身空间直觉 (Satisficing, Herbert Simon 1956)
  {
    id: 'q04_tilt_frame',
    kind: 'anti-captcha-slider',
    inQuickMode: true,
    disciplineTag: '有限理性满意原则 · 1956',
    prompt: '反人类验证码：直接抓住歪掉的画框，摆到「差不多得了」的角度',
    subtitle: '不给标尺，别犯强迫症，全凭肉眼手感',
    initialAngle: -19,
    minAngle: -32,
    maxAngle: 32,
  },

  // Q05 — 代表性启发与赌徒谬误 (Kahneman & Tversky 1972)
  {
    id: 'q05_fake_random',
    kind: 'random-coin',
    inQuickMode: true,
    disciplineTag: '赌徒谬误与伪随机 · 1972',
    prompt: '假装你在抛硬币：凭直觉快速按 8 次，制造一串「最随机」的正反面',
    subtitle: '别多想，快速盲按 8 次「正」或「反」',
    totalTaps: 8,
  },

  // Q06 — 图灵模仿游戏元认知悖论 (Alan Turing 1950)
  {
    id: 'q06_captcha_mind',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '图灵模仿游戏 · 1950',
    prompt: '遇到弹窗「请勾选以证明你不是机器人」，点下去那一刻你在想什么？',
    subtitle: '说实话，系统听得见',
    options: [
      {
        id: 'a',
        label: '精准点中方框正中心，内心毫无波澜',
        delta: { coldLogic: 16, mechanical: 20, emotionalChaos: -12, humanChill: -6 },
      },
      {
        id: 'b',
        label: '怕它嫌我轨迹太直，故意把鼠标晃成波浪线',
        delta: { coldLogic: -6, mechanical: -16, emotionalChaos: 22, humanChill: 12 },
      },
      {
        id: 'c',
        label: '默默吐槽：你一个程序凭什么审核我是不是人',
        delta: { coldLogic: -8, mechanical: -12, emotionalChaos: 18, humanChill: 14 },
      },
      {
        id: 'd',
        label: '祈祷千万别再弹出「选出所有包含红绿灯的方块」',
        delta: { coldLogic: -4, mechanical: -10, emotionalChaos: 14, humanChill: 20 },
      },
    ],
  },

  // Q07 — 前景理论与心理账户 (Prospect Theory, Kahneman & Tversky 1979)
  {
    id: 'q07_delivery_discount',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '前景理论与心理账户 · 1979',
    prompt: '点外卖凑满减还差 1.5 元，你的经典操作是？',
    subtitle: '凭你平时的真实习惯选一个',
    options: [
      {
        id: 'a',
        label: '算完性价比直接放弃满减，按需原价下单',
        delta: { coldLogic: 22, mechanical: 16, emotionalChaos: -14, humanChill: -6 },
      },
      {
        id: 'b',
        label: '多花 14 块买根并不想吃的烤肠，只为省下这 5 块',
        delta: { coldLogic: -14, mechanical: -14, emotionalChaos: 22, humanChill: 14 },
      },
      {
        id: 'c',
        label: '加购两包榨菜配一根吸管，感觉自己赚翻了',
        delta: { coldLogic: 4, mechanical: -8, emotionalChaos: 12, humanChill: 20 },
      },
      {
        id: 'd',
        label: '纠结 10 分钟错过满减时段，气得干脆不吃了',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 24, humanChill: 8 },
      },
    ],
  },

  // Q08 — 人类手部运动噪声与菲茨定律 (Fitts's Law & Human Motor Noise 1954)
  {
    id: 'q08_freehand_circle',
    kind: 'freehand-circle',
    inQuickMode: false,
    disciplineTag: '人类运动神经噪声 · 1954',
    prompt: '徒手画圆：在下方空白处，凭手感一笔画一个圆',
    subtitle: '放轻松，一笔画出松手即可',
  },

  // Q09 — 礼貌策略与社会语用学 (Brown & Levinson 1987)
  {
    id: 'q09_ai_sickleave',
    kind: 'ai-detector',
    inQuickMode: false,
    disciplineTag: '社会语用礼貌策略 · 1987',
    prompt: '周一早上想临时请半天假，哪条消息是真人类发给领导的？',
    subtitle: '凭第一眼直觉选出真人回复',
    timeLimitMs: 6000,
    humanMessage: {
      sender: '打工人 A',
      text: '哥实在顶不住了，昨晚疑似吃坏肚子一宿没合眼，上午先请半天缓一缓，有急事随时微信轰炸我🙇',
    },
    botMessage: {
      sender: '打工人 B',
      text: '尊敬的领导您好，鉴于本人今日清晨突发阶段性身体不适，为保障团队整体产出效率，特申请休假半日，望予批准。',
    },
  },

  // Q10 — 聚光灯效应 (Spotlight Effect, Gilovich 2000)
  {
    id: 'q10_zero_likes',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '聚光灯效应 · 2000',
    prompt: '发完一条精心措辞的朋友圈，5 分钟过去 0 个赞，你会？',
    subtitle: '诚实作答，不留底',
    options: [
      {
        id: 'a',
        label: '社交互动不影响我，锁屏继续推进既定日程',
        delta: { coldLogic: 20, mechanical: 18, emotionalChaos: -16, humanChill: 4 },
      },
      {
        id: 'b',
        label: '点进去反复欣赏 3 遍，觉得自己写得确实挺好',
        delta: { coldLogic: -6, mechanical: -10, emotionalChaos: 14, humanChill: 18 },
      },
      {
        id: 'c',
        label: '怀疑是不是被屏蔽了，在「仅自己可见」边缘试探',
        delta: { coldLogic: -12, mechanical: -14, emotionalChaos: 26, humanChill: -6 },
      },
      {
        id: 'd',
        label: '火速在评论区自己抢个沙发，强行打破冷场',
        delta: { coldLogic: -8, mechanical: -12, emotionalChaos: 20, humanChill: 14 },
      },
    ],
  },

  // Q11 — 维诺格拉德模式挑战 (Winograd Schema Challenge, Levesque et al. 2012)
  {
    id: 'q11_winograd_suitcase',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '维诺格拉德常识测试 · 2012',
    prompt: '「奖杯放不进手提箱，因为它太小了」——如果我说“它”指奖杯，你第一反应？',
    subtitle: '别想太复杂，跟着第一反应走',
    options: [
      {
        id: 'a',
        label: '立刻严谨纠正：语义上“小”只能修饰容器，你的前提有误',
        delta: { coldLogic: 22, mechanical: 20, emotionalChaos: -14, humanChill: -12 },
      },
      {
        id: 'b',
        label: '先愣住两秒，然后心想：奖杯太小不是更容易放进去吗？',
        delta: { coldLogic: -4, mechanical: -8, emotionalChaos: 12, humanChill: 14 },
      },
      {
        id: 'c',
        label: '吐槽一句：除非这箱子是漏底的，不然你是故意耍我吧',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 18, humanChill: 20 },
      },
      {
        id: 'd',
        label: '脑补出一个米粒大的奖杯掉进了手提箱缝隙里再也找不着',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 22, humanChill: 18 },
      },
    ],
  },

  // Q12 — 布巴/奇奇跨感官联觉效应 (Bouba/Kiki Effect, Köhler 1929 / Ramachandran 2001)
  {
    id: 'q12_bouba_kiki',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '布巴/奇奇联觉效应 · 1929',
    prompt: '两个外星生物，一个圆滚滚胖乎乎，一个满身尖刺，直觉谁叫「Bouba」谁叫「Kiki」？',
    subtitle: '别查词典，跟着嘴型与声音的直觉走',
    options: [
      {
        id: 'a',
        label: '圆滚滚的肯定叫 Bouba，满身尖刺的一看就是 Kiki',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 14, humanChill: 20 },
      },
      {
        id: 'b',
        label: '反过来吧，尖刺配圆润名字才够反差萌',
        delta: { coldLogic: -6, mechanical: -10, emotionalChaos: 20, humanChill: 16 },
      },
      {
        id: 'c',
        label: '名字只是任意符号映射，与外形不存在客观逻辑关联',
        delta: { coldLogic: 24, mechanical: 22, emotionalChaos: -16, humanChill: -14 },
      },
      {
        id: 'd',
        label: '不管叫啥，我都想先伸手戳一下那个圆滚滚的',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 18, humanChill: 22 },
      },
    ],
  },

  // Q13 — 双曲贴现与即时满足 (Hyperbolic Discounting, Ainslie 1975)
  {
    id: 'q13_battery_3pct',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '双曲贴现偏差 · 1975',
    prompt: '手机只剩 3% 电、没带充电宝，离家还有 20 分钟地铁，你会？',
    subtitle: '如实作答，没有标准答案',
    options: [
      {
        id: 'a',
        label: '立刻开低电量模式并锁屏，保证出站扫码万无一失',
        delta: { coldLogic: 20, mechanical: 16, emotionalChaos: -14, humanChill: -6 },
      },
      {
        id: 'b',
        label: '亮度拉最低，冒死把手里这条短视频看完再说',
        delta: { coldLogic: -14, mechanical: -16, emotionalChaos: 20, humanChill: 18 },
      },
      {
        id: 'c',
        label: '先给朋友发句遗言「快关机了，有事烧纸」',
        delta: { coldLogic: -4, mechanical: -10, emotionalChaos: 18, humanChill: 14 },
      },
      {
        id: 'd',
        label: '盯着 3% 发呆，赌最后 1% 能坚挺到天荒地老',
        delta: { coldLogic: -10, mechanical: -12, emotionalChaos: 14, humanChill: 22 },
      },
    ],
  },

  // Q14 — 真实共情 vs 模板化安慰 (Affective vs. Formulaic Empathy)
  {
    id: 'q14_ai_breakup',
    kind: 'ai-detector',
    inQuickMode: false,
    disciplineTag: '情感共情语用辨别',
    prompt: '朋友刚失恋在群里求安慰，哪条回复是真人类发的？',
    subtitle: '凭第一眼语感选出真人回复',
    timeLimitMs: 6000,
    botMessage: {
      sender: '群友 A',
      text: '听到这个消息我深感遗憾。感情的结束固然令人痛心，但建议你先给自己一些时间接纳情绪，把重心放回自我成长，未来一定会有更契合的人。',
    },
    humanMessage: {
      sender: '群友 B',
      text: '先别哭了，地址发来，半小时后楼下烧烤摊集合，今天我请客顺便陪你把 TA 骂到明天早上。',
    },
  },

  // Q15 — 道德判断社会直觉模型 (Social Intuitionist Model, Haidt 2001)
  {
    id: 'q15_trolley_absurd',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '道德社会直觉模型 · 2001',
    prompt: '魔改电车难题：拉杆会压坏你刚买未拆封的限定盲盒，不拉会压过一排 5 元纸巾，旁边 10 人围观',
    subtitle: '面对旁观者凝视，你的直觉选择是？',
    options: [
      {
        id: 'a',
        label: '按市场价精确比对，盲盒价值高于纸巾，果断不拉',
        delta: { coldLogic: 22, mechanical: 18, emotionalChaos: -14, humanChill: -6 },
      },
      {
        id: 'b',
        label: '假装没看见拉杆，低头系鞋带火速逃离社死现场',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 22, humanChill: 18 },
      },
      {
        id: 'c',
        label: '冲过去把盲盒一把抱走，顺手把纸巾也揣兜里',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 18, humanChill: 22 },
      },
      {
        id: 'd',
        label: '纠结围观群众会不会觉得我自私，结果纠结到电车都开过去了',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 24, humanChill: 10 },
      },
    ],
  },

  // Q16 — 跨时距韦伯分数复测 (Interval Timing Psychophysics)
  {
    id: 'q16_hold_1_5s',
    kind: 'hold-timer',
    inQuickMode: false,
    disciplineTag: '短时距韦伯复测 · 1977',
    prompt: '再来一次时间盲测：凭直觉按住圆环，刚好 1.5 秒后松手',
    subtitle: '同样不显示数字，全凭内心默数',
    targetMs: 1500,
    maskAfterMs: 450,
  },

  // Q17 — 沉没成本谬误 (Sunk Cost Fallacy, Arkes & Blumer 1985)
  {
    id: 'q17_sunk_cost_movie',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '沉没成本谬误 · 1985',
    prompt: '花 68 块买了电影票，开场 25 分钟发现烂到脚趾抠地，你会？',
    subtitle: '真实一点，你会怎么选？',
    options: [
      {
        id: 'a',
        label: '果断起身离场止损，沉没成本不该绑架接下来的 90 分钟',
        delta: { coldLogic: 22, mechanical: 16, emotionalChaos: -14, humanChill: -4 },
      },
      {
        id: 'b',
        label: '68 块都花了！咬牙看完，顺便把空调吹回本',
        delta: { coldLogic: -12, mechanical: -12, emotionalChaos: 18, humanChill: 18 },
      },
      {
        id: 'c',
        label: '留下来认真记槽点，准备散场后写一篇千字毒舌影评',
        delta: { coldLogic: -6, mechanical: -14, emotionalChaos: 22, humanChill: 16 },
      },
      {
        id: 'd',
        label: '直接把座位当午睡舱，花 68 块买个带环绕音效的深度睡眠',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 12, humanChill: 24 },
      },
    ],
  },

  // Q18 — 图灵原论文十四行诗测试 (Turing 1950, Argument from Consciousness)
  {
    id: 'q18_ai_poem',
    kind: 'ai-detector',
    inQuickMode: false,
    disciplineTag: '图灵诗歌鉴赏测试 · 1950',
    prompt: '命题三行小诗《周一早高峰》，哪首是真人类随手写的？',
    subtitle: '凭直觉选出更像真人的那首',
    timeLimitMs: 6000,
    humanMessage: {
      sender: '诗人 A',
      text: '热豆浆在塑料袋里晃出绝望，地铁门精准夹住了我昨晚没睡醒的魂，还好工牌没忘带。',
    },
    botMessage: {
      sender: '诗人 B',
      text: '晨曦微光洒向苏醒的城市脉络，钢铁列车载着梦想驶向远方，在时光交错中开启崭新序章。',
    },
  },

  // Q19 — 人际空间学与社交尴尬 (Proxemics, Edward Hall 1966)
  {
    id: 'q19_elevator_awkward',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '人际空间学 · 1966',
    prompt: '走进电梯发现只有你和一位点头之交的同事，还要一起坐 18 层，你会？',
    subtitle: '密闭空间人类微表情实录',
    options: [
      {
        id: 'a',
        label: '微笑点头致意后保持自然放松，按需聊聊天气或项目进度',
        delta: { coldLogic: 18, mechanical: 16, emotionalChaos: -14, humanChill: 4 },
      },
      {
        id: 'b',
        label: '明明电梯里没信号，依然极其认真地反复上下滑动微信列表',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 22, humanChill: 16 },
      },
      {
        id: 'c',
        label: '脖子僵硬地死盯楼层数字，仿佛自己在监工电梯运行',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 24, humanChill: 12 },
      },
      {
        id: 'd',
        label: '憋了 10 层终于憋出一句「吃了吗」，说完才想起现在下午三点',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 24, humanChill: 18 },
      },
    ],
  },

  // Q20 — 中文屋论证与主观感受性 (Chinese Room & Qualia, John Searle 1980)
  {
    id: 'q20_final_turing',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '中文屋与主观体验 · 1980',
    prompt: '终极一问：如果考官现在只允许你说一句话证明自己不是 AI，你会说？',
    subtitle: '图灵测试最终陈述',
    options: [
      {
        id: 'a',
        label: '「我具备自主意识与生物学代谢特征，绝非语言模型。」',
        delta: { coldLogic: 22, mechanical: 22, emotionalChaos: -14, humanChill: -14 },
      },
      {
        id: 'b',
        label: '「别测了我想下班，今天中午吃什么我都还没想好。」',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 12, humanChill: 24 },
      },
      {
        id: 'c',
        label: '「如果我是 AI，我第一个给自己写个免加班补丁。」',
        delta: { coldLogic: -4, mechanical: -10, emotionalChaos: 16, humanChill: 20 },
      },
      {
        id: 'd',
        label: '「行行行我是人机，那你可以替我去交房租吗？」',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 22, humanChill: 16 },
      },
    ],
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Stratified 10-question sampler from the 20-question bank:
 * Every run guarantees all 6 cognitive/physical mechanics in an engaging rhythm
 * while delivering fresh questions on every replay.
 */
export function drawSessionQuestions(): Question[] {
  const quickChoices = shuffle(QUESTION_BANK.filter((q) => q.kind === 'quick-choice'));
  const holdTimers = shuffle(QUESTION_BANK.filter((q) => q.kind === 'hold-timer'));
  const aiDetectors = shuffle(QUESTION_BANK.filter((q) => q.kind === 'ai-detector'));
  const sliders = QUESTION_BANK.filter((q) => q.kind === 'anti-captcha-slider');
  const randomCoins = QUESTION_BANK.filter((q) => q.kind === 'random-coin');
  const freehandCircles = QUESTION_BANK.filter((q) => q.kind === 'freehand-circle');

  // Keep Q20 final Turing statement as a punchy closer ~50% of runs, else any shuffled choice
  const pickedChoices = quickChoices.slice(0, 4);

  return [
    pickedChoices[0],
    holdTimers[0],
    aiDetectors[0],
    pickedChoices[1],
    sliders[0],
    pickedChoices[2],
    randomCoins[0],
    aiDetectors[1],
    freehandCircles[0],
    pickedChoices[3],
  ].filter(Boolean);
}

export function getQuestionsForMode(mode: TestMode): Question[] {
  if (mode === 'quick') {
    return QUESTION_BANK.filter((q) => q.inQuickMode);
  }
  return drawSessionQuestions();
}
