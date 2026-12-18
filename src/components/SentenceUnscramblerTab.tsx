import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, Volume2, HelpCircle, ArrowRight, ArrowLeft, Lightbulb, Trophy } from 'lucide-react';
import { UnscrambleSentence, CurriculumUnit } from '../types';

interface SentenceUnscramblerTabProps {
  currentUnit: CurriculumUnit;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab?: () => void;
}

export const SentenceUnscramblerTab: React.FC<SentenceUnscramblerTabProps> = ({
  currentUnit,
  onScoreUpdate,
  onNextTab,
}) => {
  const sentences: UnscrambleSentence[] = currentUnit.sentenceUnscrambler?.sentences || [];
  const totalSentences = sentences.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  // Track constructed words for each sentence: { [sentenceId]: string[] }
  const [constructed, setConstructed] = useState<Record<string, string[]>>({});
  // Track status of each sentence: { [sentenceId]: boolean }
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  // Track check attempts: { [sentenceId]: { isChecked: boolean, isCorrect: boolean } }
  const [attemptMap, setAttemptMap] = useState<Record<string, { isChecked: boolean; isCorrect: boolean }>>({});
  const [showHint, setShowHint] = useState(false);

  // Dragging inside sentence builder or from bank
  const [draggedWordIndex, setDraggedWordIndex] = useState<number | null>(null);
  const [dragSource, setDragSource] = useState<'bank' | 'slot' | null>(null);

  const activeSentence = sentences[currentIndex] || sentences[0];

  // Bank of remaining words for current sentence
  const activeConstructed = constructed[activeSentence?.id] || [];
  const activeSolved = solvedMap[activeSentence?.id] || false;
  const activeAttempt = attemptMap[activeSentence?.id] || { isChecked: false, isCorrect: false };

  // Calculate remaining bank tokens
  const bankTokens = React.useMemo(() => {
    if (!activeSentence) return [];
    const usedCounts: Record<string, number> = {};
    activeConstructed.forEach((token) => {
      usedCounts[token] = (usedCounts[token] || 0) + 1;
    });

    const remaining: string[] = [];
    activeSentence.scrambledTokens.forEach((token) => {
      if ((usedCounts[token] || 0) > 0) {
        usedCounts[token]--;
      } else {
        remaining.push(token);
      }
    });
    return remaining;
  }, [activeSentence, activeConstructed]);

  const solvedCount = Object.values(solvedMap).filter(Boolean).length;
  const isAllSolved = totalSentences > 0 && solvedCount === totalSentences;

  useEffect(() => {
    onScoreUpdate(solvedCount, totalSentences, isAllSolved);
  }, [solvedCount, totalSentences, isAllSolved, onScoreUpdate]);

  // Append word from bank to slot
  const handleBankWordClick = (word: string) => {
    if (activeSolved) return;
    const currentList = constructed[activeSentence.id] || [];
    setConstructed({
      ...constructed,
      [activeSentence.id]: [...currentList, word],
    });
    // Clear failed check state when student modifies sentence
    if (activeAttempt.isChecked && !activeAttempt.isCorrect) {
      setAttemptMap({
        ...attemptMap,
        [activeSentence.id]: { isChecked: false, isCorrect: false },
      });
    }
  };

  // Remove word from slot back to bank
  const handleSlotWordClick = (slotIndex: number) => {
    if (activeSolved) return;
    const currentList = constructed[activeSentence.id] || [];
    const updated = currentList.filter((_, idx) => idx !== slotIndex);
    setConstructed({
      ...constructed,
      [activeSentence.id]: updated,
    });
    if (activeAttempt.isChecked && !activeAttempt.isCorrect) {
      setAttemptMap({
        ...attemptMap,
        [activeSentence.id]: { isChecked: false, isCorrect: false },
      });
    }
  };

  // Reorder words within slot via drag-and-drop
  const handleSlotDragOver = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
  };

  const handleSlotDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (dragSource === 'slot' && draggedWordIndex !== null && draggedWordIndex !== dropIndex) {
      const currentList = [...(constructed[activeSentence.id] || [])];
      const [movedItem] = currentList.splice(draggedWordIndex, 1);
      currentList.splice(dropIndex, 0, movedItem);
      setConstructed({
        ...constructed,
        [activeSentence.id]: currentList,
      });
    }
    setDraggedWordIndex(null);
    setDragSource(null);
  };

  const handleCheckCurrentSentence = () => {
    if (!activeSentence) return;
    const userTokens = constructed[activeSentence.id] || [];
    const target = activeSentence.targetTokens;

    const isMatch =
      userTokens.length === target.length &&
      userTokens.every((t, i) => t.toLowerCase() === target[i].toLowerCase());

    setAttemptMap({
      ...attemptMap,
      [activeSentence.id]: { isChecked: true, isCorrect: isMatch },
    });

    if (isMatch) {
      setSolvedMap({
        ...solvedMap,
        [activeSentence.id]: true,
      });
    }
  };

  const handleResetCurrentSentence = () => {
    if (!activeSentence) return;
    const updatedConstructed = { ...constructed };
    delete updatedConstructed[activeSentence.id];
    setConstructed(updatedConstructed);

    const updatedAttempt = { ...attemptMap };
    delete updatedAttempt[activeSentence.id];
    setAttemptMap(updatedAttempt);

    const updatedSolved = { ...solvedMap };
    delete updatedSolved[activeSentence.id];
    setSolvedMap(updatedSolved);
  };

  const handleSpeakSentence = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/\s+([.,!?])/g, '$1');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const targetSentenceString = activeSentence ? activeSentence.targetTokens.join(' ') : '';
  const isPresentSimple = activeSentence?.tense === 'present_simple';

  return (
    <section id="sentence-unscrambler-tab" className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_rgba(15,23,42,0.06)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-teal-300 text-slate-950 text-xs font-black uppercase tracking-wider mb-2.5 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <Sparkles className="w-3.5 h-3.5 text-slate-900" />
              <span>Exercise 2 • Syntax & Word Order</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight font-display">
              {currentUnit.sentenceUnscrambler?.title || 'Tense-Based Sentence Unscrambler'}
            </h2>
            <p className="text-sm font-medium text-slate-600 mt-1 max-w-xl leading-relaxed">
              Arrange the scrambled word tiles into correct grammatical sentences for both Present Simple and Present Continuous.
            </p>
          </div>

          <div className="bg-sky-50 border-2 border-slate-900 rounded-2xl px-4 py-2.5 text-center min-w-[120px] shadow-[0_3px_0_0_#0f172a]">
            <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block">Completed</span>
            <span className="text-xl font-black text-blue-700 font-display">
              {solvedCount} / {totalSentences}
            </span>
          </div>
        </div>

        {/* Progress pills for all sentences */}
        <div className="mt-5 pt-4 border-t-2 border-slate-100">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-black text-slate-700 uppercase tracking-wider">
              Select Sentence:
            </span>
            <span className="text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              {Math.round((solvedCount / totalSentences) * 100)}% Complete
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {sentences.map((sentence, idx) => {
              const isCurrent = idx === currentIndex;
              const isSolved = !!solvedMap[sentence.id];
              return (
                <button
                  key={sentence.id}
                  id={`sentence-nav-btn-${idx + 1}`}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowHint(false);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-blue-600 text-white border-slate-900 shadow-[0_3px_0_0_#0f172a]'
                      : isSolved
                      ? 'bg-emerald-100 text-emerald-950 border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                      : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900'
                  }`}
                >
                  <span>#{idx + 1}</span>
                  {isSolved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Active Sentence Card */}
      {activeSentence && (
        <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_rgba(15,23,42,0.06)] space-y-6">
          {/* Card Top: Tense Badge + Focus */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] ${
                  isPresentSimple
                    ? 'bg-amber-300 text-slate-950'
                    : 'bg-teal-300 text-slate-950'
                }`}
              >
                {isPresentSimple ? 'Present Simple' : 'Present Continuous'}
              </span>
              <span className="text-xs font-extrabold text-slate-700">
                {activeSentence.label}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="flex items-center gap-1.5 text-xs font-black text-slate-800 hover:text-blue-700 px-3 py-1.5 rounded-full bg-amber-100 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-700" />
                <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
              </button>

              <button
                type="button"
                onClick={handleResetCurrentSentence}
                title="Reset current sentence tiles"
                className="flex items-center gap-1.5 text-xs font-black text-slate-800 hover:text-slate-950 px-3 py-1.5 rounded-full bg-slate-100 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Optional Hint Dropdown */}
          {showHint && (
            <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl text-xs text-amber-950 font-bold flex items-start gap-2 animate-fadeIn shadow-2xs">
              <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-black">Grammar Hint:</strong> {activeSentence.hint}
              </div>
            </div>
          )}

          {/* Word Bank Area */}
          <div className="bg-sky-50/60 border-2 border-slate-900/15 rounded-2xl p-4 sm:p-5">
            <span className="text-[11px] font-black text-slate-700 uppercase tracking-wider block mb-3">
              Available Word Tiles (Tap or Drag into the sentence line below):
            </span>
            {bankTokens.length === 0 ? (
              <p className="text-xs text-slate-500 font-bold italic py-2">
                All words have been placed in the sentence slot!
              </p>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {bankTokens.map((word, idx) => (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    draggable
                    onDragStart={() => {
                      setDraggedWordIndex(idx);
                      setDragSource('bank');
                    }}
                    onClick={() => handleBankWordClick(word)}
                    className="px-4 py-2.5 bg-white hover:bg-amber-100 border-2 border-slate-900 text-slate-950 rounded-2xl font-black text-sm shadow-[0_3px_0_0_#0f172a] transition-all hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer select-none"
                  >
                    {word}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sentence Builder Slot */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                Your Sentence Line:
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                Tap any placed word to send it back to the bank
              </span>
            </div>

            <div
              id="sentence-builder-slot"
              className={`min-h-[80px] p-4 rounded-[22px] border-3 flex flex-wrap items-center gap-2.5 transition-all ${
                activeSolved
                  ? 'bg-emerald-50 border-emerald-500 shadow-[0_4px_0_0_rgba(16,185,129,0.2)]'
                  : activeAttempt.isChecked && !activeAttempt.isCorrect
                  ? 'bg-rose-50 border-rose-400 shadow-[0_4px_0_0_rgba(244,63,94,0.2)]'
                  : 'bg-white border-slate-900 shadow-inner'
              }`}
            >
              {activeConstructed.length === 0 ? (
                <span className="text-xs sm:text-sm text-slate-400 font-bold italic px-2">
                  Click or drag words from the bank above to build your sentence...
                </span>
              ) : (
                activeConstructed.map((word, idx) => (
                  <div
                    key={`${word}-${idx}`}
                    draggable
                    onDragStart={() => {
                      setDraggedWordIndex(idx);
                      setDragSource('slot');
                    }}
                    onDragOver={(e) => handleSlotDragOver(e, idx)}
                    onDrop={(e) => handleSlotDrop(e, idx)}
                    onClick={() => handleSlotWordClick(idx)}
                    className={`group px-4 py-2.5 rounded-2xl font-black text-sm flex items-center gap-1.5 transition-all cursor-pointer border-2 border-slate-900 select-none ${
                      activeSolved
                        ? 'bg-emerald-600 text-white shadow-[0_3px_0_0_#0f172a]'
                        : activeAttempt.isChecked && !activeAttempt.isCorrect
                        ? 'bg-rose-200 text-rose-950 shadow-[0_3px_0_0_#0f172a]'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_3px_0_0_#0f172a]'
                    }`}
                  >
                    <span>{word}</span>
                    <span className="text-[11px] opacity-70 group-hover:opacity-100 font-black ml-0.5">
                      ✕
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Verification Bar & Action Controls */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                id="unscrambler-check-btn"
                onClick={handleCheckCurrentSentence}
                disabled={activeConstructed.length === 0 || activeSolved}
                className={`px-5 py-3 rounded-2xl font-black text-sm border-2 border-slate-900 transition-all flex items-center gap-2 cursor-pointer ${
                  activeSolved
                    ? 'bg-emerald-600 text-white cursor-default shadow-[0_3px_0_0_#0f172a]'
                    : activeConstructed.length === 0
                    ? 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{activeSolved ? 'Sentence Correct!' : 'Check Sentence'}</span>
              </button>

              {activeSolved && (
                <button
                  type="button"
                  onClick={() => handleSpeakSentence(targetSentenceString)}
                  className="p-3 text-slate-900 hover:text-blue-700 bg-white hover:bg-sky-50 rounded-2xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
                  title="Listen to sentence pronunciation"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => {
                  setCurrentIndex((prev) => Math.max(0, prev - 1));
                  setShowHint(false);
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-100 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] disabled:opacity-40 disabled:pointer-events-none cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                disabled={currentIndex === totalSentences - 1}
                onClick={() => {
                  setCurrentIndex((prev) => Math.min(totalSentences - 1, prev + 1));
                  setShowHint(false);
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-100 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] disabled:opacity-40 disabled:pointer-events-none cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Success Banner on correct unscramble */}
          {activeSolved && (
            <div className="p-4 bg-emerald-50 border-2 border-emerald-300 rounded-[20px] text-xs sm:text-sm text-emerald-950 space-y-1 animate-fadeIn shadow-2xs">
              <div className="flex items-center gap-2 font-black text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Great job! Grammatical word order verified.</span>
              </div>
              <p className="text-emerald-800 text-xs leading-relaxed pl-6 font-semibold">
                <strong>Why this is correct:</strong> {activeSentence.explanation}
              </p>
            </div>
          )}

          {/* Incorrect feedback banner */}
          {activeAttempt.isChecked && !activeAttempt.isCorrect && (
            <div className="p-4 bg-rose-50 border-2 border-rose-300 rounded-[20px] text-xs text-rose-950 font-bold animate-fadeIn shadow-2xs">
              <strong className="font-black">Not quite in order yet.</strong> Check the placement of your subject, auxiliary verbs, and time expressions. Tap any misplaced word to return it or reorder them!
            </div>
          )}
        </div>
      )}

      {/* Completion Trophy Card */}
      {isAllSolved && (
        <div className="p-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-[24px] border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 border border-white/30">
              <Trophy className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <h4 className="font-black text-base font-display">All 8 Sentences Unscrambled Successfully!</h4>
              <p className="text-xs text-emerald-100 mt-0.5 font-medium">
                Task 2 complete: You mastered word order and syntax for both Present Simple and Present Continuous.
              </p>
            </div>
          </div>

          {onNextTab && (
            <button
              id="unscrambler-proceed-reflection-btn"
              onClick={onNextTab}
              className="flex items-center gap-2 px-5 py-3 bg-amber-300 hover:bg-amber-400 text-slate-950 font-black text-sm rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer shrink-0"
            >
              <span>Continue to AI Habit Reflection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </section>
  );
};
