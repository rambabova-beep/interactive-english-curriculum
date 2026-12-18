import React, { useState, useEffect } from 'react';
import { CheckSquare, Sparkles, CheckCircle2, XCircle, RotateCcw, Volume2, ArrowRight, Award, MessageSquareQuote, ShieldAlert, BookOpen } from 'lucide-react';
import { Lesson9NuancesConfig } from '../types';

interface Lesson9NuancesTabProps {
  config: Lesson9NuancesConfig;
  savedDilemmaAnswers?: Record<string, string>;
  savedDilemmaChecked?: boolean;
  savedDialogueAnswers?: Record<string, string>;
  savedDialogueChecked?: boolean;
  onSaveState?: (dilemmaAnswers: Record<string, string>, dilemmaChecked: boolean, dialogueAnswers: Record<string, string>, dialogueChecked: boolean) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson9NuancesTab: React.FC<Lesson9NuancesTabProps> = ({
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

  // Audio helper
  const speakDialogueLine = (text: string) => {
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
  const grandTotal = config.dilemmas.length + totalDialogueGaps;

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

  // Sync points when mounted or when state is checked
  useEffect(() => {
    if (savedDilemmaChecked || savedDialogueChecked) {
      onComplete(totalScore, grandTotal);
    }
  }, []);

  const handleReset = () => {
    setDilemmaSelections({});
    setDialogueSelections({});
    setIsDilemmaChecked(false);
    setIsDialogueChecked(false);
    onSaveState?.({}, false, {}, false);
    onComplete(0, grandTotal);
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="lesson9-nuances-tab">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-purple-700 font-extrabold text-xs tracking-wider uppercase mb-1">
              <CheckSquare className="w-4 h-4" />
              <span>Gateway to the World B1+ • Social Nuances</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {config.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl leading-relaxed">
              {config.instructions}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-purple-50 border-2 border-purple-300 rounded-xl px-4 py-2.5 shadow-xs shrink-0">
            <Award className="w-6 h-6 text-purple-600" />
            <div>
              <div className="text-[11px] font-extrabold text-purple-800 uppercase tracking-wider">
                Nuances Score
              </div>
              <div className="text-xl font-black text-slate-900">
                {totalScore} <span className="text-xs text-slate-500 font-bold">/ {grandTotal} pts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Tabs Navigation */}
        <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setActiveSection('dilemmas')}
            className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm border-2 transition-all flex items-center gap-2 ${
              activeSection === 'dilemmas'
                ? 'bg-purple-600 text-white border-slate-900 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Part 1: Social Register Dilemmas ({Object.keys(dilemmaSelections).length}/{config.dilemmas.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('dialogues')}
            className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm border-2 transition-all flex items-center gap-2 ${
              activeSection === 'dialogues'
                ? 'bg-blue-600 text-white border-slate-900 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>Part 2: Gateway B1+ Context Dialogues ({Object.keys(dialogueSelections).length}/{totalDialogueGaps})</span>
          </button>
        </div>
      </div>

      {/* PART 1: DILEMMAS */}
      {activeSection === 'dilemmas' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {config.dilemmas.map((dil, idx) => {
              const selectedOptionId = dilemmaSelections[dil.id];
              const selectedOption = dil.options.find((o) => o.id === selectedOptionId);
              const isCorrect = selectedOption?.isCorrect ?? false;

              return (
                <div
                  key={dil.id}
                  className="bg-white rounded-2xl p-6 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="bg-purple-100 text-purple-900 font-black text-xs px-2.5 py-1 rounded-full border border-purple-300">
                        Scenario #{idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        Recipient: <strong className="text-slate-800">{dil.recipient}</strong>
                      </span>
                    </div>

                    <span
                      className={`text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                        dil.registerRequired === 'formal'
                          ? 'bg-blue-100 text-blue-900 border border-blue-300'
                          : 'bg-amber-100 text-amber-900 border border-amber-300'
                      }`}
                    >
                      Requires {dil.registerRequired} Register
                    </span>
                  </div>

                  <p className="text-base font-bold text-slate-900 mb-2 leading-snug">
                    {dil.situation}
                  </p>

                  <div className="text-xs font-medium text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-200 mb-4">
                    💡 <em>Macedonian pedagogical hint:</em> {dil.mkHint}
                  </div>

                  {/* 3 Options */}
                  <div className="space-y-2.5">
                    {dil.options.map((opt) => {
                      const isChosen = selectedOptionId === opt.id;
                      let btnStyle = 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300';

                      if (isDilemmaChecked) {
                        if (opt.isCorrect) {
                          btnStyle = 'bg-emerald-50 text-emerald-950 border-emerald-500 font-bold';
                        } else if (isChosen && !opt.isCorrect) {
                          btnStyle = 'bg-rose-50 text-rose-950 border-rose-500 font-bold';
                        }
                      } else if (isChosen) {
                        btnStyle = 'bg-purple-50 text-purple-950 border-purple-600 font-bold shadow-xs';
                      }

                      return (
                        <div key={opt.id} className="space-y-1">
                          <button
                            type="button"
                            onClick={() => handleSelectDilemma(dil.id, opt.id)}
                            className={`w-full p-3.5 rounded-xl border-2 text-left text-xs sm:text-sm transition-all flex items-start justify-between gap-3 ${btnStyle}`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">
                                {isChosen ? '●' : '○'}
                              </span>
                              <span>{opt.text}</span>
                            </div>

                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-black/5 shrink-0">
                              {opt.register}
                            </span>
                          </button>

                          {isDilemmaChecked && isChosen && (
                            <div
                              className={`p-2.5 rounded-lg text-xs font-medium border ${
                                opt.isCorrect
                                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                                  : 'bg-rose-50 text-rose-900 border-rose-200'
                              }`}
                            >
                              <strong>{opt.isCorrect ? '✓ Correct! ' : '✗ Incorrect. '}</strong>
                              {opt.explanation}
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

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCheckAll}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Check Dilemmas ({dilemmaScore}/{config.dilemmas.length})</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-300 flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActiveSection('dialogues')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center gap-2"
            >
              <span>Next: Gateway B1+ Dialogues</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* PART 2: DIALOGUES */}
      {activeSection === 'dialogues' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-8">
            {config.dialogues.map((dial, dialIdx) => (
              <div
                key={dial.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
                  <div>
                    <span className="bg-blue-100 text-blue-900 font-black text-xs px-2.5 py-1 rounded-full border border-blue-300 uppercase">
                      {dial.register} dialogue
                    </span>
                    <h3 className="text-xl font-black text-slate-900 mt-1">
                      {dial.title}
                    </h3>
                  </div>

                  <span className="text-xs font-bold text-slate-500">
                    Context: {dial.context}
                  </span>
                </div>

                {/* Dialogue lines */}
                <div className="space-y-4">
                  {dial.dialogueLines.map((line, lineIdx) => {
                    const currentSelection = dialogueSelections[line.gapKey] || '';
                    const isCorrect = currentSelection === line.correctAnswer;

                    return (
                      <div
                        key={line.gapKey}
                        className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3"
                      >
                        <div className="flex-1 text-xs sm:text-sm text-slate-900 leading-relaxed">
                          <span className="font-extrabold text-blue-900 uppercase tracking-wide mr-2">
                            {line.speaker}:
                          </span>
                          <span>{line.textBefore} </span>

                          {/* Gap Dropdown */}
                          <select
                            value={currentSelection}
                            onChange={(e) => handleSelectDialogue(line.gapKey, e.target.value)}
                            className={`inline-block my-1 px-3 py-1 font-bold text-xs sm:text-sm rounded-lg border-2 transition-all cursor-pointer ${
                              isDialogueChecked
                                ? isCorrect
                                  ? 'bg-emerald-100 text-emerald-950 border-emerald-500'
                                  : 'bg-rose-100 text-rose-950 border-rose-500'
                                : currentSelection
                                ? 'bg-blue-100 text-blue-950 border-blue-500'
                                : 'bg-white text-slate-700 border-slate-400'
                            }`}
                          >
                            <option value="">[ Choose target phrase... ]</option>
                            {line.options.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>

                          <span> {line.textAfter}</span>
                        </div>

                        <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              speakDialogueLine(
                                `${line.speaker} says: ${line.textBefore} ${currentSelection || line.correctAnswer} ${line.textAfter}`
                              )
                            }
                            className="p-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-700 transition-colors"
                            title="Pronounce Line"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>

                          {isDialogueChecked && (
                            <span className="text-xs font-black">
                              {isCorrect ? (
                                <span className="text-emerald-600 flex items-center gap-1">
                                  <CheckCircle2 className="w-4 h-4" />
                                </span>
                              ) : (
                                <span className="text-rose-600 flex items-center gap-1" title={`Correct: ${line.correctAnswer}`}>
                                  <XCircle className="w-4 h-4" />
                                </span>
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <button
                type="button"
                id="check-all-nuances-btn"
                onClick={handleCheckAll}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Check All Nuances & Dialogues ({totalScore}/{grandTotal} pts)</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-300 flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <button
              type="button"
              id="goto-invitation-workshop-btn"
              onClick={() => {
                onComplete(totalScore, grandTotal);
                onNextTab();
              }}
              className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-sm font-black rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              <span>Next: Invitation Writing Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
