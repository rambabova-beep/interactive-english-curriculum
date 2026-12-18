import React, { useState } from 'react';
import {
  CurriculumUnit,
  Lesson6CitySkiesConfig,
  Lesson6CitySkiesGap,
} from '../types';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Send,
  Eye,
  Info,
  Compass,
} from 'lucide-react';

interface Lesson6CitySkiesTabProps {
  currentUnit: CurriculumUnit;
  savedAnswers?: Record<string, string>;
  savedChecked?: boolean;
  onSaveAnswers?: (
    answers: Record<string, string>,
    hasChecked: boolean,
    score: number,
    total: number,
    completed: boolean
  ) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab: () => void;
}

export const Lesson6CitySkiesTab: React.FC<Lesson6CitySkiesTabProps> = ({
  currentUnit,
  savedAnswers = {},
  savedChecked = false,
  onSaveAnswers,
  onScoreUpdate,
  onNextTab,
}) => {
  const config: Lesson6CitySkiesConfig | undefined = currentUnit.lesson6CitySkies;

  if (!config) {
    return (
      <div className="bg-white rounded-2xl p-8 border-2 border-slate-900/10 text-center">
        <p className="text-slate-600 font-bold">Lesson 6 City Skies data not loaded.</p>
      </div>
    );
  }

  const [answers, setAnswers] = useState<Record<string, string>>(savedAnswers);
  const [isChecked, setIsChecked] = useState<boolean>(savedChecked);
  const [activeGapId, setActiveGapId] = useState<string>('cs-a');
  const [revealedSolutions, setRevealedSolutions] = useState<boolean>(false);

  const gapsMap = React.useMemo(() => {
    const map: Record<string, Lesson6CitySkiesGap> = {};
    config.gaps.forEach((g) => {
      map[g.id] = g;
    });
    return map;
  }, [config.gaps]);

  // Count which words from the bank are currently placed in answers
  const usedWordCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    (Object.values(answers) as string[]).forEach((word) => {
      if (word) {
        counts[word.toLowerCase()] = (counts[word.toLowerCase()] || 0) + 1;
      }
    });
    return counts;
  }, [answers]);

  // Compute total and current score
  const totalGaps = config.gaps.length;
  const currentScore = React.useMemo(() => {
    let correct = 0;
    config.gaps.forEach((gap) => {
      const studentAns = (answers[gap.id] || '').trim().toLowerCase();
      if (studentAns === gap.targetWord.toLowerCase()) {
        correct++;
      }
    });
    return correct;
  }, [answers, config.gaps]);

  const allFilled = config.gaps.every(
    (gap) => (answers[gap.id] || '').trim().length > 0
  );

  const handleSelectWord = (word: string) => {
    if (!activeGapId) return;
    const newAnswers = {
      ...answers,
      [activeGapId]: word,
    };
    setAnswers(newAnswers);
    setIsChecked(false);

    // Auto-advance to next empty gap
    const currentIndex = config.gaps.findIndex((g) => g.id === activeGapId);
    let nextGap = config.gaps.find(
      (g, idx) => idx > currentIndex && !newAnswers[g.id]
    );
    if (!nextGap) {
      nextGap = config.gaps.find((g) => !newAnswers[g.id]);
    }
    if (nextGap) {
      setActiveGapId(nextGap.id);
    }

    if (onSaveAnswers) {
      onSaveAnswers(newAnswers, false, currentScore, totalGaps, false);
    }
  };

  const handleClearGap = (gapId: string) => {
    const newAnswers = { ...answers };
    delete newAnswers[gapId];
    setAnswers(newAnswers);
    setActiveGapId(gapId);
    setIsChecked(false);
    if (onSaveAnswers) {
      onSaveAnswers(newAnswers, false, currentScore, totalGaps, false);
    }
  };

  const handleCheckAnswers = () => {
    setIsChecked(true);
    const completed = true;
    onScoreUpdate(currentScore, totalGaps, completed);
    if (onSaveAnswers) {
      onSaveAnswers(answers, true, currentScore, totalGaps, completed);
    }
  };

  const handleRevealAll = () => {
    const solved: Record<string, string> = {};
    config.gaps.forEach((g) => {
      solved[g.id] = g.targetWord;
    });
    setAnswers(solved);
    setIsChecked(true);
    setRevealedSolutions(true);
    onScoreUpdate(totalGaps, totalGaps, true);
    if (onSaveAnswers) {
      onSaveAnswers(solved, true, totalGaps, totalGaps, true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setIsChecked(false);
    setRevealedSolutions(false);
    setActiveGapId('cs-a');
    onScoreUpdate(0, totalGaps, false);
    if (onSaveAnswers) {
      onSaveAnswers({}, false, 0, totalGaps, false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Instructions Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 text-white rounded-[24px] p-6 sm:p-8 shadow-[0_8px_0_0_#1e3a8a] border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-sky-400/20 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase mb-3 border border-sky-200/30">
            <Compass className="w-3.5 h-3.5 text-sky-200" />
            {config.subtitle}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            {config.title}
          </h2>
          <p className="text-sky-100 text-sm sm:text-base leading-relaxed font-medium">
            {config.instructions}
          </p>
        </div>

        {/* Progress Badge */}
        <div className="mt-4 sm:mt-0 sm:absolute sm:top-8 sm:right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center">
          <div className="text-xs uppercase tracking-wider text-sky-200 font-bold">
            Accuracy Score
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">
            {currentScore} <span className="text-lg text-sky-200 font-semibold">/ {totalGaps}</span>
          </div>
          {isChecked && currentScore === totalGaps && (
            <span className="inline-block mt-1 bg-emerald-400 text-slate-950 font-black text-[11px] px-2.5 py-0.5 rounded-full">
              Full Marks!
            </span>
          )}
        </div>
      </div>

      {/* Interactive Word Bank */}
      <div className="bg-amber-50/80 border-2 border-slate-900 rounded-[20px] p-5 shadow-[0_5px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="bg-amber-300 text-slate-950 font-black text-xs px-2.5 py-1 rounded-full border border-slate-900 uppercase">
              Word Bank
            </span>
            <span className="text-xs font-bold text-slate-600">
              Select an active gap below, then tap a word to place it:
            </span>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">
            Active Gap: <strong className="text-blue-700 uppercase">({gapsMap[activeGapId]?.letter || 'none'})</strong>
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {config.wordBank.map((word) => {
            const isUsed = (usedWordCounts[word.toLowerCase()] || 0) > 0;
            return (
              <button
                key={word}
                type="button"
                onClick={() => handleSelectWord(word)}
                className={`px-3.5 py-1.5 rounded-xl font-extrabold text-sm border-2 transition-all duration-150 cursor-pointer shadow-[0_3px_0_0_#0f172a] active:translate-y-0.5 ${
                  isUsed
                    ? 'bg-slate-200 text-slate-400 border-slate-400 line-through opacity-70 hover:opacity-100 hover:bg-slate-300'
                    : 'bg-white text-slate-800 border-slate-900 hover:bg-amber-200 hover:-translate-y-0.5'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Text Reading Area */}
      <div className="bg-white border-2 border-slate-900 rounded-[24px] p-6 sm:p-9 shadow-[0_8px_0_0_rgba(15,23,42,0.08)] leading-loose text-base sm:text-lg text-slate-800 font-medium space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b-2 border-slate-100">
          <span className="text-xs font-black uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full border border-sky-300">
            Medellin, Santorini, La Paz & Nizhny Novgorod
          </span>
        </div>

        <p className="leading-relaxed">
          {config.segments.map((seg, idx) => {
            if (seg.type === 'text') {
              return <span key={idx}>{seg.content}</span>;
            }

            const gapId = seg.gapId!;
            const gap = gapsMap[gapId];
            const answer = answers[gapId] || '';
            const isActive = activeGapId === gapId;
            const isCorrect =
              isChecked && answer.trim().toLowerCase() === gap.targetWord.toLowerCase();
            const isWrong =
              isChecked &&
              answer.trim().length > 0 &&
              answer.trim().toLowerCase() !== gap.targetWord.toLowerCase();

            return (
              <span key={gapId} className="inline-block mx-1 my-1">
                <button
                  type="button"
                  onClick={() => {
                    if (answer) {
                      handleClearGap(gapId);
                    } else {
                      setActiveGapId(gapId);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-sm sm:text-base font-extrabold border-2 transition-all cursor-pointer shadow-[0_3px_0_0_#0f172a] ${
                    isActive
                      ? 'ring-4 ring-blue-300 border-blue-700 bg-blue-50 text-blue-900'
                      : isCorrect
                      ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                      : isWrong
                      ? 'bg-rose-100 border-rose-600 text-rose-950'
                      : answer
                      ? 'bg-amber-100 border-slate-900 text-slate-900'
                      : 'bg-slate-100 border-dashed border-slate-500 text-slate-500 hover:bg-sky-50 hover:border-blue-600'
                  }`}
                >
                  <span className="text-xs font-black text-slate-500 uppercase">
                    ({seg.letter})
                  </span>
                  <span>{answer || '______'}</span>
                  {isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {isWrong && (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                </button>
              </span>
            );
          })}
        </p>
      </div>

      {/* Explanations & Translations Accordion (Shown after Checking) */}
      {isChecked && (
        <div className="bg-slate-50 border-2 border-slate-900 rounded-[20px] p-5 shadow-[0_5px_0_0_#0f172a] space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm uppercase">
            <Info className="w-4 h-4 text-blue-600" />
            Grammar Explanations & Macedonian Insights:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            {config.gaps.map((gap) => {
              const studentAnswer = (answers[gap.id] || '').trim().toLowerCase();
              const isMatch = studentAnswer === gap.targetWord.toLowerCase();

              return (
                <div
                  key={gap.id}
                  className={`p-3 rounded-xl border-2 ${
                    isMatch
                      ? 'bg-emerald-50/60 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50/60 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="flex items-center justify-between font-black text-xs mb-1">
                    <span className="uppercase">Gap ({gap.letter}): {gap.targetWord}</span>
                    <span className={isMatch ? 'text-emerald-700' : 'text-rose-700'}>
                      {isMatch ? '✓ Correct' : `✗ You put: "${answers[gap.id] || 'empty'}"`}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium mb-1">
                    {gap.explanation}
                  </p>
                  {gap.mkTranslation && (
                    <p className="text-[11px] text-slate-500 italic">
                      🇲🇰 {gap.mkTranslation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Action Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCheckAnswers}
            disabled={!allFilled && Object.keys(answers).length === 0}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base px-6 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CheckCircle2 className="w-5 h-5" />
            Check Answers ({currentScore}/{totalGaps})
          </button>

          <button
            type="button"
            onClick={handleRevealAll}
            className="flex items-center gap-2 bg-purple-100 hover:bg-purple-200 text-purple-900 font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-purple-700" />
            Show Solutions
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-full border border-slate-300 hover:-translate-y-0.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={onNextTab}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm sm:text-base px-6 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          Next: Chester Dialogue
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
