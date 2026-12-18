import React, { useState } from 'react';
import {
  MessageSquare,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Volume2,
  BookOpen,
  ArrowRight,
  Info,
} from 'lucide-react';
import { Lesson26Config } from '../types';
import { playCorrectChime, playErrorBuzz } from '../utils/halloweenAudio';

interface Lesson26DialoguesTabProps {
  config: Lesson26Config;
  savedAnswers?: Record<string, string>;
  savedChecked?: boolean;
  onSaveState: (answers: Record<string, string>, checked: boolean) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson26DialoguesTab: React.FC<Lesson26DialoguesTabProps> = ({
  config,
  savedAnswers = {},
  savedChecked = false,
  onSaveState,
  onComplete,
  onNextTab,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>(savedAnswers);
  const [checked, setChecked] = useState<boolean>(savedChecked);
  const [activeDialogueIndex, setActiveDialogueIndex] = useState<number>(0);

  const totalGaps = config.dialogues.reduce(
    (acc, d) => acc + d.lines.filter((l) => l.gapId).length,
    0
  );

  const handleSelectOption = (gapId: string, option: string) => {
    if (checked) return;
    const nextAnswers = { ...answers, [gapId]: option };
    setAnswers(nextAnswers);
    onSaveState(nextAnswers, false);
  };

  const handleCheck = () => {
    setChecked(true);
    let correctCount = 0;
    config.dialogues.forEach((d) => {
      d.lines.forEach((l) => {
        if (l.gapId && answers[l.gapId] === l.correctAnswer) {
          correctCount += 1;
        }
      });
    });

    if (correctCount === totalGaps) {
      playCorrectChime();
    } else {
      playErrorBuzz();
    }

    onSaveState(answers, true);
    onComplete(correctCount, totalGaps);
  };

  const handleReset = () => {
    setAnswers({});
    setChecked(false);
    onSaveState({}, false);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  let score = 0;
  config.dialogues.forEach((d) => {
    d.lines.forEach((l) => {
      if (l.gapId && answers[l.gapId] === l.correctAnswer) {
        score += 1;
      }
    });
  });

  const filledCount = Object.keys(answers).length;
  const currentDialogue = config.dialogues[activeDialogueIndex];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Top Header Card */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-teal-500 text-slate-950 font-black text-2xl flex items-center justify-center shadow-[0_3px_0_0_#0f766e]">
              💬
            </span>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                Главна активност 2 • Activity 2
              </span>
              <h1 className="text-2xl font-black text-slate-900 mt-0.5">
                Контекстуални дијалози и граматичка форма
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="bg-slate-100 border-2 border-slate-900 px-3.5 py-1.5 rounded-2xl text-center">
              <span className="block text-[10px] font-black uppercase text-slate-500">
                Answered
              </span>
              <span className="text-base font-black text-slate-900">
                {filledCount} / {totalGaps}
              </span>
            </div>

            {checked && (
              <div
                className={`px-3.5 py-1.5 rounded-2xl border-2 font-black text-sm flex items-center gap-1 shadow-[0_3px_0_0_#0f172a] ${
                  score === totalGaps
                    ? 'bg-emerald-400 text-slate-950 border-slate-900'
                    : 'bg-amber-300 text-slate-950 border-slate-900'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Score: {score} / {totalGaps}
              </div>
            )}
          </div>
        </div>

        <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-3xl">
          Прочитајте ги автентичните дијалози од <strong>Gateway to the World B1+ (стр. 87 & 106)</strong>. 
          Пополнете го секој празен простор со точниот фразален глагол во соодветна граматичка форма.
        </p>

        {/* Dialogue Navigation Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-slate-200">
          {config.dialogues.map((d, idx) => {
            const isActive = idx === activeDialogueIndex;
            const dGaps = d.lines.filter((l) => l.gapId);
            const dFilled = dGaps.filter((l) => l.gapId && answers[l.gapId]).length;
            const dCorrect = dGaps.filter(
              (l) => l.gapId && answers[l.gapId] === l.correctAnswer
            ).length;

            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDialogueIndex(idx)}
                className={`px-3.5 py-2 rounded-2xl font-black text-xs border-2 transition-all cursor-pointer flex items-center gap-2 select-none shadow-[0_3px_0_0_#0f172a] active:translate-y-0.5 ${
                  isActive
                    ? 'bg-teal-500 text-slate-950 border-slate-900 -translate-y-0.5'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-900'
                }`}
              >
                <span>Part {idx + 1}</span>
                <span className="text-[10px] bg-slate-900/10 px-1.5 py-0.5 rounded-full">
                  {checked ? `${dCorrect}/${dGaps.length}` : `${dFilled}/${dGaps.length}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Dialogue Interactive Panel */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-teal-100 text-teal-900 text-xs font-black uppercase tracking-wider mb-1">
              {currentDialogue.theme} • {currentDialogue.bookReference}
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {currentDialogue.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 italic mt-0.5">
              Context: {currentDialogue.context}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const fullDialogueText = currentDialogue.lines
                .map(
                  (l) =>
                    `${l.speaker}: ${l.textBefore} ${l.correctAnswer || ''} ${l.textAfter || ''}`
                )
                .join('. ');
              speakText(fullDialogueText);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-900/20 cursor-pointer self-start sm:self-auto"
            title="Listen to full dialogue"
          >
            <Volume2 className="w-4 h-4 text-teal-700" />
            <span>Listen to Dialogue</span>
          </button>
        </div>

        {/* Dialogue Lines Chat Flow */}
        <div className="space-y-4">
          {currentDialogue.lines.map((line, lIdx) => {
            const hasGap = Boolean(line.gapId);
            const userChoice = line.gapId ? answers[line.gapId] : undefined;
            const isCorrect = userChoice === line.correctAnswer;

            return (
              <div
                key={lIdx}
                className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 hover:border-slate-300 transition-colors"
              >
                {/* Speaker Avatar Badge */}
                <div
                  className={`w-10 h-10 rounded-2xl text-white font-black text-sm flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] ${line.avatarBg}`}
                >
                  {line.speaker.slice(0, 2).toUpperCase()}
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                      {line.speaker}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          `${line.textBefore} ${userChoice || line.correctAnswer || ''} ${
                            line.textAfter || ''
                          }`
                        )
                      }
                      className="text-slate-400 hover:text-teal-700 p-1 cursor-pointer"
                      title="Listen to line"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Line Content with Interactive Gap */}
                  <div className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                    <span>{line.textBefore} </span>

                    {hasGap && line.gapId && (
                      <span className="inline-block mx-1">
                        {checked ? (
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-xl font-bold text-xs sm:text-sm border-2 ${
                              isCorrect
                                ? 'bg-emerald-100 text-emerald-950 border-emerald-500'
                                : 'bg-rose-100 text-rose-950 border-rose-500'
                            }`}
                          >
                            <span>{userChoice || '(empty)'}</span>
                            {isCorrect ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 inline" />
                            ) : (
                              <span className="text-[11px] font-black text-rose-700">
                                (Correct: <strong>{line.correctAnswer}</strong>)
                              </span>
                            )}
                          </span>
                        ) : (
                          <span className="inline-flex flex-wrap gap-1 align-middle">
                            {line.options?.map((opt) => {
                              const isSelected = userChoice === opt;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => handleSelectOption(line.gapId!, opt)}
                                  className={`px-2.5 py-1 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                                    isSelected
                                      ? 'bg-teal-500 text-slate-950 border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                                      : 'bg-white hover:bg-teal-50 text-slate-700 border-slate-300'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </span>
                        )}
                      </span>
                    )}

                    <span>{line.textAfter}</span>
                  </div>

                  {/* Explanations & Macedonian Hint in Checked Mode */}
                  {checked && line.gapId && (
                    <div className="mt-2 p-3 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
                      <div className="font-bold text-slate-700 flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                        <span>{line.explanation}</span>
                      </div>
                      {line.mkTranslation && (
                        <div className="text-slate-500">
                          🇲🇰 Македонски контекст: <strong className="text-teal-900">{line.mkTranslation}</strong>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Dialogue Stepper */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <button
            type="button"
            disabled={activeDialogueIndex === 0}
            onClick={() => setActiveDialogueIndex((prev) => Math.max(0, prev - 1))}
            className="px-4 py-2 rounded-xl text-xs font-black border-2 border-slate-900 bg-slate-100 hover:bg-slate-200 text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors shadow-[0_2px_0_0_#0f172a]"
          >
            ← Previous Dialogue
          </button>

          <span className="text-xs font-bold text-slate-500">
            Dialogue {activeDialogueIndex + 1} of {config.dialogues.length}
          </span>

          <button
            type="button"
            disabled={activeDialogueIndex === config.dialogues.length - 1}
            onClick={() =>
              setActiveDialogueIndex((prev) => Math.min(config.dialogues.length - 1, prev + 1))
            }
            className="px-4 py-2 rounded-xl text-xs font-black border-2 border-slate-900 bg-slate-100 hover:bg-slate-200 text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors shadow-[0_2px_0_0_#0f172a]"
          >
            Next Dialogue →
          </button>
        </div>
      </div>

      {/* Control Buttons & Score Section */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-0.5"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Answers
          </button>
          {checked && (
            <span className="text-xs font-bold text-slate-600">
              Total Score: <strong className="text-slate-900">{score}</strong> / {totalGaps}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!checked ? (
            <button
              type="button"
              onClick={handleCheck}
              disabled={filledCount === 0}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] transition-all cursor-pointer ${
                filledCount > 0
                  ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 active:translate-y-0.5'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-70'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              Check All Dialogues ({filledCount}/{totalGaps})
            </button>
          ) : (
            <button
              type="button"
              onClick={onNextTab}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] transition-all cursor-pointer active:translate-y-0.5"
            >
              <span>Next: Pair Speaking Simulation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
