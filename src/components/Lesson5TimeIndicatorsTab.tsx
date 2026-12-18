import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, HelpCircle, Sparkles, Clock, Calendar, Check, Award } from 'lucide-react';
import { CurriculumUnit, ForSinceItem, TimeMarkerGapItem } from '../types';

interface Lesson5TimeIndicatorsTabProps {
  currentUnit: CurriculumUnit;
  savedForSince?: Record<string, 'for' | 'since'>;
  savedGaps?: Record<string, string>;
  onSaveProgress?: (
    forSinceAnswers: Record<string, 'for' | 'since'>,
    gapAnswers: Record<string, string>,
    score: number,
    total: number,
    completed: boolean
  ) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab: () => void;
}

export const Lesson5TimeIndicatorsTab: React.FC<Lesson5TimeIndicatorsTabProps> = ({
  currentUnit,
  savedForSince = {},
  savedGaps = {},
  onSaveProgress,
  onScoreUpdate,
  onNextTab,
}) => {
  const config = currentUnit.lesson5TimeIndicators;
  const forSinceItems: ForSinceItem[] = config?.forSinceItems || [];
  const gapItems: TimeMarkerGapItem[] = config?.gapItems || [];

  const [forSinceSelections, setForSinceSelections] = useState<Record<string, 'for' | 'since'>>(savedForSince);
  const [gapSelections, setGapSelections] = useState<Record<string, string>>(savedGaps);
  const [isChecked, setIsChecked] = useState(false);

  const totalPoints = forSinceItems.length + gapItems.length;

  const calculateScore = (
    currentForSince: Record<string, 'for' | 'since'>,
    currentGaps: Record<string, string>
  ) => {
    let score = 0;
    forSinceItems.forEach((item) => {
      if (currentForSince[item.id] === item.category) {
        score++;
      }
    });
    gapItems.forEach((item) => {
      if (currentGaps[item.id] === item.targetMarker) {
        score++;
      }
    });
    return score;
  };

  const currentScore = calculateScore(forSinceSelections, gapSelections);

  // Sync initial score if restored
  useEffect(() => {
    if (Object.keys(savedForSince).length > 0 || Object.keys(savedGaps).length > 0) {
      const score = calculateScore(savedForSince, savedGaps);
      const isDone = score === totalPoints;
      onScoreUpdate(score, totalPoints, isDone);
    }
  }, []);

  const handleSelectForSince = (itemId: string, choice: 'for' | 'since') => {
    const updated = { ...forSinceSelections, [itemId]: choice };
    setForSinceSelections(updated);
    const score = calculateScore(updated, gapSelections);
    const completed = isChecked && score === totalPoints;
    onScoreUpdate(score, totalPoints, completed);
    onSaveProgress?.(updated, gapSelections, score, totalPoints, completed);
  };

  const handleSelectGap = (gapId: string, marker: string) => {
    const updated = { ...gapSelections, [gapId]: marker };
    setGapSelections(updated);
    const score = calculateScore(forSinceSelections, updated);
    const completed = isChecked && score === totalPoints;
    onScoreUpdate(score, totalPoints, completed);
    onSaveProgress?.(forSinceSelections, updated, score, totalPoints, completed);
  };

  const handleCheckAll = () => {
    setIsChecked(true);
    const score = calculateScore(forSinceSelections, gapSelections);
    const completed = score === totalPoints;
    onScoreUpdate(score, totalPoints, completed);
    onSaveProgress?.(forSinceSelections, gapSelections, score, totalPoints, completed);
  };

  const handleReset = () => {
    setForSinceSelections({});
    setGapSelections({});
    setIsChecked(false);
    onScoreUpdate(0, totalPoints, false);
    onSaveProgress?.({}, {}, 0, totalPoints, false);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-300 text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
                Exercise 2 &bull; Grammar in Action
              </span>
              <span className="text-xs font-bold text-slate-500">Gateway B1+ p. 42</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
              Time Expressions &amp; Indicators Mastery
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Classify periods versus starting points (<code className="font-bold text-blue-700">FOR</code> vs{' '}
              <code className="font-bold text-amber-700">SINCE</code>) and select the correct time markers.
            </p>
          </div>

          <div className="bg-sky-50 border-2 border-slate-900 rounded-2xl p-4 text-center min-w-[140px] shadow-[0_4px_0_0_#0f172a]">
            <p className="text-[11px] font-black uppercase text-slate-700 tracking-wider">Exercise Score</p>
            <p className="text-2xl sm:text-3xl font-black text-blue-900">
              {currentScore} / {totalPoints}
            </p>
            <p className="text-[10px] font-bold text-slate-500 mt-0.5">
              {Math.round((currentScore / (totalPoints || 1)) * 100)}% Accuracy
            </p>
          </div>
        </div>
      </div>

      {/* PART A: FOR vs SINCE CLASSIFIER */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-7 space-y-6">
        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              Part A: Categorize &ldquo;FOR&rdquo; vs &ldquo;SINCE&rdquo;
            </h3>
          </div>
          <span className="text-xs font-black bg-blue-100 text-blue-900 px-3 py-1 rounded-full border border-blue-300">
            {forSinceItems.length} phrases
          </span>
        </div>

        {/* Quick Rule Pill Reminder */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="bg-blue-50 border-2 border-blue-400 p-3 rounded-xl">
            <span className="font-black text-blue-900 uppercase text-[11px] block mb-0.5">
              FOR + Period / Duration:
            </span>
            <span className="text-slate-700 font-semibold">
              for three hours, for two years, for a long time, for five days.
            </span>
          </div>
          <div className="bg-amber-50 border-2 border-amber-400 p-3 rounded-xl">
            <span className="font-black text-amber-900 uppercase text-[11px] block mb-0.5">
              SINCE + Starting Point:
            </span>
            <span className="text-slate-700 font-semibold">
              since 9:00 AM, since yesterday, since 2021, since last summer.
            </span>
          </div>
        </div>

        {/* Phrases Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          {forSinceItems.map((item) => {
            const selected = forSinceSelections[item.id];
            const isItemCorrect = selected === item.category;

            return (
              <div
                key={item.id}
                className={`p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between gap-2.5 ${
                  isChecked
                    ? isItemCorrect
                      ? 'bg-emerald-50/70 border-emerald-500'
                      : 'bg-rose-50/70 border-rose-500'
                    : selected
                    ? 'bg-slate-50 border-slate-900'
                    : 'bg-white border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-slate-900 tracking-tight">
                    ... {item.phrase}
                  </span>
                  {item.mkTranslation && (
                    <span className="text-[11px] font-bold text-slate-500 italic">
                      {item.mkTranslation}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectForSince(item.id, 'for')}
                    className={`flex-1 py-1.5 px-3 rounded-xl font-black text-xs uppercase tracking-wider border-2 transition-all cursor-pointer ${
                      selected === 'for'
                        ? 'bg-blue-600 text-white border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                        : 'bg-white hover:bg-blue-50 text-blue-900 border-slate-300'
                    }`}
                  >
                    FOR
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectForSince(item.id, 'since')}
                    className={`flex-1 py-1.5 px-3 rounded-xl font-black text-xs uppercase tracking-wider border-2 transition-all cursor-pointer ${
                      selected === 'since'
                        ? 'bg-amber-400 text-slate-950 border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                        : 'bg-white hover:bg-amber-50 text-amber-900 border-slate-300'
                    }`}
                  >
                    SINCE
                  </button>
                </div>

                {isChecked && (
                  <p
                    className={`text-xs font-semibold ${
                      isItemCorrect ? 'text-emerald-800' : 'text-rose-800'
                    }`}
                  >
                    {isItemCorrect ? '✓ Correct! ' : '✗ Incorrect: '}
                    {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* PART B: TIME MARKERS GAP-FILL */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-7 space-y-6">
        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              Part B: Select the Correct Time Marker
            </h3>
          </div>
          <span className="text-xs font-black bg-purple-100 text-purple-900 px-3 py-1 rounded-full border border-purple-300">
            {gapItems.length} sentences
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 font-medium">
          Choose the best marker (<code className="font-bold text-slate-900">just</code>,{' '}
          <code className="font-bold text-slate-900">already</code>,{' '}
          <code className="font-bold text-slate-900">yet</code>,{' '}
          <code className="font-bold text-slate-900">ever</code>,{' '}
          <code className="font-bold text-slate-900">never</code>,{' '}
          <code className="font-bold text-slate-900">since</code>,{' '}
          <code className="font-bold text-slate-900">for</code>) to complete each context.
        </p>

        <div className="space-y-4">
          {gapItems.map((item, idx) => {
            const selected = gapSelections[item.id];
            const isCorrect = selected === item.targetMarker;

            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border-2 transition-all space-y-2.5 ${
                  isChecked
                    ? isCorrect
                      ? 'bg-emerald-50/60 border-emerald-500'
                      : 'bg-rose-50/60 border-rose-500'
                    : selected
                    ? 'bg-slate-50 border-slate-900'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                    {item.sentenceBefore}{' '}
                    <span className="inline-block px-2.5 py-0.5 rounded-lg border-2 border-dashed border-slate-400 bg-white text-blue-700 font-black min-w-[70px] text-center">
                      {selected || '_______'}
                    </span>{' '}
                    {item.sentenceAfter}
                  </p>
                </div>

                {/* Options Chips */}
                <div className="flex flex-wrap items-center gap-2 pl-8">
                  {item.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectGap(item.id, opt)}
                      className={`px-3 py-1 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                        selected === opt
                          ? 'bg-blue-600 text-white border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                          : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {isChecked && (
                  <div className="pl-8 pt-1 text-xs font-semibold text-slate-700">
                    <p className={isCorrect ? 'text-emerald-800 font-bold' : 'text-rose-800 font-bold'}>
                      {isCorrect ? '✓ Correct!' : `✗ Incorrect (Correct: "${item.targetMarker}")`}
                    </p>
                    <p className="text-slate-600 mt-0.5">{item.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCheckAll}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-98 text-white font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Check Answers</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onNextTab}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 active:scale-98 text-slate-950 font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer transition-all"
        >
          <span>Next: Tense Choice Challenge</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
