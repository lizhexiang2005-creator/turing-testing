import { useCallback, useEffect, useMemo, useState } from 'react';
import Taro, { useLoad, useShareAppMessage, useShareTimeline } from '@tarojs/taro';
import { Button, Canvas, Input, Text, View } from '@tarojs/components';
import {
  ART_ERAS,
  buildDualRelationVerdict,
  buildWeappShareTitle,
  computeTestResult,
  decodePkPayload,
  drawSessionQuestions,
  encodePkPayload,
  getEraForQuestion,
  getTierById,
  resultToPkPayload,
  type QuestionAnswerRecord,
  type SharedPkPayload,
  type TestResult,
} from '@turing/core';
import { feedback } from '../../lib/feedback';
import { generateWeappPosterFile, savePosterToAlbum } from '../../lib/weappPoster';
import { ArtBackdrop } from '../../components/ArtBackdrop';
import { HumanAuraCanvas } from '../../components/HumanAuraCanvas';
import { QuickChoiceStation } from '../../components/QuickChoiceStation';
import { HoldTimerStation } from '../../components/HoldTimerStation';
import { TiltFrameStation } from '../../components/TiltFrameStation';
import { AiDetectorStation } from '../../components/AiDetectorStation';
import { RandomCoinStation } from '../../components/RandomCoinStation';
import { FreehandCircleStation } from '../../components/FreehandCircleStation';
import './index.scss';

type Stage = 'landing' | 'quiz' | 'analysis' | 'result';

export default function IndexPage() {
  const [navMetrics, setNavMetrics] = useState({ top: 44, height: 32 });
  const [stage, setStage] = useState<Stage>('landing');
  const [muted, setMuted] = useState<boolean>(() => feedback.isMuted());
  const [friendChallenge, setFriendChallenge] = useState<SharedPkPayload | null>(null);

  const [questions, setQuestions] = useState(() => drawSessionQuestions());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuestionAnswerRecord[]>([]);
  const [result, setResult] = useState<TestResult | null>(null);
  const [inkSpread, setInkSpread] = useState(0);

  const [analysisStep, setAnalysisStep] = useState(0);
  const [resultTab, setResultTab] = useState<'single' | 'dual'>('single');
  const [savingPoster, setSavingPoster] = useState(false);

  // Align custom header precisely with WeChat capsule & iOS Dynamic Island
  useLoad((options) => {
    try {
      const menuBtn = Taro.getMenuButtonBoundingClientRect();
      if (menuBtn && menuBtn.top) {
        setNavMetrics({ top: menuBtn.top, height: menuBtn.height });
      }
    } catch {
      // keep safe default
    }

    if (options && options.pk) {
      const decoded = decodePkPayload(decodeURIComponent(options.pk));
      if (decoded) {
        setFriendChallenge(decoded);
      }
    }
  });

  const activeEra = useMemo(() => {
    if (stage === 'landing') return ART_ERAS.atelier;
    if (stage === 'quiz' && questions[currentIndex]) {
      return getEraForQuestion(questions[currentIndex].id, currentIndex);
    }
    if (stage === 'analysis') return ART_ERAS.aurora;
    if (stage === 'result' && result) {
      return result.passed ? ART_ERAS['gallery-human'] : ART_ERAS['gallery-bot'];
    }
    return ART_ERAS.atelier;
  }, [stage, questions, currentIndex, result]);

  // Sync iOS/Android status bar text color with active art era luminance
  useEffect(() => {
    try {
      Taro.setNavigationBarColor({
        frontColor: activeEra.isDark ? '#ffffff' : '#000000',
        backgroundColor: activeEra.bg,
        animation: { duration: 300, timingFunc: 'easeOut' },
      });
    } catch {
      // ignore simulator warnings
    }
  }, [activeEra]);

  const dualVerdict = useMemo(() => {
    if (!result || !friendChallenge) return null;
    return buildDualRelationVerdict(result, friendChallenge);
  }, [result, friendChallenge]);

  // Native WeChat Friend Share Card (?pk= payload encoded cleanly!)
  useShareAppMessage(() => {
    if (result) {
      const token = encodePkPayload(resultToPkPayload(result));
      return {
        title: buildWeappShareTitle(result),
        path: `/pages/index/index?pk=${encodeURIComponent(token)}`,
      };
    }
    return {
      title: '人类图灵测试 · 60 秒测测你到底像不像人机',
      path: '/pages/index/index',
    };
  });

  // Native WeChat Moments Share
  useShareTimeline(() => {
    if (result) {
      const token = encodePkPayload(resultToPkPayload(result));
      return {
        title: buildWeappShareTitle(result),
        query: `pk=${encodeURIComponent(token)}`,
      };
    }
    return {
      title: '人类图灵测试 · 60 秒测测你的碳基含人量',
    };
  });

  // Analysis choreography
  useEffect(() => {
    if (stage !== 'analysis' || !result) return;
    setAnalysisStep(0);
    feedback.tap();
    const t1 = setTimeout(() => {
      setAnalysisStep(1);
      feedback.tap();
    }, 420);
    const t2 = setTimeout(() => {
      setAnalysisStep(2);
      feedback.tap();
    }, 860);
    const t3 = setTimeout(() => {
      setAnalysisStep(3);
      setStage('result');
      setTimeout(() => feedback.stamp(result.passed), 200);
    }, 1360);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [stage, result]);

  const handleToggleMute = useCallback(() => {
    const next = feedback.toggleMute();
    setMuted(next);
    Taro.showToast({
      title: next ? '已静音微音效' : '已开启微音效',
      icon: 'none',
      duration: 1200,
    });
  }, []);

  const handleStart = useCallback(() => {
    feedback.select();
    setQuestions(drawSessionQuestions());
    setAnswers([]);
    setCurrentIndex(0);
    setResult(null);
    setInkSpread(0);
    setResultTab('single');
    setStage('quiz');
  }, []);

  const handleReset = useCallback(() => {
    feedback.tap();
    setStage('landing');
    setAnswers([]);
    setCurrentIndex(0);
    setResult(null);
    setInkSpread(0);
  }, []);

  const handleAnswer = useCallback(
    (record: QuestionAnswerRecord) => {
      const nextAnswers = [...answers, record];
      setAnswers(nextAnswers);
      setInkSpread(0);

      if (currentIndex + 1 < questions.length) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        const computed = computeTestResult(nextAnswers, 'deep');
        setResult(computed);
        setResultTab(friendChallenge ? 'dual' : 'single');
        setStage('analysis');
      }
    },
    [answers, currentIndex, questions.length, friendChallenge],
  );

  const handleSavePoster = useCallback(async () => {
    if (!result || savingPoster) return;
    feedback.select();
    setSavingPoster(true);
    Taro.showLoading({ title: '正在生成高清海报…' });
    try {
      const filePath = await generateWeappPosterFile(
        'posterExportCanvas',
        result,
        friendChallenge,
        dualVerdict,
        resultTab === 'dual',
      );
      Taro.hideLoading();
      await savePosterToAlbum(filePath);
    } catch {
      Taro.hideLoading();
      Taro.showToast({ title: '生成失败，请重试', icon: 'none' });
    } finally {
      setSavingPoster(false);
    }
  }, [result, savingPoster, friendChallenge, dualVerdict, resultTab]);

  const friendTier = friendChallenge ? getTierById(friendChallenge.t) : null;
  const activeQuestion = questions[currentIndex];

  const analysisLines = result
    ? [
        '校准经典图灵实验基准模型',
        '综合评估你的直觉倾向与行为特征',
        `生成专属判定档案 ${result.specimenNo}`,
      ]
    : [];

  return (
    <View
      className="page-shell"
      style={{
        color: activeEra.inkPrimary,
      }}
    >
      <ArtBackdrop era={activeEra} inkSpread={inkSpread} />

      {/* Custom Header aligned cleanly with WeChat top-right capsule */}
      <View
        className="top-nav"
        style={{
          paddingTop: `${navMetrics.top}px`,
          height: `${navMetrics.top + navMetrics.height + 10}px`,
        }}
      >
        <View
          className="nav-inner"
          style={{ height: `${navMetrics.height}px` }}
        >
          {/* Borderless TURING TESTING Logo */}
          <View
            className="brand-mark"
            onClick={() => {
              if (stage !== 'landing') handleReset();
            }}
          >
            <View className="logo-glyph">
              <View className="logo-half" style={{ backgroundColor: activeEra.inkPrimary }} />
              <View className="logo-dot" style={{ backgroundColor: activeEra.accent }} />
            </View>
            <Text className="brand-turing">TURING</Text>
            <Text className="brand-testing" style={{ color: activeEra.inkSecondary }}>
              TESTING
            </Text>
          </View>

          {/* Quiz counter & compact audio toggle placed left of WeChat's native capsule */}
          <View className="nav-actions">
            {stage === 'quiz' && (
              <Text className="nav-counter" style={{ color: activeEra.inkSecondary }}>
                {String(currentIndex + 1).padStart(2, '0')}/{String(questions.length).padStart(2, '0')}
              </Text>
            )}
            <View
              className="nav-icon-btn"
              onClick={handleToggleMute}
              style={{ color: muted ? activeEra.inkMuted : activeEra.inkPrimary }}
            >
              <Text className="nav-icon-text">{muted ? '静音' : '音效'}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Main Content Stage */}
      <View
        className="stage-main"
        style={{ paddingTop: `${navMetrics.top + navMetrics.height + 28}px` }}
      >
        {/* 1. LANDING */}
        {stage === 'landing' && (
          <View className="landing-wrap fade-in">
            {friendChallenge && friendTier && (
              <View
                className="pk-banner"
                style={{
                  backgroundColor: activeEra.glassBg,
                  borderColor: activeEra.border,
                }}
              >
                <Text className="pk-banner-text">
                  {friendChallenge.n} 发起 PK · 人机度 {friendChallenge.s.toFixed(1)}%（
                  {friendTier.title}）
                </Text>
                <Text
                  className="pk-dismiss"
                  onClick={() => {
                    feedback.tap();
                    setFriendChallenge(null);
                  }}
                >
                  ✕
                </Text>
              </View>
            )}

            {/* Playful unboxed Matisse face motif */}
            <View className="motif-hero">
              <View className="motif-cobalt">
                <View className="motif-eye-light" />
              </View>
              <View className="motif-sun">
                <View className="motif-eye-dark" />
              </View>
              <View className="motif-smile" />
            </View>

            <View className="hero-title-wrap">
              <View className="hero-title-underline-group">
                <Text className="hero-title">人类</Text>
                <View
                  className="hero-wave-line"
                  style={{ backgroundColor: activeEra.accent }}
                />
              </View>
              <Text className="hero-title">图灵测试</Text>
            </View>

            <Text className="hero-subtitle" style={{ color: activeEra.inkSecondary }}>
              基于经典图灵实验与认知心理学模型，60 秒测出你的碳基含人量。
            </Text>

            <View
              hoverClass="press-active"
              hoverStartTime={0}
              hoverStayTime={100}
              onClick={handleStart}
              className="cta-pill cta-hero"
              style={{
                backgroundColor: activeEra.accent,
                color: activeEra.accentInk,
              }}
            >
              <Text>{friendChallenge ? '接受挑战 · 开始测试' : '开始图灵测试 →'}</Text>
            </View>

            <Text className="hero-footnote" style={{ color: activeEra.inkMuted }}>
              10 轮盲测 · 凭直觉作答 · 可与好友互测 PK
            </Text>
          </View>
        )}

        {/* 2. QUIZ ARENA (Pure Blind — Zero Timers, Zero Spoilers!) */}
        {stage === 'quiz' && activeQuestion && (
          <View key={activeQuestion.id} className="arena-wrap fade-in">
            <View className="question-header">
              <Text className="question-title">{activeQuestion.prompt}</Text>
              {activeQuestion.subtitle && (
                <Text
                  className="question-sub"
                  style={{ color: activeEra.inkSecondary }}
                >
                  {activeQuestion.subtitle}
                </Text>
              )}
            </View>

            {activeQuestion.kind === 'quick-choice' && (
              <QuickChoiceStation
                question={activeQuestion}
                era={activeEra}
                onAnswer={handleAnswer}
              />
            )}
            {activeQuestion.kind === 'hold-timer' && (
              <HoldTimerStation
                question={activeQuestion}
                era={activeEra}
                onAnswer={handleAnswer}
                onInkSpread={setInkSpread}
              />
            )}
            {activeQuestion.kind === 'anti-captcha-slider' && (
              <TiltFrameStation
                question={activeQuestion}
                era={activeEra}
                onAnswer={handleAnswer}
              />
            )}
            {activeQuestion.kind === 'ai-detector' && (
              <AiDetectorStation
                question={activeQuestion}
                era={activeEra}
                onAnswer={handleAnswer}
              />
            )}
            {activeQuestion.kind === 'random-coin' && (
              <RandomCoinStation
                question={activeQuestion}
                era={activeEra}
                onAnswer={handleAnswer}
              />
            )}
            {activeQuestion.kind === 'freehand-circle' && (
              <FreehandCircleStation
                question={activeQuestion}
                era={activeEra}
                onAnswer={handleAnswer}
              />
            )}

            {/* Quiet silk-thread progress line */}
            <View
              className="progress-track"
              style={{ backgroundColor: activeEra.border }}
            >
              <View
                className="progress-fill"
                style={{
                  width: `${((currentIndex + 1) / questions.length) * 100}%`,
                  backgroundColor: activeEra.accent,
                }}
              />
            </View>
          </View>
        )}

        {/* 3. ANALYSIS */}
        {stage === 'analysis' && result && (
          <View className="analysis-wrap fade-in">
            <View className="analysis-dots">
              {activeEra.palette.map((c, i) => (
                <View
                  key={c}
                  className={`analysis-dot dot-delay-${i}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </View>
            <Text className="analysis-title">正在演算你的人机相似度…</Text>
            <View className="analysis-list">
              {analysisLines.map((line, idx) => {
                const done = analysisStep > idx;
                return (
                  <View
                    key={line}
                    className="analysis-item"
                    style={{
                      backgroundColor:
                        analysisStep >= idx ? activeEra.surfaceTint : 'transparent',
                      opacity: analysisStep >= idx ? 1 : 0.35,
                    }}
                  >
                    <View
                      className="analysis-check"
                      style={{
                        backgroundColor: done ? activeEra.accent : 'transparent',
                        borderColor: done ? activeEra.accent : activeEra.borderStrong,
                        color: activeEra.accentInk,
                      }}
                    >
                      <Text>{done ? '✓' : ''}</Text>
                    </View>
                    <Text className="analysis-line-text">{line}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* 4. RESULT & DUAL PK */}
        {stage === 'result' && result && (
          <View className="result-wrap fade-in">
            {friendChallenge && dualVerdict && (
              <View
                className="result-tabs"
                style={{
                  backgroundColor: activeEra.surfaceTint,
                  borderColor: activeEra.border,
                }}
              >
                <View
                  onClick={() => {
                    feedback.tap();
                    setResultTab('dual');
                  }}
                  className="result-tab"
                  style={{
                    backgroundColor:
                      resultTab === 'dual' ? activeEra.inkPrimary : 'transparent',
                    color: resultTab === 'dual' ? activeEra.bg : activeEra.inkSecondary,
                  }}
                >
                  <Text>双人 PK 对比</Text>
                </View>
                <View
                  onClick={() => {
                    feedback.tap();
                    setResultTab('single');
                  }}
                  className="result-tab"
                  style={{
                    backgroundColor:
                      resultTab === 'single' ? activeEra.inkPrimary : 'transparent',
                    color: resultTab === 'single' ? activeEra.bg : activeEra.inkSecondary,
                  }}
                >
                  <Text>我的测试报告</Text>
                </View>
              </View>
            )}

            {resultTab === 'dual' && friendChallenge && dualVerdict ? (
              <View className="dual-card">
                <Text className="dual-headline">{dualVerdict.headline}</Text>
                <Text className="dual-summary" style={{ color: activeEra.inkSecondary }}>
                  {dualVerdict.summary}
                </Text>

                <View className="dual-grid">
                  {[
                    {
                      role: '我',
                      name: result.name,
                      score: result.botScore,
                      title: result.tier.title,
                      passed: result.passed,
                      win: dualVerdict.winner === 'self',
                    },
                    {
                      role: '好友',
                      name: friendChallenge.n,
                      score: friendChallenge.s,
                      title: getTierById(friendChallenge.t).title,
                      passed: getTierById(friendChallenge.t).passed,
                      win: dualVerdict.winner === 'friend',
                    },
                  ].map((pl) => (
                    <View
                      key={pl.role}
                      className={`dual-plaque ${pl.win ? 'is-winner' : ''}`}
                    >
                      <Text
                        className="dual-role"
                        style={{ color: pl.win ? '#1D6E49' : '#625C54' }}
                      >
                        {pl.win ? `${pl.role} · 活人胜` : pl.role}
                      </Text>
                      <Text className="dual-name">{pl.name}</Text>
                      <Text
                        className="dual-score"
                        style={{ color: pl.passed ? '#1D6E49' : '#D13B2E' }}
                      >
                        {pl.score.toFixed(1)}%
                      </Text>
                      <Text className="dual-tier">{pl.title}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ) : (
              <>
                {/* Collectible Gallery Print Card with Generative Artwork + Rubber Stamp */}
                <View className="exhibition-card">
                  <HumanAuraCanvas
                    axes={result.axes}
                    botScore={result.botScore}
                    specimenNo={result.specimenNo}
                    passed={result.passed}
                  />

                  <View className="exhibition-meta">
                    <View className="exhibition-meta-left">
                      <Text className="exhibition-serial">{result.specimenNo}</Text>
                      <Text className="exhibition-tier">{result.tier.title}</Text>
                      <View className="name-input-row">
                        <Text className="name-input-label">受测者：</Text>
                        <Input
                          className="name-input"
                          value={result.name}
                          maxlength={16}
                          placeholder="输入你的昵称"
                          onInput={(e) => {
                            const val = e.detail.value;
                            setResult((prev) =>
                              prev ? { ...prev, name: val || '匿名人类' } : prev,
                            );
                          }}
                        />
                      </View>
                    </View>

                    <View
                      className="rubber-stamp"
                      style={{
                        borderColor: result.passed ? '#1D6E49' : '#D13B2E',
                        backgroundColor: result.passed
                          ? 'rgba(29, 110, 73, 0.12)'
                          : 'rgba(209, 59, 46, 0.12)',
                        color: result.passed ? '#1D6E49' : '#D13B2E',
                      }}
                    >
                      <View
                        className="rubber-stamp-inner"
                        style={{ borderColor: result.passed ? '#1D6E49' : '#D13B2E' }}
                      >
                        <Text className="stamp-en">
                          {result.passed ? 'PASSED' : 'BOT'}
                        </Text>
                        <Text className="stamp-zh">
                          {result.passed ? '确认碳基' : '疑似人机'}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Open Unboxed Editorial Verdict */}
                <View className="verdict-block">
                  <View className="score-row">
                    <Text className="score-big">{result.botScore.toFixed(1)}%</Text>
                    <View className="score-side">
                      <Text className="score-label" style={{ color: activeEra.inkSecondary }}>
                        人机相似度
                      </Text>
                      <Text
                        className="score-human"
                        style={{ color: result.passed ? '#1D6E49' : '#D13B2E' }}
                      >
                        含人量 {(100 - result.botScore).toFixed(1)}%
                      </Text>
                    </View>
                  </View>

                  <Text className="verdict-comment" style={{ color: activeEra.inkSecondary }}>
                    {result.tier.commentary}
                  </Text>

                  <View className="pigment-pills">
                    {[
                      { label: '逻辑冷酷', val: result.axes.coldLogic, dot: '#1E4ED8' },
                      { label: '反应机械', val: result.axes.mechanical, dot: '#D13B2E' },
                      { label: '情绪混沌', val: result.axes.emotionalChaos, dot: '#E88B2B' },
                      { label: '碳基松弛', val: result.axes.humanChill, dot: '#1D6E49' },
                    ].map((item) => (
                      <View
                        key={item.label}
                        className="pigment-pill"
                        style={{
                          backgroundColor: activeEra.surfaceTint,
                          borderColor: activeEra.border,
                        }}
                      >
                        <View
                          className="pigment-dot"
                          style={{ backgroundColor: item.dot }}
                        />
                        <Text
                          className="pigment-label"
                          style={{ color: activeEra.inkSecondary }}
                        >
                          {item.label}
                        </Text>
                        <Text className="pigment-val">{item.val}</Text>
                      </View>
                    ))}
                  </View>

                  <View
                    className="evidence-quote"
                    style={{ borderLeftColor: activeEra.accent }}
                  >
                    <Text className="evidence-prefix">行为铁证：</Text>
                    <Text
                      className="evidence-body"
                      style={{ color: activeEra.inkSecondary }}
                    >
                      {result.evidence}
                    </Text>
                  </View>
                </View>
              </>
            )}

            {/* Native WeChat Action Buttons */}
            <View className="result-actions">
              <Button
                openType="share"
                hoverClass="press-active"
                className="cta-pill cta-share-btn"
                style={{
                  backgroundColor: activeEra.accent,
                  color: activeEra.accentInk,
                }}
              >
                拉微信好友测测 PK
              </Button>

              <View className="secondary-action-row">
                <View
                  hoverClass="press-active"
                  hoverStartTime={0}
                  hoverStayTime={100}
                  onClick={handleSavePoster}
                  className="secondary-pill"
                  style={{
                    backgroundColor: activeEra.surfaceTint,
                    borderColor: activeEra.border,
                  }}
                >
                  <Text>{savingPoster ? '生成中…' : '保存高清海报'}</Text>
                </View>

                <View
                  hoverClass="press-active"
                  hoverStartTime={0}
                  hoverStayTime={100}
                  onClick={handleStart}
                  className="secondary-pill"
                  style={{
                    backgroundColor: activeEra.surfaceTint,
                    borderColor: activeEra.border,
                  }}
                >
                  <Text>再测一次</Text>
                </View>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* Offscreen 1080x1440 Canvas 2D for one-tap album poster export */}
      <Canvas
        type="2d"
        id="posterExportCanvas"
        className="offscreen-poster-canvas"
      />
    </View>
  );
}
