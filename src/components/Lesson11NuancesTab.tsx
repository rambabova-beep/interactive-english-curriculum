import React, { useState } from 'react';
import { CheckSquare, Sparkles, CheckCircle2, XCircle, RotateCcw, Volume2, ArrowRight, Award, MessageSquareQuote, AlertTriangle, BookOpen, HelpCircle } from 'lucide-react';
import { Lesson11NuancesConfig } from '../types';

interface Lesson11NuancesTabProps {
  config: Lesson11NuancesConfig;
  savedDilemmaAnswers?: Record<string, string>;
  savedDilemmaChecked?: boolean;
  savedDialogueAnswers?: Record<string, string>;
  savedDialogueChecked?: boolean;
  onSaveState?: (
    dilemmaAnswers: Record<string, string>,
    dilemmaChecked: boolean,
    dialogueAnswers: Record<string, string>,
    dialogueChecked: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson11NuancesTab: React.FC<Lesson11NuancesTabProps> = ({
  config,
  savedDilemmaAnswers = {},
  savedDilemmaChecked = false,
  savedDialogueAnswers = {},
  savedDialogueChecked = false,
  onSaveState,
  onComplete,
  onNextTab,
}) => {
  // Part 1: Dilemmas State
  const [dilemmaSelections, setDilemmaSelections] = useState<Record<string, string>>(savedDilemmaAnswers);
  const [isDilemmaChecked, setIsDilemmaChecked] = useState(savedDilemmaChecked);

  // Part 2: Dialogues State
  const [dialogueSelections, setDialogueSelections] = useState<Record<string, string>>(savedDialogueAnswers);
  const [isDialogueChecked, setIsDialogueChecked] = useState(savedDialogueChecked);

  // Active section view
  const [activeSection, setActiveSection] = useState<'dilemmas' | 'dialogues'>('dilemmas');
  const [showMkHints, setShowMkHints] = useState(true);

  // Audio helper
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.93;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Dilemmas score
  const calculateDilemmaScore = () => {
    let correct = 0;
    config.dilemmas.forEach((dil) => {
      const chosenOptId = dilemmaSelections[dil.id];
      const opt = dil.options.find((o) => o.id === chosenOptId);
      if (opt?.isCorrect) {
        correct++;
      }
    });
    return correct;
  };

  // Dialogues score
  const calculateDialogueScore = () => {
    let correct = 0;
    config.dialogues.forEach((dial) => {
      dial.dialogueLines.forEach((line) => {
        if (dialogueSelections[line.gapKey] === line.correctAnswer) {
          correct++;
        }
      });
    });
    return correct;
  };

  const dilemmaScore = calculateDilemmaScore();
  const dialogueScore = calculateDialogueScore();
  const totalScore = dilemmaScore + dialogueScore;
  const totalDialogueGaps = config.dialogues.reduce((acc, d) => acc + d.dialogueLines.length, 0);
  const grandTotal = config.dilemmas.length + totalDialogueGaps; // 6 + 8 = 14

  const handleSelectDilemma = (dilemmaId: string, optionId: string) => {
    const updated = { ...dilemmaSelections, [dilemmaId]: optionId };
    setDilemmaSelections(updated);
    setIsDilemmaChecked(false);
    onSaveState?.(updated, false, dialogueSelections, isDialogueChecked);
  };

  const handleSelectDialogue = (gapKey: string, choice: string) => {
    const updated = { ...dialogueSelections, [gapKey]: choice };
    setDialogueSelections(updated);
    setIsDialogueChecked(false);
    onSaveState?.(dilemmaSelections, isDilemmaChecked, updated, false);
  };

  const handleCheckAll = () => {
    setIsDilemmaChecked(true);
    setIsDialogueChecked(true);
    onSaveState?.(dilemmaSelections, true, dialogueSelections, true);
    onComplete(totalScore, grandTotal);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-800 via-indigo-800 to-blue-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-purple-100 text-xs font-black uppercase tracking-wider border border-white/30">
              <CheckSquare className="w-3.5 h-3.5 text-amber-300" />
              Lesson 11 • Practical Nuances & Context
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              {config.title}
            </h1>
            <p className="text-purple-100 text-sm sm:text-base leading-relaxed font-medium">
              {config.instructions}
            </p>
          </div>

          {/* Quick Score Badge */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[140px] shrink-0 self-start md:self-auto">
            <div className="text-xs uppercase tracking-wider text-purple-200 font-bold mb-1">
              Nuances Score
            </div>
            <div className="text-3xl font-black text-amber-300">
              {isDilemmaChecked || isDialogueChecked ? totalScore : 0}
              <span className="text-lg text-white/80 font-semibold">/{grandTotal}</span>
            </div>
            <div className="text-[11px] text-purple-100 font-medium mt-1">
              {isDilemmaChecked && isDialogueChecked ? 'Evaluated' : 'Unchecked'}
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/20">
          <button
            onClick={() => setActiveSection('dilemmas')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
              activeSection === 'dilemmas'
                ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[0_3px_0_0_#0f172a]'
                : 'bg-white/15 text-white border-transparent hover:bg-white/25'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            1. Modifier Dilemmas ({Object.keys(dilemmaSelections).length}/{config.dilemmas.length})
          </button>

          <button
            onClick={() => setActiveSection('dialogues')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
              activeSection === 'dialogues'
                ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[0_3px_0_0_#0f172a]'
                : 'bg-white/15 text-white border-transparent hover:bg-white/25'
            }`}
          >
            <MessageSquareQuote className="w-4 h-4" />
            2. Gateway Context Dialogues ({Object.keys(dialogueSelections).length}/{totalDialogueGaps})
          </button>

          <div className="ml-auto">
            <button
              onClick={() => setShowMkHints(!showMkHints)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-purple-100 flex items-center gap-1.5 transition-colors border border-white/20"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {showMkHints ? 'Hide MK Tips' : 'Show MK Tips'}
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: DILEMMAS */}
      {activeSection === 'dilemmas' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {config.dilemmas.map((dilemma, idx) => {
              const selectedOptId = dilemmaSelections[dilemma.id];
              const selectedOpt = dilemma.options.find((o) => o.id === selectedOptId);
              const isCorrect = isDilemmaChecked && selectedOpt?.isCorrect;
              const isWrong = isDilemmaChecked && selectedOpt && !selectedOpt.isCorrect;

              return (
                <div
                  key={dilemma.id}
                  className={`bg-white rounded-3xl p-6 border-3 shadow-sm transition-all flex flex-col justify-between ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50/20'
                      : isWrong
                      ? 'border-rose-500 bg-rose-50/20'
                      : 'border-slate-900'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-900 text-xs font-black uppercase tracking-wider border border-purple-200">
                        Dilemma #{idx + 1} • {dilemma.grammaticalFocus}
                      </span>
                      {isDilemmaChecked && (
                        <span className={`text-xs font-black flex items-center gap-1 ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                          {isCorrect ? '1 / 1 pt' : '0 / 1 pt'}
                        </span>
                      )}
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                      <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed">
                        {dilemma.context}
                      </p>
                    </div>

                    <h3 className="text-sm sm:text-base font-black text-slate-900">
                      {dilemma.question}
                    </h3>

                    {/* Options list */}
                    <div className="space-y-2">
                      {dilemma.options.map((opt) => {
                        const isChosen = selectedOptId === opt.id;
                        let optStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';

                        if (isDilemmaChecked) {
                          if (opt.isCorrect) {
                            optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                          } else if (isChosen && !opt.isCorrect) {
                            optStyle = 'border-rose-500 bg-rose-50 text-rose-950';
                          }
                        } else if (isChosen) {
                          optStyle = 'border-purple-600 bg-purple-50 text-purple-950 font-bold shadow-xs';
                        }

                        return (
                          <button
                            key={opt.id}
                            onClick={() => handleSelectDilemma(dilemma.id, opt.id)}
                            className={`w-full text-left p-3 rounded-2xl border-2 text-xs sm:text-sm transition-all flex items-start gap-2.5 ${optStyle}`}
                          >
                            <span className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                              {isChosen ? '●' : '○'}
                            </span>
                            <span className="leading-snug">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanations & MK Hint */}
                    {isDilemmaChecked && selectedOpt && (
                      <div className={`p-3 rounded-2xl border text-xs leading-relaxed ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
                        <strong>Explanation:</strong> {selectedOpt.explanation}
                      </div>
                    )}

                    {showMkHints && (
                      <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 font-medium">
                        💡 <strong>Teacher Note:</strong> {dilemma.mkHint}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <button
              onClick={handleCheckAll}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-[0_4px_0_0_#065f46] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Check Dilemma Choices
            </button>

            <button
              onClick={() => setActiveSection('dialogues')}
              className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm shadow-[0_4px_0_0_#3730a3] hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              Continue to Context Dialogues <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: DIALOGUES */}
      {activeSection === 'dialogues' && (
        <div className="space-y-6">
          <div className="space-y-6">
            {config.dialogues.map((dialogue) => {
              return (
                <div
                  key={dialogue.id}
                  className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-slate-900 shadow-md space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                        <MessageSquareQuote className="w-5 h-5 text-indigo-600" />
                        {dialogue.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                        {dialogue.setting}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-xs font-black">
                        Speakers: {dialogue.speakerA} & {dialogue.speakerB}
                      </span>
                    </div>
                  </div>

                  {/* Dialogue script lines */}
                  <div className="space-y-4">
                    {dialogue.dialogueLines.map((line) => {
                      const selectedChoice = dialogueSelections[line.gapKey] || '';
                      const isCorrect = isDialogueChecked && selectedChoice === line.correctAnswer;
                      const isWrong = isDialogueChecked && selectedChoice !== '' && selectedChoice !== line.correctAnswer;

                      return (
                        <div
                          key={line.gapKey}
                          className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-3 justify-between"
                        >
                          <div className="flex items-start gap-3 flex-1">
                            <button
                              onClick={() => speakText(`${line.speaker} says: ${line.textBefore} ${selectedChoice || 'blank'} ${line.textAfter}`)}
                              className="w-8 h-8 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-800 flex items-center justify-center shrink-0 mt-0.5 transition-colors"
                              title="Listen"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                            <div className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                              <span className="font-extrabold text-slate-950 uppercase tracking-wide mr-1.5">
                                {line.speaker}:
                              </span>
                              <span>{line.textBefore} </span>

                              {/* Interactive Inline Dropdown */}
                              <select
                                value={selectedChoice}
                                onChange={(e) => handleSelectDialogue(line.gapKey, e.target.value)}
                                className={`font-black text-xs px-2.5 py-1 rounded-lg border-2 inline-block cursor-pointer mx-1 focus:outline-none transition-colors ${
                                  isCorrect
                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                                    : isWrong
                                    ? 'bg-rose-100 border-rose-500 text-rose-950'
                                    : 'bg-white border-indigo-400 text-indigo-950 hover:bg-indigo-50'
                                }`}
                              >
                                <option value="">(choose modifier...)</option>
                                {line.options.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>

                              <span> {line.textAfter}</span>
                            </div>
                          </div>

                          {/* Gap Check Indicator */}
                          {isDialogueChecked && (
                            <div className="shrink-0 text-xs font-black flex items-center gap-1.5">
                              {isCorrect ? (
                                <span className="text-emerald-600 flex items-center gap-1">
                                  <CheckCircle2 className="w-4 h-4" /> Correct
                                </span>
                              ) : (
                                <span className="text-rose-600 flex items-center gap-1">
                                  <XCircle className="w-4 h-4" /> Should be: "{line.correctAnswer}"
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <button
                onClick={handleCheckAll}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-[0_4px_0_0_#065f46] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Check All Dialogues & Dilemmas
              </button>

              <button
                onClick={() => {
                  setDilemmaSelections({});
                  setDialogueSelections({});
                  setIsDilemmaChecked(false);
                  setIsDialogueChecked(false);
                  onSaveState?.({}, false, {}, false);
                }}
                className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors flex items-center gap-2 border border-slate-300"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>

            <button
              onClick={onNextTab}
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-[0_4px_0_0_#1e3a8a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              Next Tab: Communicative Workshop <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
