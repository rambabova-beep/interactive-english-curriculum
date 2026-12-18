import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle2, XCircle, ArrowRight, RotateCcw, Check, Sparkles, MessageSquare, Zap, Award } from 'lucide-react';
import { CurriculumUnit, Lesson5QuickFireItem } from '../types';

interface Lesson5QuickFireTabProps {
  currentUnit: CurriculumUnit;
  savedAnswers?: Record<string, number>;
  onSaveAnswers?: (answers: Record<string, number>, score: number, total: number, completed: boolean) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab: () => void;
}

export const Lesson5QuickFireTab: React.FC<Lesson5QuickFireTabProps> = ({
  currentUnit,
  savedAnswers = {},
  onSaveAnswers,
  onScoreUpdate,
  onNextTab,
}) => {
  const items: Lesson5QuickFireItem[] = currentUnit.lesson5QuickFire || [];
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(savedAnswers);
  const [isChecked, setIsChecked] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const calculateScore = (currentAnswers: Record<string, number>) => {
    let score = 0;
    items.forEach((item) => {
      if (currentAnswers[item.id] === item.correctIndex) {
        score++;
      }
    });
    return score;
  };

  const currentScore = calculateScore(selectedAnswers);

  useEffect(() => {
    if (Object.keys(savedAnswers).length > 0) {
      const score = calculateScore(savedAnswers);
      const isDone = score === items.length;
      onScoreUpdate(score, items.length, isDone);
    }
  }, []);

  const handleSelectOption = (itemId: string, optIdx: number) => {
    const updated = { ...selectedAnswers, [itemId]: optIdx };
    setSelectedAnswers(updated);
    const score = calculateScore(updated);
    const completed = isChecked && score === items.length;
    onScoreUpdate(score, items.length, completed);
    onSaveAnswers?.(updated, score, items.length, completed);
  };

  const handleCheckAll = () => {
    setIsChecked(true);
    const score = calculateScore(selectedAnswers);
    const completed = score === items.length;
    onScoreUpdate(score, items.length, completed);
    onSaveAnswers?.(selectedAnswers, score, items.length, completed);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsChecked(false);
    onScoreUpdate(0, items.length, false);
    onSaveAnswers?.({}, 0, items.length, false);
  };

  const speakText = (text: string, id: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.9;
    setPlayingId(id);
    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Exercise Banner */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-300 text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
                Exercise 4 &bull; Spoken Accuracy
              </span>
              <span className="text-xs font-bold text-slate-500">Gateway B1+ Speaking Reflexes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
              Quick-Fire Dialogue Challenge
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Listen to the question or observation, then choose the most accurate natural spoken reflex.
            </p>
          </div>

          <div className="bg-rose-50 border-2 border-slate-900 rounded-2xl p-4 text-center min-w-[140px] shadow-[0_4px_0_0_#0f172a]">
            <p className="text-[11px] font-black uppercase text-slate-700 tracking-wider">Exercise Score</p>
            <p className="text-2xl sm:text-3xl font-black text-rose-900">
              {currentScore} / {items.length}
            </p>
            <p className="text-[10px] font-bold text-slate-500 mt-0.5">
              {Math.round((currentScore / (items.length || 1)) * 100)}% Accuracy
            </p>
          </div>
        </div>
      </div>

      {/* Checklist Reminder */}
      <div className="bg-emerald-50 border-2 border-slate-900 rounded-2xl p-4 flex items-center gap-3">
        <Zap className="w-5 h-5 text-emerald-600 shrink-0" />
        <p className="text-xs sm:text-sm font-bold text-emerald-950">
          Accuracy Checklist: When there is present visible evidence (dirty hands, wet hair, panting), use{' '}
          <code className="bg-emerald-200/80 px-1.5 py-0.5 rounded text-emerald-900 font-mono">
            have/has been + -ing
          </code>
          . When an action is finished with a result or count, use{' '}
          <code className="bg-emerald-200/80 px-1.5 py-0.5 rounded text-emerald-900 font-mono">
            have/has + past participle
          </code>
          .
        </p>
      </div>

      {/* Dialogue Cards */}
      <div className="space-y-4">
        {items.map((item, idx) => {
          const selected = selectedAnswers[item.id];
          const isCorrect = selected === item.correctIndex;

          return (
            <div
              key={item.id}
              className={`p-5 rounded-2xl border-2 transition-all space-y-4 bg-white ${
                isChecked
                  ? isCorrect
                    ? 'border-emerald-500 bg-emerald-50/40'
                    : 'border-rose-500 bg-rose-50/40'
                  : selected !== undefined
                  ? 'border-slate-900 shadow-[0_3px_0_0_#0f172a]'
                  : 'border-slate-200'
              }`}
            >
              {/* Situation & Prompt */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">
                      {item.situation}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                      &ldquo;{item.question}&rdquo;
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => speakText(item.question, item.id)}
                  title="Listen to question"
                  className={`self-start sm:self-center flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-800 border-2 border-slate-900 px-3 py-1.5 rounded-full text-xs font-black shadow-[0_2px_0_0_#0f172a] cursor-pointer transition-all ${
                    playingId === item.id ? 'ring-2 ring-blue-600 scale-105' : ''
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Listen</span>
                </button>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 gap-2.5">
                {item.options.map((optText, optIdx) => {
                  const isThisSelected = selected === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(item.id, optIdx)}
                      className={`p-3.5 rounded-xl font-bold text-sm text-left border-2 transition-all cursor-pointer flex items-center justify-between ${
                        isThisSelected
                          ? 'bg-blue-600 text-white border-slate-900 shadow-[0_3px_0_0_#0f172a]'
                          : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-slate-200/80 text-slate-900 text-xs font-black flex items-center justify-center">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{optText}</span>
                      </div>
                      {isThisSelected && <Check className="w-4 h-4 shrink-0 ml-2" />}
                    </button>
                  );
                })}
              </div>

              {/* Feedback and Grammar Notes */}
              {isChecked && (
                <div className="pt-2 border-t border-slate-200 text-xs space-y-1">
                  <div className="flex items-start gap-1.5">
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className={isCorrect ? 'text-emerald-900 font-bold' : 'text-rose-900 font-bold'}>
                        {isCorrect
                          ? 'Excellent choice!'
                          : `Incorrect. Correct answer: "${item.options[item.correctIndex]}"`}
                      </p>
                      <p className="text-slate-700 mt-0.5 font-medium">{item.explanation}</p>
                      <p className="text-blue-900 font-semibold mt-1">
                        💡 {item.evidenceOrResultNote}
                      </p>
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
          <span>Next: Performance &amp; Submission</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
