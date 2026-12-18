import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  Trophy,
  RotateCcw,
  ArrowRight,
  Flame,
  Award,
  Heart,
  ChevronRight,
  Layers,
  Activity,
  Zap,
} from 'lucide-react';
import { Lesson20Config } from '../types';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson20ExercisesTabProps {
  config: Lesson20Config;
  savedMatchingAnswers?: Record<string, string>;
  savedMatchingChecked?: boolean;
  savedGapAnswers?: Record<string, string>;
  savedGapChecked?: boolean;
  savedDilemmaAnswers?: Record<string, number>;
  savedDilemmaChecked?: boolean;
  onSaveState: (
    matchingAnswers: Record<string, string>,
    matchingChecked: boolean,
    gapAnswers: Record<string, string>,
    gapChecked: boolean,
    dilemmaAnswers: Record<string, number>,
    dilemmaChecked: boolean
  ) => void;
  onCompleteExercise1: (score: number, total: number) => void;
  onCompleteExercise2: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson20ExercisesTab: React.FC<Lesson20ExercisesTabProps> = ({
  config,
  savedMatchingAnswers = {},
  savedMatchingChecked = false,
  savedGapAnswers = {},
  savedGapChecked = false,
  savedDilemmaAnswers = {},
  savedDilemmaChecked = false,
  onSaveState,
  onCompleteExercise1,
  onCompleteExercise2,
  onNextTab,
}) => {
  const [activeExercise, setActiveExercise] = useState<'ex1' | 'ex2'>('ex1');

  // Exercise 1 states
  const [matchingAnswers, setMatchingAnswers] = useState<Record<string, string>>(savedMatchingAnswers);
  const [matchingChecked, setMatchingChecked] = useState<boolean>(savedMatchingChecked);
  const [gapAnswers, setGapAnswers] = useState<Record<string, string>>(savedGapAnswers);
  const [gapChecked, setGapChecked] = useState<boolean>(savedGapChecked);

  // Exercise 2 states
  const [activeDilemmaIndex, setActiveDilemmaIndex] = useState<number>(0);
  const [dilemmaAnswers, setDilemmaAnswers] = useState<Record<string, number>>(savedDilemmaAnswers);
  const [dilemmaChecked, setDilemmaChecked] = useState<boolean>(savedDilemmaChecked);

  // Active matching selection
  const [selectedVerbId, setSelectedVerbId] = useState<string | null>(null);

  // Derived scores
  const matchingScore = React.useMemo(() => {
    return config.collocationChallenge.matchingItems.reduce((acc, item) => {
      return acc + (matchingAnswers[item.id] === item.targetPartner ? 1 : 0);
    }, 0);
  }, [config.collocationChallenge.matchingItems, matchingAnswers]);

  const gapScore = React.useMemo(() => {
    return config.collocationChallenge.gapItems.reduce((acc, item) => {
      return acc + (gapAnswers[item.id] === item.targetCollocation ? 1 : 0);
    }, 0);
  }, [config.collocationChallenge.gapItems, gapAnswers]);

  const ex1TotalScore = matchingScore + gapScore;
  const ex1MaxScore = config.collocationChallenge.matchingItems.length + config.collocationChallenge.gapItems.length;

  const ex2TotalScore = React.useMemo(() => {
    let score = 0;
    config.habitDilemmas.forEach((d) => {
      d.questions.forEach((q) => {
        if (dilemmaAnswers[q.id] === q.correctIndex) {
          score += 1;
        }
      });
    });
    return score;
  }, [config.habitDilemmas, dilemmaAnswers]);

  const ex2MaxScore = React.useMemo(() => {
    return config.habitDilemmas.reduce((acc, d) => acc + d.questions.length, 0);
  }, [config.habitDilemmas]);

  // Shuffled partners pool
  const allPartners = React.useMemo(() => {
    return [...config.collocationChallenge.matchingItems.map((m) => m.targetPartner)].sort();
  }, [config.collocationChallenge.matchingItems]);

  // Handlers
  const handleSelectPartner = (partner: string) => {
    if (!selectedVerbId || matchingChecked) return;
    const nextAnswers = { ...matchingAnswers, [selectedVerbId]: partner };
    setMatchingAnswers(nextAnswers);
    setSelectedVerbId(null);
    onSaveState(nextAnswers, matchingChecked, gapAnswers, gapChecked, dilemmaAnswers, dilemmaChecked);
  };

  const handleSelectGap = (itemId: string, val: string) => {
    if (gapChecked) return;
    const nextGaps = { ...gapAnswers, [itemId]: val };
    setGapAnswers(nextGaps);
    onSaveState(matchingAnswers, matchingChecked, nextGaps, gapChecked, dilemmaAnswers, dilemmaChecked);
  };

  const handleCheckExercise1 = () => {
    setMatchingChecked(true);
    setGapChecked(true);
    onSaveState(matchingAnswers, true, gapAnswers, true, dilemmaAnswers, dilemmaChecked);
    onCompleteExercise1(ex1TotalScore, ex1MaxScore);
    if (ex1TotalScore >= ex1MaxScore * 0.8) {
      triggerCelebrationConfetti();
    }
  };

  const handleResetExercise1 = () => {
    setMatchingAnswers({});
    setMatchingChecked(false);
    setGapAnswers({});
    setGapChecked(false);
    setSelectedVerbId(null);
    onSaveState({}, false, {}, false, dilemmaAnswers, dilemmaChecked);
  };

  const handleDilemmaAnswer = (qId: string, optIdx: number) => {
    if (dilemmaChecked) return;
    const next = { ...dilemmaAnswers, [qId]: optIdx };
    setDilemmaAnswers(next);
    onSaveState(matchingAnswers, matchingChecked, gapAnswers, gapChecked, next, dilemmaChecked);
  };

  const handleCheckExercise2 = () => {
    setDilemmaChecked(true);
    onSaveState(matchingAnswers, matchingChecked, gapAnswers, gapChecked, dilemmaAnswers, true);
    onCompleteExercise2(ex2TotalScore, ex2MaxScore);
    if (ex2TotalScore >= ex2MaxScore * 0.8) {
      triggerCelebrationConfetti();
    }
  };

  const handleResetExercise2 = () => {
    setDilemmaAnswers({});
    setDilemmaChecked(false);
    onSaveState(matchingAnswers, matchingChecked, gapAnswers, gapChecked, {}, false);
  };

  const activeDilemma = config.habitDilemmas[activeDilemmaIndex] || config.habitDilemmas[0];

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-slate-900 bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 p-6 sm:p-8 text-white shadow-[0_6px_0_0_#0f172a]">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1 text-xs font-black uppercase tracking-wider backdrop-blur-xs text-white">
              <Activity className="h-4 w-4" /> Lesson 20 Interactive Practice
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-xs">
              2 Healthy Living Exercises
            </h1>
            <p className="text-sm sm:text-base text-emerald-50 font-medium leading-relaxed">
              Master lifestyle collocations, test phrasal verbs, and diagnose teenage daily habits to prepare for your Weekly Healthy Plan!
            </p>
          </div>

          {/* Quick Score Card */}
          <div className="bg-white/95 rounded-2xl p-4 border-2 border-slate-900 text-slate-900 shadow-md min-w-[240px]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">Exercise Progress</span>
              <Trophy className="h-4 w-4 text-amber-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-emerald-600">
                {ex1TotalScore + ex2TotalScore}
              </span>
              <span className="text-sm font-bold text-slate-500">
                / {ex1MaxScore + ex2MaxScore} pts
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 mt-2 border border-slate-300 overflow-hidden">
              <div
                className="bg-linear-to-r from-emerald-500 to-teal-500 h-2.5 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.round(((ex1TotalScore + ex2TotalScore) / (ex1MaxScore + ex2MaxScore)) * 100)}%`,
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-bold text-slate-600 mt-2">
              <span>Ex 1: {ex1TotalScore}/{ex1MaxScore}</span>
              <span>Ex 2: {ex2TotalScore}/{ex2MaxScore}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Exercise Navigation Toggle */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setActiveExercise('ex1')}
          className={`flex-1 min-w-[200px] flex items-center justify-between p-4 rounded-2xl border-2 border-slate-900 transition-all font-black text-sm sm:text-base cursor-pointer ${
            activeExercise === 'ex1'
              ? 'bg-amber-300 text-slate-950 shadow-[0_5px_0_0_#0f172a] -translate-y-0.5'
              : 'bg-white hover:bg-slate-50 text-slate-700 shadow-[0_3px_0_0_#0f172a]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-400 border border-slate-900 flex items-center justify-center font-black text-slate-950 text-xs">
              1
            </div>
            <div className="text-left">
              <div>Collocations & Phrasal Verbs</div>
              <div className="text-xs font-semibold text-slate-600">Matching & Gap-Fill (20 pts)</div>
            </div>
          </div>
          {matchingChecked && gapChecked && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-600 text-white font-black">
              {ex1TotalScore}/{ex1MaxScore}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveExercise('ex2')}
          className={`flex-1 min-w-[200px] flex items-center justify-between p-4 rounded-2xl border-2 border-slate-900 transition-all font-black text-sm sm:text-base cursor-pointer ${
            activeExercise === 'ex2'
              ? 'bg-emerald-300 text-slate-950 shadow-[0_5px_0_0_#0f172a] -translate-y-0.5'
              : 'bg-white hover:bg-slate-50 text-slate-700 shadow-[0_3px_0_0_#0f172a]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-400 border border-slate-900 flex items-center justify-center font-black text-slate-950 text-xs">
              2
            </div>
            <div className="text-left">
              <div>Habit Dilemmas & Diagnosis</div>
              <div className="text-xs font-semibold text-slate-600">5 Teenage Cases (15 pts)</div>
            </div>
          </div>
          {dilemmaChecked && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-600 text-white font-black">
              {ex2TotalScore}/{ex2MaxScore}
            </span>
          )}
        </button>
      </div>

      {/* ======================================================== */}
      {/* EXERCISE 1: Collocations & Phrasal Verbs Challenge       */}
      {/* ======================================================== */}
      {activeExercise === 'ex1' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Part A: Matching */}
          <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-300">
                  Part 1A • Collocation Connector (10 pts)
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1">
                  Connect the Verbs with their Natural Lifestyle Partners
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Tap a verb in the left column, then tap its matching complement from the right word bank.
                </p>
              </div>
              <div className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-300">
                Score: <span className="font-black text-emerald-600">{matchingScore}</span> / 10
              </div>
            </div>

            {/* Word Bank of Partners */}
            <div className="bg-amber-50/70 p-4 rounded-2xl border-2 border-dashed border-amber-300 space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900 block">
                Partner Word Bank (Tap a verb below, then tap here to pair):
              </span>
              <div className="flex flex-wrap gap-2">
                {allPartners.map((partner, idx) => {
                  const isAssigned = Object.values(matchingAnswers).includes(partner);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={matchingChecked}
                      onClick={() => handleSelectPartner(partner)}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ${
                        isAssigned
                          ? 'bg-slate-200 border-slate-400 text-slate-500 opacity-60'
                          : selectedVerbId
                          ? 'bg-amber-200 hover:bg-amber-300 border-slate-900 text-slate-950 scale-102 shadow-xs'
                          : 'bg-white hover:bg-amber-100 border-slate-900 text-slate-800 shadow-xs'
                      }`}
                    >
                      {partner}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Verbs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {config.collocationChallenge.matchingItems.map((item) => {
                const assigned = matchingAnswers[item.id];
                const isCorrect = matchingChecked && assigned === item.targetPartner;
                const isWrong = matchingChecked && assigned && assigned !== item.targetPartner;
                const isSelected = selectedVerbId === item.id;

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (!matchingChecked) setSelectedVerbId(item.id);
                    }}
                    className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 shadow-xs'
                        : isWrong
                        ? 'bg-rose-50 border-rose-500 shadow-xs'
                        : isSelected
                        ? 'bg-amber-100 border-slate-900 ring-2 ring-amber-400 shadow-md'
                        : 'bg-slate-50/80 hover:bg-slate-100 border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                          {item.id.replace('cm-', '')}
                        </span>
                        <span className="font-black text-slate-900 text-sm sm:text-base">
                          {item.verb}
                        </span>
                        <span className="text-[11px] text-slate-500 italic">
                          ({item.mk})
                        </span>
                      </div>
                      {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                      {isWrong && <XCircle className="h-4 w-4 text-rose-500 shrink-0" />}
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/80">
                      <span className="text-xs font-semibold text-slate-500">Pairs with:</span>
                      <span
                        className={`text-xs sm:text-sm font-extrabold px-2.5 py-1 rounded-lg border ${
                          assigned
                            ? isCorrect
                              ? 'bg-emerald-200 text-emerald-950 border-emerald-400'
                              : isWrong
                              ? 'bg-rose-200 text-rose-950 border-rose-400 line-through'
                              : 'bg-white text-slate-900 border-slate-900'
                            : isSelected
                            ? 'bg-amber-200 text-slate-900 border-dashed border-slate-900 animate-pulse'
                            : 'bg-slate-100 text-slate-400 border-dashed border-slate-300'
                        }`}
                      >
                        {assigned || (isSelected ? '← Choose from bank above' : 'Tap to select partner')}
                      </span>
                    </div>

                    {matchingChecked && isWrong && (
                      <div className="text-[11px] font-bold text-emerald-700 bg-emerald-100/70 p-1.5 rounded-md mt-1">
                        Correct: <strong>{item.verb} {item.targetPartner}</strong>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part B: Contextual Gaps */}
          <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-300">
                  Part 1B • Contextual Sentence Completion (10 pts)
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1">
                  Choose the Precise Collocation for Each Real-Life Context
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Select the most accurate collocation or phrasal verb to make the sentence grammatically and semantically sound.
                </p>
              </div>
              <div className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-300">
                Score: <span className="font-black text-emerald-600">{gapScore}</span> / 10
              </div>
            </div>

            <div className="space-y-4">
              {config.collocationChallenge.gapItems.map((item, idx) => {
                const answer = gapAnswers[item.id];
                const isCorrect = gapChecked && answer === item.targetCollocation;
                const isWrong = gapChecked && answer && answer !== item.targetCollocation;

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      isCorrect
                        ? 'bg-emerald-50/60 border-emerald-400'
                        : isWrong
                        ? 'bg-rose-50/60 border-rose-400'
                        : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="flex-1 space-y-2">
                        <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                          {item.sentenceBefore}{' '}
                          <span className="inline-block px-2.5 py-0.5 font-bold border-b-2 border-slate-900 bg-amber-100 text-slate-950 rounded-xs">
                            {answer || '___________'}
                          </span>{' '}
                          {item.sentenceAfter}
                        </p>

                        <div className="flex items-center gap-2 text-xs text-slate-500 italic">
                          <span>Macedonian clue: {item.mkHint}</span>
                        </div>

                        {/* Options Buttons */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.options.map((opt, oIdx) => {
                            const isChosen = answer === opt;
                            const isThisCorrect = gapChecked && opt === item.targetCollocation;
                            const isThisWrong = gapChecked && isChosen && !isThisCorrect;

                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={gapChecked}
                                onClick={() => handleSelectGap(item.id, opt)}
                                className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ${
                                  isThisCorrect
                                    ? 'bg-emerald-500 border-slate-900 text-white shadow-xs'
                                    : isThisWrong
                                    ? 'bg-rose-500 border-slate-900 text-white shadow-xs'
                                    : isChosen
                                    ? 'bg-teal-400 border-slate-900 text-slate-950 shadow-xs'
                                    : 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {gapChecked && (
                          <div className="text-xs bg-white/90 p-2.5 rounded-xl border border-slate-200 mt-2 text-slate-700">
                            <strong>Note:</strong> {item.explanation}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Check / Reset Buttons for Exercise 1 */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={handleResetExercise1}
                className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-slate-700 font-bold text-sm flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" /> Reset Exercise 1
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCheckExercise1}
                  className="px-6 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 border-2 border-slate-900 text-slate-950 font-black text-sm sm:text-base shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="h-4 w-4" /> Check Answers (20 pts)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveExercise('ex2')}
                  className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-2 border-slate-900 text-white font-black text-sm sm:text-base shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
                >
                  Go to Exercise 2 <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* EXERCISE 2: Lifestyle Dilemmas & Diagnosis               */}
      {/* ======================================================== */}
      {activeExercise === 'ex2' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Case Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {config.habitDilemmas.map((d, index) => {
              const isSelected = activeDilemmaIndex === index;
              const answeredCount = d.questions.filter((q) => dilemmaAnswers[q.id] !== undefined).length;
              const isAllAnswered = answeredCount === d.questions.length;

              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveDilemmaIndex(index)}
                  className={`p-3 rounded-2xl border-2 transition-all font-bold text-left cursor-pointer flex flex-col justify-between gap-1.5 ${
                    isSelected
                      ? 'bg-emerald-400 text-slate-950 border-slate-900 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-900/60 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{d.avatarEmoji}</span>
                    <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md bg-white/70 border border-slate-900/40">
                      Case {index + 1}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-black">{d.teenName} ({d.age})</div>
                    <div className="text-[11px] text-slate-600 truncate">{d.problemTitle}</div>
                  </div>
                  {isAllAnswered && (
                    <div className="text-[10px] text-emerald-800 font-black flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-700" /> Complete
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Case Card */}
          <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] space-y-6">
            {/* Patient Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-emerald-50/70 p-4 rounded-2xl border-2 border-emerald-300">
              <div className="flex items-center gap-3">
                <span className="text-4xl p-2 bg-white rounded-2xl border-2 border-slate-900 shadow-xs">
                  {activeDilemma.avatarEmoji}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-200/70 px-2.5 py-0.5 rounded-full">
                      Teen Patient Case #{activeDilemmaIndex + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-600">Age: {activeDilemma.age}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
                    {activeDilemma.teenName}’s Dilemma: {activeDilemma.problemTitle}
                  </h3>
                </div>
              </div>
              <div className="text-xs font-bold text-slate-600 bg-white px-3 py-1.5 rounded-xl border border-slate-300">
                Exercise 2 Score: <span className="font-black text-emerald-600">{ex2TotalScore}</span> / {ex2MaxScore}
              </div>
            </div>

            {/* Description & Symptoms */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                  Lifestyle History & Observation:
                </span>
                <p className="text-sm font-medium text-slate-800 leading-relaxed">
                  {activeDilemma.lifestyleDescription}
                </p>
              </div>

              <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200 space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-rose-800 block flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-rose-600" /> Observed Health Red Flags:
                </span>
                <ul className="text-xs font-semibold text-rose-950 space-y-1.5 list-disc pl-4">
                  {activeDilemma.symptoms.map((s, sIdx) => (
                    <li key={sIdx}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Questions for Current Dilemma */}
            <div className="space-y-4 pt-2 border-t border-slate-200">
              <h4 className="text-sm font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-500" />
                Doctor’s Consultation Questions for {activeDilemma.teenName}:
              </h4>

              {activeDilemma.questions.map((q, qIndex) => {
                const answer = dilemmaAnswers[q.id];
                const isCorrect = dilemmaChecked && answer === q.correctIndex;
                const isWrong = dilemmaChecked && answer !== undefined && answer !== q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-2xl border-2 transition-all space-y-3 ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-400'
                        : isWrong
                        ? 'bg-rose-50/70 border-rose-400'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {qIndex + 1}
                      </span>
                      <p className="text-sm sm:text-base font-bold text-slate-900">
                        {q.prompt}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-7">
                      {q.options.map((opt, oIdx) => {
                        const isChosen = answer === oIdx;
                        const isTarget = dilemmaChecked && oIdx === q.correctIndex;
                        const isChosenWrong = dilemmaChecked && isChosen && !isTarget;

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={dilemmaChecked}
                            onClick={() => handleDilemmaAnswer(q.id, oIdx)}
                            className={`p-3 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all text-left flex items-start gap-2 cursor-pointer ${
                              isTarget
                                ? 'bg-emerald-500 border-slate-900 text-white shadow-xs'
                                : isChosenWrong
                                ? 'bg-rose-500 border-slate-900 text-white shadow-xs line-through'
                                : isChosen
                                ? 'bg-amber-300 border-slate-900 text-slate-950 shadow-xs'
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-300 text-slate-800'
                            }`}
                          >
                            <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {dilemmaChecked && (
                      <div className="pl-7 pt-1">
                        <div className="text-xs bg-slate-100/80 p-2.5 rounded-xl border border-slate-300 text-slate-700">
                          <p>
                            <strong>Medical Rationale:</strong> {q.explanation}
                          </p>
                          <p className="text-emerald-700 font-bold mt-1">
                            Target Collocations: {q.targetCollocationUsed}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls & Check Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeDilemmaIndex === 0}
                  onClick={() => setActiveDilemmaIndex((prev) => Math.max(0, prev - 1))}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  Previous Case
                </button>
                <span className="text-xs font-bold text-slate-600">
                  Case {activeDilemmaIndex + 1} of {config.habitDilemmas.length}
                </span>
                <button
                  type="button"
                  disabled={activeDilemmaIndex === config.habitDilemmas.length - 1}
                  onClick={() => setActiveDilemmaIndex((prev) => Math.min(config.habitDilemmas.length - 1, prev + 1))}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  Next Case
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetExercise2}
                  className="px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" /> Reset Ex 2
                </button>
                <button
                  type="button"
                  onClick={handleCheckExercise2}
                  className="px-5 py-2.5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 border-2 border-slate-900 text-slate-950 font-black text-sm sm:text-base shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="h-4 w-4" /> Check All 5 Cases (15 pts)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Milestone Call-To-Action to Go to "Plan Your Healthy Week" */}
      <div className="bg-linear-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-3xl p-6 sm:p-8 border-2 border-slate-900 text-white shadow-[0_6px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-0.5 text-xs font-black uppercase text-amber-200">
            <Sparkles className="h-3.5 w-3.5" /> Next Creative Project
          </div>
          <h3 className="text-xl sm:text-2xl font-black">Ready for "Plan Your Healthy Week"?</h3>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
            Now apply these vocabulary collocations to design your personal 7-day meal plan and physical activity schedule with images, hydration counters, and achievement badges!
          </p>
        </div>

        <button
          type="button"
          onClick={onNextTab}
          className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 border-2 border-slate-900 text-slate-950 font-black text-sm sm:text-base shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 cursor-pointer shrink-0 flex items-center gap-2"
        >
          Open Weekly Planner <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};
