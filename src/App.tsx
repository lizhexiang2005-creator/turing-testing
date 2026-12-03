import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { toast } from 'sonner';
import type {
  QuestionAnswerRecord,
  SharedPkPayload,
  TestResult,
} from './core/types';
import { drawSessionQuestions } from './core/questions';
import { buildDualRelationVerdict, computeTestResult } from './core/scoring';
import { buildShareUrl, decodePkPayload } from './core/shareCodec';
import { ART_ERAS, applyEraCssVars, getEraForQuestion } from './core/artEras';
import { soundEngine } from './lib/soundEngine';
import { ArtEraBackdrop } from './components/ArtEraBackdrop';
import { FloatingNav } from './components/FloatingNav';
import { LandingView } from './components/LandingView';
import { TestArena } from './components/TestArena';
import { AnalysisView } from './components/AnalysisView';
import { ResultPassCard } from './components/ResultPassCard';
import { DualCompareCard } from './components/DualCompareCard';
import { SegmentedControl } from './components/SegmentedControl';
import { ShareSheet } from './components/ShareSheet';

type Stage = 'landing' | 'quiz' | 'analysis' | 'result';

export default function App() {
  const shouldReduceMotion = useReducedMotion();

  const [stage, setStage] = useState<Stage>('landing');
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [friendChallenge, setFriendChallenge] = useState<SharedPkPayload | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionQuestions, setSessionQuestions] = useState(() => drawSessionQuestions());
  const [answers, setAnswers] = useState<QuestionAnswerRecord[]>([]);
  const [result, setResult] = useState<TestResult | null>(null);
  const [inkSpread, setInkSpread] = useState(0);

  const [resultTab, setResultTab] = useState<'single' | 'dual'>('single');
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pkToken = params.get('pk');
    if (pkToken) {
      const decoded = decodePkPayload(pkToken);
      if (decoded) {
        setFriendChallenge(decoded);
      }
    }
  }, []);

  const questions = sessionQuestions;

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

  useEffect(() => {
    applyEraCssVars(activeEra);
  }, [activeEra]);

  const dualVerdict = useMemo(() => {
    if (!result || !friendChallenge) return null;
    return buildDualRelationVerdict(result, friendChallenge);
  }, [result, friendChallenge]);

  const handleToggleMute = useCallback(() => {
    const next = soundEngine.toggleMute();
    setMuted(next);
    toast(next ? '已静音微音效' : '已开启机械微音效', { duration: 1400 });
  }, []);

  const handleStart = useCallback(() => {
    setSessionQuestions(drawSessionQuestions());
    setAnswers([]);
    setCurrentIndex(0);
    setResult(null);
    setInkSpread(0);
    setResultTab('single');
    setStage('quiz');
  }, []);

  const handleReset = useCallback(() => {
    setStage('landing');
    setAnswers([]);
    setCurrentIndex(0);
    setResult(null);
    setInkSpread(0);
    setShareOpen(false);
  }, []);

  const handleDismissChallenge = useCallback(() => {
    setFriendChallenge(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('pk');
    window.history.replaceState({}, '', url.toString());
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

  const handleAnalysisComplete = useCallback(() => {
    setStage('result');
  }, []);

  const handleNicknameChange = useCallback((nextName: string) => {
    setResult((prev) => (prev ? { ...prev, name: nextName } : prev));
  }, []);

  const handleQuickChallengeFriend = useCallback(async () => {
    if (!result) return;
    soundEngine.playSelect();
    const url = buildShareUrl(result);
    try {
      await navigator.clipboard.writeText(url);
      toast.success('PK 挑战链接已复制！快发给好友比比含人量');
    } catch {
      setShareOpen(true);
    }
  }, [result]);

  return (
    <div className="min-h-dvh flex flex-col relative">
      <ArtEraBackdrop era={activeEra} inkSpread={inkSpread} />

      <FloatingNav
        stage={stage}
        currentIndex={currentIndex}
        totalCount={questions.length}
        muted={muted}
        onToggleMute={handleToggleMute}
        onReset={handleReset}
      />

      <main
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 pt-24 pb-12 sm:pt-28 sm:pb-14"
        style={{ paddingBottom: 'max(44px, env(safe-area-inset-bottom))' }}
      >
        <AnimatePresence mode="wait">
          {stage === 'landing' && (
            <LandingView
              key="landing"
              onStart={handleStart}
              friendChallenge={friendChallenge}
              onDismissChallenge={handleDismissChallenge}
            />
          )}

          {stage === 'quiz' && questions[currentIndex] && (
            <TestArena
              key="quiz"
              question={questions[currentIndex]}
              era={activeEra}
              index={currentIndex}
              total={questions.length}
              onAnswer={handleAnswer}
              onInkSpread={setInkSpread}
            />
          )}

          {stage === 'analysis' && result && (
            <AnalysisView
              key="analysis"
              result={result}
              onComplete={handleAnalysisComplete}
            />
          )}

          {stage === 'result' && result && (
            <motion.section
              key="result"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="w-full flex flex-col items-center gap-6"
            >
              {friendChallenge && dualVerdict && (
                <div className="w-full max-w-[340px]">
                  <SegmentedControl<'dual' | 'single'>
                    ariaLabel="切换双人 PK 或个人报告"
                    value={resultTab}
                    onChange={setResultTab}
                    options={[
                      { value: 'dual', label: '双人 PK 对比' },
                      { value: 'single', label: '我的测试报告' },
                    ]}
                  />
                </div>
              )}

              {resultTab === 'dual' && friendChallenge && dualVerdict ? (
                <DualCompareCard
                  self={result}
                  friend={friendChallenge}
                  verdict={dualVerdict}
                  onOpenShare={() => {
                    soundEngine.playSelect();
                    setShareOpen(true);
                  }}
                  onQuickPk={handleQuickChallengeFriend}
                  onRestart={() => {
                    soundEngine.playTap();
                    handleStart();
                  }}
                />
              ) : (
                <ResultPassCard
                  result={result}
                  onNicknameChange={handleNicknameChange}
                  onOpenShare={() => {
                    soundEngine.playSelect();
                    setShareOpen(true);
                  }}
                  onQuickPk={handleQuickChallengeFriend}
                  onRestart={() => {
                    soundEngine.playTap();
                    handleStart();
                  }}
                />
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {result && (
        <ShareSheet
          open={shareOpen}
          onOpenChange={setShareOpen}
          result={result}
          friendChallenge={friendChallenge}
          dualVerdict={dualVerdict}
          activeTab={resultTab}
        />
      )}
    </div>
  );
}
