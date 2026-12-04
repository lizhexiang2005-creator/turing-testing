import type { Question, TestMode } from './types';

export const QUESTION_BANK: Question[] = [
  // ======================== 原有 20 题 (Q01 - Q20) ========================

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
    leftLabel: '正',
    rightLabel: '反',
  },

  // Q06 — 图灵模仿游戏元认知悖论 (Alan Turing 1950)
  {
    id: 'q06_captcha_mind',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '图灵模仿游戏 · 1950',
    prompt: '遇到弹窗「请勾选以证明你不是机器人」，点下去那一刻你在想什么？',
    subtitle: '说实话，别装稳重',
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
    subtitle: '别查词典，跟着直觉走',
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
    prompt: '盲测时间感：凭直觉按住圆环，刚好 1.5 秒后松手',
    subtitle: '不显示数字，全凭内心默数',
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
    subtitle: '密闭空间里的本能反应',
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
    prompt: '如果考官现在只允许你说一句话证明自己不是 AI，你会说？',
    subtitle: '凭第一反应脱口而出',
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

  // ======================== 新增 30 题 (Q21 - Q50) ========================

  // Q21 — 认知负荷与听觉工作记忆限制 (Cognitive Load Theory, Sweller 1988)
  {
    id: 'q21_voice_60s',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '认知负荷理论 · 1988',
    prompt: '微信上突然有人连发三条「59 秒语音方阵」，你的第一反应？',
    subtitle: '诚实一点，别美化自己',
    options: [
      {
        id: 'a',
        label: '戴上耳机逐条听完，并按 1、2、3 整理好要点逐项回复',
        delta: { coldLogic: 20, mechanical: 20, emotionalChaos: -14, humanChill: -10 },
      },
      {
        id: 'b',
        label: '光速全点「转文字」，如果识别成乱码就全靠瞎猜蒙混过关',
        delta: { coldLogic: -4, mechanical: -10, emotionalChaos: 14, humanChill: 22 },
      },
      {
        id: 'c',
        label: '看着那三条绿色长条瞬间血压拉满，直接先晾它半小时压压惊',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 24, humanChill: 10 },
      },
      {
        id: 'd',
        label: '反手回一句「现在不方便听语音，能打字总结一下吗哥」',
        delta: { coldLogic: 2, mechanical: -8, emotionalChaos: 12, humanChill: 20 },
      },
    ],
  },

  // Q22 — 执行意向与自我控制损耗 (Ego Depletion, Baumeister 1998)
  {
    id: 'q22_alarm_grid',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '自我控制损耗 · 1998',
    prompt: '明天早上 8:00 必须起床，打开手机定闹钟时你会怎么设？',
    subtitle: '看看你的闹钟列表就知道了',
    options: [
      {
        id: 'a',
        label: '精准只设一个 8:00，闹钟响第一声立刻睁眼下床',
        delta: { coldLogic: 22, mechanical: 24, emotionalChaos: -16, humanChill: -12 },
      },
      {
        id: 'b',
        label: '7:45、7:50、7:55、8:00 连环阵列，每一声都是和床的生死拉扯',
        delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 20, humanChill: 18 },
      },
      {
        id: 'c',
        label: '设个 7:30 的，纯为了醒来后发现「还能再睡半小时」的爽感',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 16, humanChill: 24 },
      },
      {
        id: 'd',
        label: '把铃声换成最刺耳的警报声，结果第二天一巴掌全按掉继续睡',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 22, humanChill: 16 },
      },
    ],
  },

  // Q23 — 希克定律与选择过载 (Hick's Law 1952 / Iyengar 2000)
  {
    id: 'q23_electronic_pickles',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '希克定律与选择过载 · 2000',
    prompt: '热腾腾的外卖已经摆上桌了，但还没挑好下饭的「电子榨菜」视频，你会？',
    subtitle: '吃饭前的神圣仪式',
    options: [
      {
        id: 'a',
        label: '优先保证进食温度与消化效率，不看视频直接开吃',
        delta: { coldLogic: 22, mechanical: 20, emotionalChaos: -16, humanChill: -10 },
      },
      {
        id: 'b',
        label: '饭凉了可以再热，但没找到完美下饭视频这第一口绝不能动',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 22, humanChill: 16 },
      },
      {
        id: 'c',
        label: '挑了 12 分钟一无所获，最后叹口气点开了看过 8 遍的经典老剧',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 18, humanChill: 22 },
      },
      {
        id: 'd',
        label: '随便点开一个先吃两口，结果全程都在嫌弃难看又懒得换',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 16, humanChill: 20 },
      },
    ],
  },

  // Q24 — 能力错觉与蔡格尼克效应 (Zeigarnik Effect 1927)
  {
    id: 'q24_bookmark_dust',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '能力错觉与蔡格尼克效应 · 1927',
    prompt: '刷到一条「建议收藏！30 分钟彻底学会高阶干货」的长视频，你的真实结局？',
    subtitle: '摸着良心看一眼你的收藏夹',
    options: [
      {
        id: 'a',
        label: '立刻完整看完并做结构化笔记，不留未完成待办',
        delta: { coldLogic: 22, mechanical: 22, emotionalChaos: -16, humanChill: -12 },
      },
      {
        id: 'b',
        label: '火速点赞收藏一键三连，按下那一秒感觉自己已经学会了',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 16, humanChill: 24 },
      },
      {
        id: 'c',
        label: '拉进度条 2 倍速看了 40 秒，决定「周末再好好看」然后永别',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 18, humanChill: 20 },
      },
      {
        id: 'd',
        label: '转发给「文件传输助手」，让它静静躺在聊天记录里吃灰',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 14, humanChill: 22 },
      },
    ],
  },

  // Q25 — 心理抗拒理论 (Psychological Reactance, Brehm 1966)
  {
    id: 'q25_human_agent',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '心理抗拒理论 · 1966',
    prompt: '打客服电话遇到智能语音不断复读「请说出您的问题」，你一般怎么办？',
    subtitle: '人机对线的经典战场',
    options: [
      {
        id: 'a',
        label: '耐心按语音提示逐层按键，用标准关键词配合系统分流',
        delta: { coldLogic: 20, mechanical: 22, emotionalChaos: -14, humanChill: -8 },
      },
      {
        id: 'b',
        label: '三秒钟直接破防，对着听筒字正腔圆狂喊「转人工！人工！」',
        delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 24, humanChill: 12 },
      },
      {
        id: 'c',
        label: '尝试各种玄学暗号，比如喊「我要投诉」「销户」逼出活人',
        delta: { coldLogic: -4, mechanical: -12, emotionalChaos: 18, humanChill: 20 },
      },
      {
        id: 'd',
        label: '和智能语音绕了三圈后彻底摆烂，算了这事明天再解决吧',
        delta: { coldLogic: -8, mechanical: -12, emotionalChaos: 14, humanChill: 24 },
      },
    ],
  },

  // Q26 — 灾难化思维与社会威胁警觉 (Catastrophizing, Beck 1976)
  {
    id: 'q26_wrong_group_recall',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '灾难化思维 · 1976',
    prompt: '不小心把吐槽老板/老师的表情包发进了大群，2 秒内光速撤回后，你接下来 5 分钟的状态？',
    subtitle: '心跳加速的五分钟',
    options: [
      {
        id: 'a',
        label: '确认已成功撤回且无异常回复，立刻切回原工作流继续干活',
        delta: { coldLogic: 22, mechanical: 20, emotionalChaos: -18, humanChill: -2 },
      },
      {
        id: 'b',
        label: '大脑已经演完 18 集被截屏留证的社死大戏，开始研究明天请假理由',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 26, humanChill: -4 },
      },
      {
        id: 'c',
        label: '火速再发一条无关紧要的正常消息企图把那行「撤回提示」顶上去',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 20, humanChill: 14 },
      },
      {
        id: 'd',
        label: '强装镇定发一句「发错群了哈哈」，其实手心已经能拧出水来',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 22, humanChill: 12 },
      },
    ],
  },

  // Q27 — 巴纳姆效应 (Barnum / Forer Effect, 1949)
  {
    id: 'q27_mbti_barnum',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '巴纳姆效应 · 1949',
    prompt: '刷到一条星座/MBTI 分析写着「你表面大大咧咧，其实内心很细腻、容易想太多」，你会？',
    subtitle: '实话实说，别装高冷',
    options: [
      {
        id: 'a',
        label: '冷漠划走，这种放之四海而皆准的模糊句式毫无信息熵',
        delta: { coldLogic: 24, mechanical: 20, emotionalChaos: -14, humanChill: -10 },
      },
      {
        id: 'b',
        label: '瞳孔地震直拍大腿：「天哪！博主是不是在我床底下装监控了！」',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 22, humanChill: 18 },
      },
      {
        id: 'c',
        label: '嘴上说着「全是套话」，手指已经默默点完赞还顺手转给了闺蜜/兄弟',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 18, humanChill: 22 },
      },
      {
        id: 'd',
        label: '点开评论区看看大家是不是都在说准，顺便找找同类抱团',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 16, humanChill: 20 },
      },
    ],
  },

  // Q28 — 禀赋效应与反事实懊悔 (Regret Theory, Loomes & Sugden 1982)
  {
    id: 'q28_price_drop',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '反事实懊悔理论 · 1982',
    prompt: '刚原价买完心仪的东西，结果第二天刷到大促直接降价 30 块，你的真实反应？',
    subtitle: '网购人最痛的瞬间',
    options: [
      {
        id: 'a',
        label: '接受正常市场价格波动，早买早享受无需情绪消耗',
        delta: { coldLogic: 22, mechanical: 18, emotionalChaos: -16, humanChill: 2 },
      },
      {
        id: 'b',
        label: '血压飙升立刻冲去找客服申请价保，这 30 块争的不是钱是尊严',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 22, humanChill: 12 },
      },
      {
        id: 'c',
        label: '退货重拍太麻烦，但不甘心，只好在心里把这家店拉黑一星期',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 20, humanChill: 18 },
      },
      {
        id: 'd',
        label: '感觉自己像个大冤种，决定今晚再买点别的小东西安抚受伤的心',
        delta: { coldLogic: -14, mechanical: -16, emotionalChaos: 24, humanChill: 16 },
      },
    ],
  },

  // Q29 — 印象管理与戏剧论 (Dramaturgy, Goffman 1959)
  {
    id: 'q29_fake_busy',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '印象管理戏剧论 · 1959',
    prompt: '正在工位/课桌摸鱼逛无关网页，领导或老师突然从背后经过，你的肌肉记忆是？',
    subtitle: '打工人与学生的顶级反射弧',
    options: [
      {
        id: 'a',
        label: '坦然保持当前界面，若被询问则如实说明处于短暂休息时段',
        delta: { coldLogic: 22, mechanical: 20, emotionalChaos: -16, humanChill: -6 },
      },
      {
        id: 'b',
        label: '0.1 秒切回文档/表格，同时微微皱起眉头假装正在攻克世纪难题',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 20, humanChill: 20 },
      },
      {
        id: 'c',
        label: '手一慌切错了窗口，切到了另一个更离谱的购物或游戏页面',
        delta: { coldLogic: -12, mechanical: -18, emotionalChaos: 26, humanChill: 12 },
      },
      {
        id: 'd',
        label: '假装顺手拿起水杯起身接水，用物理走位丝滑掩盖屏幕内容',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 16, humanChill: 24 },
      },
    ],
  },

  // Q30 — 意外社会失误与补救窘迫 (Interaction Ritual, Goffman 1967)
  {
    id: 'q30_double_tap_pat',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '互动仪式与补救窘迫 · 1967',
    prompt: '手滑不小心把大领导或者前任的微信头像「拍了拍」，画面弹出提示那一刻你会？',
    subtitle: '指尖最致命的一次双击',
    options: [
      {
        id: 'a',
        label: '立刻大方发一句「不好意思刚才误触了」，然后回归正常生活',
        delta: { coldLogic: 20, mechanical: 18, emotionalChaos: -14, humanChill: 2 },
      },
      {
        id: 'b',
        label: '灵魂出窍 3 秒，把手机反扣在桌面上假装刚才什么都没发生',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 24, humanChill: 12 },
      },
      {
        id: 'c',
        label: '冲进设置里火速把拍一拍后缀改成「不小心手滑了别打我」企图亡羊补牢',
        delta: { coldLogic: -8, mechanical: -16, emotionalChaos: 24, humanChill: 16 },
      },
      {
        id: 'd',
        label: '脚趾当场抠出三室一厅，已经开始盘算要不要换个星球生活',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 26, humanChill: 14 },
      },
    ],
  },

  // Q31 — 热-冷共情鸿沟 (Hot-Cold Empathy Gap, Loewenstein 2005)
  {
    id: 'q31_midnight_snack',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '热冷共情鸿沟 · 2005',
    prompt: '凌晨 0:30 刚发完毒誓「明天开始戒糖早睡」，转头刷到一条滋滋冒油的烤冷面视频',
    subtitle: '深夜意志力大考',
    options: [
      {
        id: 'a',
        label: '严格执行健康计划，滑走视频并按时入睡',
        delta: { coldLogic: 22, mechanical: 22, emotionalChaos: -16, humanChill: -10 },
      },
      {
        id: 'b',
        label: '立刻打开外卖软件：「吃饱了明天才有力气减肥，今晚不算」',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 20, humanChill: 22 },
      },
      {
        id: 'c',
        label: '把外卖加入购物车又删掉反复拉扯，最后气得连刷十条吃播画饼充饥',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 24, humanChill: 14 },
      },
      {
        id: 'd',
        label: '在评论区悲愤留言「半夜刷到算你狠」，然后摸黑去厨房泡了碗面',
        delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 22, humanChill: 18 },
      },
    ],
  },

  // Q32 — 自我归因偏差与尴尬共情 (Attribution Bias, Ross 1977)
  {
    id: 'q32_group_silence',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '归因偏差 · 1977',
    prompt: '你在 50 人的群里兴冲冲发了个觉得超好笑的段子，结果全群瞬间安静如鸡整整一小时',
    subtitle: '空气突然凝固',
    options: [
      {
        id: 'a',
        label: '客观推断群成员恰好都在忙碌，完全不在意',
        delta: { coldLogic: 20, mechanical: 18, emotionalChaos: -16, humanChill: 6 },
      },
      {
        id: 'b',
        label: '每隔 5 分钟切进群里看一眼，越看越觉得自己刚才像个小丑',
        delta: { coldLogic: -12, mechanical: -14, emotionalChaos: 26, humanChill: -4 },
      },
      {
        id: 'c',
        label: '自己默默发一个「好冷哦我先去加件衣服」的表情包强行挽尊',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 20, humanChill: 18 },
      },
      {
        id: 'd',
        label: '直接开启消息免打扰假装这个群不存在，三天内绝不再开口',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 20, humanChill: 16 },
      },
    ],
  },

  // Q33 — 面子保全与模糊语用策略 (Face-Saving Theory)
  {
    id: 'q33_relative_qa',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '面子保全语用策略',
    prompt: '过年聚餐被不太熟的远房亲戚连环追问「工资多少、什么时候找对象」，你会？',
    subtitle: '年度社交防身术',
    options: [
      {
        id: 'a',
        label: '礼貌且清晰地告知大致薪资区间与个人人生规划',
        delta: { coldLogic: 22, mechanical: 20, emotionalChaos: -14, humanChill: -10 },
      },
      {
        id: 'b',
        label: '笑眯眯打太极：「够吃够喝，缘分快到了」，说完火速埋头疯狂剥橘子',
        delta: { coldLogic: -4, mechanical: -10, emotionalChaos: 12, humanChill: 24 },
      },
      {
        id: 'c',
        label: '直接反客为主：「阿姨您家表弟期末考第几呀，退休金涨了没？」',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 22, humanChill: 18 },
      },
      {
        id: 'd',
        label: '假装手机突然响了，「哎呀公司急事」然后躲去阳台吹冷风',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 20, humanChill: 18 },
      },
    ],
  },

  // Q34 — 峰终定律与目标梯度效应 (Peak-End Rule, Kahneman 1993)
  {
    id: 'q34_leave_work_bell',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '目标梯度效应 · 1993',
    prompt: '距离下班/放学还剩最后 7 分钟，手头正好没急事，这 7 分钟你会怎么度过？',
    subtitle: '一天中最漫长的 7 分钟',
    options: [
      {
        id: 'a',
        label: '顺手开启下一项任务并做好明日进度拆分，把每一分钟榨干',
        delta: { coldLogic: 22, mechanical: 24, emotionalChaos: -16, humanChill: -14 },
      },
      {
        id: 'b',
        label: '提前把包背好、水杯洗净，眼睛死盯电脑右下角等待整点弹射起步',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 16, humanChill: 24 },
      },
      {
        id: 'c',
        label: '在心里纠结今天下班晚饭吃啥，顺手把聊天窗口全关掉保持桌面整洁',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 14, humanChill: 22 },
      },
      {
        id: 'd',
        label: '去洗手间带薪发呆 5 分钟，出来刚好打卡丝滑走人',
        delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 18, humanChill: 24 },
      },
    ],
  },

  // Q35 — 认知失调与道德许可效应 (Cognitive Dissonance, Festinger 1957)
  {
    id: 'q35_bubble_tea_sugar',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '认知失调与道德许可 · 1957',
    prompt: '点了全糖加芝士奶盖配波霸的超大杯奶茶，却顺手选了「去冰」或配了一根无糖麦片，你在想啥？',
    subtitle: '当代玄学养生时刻',
    options: [
      {
        id: 'a',
        label: '不会这么点，糖分与脂肪总热量不会因为去冰而发生物理抵消',
        delta: { coldLogic: 24, mechanical: 20, emotionalChaos: -14, humanChill: -12 },
      },
      {
        id: 'b',
        label: '「去冰不伤胃，麦片刮油脂，四舍五入这杯几乎零负担！」',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 20, humanChill: 24 },
      },
      {
        id: 'c',
        label: '喝都喝了，主要就是图个心理安慰，骗骗自己比较快乐',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 16, humanChill: 22 },
      },
      {
        id: 'd',
        label: '吸完第一口就决定今晚多走 500 步把热量抵消掉（虽然并不会走）',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 18, humanChill: 20 },
      },
    ],
  },

  // Q36 — 模糊容忍度与负面解读偏误 (Ambiguity Aversion)
  {
    id: 'q36_read_no_reply',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '模糊厌恶与解读偏误',
    prompt: '给好朋友发了一大段日常分享，对方过了 6 小时没回，却刚发了一条朋友圈，你会？',
    subtitle: '友情里微妙的小剧场',
    options: [
      {
        id: 'a',
        label: '完全理解，发朋友圈与回复长消息占用的是不同认知带宽',
        delta: { coldLogic: 20, mechanical: 18, emotionalChaos: -16, humanChill: 4 },
      },
      {
        id: 'b',
        label: '先闪过一秒「是不是讨厌我了」，下一秒想到「算了我也经常忘回」',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 18, humanChill: 20 },
      },
      {
        id: 'c',
        label: '立刻给 TA 那条新朋友圈点个赞，用无声的方式提醒 TA 看看微信',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 22, humanChill: 16 },
      },
      {
        id: 'd',
        label: '心里记下一笔小账：等 TA 明天回我时我也要故意晾 TA 半小时',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 24, humanChill: 12 },
      },
    ],
  },

  // Q37 — 零价格效应 (Zero-Price Effect, Shampanier & Ariely 2007)
  {
    id: 'q37_shipping_fee',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '零价格效应 · 2007',
    prompt: '一模一样的一件商品：A 店卖 29 元包邮，B 店卖 19 元但要收 10 元运费，你的第一直觉？',
    subtitle: '别算账，凭第一眼好感度选',
    options: [
      {
        id: 'a',
        label: '总支出同为 29 元，完全无差别，随机选发货更快的一家',
        delta: { coldLogic: 24, mechanical: 20, emotionalChaos: -14, humanChill: -8 },
      },
      {
        id: 'b',
        label: '闭眼选 29 元包邮！一看到要掏 10 块运费我心里就浑身难受',
        delta: { coldLogic: -12, mechanical: -14, emotionalChaos: 18, humanChill: 20 },
      },
      {
        id: 'c',
        label: '选 19 元那家，然后顺手凑单买到满减包邮，最后花出去 89 块',
        delta: { coldLogic: -14, mechanical: -16, emotionalChaos: 24, humanChill: 16 },
      },
      {
        id: 'd',
        label: '两家都觉得坑，退出去再搜半小时有没有 25 元还包邮的',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 16, humanChill: 18 },
      },
    ],
  },

  // Q38 — 体验自我与记忆自我分化 (Experiencing vs. Remembering Self, Kahneman)
  {
    id: 'q38_travel_photo',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '体验自我与记忆自我',
    prompt: '辛辛苦苦特种兵打卡网红景点，到了现场发现人山人海、实景和网图差十万八千里，你会？',
    subtitle: '旅游名场面',
    options: [
      {
        id: 'a',
        label: '评估体验远低于预期，立刻离开转去下一个性价比更高的点位',
        delta: { coldLogic: 22, mechanical: 18, emotionalChaos: -14, humanChill: -6 },
      },
      {
        id: 'b',
        label: '「来都来了！」疯狂找刁钻角度避开人群，P 出一张绝美九宫格发圈',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 18, humanChill: 22 },
      },
      {
        id: 'c',
        label: '原地拍一张最真实的人挤人惨照，配文「大避雷！救一个是一个」',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 20, humanChill: 20 },
      },
      {
        id: 'd',
        label: '直接放弃拍照，冲进旁边最近的奶茶店吹空调歇脚刷手机',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 12, humanChill: 26 },
      },
    ],
  },

  // Q39 — 宜家效应 (IKEA Effect, Norton et al. 2012)
  {
    id: 'q39_ikea_cooking',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '宜家效应 · 2012',
    prompt: '自己折腾一小时炒出一盘卖相像暗黑料理、味道也就勉强能吃的蛋炒饭，你的内心评价？',
    subtitle: '厨艺自信时刻',
    options: [
      {
        id: 'a',
        label: '客观判定本次烹饪翻车，记录火候误差以便下次优化',
        delta: { coldLogic: 22, mechanical: 20, emotionalChaos: -14, humanChill: -10 },
      },
      {
        id: 'b',
        label: '「卖相虽然抽象了一点，但细品还真挺香的，我是有点天赋在身上的！」',
        delta: { coldLogic: -10, mechanical: -14, emotionalChaos: 18, humanChill: 24 },
      },
      {
        id: 'c',
        label: '强行拍张照加十层美食滤镜发朋友圈：「今日份私房大厨上线」',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 20, humanChill: 20 },
      },
      {
        id: 'd',
        label: '边吃边默默吐槽自己，同时发誓这周绝对不再进厨房了',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 16, humanChill: 20 },
      },
    ],
  },

  // Q40 — 预期焦虑与未完成线索警觉 (Anticipatory Anxiety)
  {
    id: 'q40_typing_ellipsis',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '预期焦虑',
    prompt: '聊天框顶部一直显示「对方正在输入…」，闪烁了整整一分钟最后只发来一个「好」',
    subtitle: '你当时的内心波动是？',
    options: [
      {
        id: 'a',
        label: '读取最终有效信息「好」，忽略输入过程的状态波动',
        delta: { coldLogic: 22, mechanical: 22, emotionalChaos: -16, humanChill: -8 },
      },
      {
        id: 'b',
        label: '浑身刺挠：刚才那一分钟你到底删掉了什么惊天大秘密？！',
        delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 26, humanChill: 12 },
      },
      {
        id: 'c',
        label: '瞬间开始复盘自己上一句话是不是说错什么惹对方生气了',
        delta: { coldLogic: -12, mechanical: -14, emotionalChaos: 24, humanChill: -2 },
      },
      {
        id: 'd',
        label: '笑死，猜到对方肯定打了一大段又嫌太长干脆全删了（因为我也这样）',
        delta: { coldLogic: -4, mechanical: -12, emotionalChaos: 14, humanChill: 24 },
      },
    ],
  },

  // Q41 — 规划谬误与乐观偏误 (Planning Fallacy, Kahneman & Tversky 1979)
  {
    id: 'q41_new_year_flag',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '规划谬误 · 1979',
    prompt: '每年年初立 Flag 说要「每周健身 3 次、读 30 本书」，到了年底复盘时的经典操作？',
    subtitle: '人类年度保留节目',
    options: [
      {
        id: 'a',
        label: '严格对照 KPI 完成率，量化拆解执行偏差并重新校准明年目标',
        delta: { coldLogic: 22, mechanical: 22, emotionalChaos: -16, humanChill: -10 },
      },
      {
        id: 'b',
        label: '把去年没完成的清单原封不动改个年份标题：「明年一定！」',
        delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 16, humanChill: 26 },
      },
      {
        id: 'c',
        label: '重新定义成功标准：「活着度过这一年就已经击败 90% 的困难了」',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 18, humanChill: 24 },
      },
      {
        id: 'd',
        label: '连去年到底立了啥 Flag 都找不到了，根本不存在复盘的烦恼',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 14, humanChill: 26 },
      },
    ],
  },

  // Q42 — 情绪外化与模因语用 (Memetics & Emotional Contagion)
  {
    id: 'q42_meme_battle',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '情绪外化与模因传播',
    prompt: '手机里存了几百张离谱搞笑表情包，对你来说它们真正的意义是？',
    subtitle: '没有表情包还能好好聊天吗',
    options: [
      {
        id: 'a',
        label: '很少使用，纯文字在信息密度与语义精确度上更高',
        delta: { coldLogic: 22, mechanical: 22, emotionalChaos: -16, humanChill: -12 },
      },
      {
        id: 'b',
        label: '我的第二语言！不带个表情包感觉每句话都像在严肃吵架',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 20, humanChill: 20 },
      },
      {
        id: 'c',
        label: '顶级偷懒神器：懒得打字又不想冷场时，一张离谱猫图解决一切',
        delta: { coldLogic: -6, mechanical: -12, emotionalChaos: 14, humanChill: 24 },
      },
      {
        id: 'd',
        label: '经常在群里顺手「偷」别人的表情包，存了一大堆却永远只用最近那 5 张',
        delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 18, humanChill: 22 },
      },
    ],
  },

  // Q43 — 报复性熬夜与睡眠拖延症 (Bedtime Procrastination, Kroese 2014)
  {
    id: 'q43_fake_sleep',
    kind: 'quick-choice',
    inQuickMode: false,
    disciplineTag: '报复性睡眠拖延 · 2014',
    prompt: '明明已经困到眼睛打架、手机都差点砸脸上了，却死活不肯放下手机睡觉，因为？',
    subtitle: '深夜人类未解之谜',
    options: [
      {
        id: 'a',
        label: '不会出现这种情况，感知到困倦阈值后立即熄灯进入睡眠周期',
        delta: { coldLogic: 22, mechanical: 24, emotionalChaos: -16, humanChill: -12 },
      },
      {
        id: 'b',
        label: '白天时间都给了工作和别人，只有凌晨这 1 小时才真正属于我自己',
        delta: { coldLogic: -8, mechanical: -14, emotionalChaos: 22, humanChill: 20 },
      },
      {
        id: 'c',
        label: '总觉得「下一条视频肯定更精彩」，结果越刷越清醒',
        delta: { coldLogic: -12, mechanical: -16, emotionalChaos: 20, humanChill: 18 },
      },
      {
        id: 'd',
        label: '一闭眼明天就又要上班/上学了，熬夜是在强行拉长今天的长度',
        delta: { coldLogic: -10, mechanical: -16, emotionalChaos: 24, humanChill: 20 },
      },
    ],
  },

  // Q44 — 市井语用博弈与砍价文化 (Pragmatic Negotiation)
  {
    id: 'q44_ai_xianyu',
    kind: 'ai-detector',
    inQuickMode: false,
    disciplineTag: '市井语用博弈',
    prompt: '在二手平台看中一个标价 300 块的耳机，哪条砍价私信是真人类发的？',
    subtitle: '凭第一眼直觉点选真人发言',
    timeLimitMs: 6000,
    humanMessage: {
      sender: '买家 A',
      text: '学生党实在囊中羞涩，180 包邮秒拍，不行的话我再蹲蹲或者祝老板早出🙏',
    },
    botMessage: {
      sender: '买家 B',
      text: '您好，我对该商品的成色与性价比非常认可。综合考虑市场流通折旧情况，诚意咨询是否具备协商至 240 元的议价空间？',
    },
  },

  // Q45 — 具身感官表达与夸张修辞 (Embodied Hyperbole)
  {
    id: 'q45_ai_takeout_note',
    kind: 'ai-detector',
    inQuickMode: false,
    disciplineTag: '具身感官修辞',
    prompt: '点麻辣烫写外卖备注要求「多加辣」，哪条是真人类写的？',
    subtitle: '凭语感揪出真人吃货',
    timeLimitMs: 6000,
    botMessage: {
      sender: '顾客 A',
      text: '您好，本人对辛辣风味具有较高耐受度，烦请在常规配比基础上适当增加辣椒用量，以提升整体味觉体验，感谢配合。',
    },
    humanMessage: {
      sender: '顾客 B',
      text: '老板放开手脚加辣！最好辣到我明天后悔但今晚爽飞，多给两勺麻酱谢谢老板发大财',
    },
  },

  // Q46 — 群体狂欢语用与自嘲 (Group Pragmatics)
  {
    id: 'q46_ai_redpacket',
    kind: 'ai-detector',
    inQuickMode: false,
    disciplineTag: '群体社交语用',
    prompt: '老板在公司大群发了个拼手气红包，你抢了 0.88 元，哪条感谢语是真人类发的？',
    subtitle: '凭直觉选出真打工人',
    timeLimitMs: 6000,
    humanMessage: {
      sender: '同事 A',
      text: '谢谢老板！！虽然只抢到八毛八但情绪价值直接拉满，大气大气🧧',
    },
    botMessage: {
      sender: '同事 B',
      text: '感谢领导在百忙之中发放暖心福利，这不仅是一份惊喜，更充分体现了团队的凝聚力，祝愿大家工作顺利！',
    },
  },

  // Q47 — 社交吐槽与荒诞比喻 (Absurdist Ranting)
  {
    id: 'q47_ai_movie_rant',
    kind: 'ai-detector',
    inQuickMode: false,
    disciplineTag: '荒诞吐槽修辞',
    prompt: '看电影遇到前排大哥全程举着最亮屏幕拍银幕，哪条朋友圈吐槽是真人类发的？',
    subtitle: '凭第一眼语感点选',
    timeLimitMs: 6000,
    botMessage: {
      sender: '观众 A',
      text: '今日观影过程中，前排观众频繁使用高亮度电子设备拍摄银幕，在一定程度上干扰了公共场域的沉浸式观影秩序，呼吁文明观影。',
    },
    humanMessage: {
      sender: '观众 B',
      text: '前排大哥手机亮度开得像奥特曼变身，我还以为我在看露天激光秀，真想顺手帮他把闪光灯也打开。',
    },
  },

  // Q48 — 长时距标量预期漂移 (Long-Interval Scalar Expectancy, Gibbon 1977)
  {
    id: 'q48_hold_4_5s',
    kind: 'hold-timer',
    inQuickMode: false,
    disciplineTag: '长时距时间知觉 · 1977',
    prompt: '盲测时间感：凭直觉按住圆环，刚好 4.5 秒后松手',
    subtitle: '不显示计时器，全凭内心默数',
    targetMs: 4500,
    maskAfterMs: 600,
  },

  // Q49 — 反向视觉锚定与满意原则 (Reverse Anchoring & Satisficing, Simon 1956)
  {
    id: 'q49_tilt_frame_right',
    kind: 'anti-captcha-slider',
    inQuickMode: false,
    disciplineTag: '反向视觉满意原则 · 1956',
    prompt: '反人类验证码：这幅画往右歪了，直接抓着它摆到「顺眼就行」的角度',
    subtitle: '不给标尺，凭手感松手确认',
    initialAngle: 23,
    minAngle: -32,
    maxAngle: 32,
  },

  // Q50 — 代表性启发与序列独立性直觉 (Gambler's Fallacy, Tversky 1972)
  {
    id: 'q50_fake_random_doors',
    kind: 'random-coin',
    inQuickMode: false,
    disciplineTag: '随机序列直觉 · 1972',
    prompt: '密室逃生有 8 道分岔口：凭直觉快速盲按 8 次，走一条「最随机」的路线',
    subtitle: '别多想，快速盲按 8 次「左」或「右」',
    totalTaps: 8,
    leftLabel: '左',
    rightLabel: '右',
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
 * Stratified 10-question sampler from the 50-question bank:
 * Every run guarantees all 6 cognitive/physical mechanics in an engaging rhythm
 * while delivering fresh questions & interactive variants on every replay.
 */
export function drawSessionQuestions(): Question[] {
  const quickChoices = shuffle(QUESTION_BANK.filter((q) => q.kind === 'quick-choice'));
  const holdTimers = shuffle(QUESTION_BANK.filter((q) => q.kind === 'hold-timer'));
  const aiDetectors = shuffle(QUESTION_BANK.filter((q) => q.kind === 'ai-detector'));
  const sliders = shuffle(QUESTION_BANK.filter((q) => q.kind === 'anti-captcha-slider'));
  const randomCoins = shuffle(QUESTION_BANK.filter((q) => q.kind === 'random-coin'));
  const freehandCircles = QUESTION_BANK.filter((q) => q.kind === 'freehand-circle');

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
