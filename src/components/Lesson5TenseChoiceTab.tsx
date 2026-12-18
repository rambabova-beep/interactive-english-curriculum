import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Check, Sparkles, BookOpen, AlertCircle } from 'lucide-react';
import { CurriculumUnit, Lesson5TenseChoiceItem } from '../types';

interface Lesson5TenseChoiceTabProps {
  currentUnit: CurriculumUnit;
  savedAnswers?: Record<string, number>;
  onSaveAnswers?: (answers: Record<string, number>, score: number, total: number, completed: boolean) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab: () => void;
}

export const Lesson5TenseChoiceTab: React.FC<Lesson5TenseChoiceTabProps> = ({
  currentUnit,
  savedAnswers = {},
  onSaveAnswers,
  onScoreUpdate,
  onNextTab,
}) => {
  const items: Lesson5TenseChoiceItem[] = currentUnit.lesson5TenseChoices || [];
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>(savedAnswers);
  const [isChecked, setIsChecked] = useState(false);

  const calculateScore = (currentAnswers: Record<string, number>) => {
    let score = 0;
    items.forEach((item) => {
      if (currentAnswers[item.id] === item.correctIndex) {
        score++;
      }
    });
    return score;
  };

  const currentScore = calculateScore(selectedOptions);

  useEffect(() => {
    if (Object.keys(savedAnswers).length > 0) {
      const score = calculateScore(savedAnswers);
      const isDone = score === items.length;
      onScoreUpdate(score, items.length, isDone);
    }
  }, []);

  const handleSelectOption = (itemId: string, optIndex: number) => {
    const updated = { ...selectedOptions, [itemId]: optIndex };
    setSelectedOptions(updated);
    const score = calculateScore(updated);
    const completed = isChecked && score === items.length;
    onScoreUpdate(score, items.length, completed);
    onSaveAnswers?.(updated, score, items.length, completed);
  };

  const handleCheckAll = () => {
    setIsChecked(true);
    const score = calculateScore(selectedOptions);
    const completed = score === items.length;
    onScoreUpdate(score, items.length, completed);
    onSaveAnswers?.(selectedOptions, score, items.length, completed);
  };

  const handleReset = () => {
    setSelectedOptions({});
    setIsChecked(false);
    onScoreUpdate(0, items.length, false);
    onSaveAnswers?.({}, 0, items.length, false);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Exercise Banner */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-purple-300 text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
                Exercise 3 &bull; Grammar Reasoning
              </span>
              <span className="text-xs font-bold text-slate-500">Gateway B1+ p. 38, Ex. 2</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
              Tense Choice &amp; Reasoning Challenge
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Choose between <strong className="text-slate-900">Present Perfect Simple</strong> (result, quantity, stative)
              and <strong className="text-slate-900">Present Perfect Continuous</strong> (duration, process, visible proof).
            </p>
          </div>

          <div className="bg-purple-50 border-2 border-slate-900 rounded-2xl p-4 text-center min-w-[140px] shadow-[0_4px_0_0_#0f172a]">
            <p className="text-[11px] font-black uppercase text-slate-700 tracking-wider">Exercise Score</p>
            <p className="text-2xl sm:text-3xl font-black text-purple-900">
              {currentScore} / {items.length}
            </p>
            <p className="text-[10px] font-bold text-slate-500 mt-0.5">
              {Math.round((currentScore / (items.length || 1)) * 100)}% Accuracy
            </p>
          </div>
        </div>
      </div>

      {/* Rules Legend Pill Bar */}
      <div className="bg-slate-100/90 border-2 border-slate-900 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-700">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-700" />
          <span>Key Rules to remember:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-300 text-slate-900">
            📌 <strong>Result / Quantity:</strong> Simple
          </span>
          <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-300 text-slate-900">
            ⏳ <strong>Duration (&lsquo;all day&rsquo;):</strong> Continuous
          </span>
          <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-300 text-slate-900">
            🔍 <strong>Visible Evidence:</strong> Continuous
          </span>
          <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-300 text-slate-900">
            🚫 <strong>Stative verbs (know, like):</strong> Simple
          </span>
        </div>
      </div>

      {/* Question Items */}
      <div className="space-y-4">
        {items.map((item, idx) => {
          const selected = selectedOptions[item.id];
          const isCorrect = selected === item.correctIndex;

          return (
            <div
              key={item.id}
              className={`p-5 rounded-2xl border-2 transition-all space-y-3 bg-white ${
                isChecked
                  ? isCorrect
                    ? 'border-emerald-500 bg-emerald-50/40'
                    : 'border-rose-500 bg-rose-50/40'
                  : selected !== undefined
                  ? 'border-slate-900 shadow-[0_3px_0_0_#0f172a]'
                  : 'border-slate-200'
              }`}
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {item.sentencePrefix}{' '}
                      <span className="font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-200">
                        ({item.verbBase})
                      </span>{' '}
                      {item.sentenceSuffix}
                    </p>
                    {item.mkTranslation && (
                      <p className="text-xs text-slate-500 italic mt-0.5 font-medium">
                        {item.mkTranslation}
                      </p>
                    )}
                  </div>
                </div>

                <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-300 shrink-0">
                  {item.reasonBadge}
                </span>
              </div>

              {/* Two Option Buttons: [Option 0, Option 1] */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {item.options.map((optionText, optIdx) => {
                  const isThisSelected = selected === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(item.id, optIdx)}
                      className={`p-3 rounded-xl font-bold text-sm text-left border-2 transition-all cursor-pointer flex items-center justify-between ${
                        isThisSelected
                          ? 'bg-blue-600 text-white border-slate-900 shadow-[0_3px_0_0_#0f172a]'
                          : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300'
                      }`}
                    >
                      <span>{optionText}</span>
                      {isThisSelected && <Check className="w-4 h-4 ml-2 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Feedback and Reasoning Explanation */}
              {isChecked && (
                <div className="mt-2 pt-2 border-t border-slate-200/80 text-xs">
                  <div className="flex items-start gap-1.5">
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className={isCorrect ? 'text-emerald-900 font-bold' : 'text-rose-900 font-bold'}>
                        {isCorrect
                          ? 'Correct reasoning!'
                          : `Incorrect. Correct form: "${item.options[item.correctIndex]}"`}
                      </p>
                      <p className="text-slate-700 mt-0.5 font-medium">{item.explanation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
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
          <span>Next: Quick-Fire Dialogue Challenge</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
