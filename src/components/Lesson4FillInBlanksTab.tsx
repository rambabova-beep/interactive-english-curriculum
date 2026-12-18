import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, Volume2, HelpCircle, ArrowRight, Eye, BookOpen, AlertCircle } from 'lucide-react';
import { CurriculumUnit, Lesson4ClozeConfig } from '../types';

interface Lesson4FillInBlanksTabProps {
  currentUnit: CurriculumUnit;
  savedAnswers?: Record<string, string>;
  savedChecked?: boolean;
  onSaveAnswers?: (answers: Record<string, string>, hasChecked: boolean, score: number, total: number, completed: boolean) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab?: () => void;
}

export const Lesson4FillInBlanksTab: React.FC<Lesson4FillInBlanksTabProps> = ({
  currentUnit,
  savedAnswers,
  savedChecked = false,
  onSaveAnswers,
  onScoreUpdate,
  onNextTab,
}) => {
  const clozeConfig: Lesson4ClozeConfig | undefined = currentUnit.lesson4Cloze;

  const allGaps = useMemo(() => {
    if (!clozeConfig) return [];
    const list: {
      gapId: string;
      targetAnswer: string;
      acceptableAnswers?: string[];
      hint?: string;
      mkTranslation?: string;
    }[] = [];
    clozeConfig.paragraphs.forEach((p) => {
      p.segments.forEach((seg) => {
        if (seg.type === 'gap' && seg.gapId && seg.targetAnswer) {
          list.push({
            gapId: seg.gapId,
            targetAnswer: seg.targetAnswer,
            acceptableAnswers: seg.acceptableAnswers,
            hint: seg.hint,
            mkTranslation: seg.mkTranslation,
          });
        }
      });
    });
    return list;
  }, [clozeConfig]);

  const totalGaps = allGaps.length;

  const [answers, setAnswers] = useState<Record<string, string>>(savedAnswers || {});
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [hasChecked, setHasChecked] = useState(savedChecked);
  const [showHints, setShowHints] = useState(false);
  const [activeHintGapId, setActiveHintGapId] = useState<string | null>(null);
  const [isSpeakingPart, setIsSpeakingPart] = useState<string | null>(null);

  // List of words used
  const usedWords = Object.values(answers);

  // Count correct answers
  const correctCount = useMemo(() => {
    let count = 0;
    allGaps.forEach((g) => {
      const userVal = (answers[g.gapId] || '').trim().toLowerCase();
      const target = g.targetAnswer.trim().toLowerCase();
      const acceptable = (g.acceptableAnswers || []).map((a) => a.trim().toLowerCase());
      if (userVal && (userVal === target || acceptable.includes(userVal))) {
        count++;
      }
    });
    return count;
  }, [allGaps, answers]);

  const filledCount = Object.keys(answers).length;
  const isAllFilled = filledCount === totalGaps;

  const checkAndNotifyScore = (currentAnswers: Record<string, string>, checked: boolean) => {
    let count = 0;
    allGaps.forEach((g) => {
      const userVal = (currentAnswers[g.gapId] || '').trim().toLowerCase();
      const target = g.targetAnswer.trim().toLowerCase();
      const acceptable = (g.acceptableAnswers || []).map((a) => a.trim().toLowerCase());
      if (userVal && (userVal === target || acceptable.includes(userVal))) {
        count++;
      }
    });
    const isCompleted = checked && count === totalGaps;
    onSaveAnswers?.(currentAnswers, checked, count, totalGaps, isCompleted);
    onScoreUpdate(count, totalGaps, isCompleted);
  };

  // Sync initial state if saved answers exist
  useEffect(() => {
    if (savedAnswers && Object.keys(savedAnswers).length > 0) {
      checkAndNotifyScore(savedAnswers, savedChecked);
    }
  }, []);

  const handleSelectWord = (word: string) => {
    if (selectedWord === word) {
      setSelectedWord(null);
    } else {
      setSelectedWord(word);
    }
  };

  const handleGapClick = (gapId: string) => {
    if (selectedWord) {
      const updated = { ...answers, [gapId]: selectedWord };
      setAnswers(updated);
      setSelectedWord(null);
      if (hasChecked) setHasChecked(false);
      checkAndNotifyScore(updated, false);
    } else if (answers[gapId]) {
      // Remove word on click if no new word selected
      const updated = { ...answers };
      delete updated[gapId];
      setAnswers(updated);
      if (hasChecked) setHasChecked(false);
      checkAndNotifyScore(updated, false);
    }
  };

  const handleClearGap = (gapId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = { ...answers };
    delete updated[gapId];
    setAnswers(updated);
    if (hasChecked) setHasChecked(false);
    checkAndNotifyScore(updated, false);
  };

  const handleCheck = () => {
    setHasChecked(true);
    checkAndNotifyScore(answers, true);
  };

  const handleReset = () => {
    setAnswers({});
    setSelectedWord(null);
    setHasChecked(false);
    setActiveHintGapId(null);
    onSaveAnswers?.({}, false, 0, totalGaps, false);
    onScoreUpdate(0, totalGaps, false);
  };

  const isGapCorrect = (gapId: string): boolean => {
    const gap = allGaps.find((g) => g.gapId === gapId);
    if (!gap) return false;
    const userVal = (answers[gapId] || '').trim().toLowerCase();
    const target = gap.targetAnswer.trim().toLowerCase();
    const acceptable = (gap.acceptableAnswers || []).map((a) => a.trim().toLowerCase());
    return userVal === target || acceptable.includes(userVal);
  };

  const playParagraphAudio = (paragraphText: string, partId: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    if (isSpeakingPart === partId) {
      setIsSpeakingPart(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(paragraphText);
    utterance.lang = 'en-GB';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((v) => v.lang.startsWith('en-GB') || v.lang.startsWith('en'));
    if (voice) utterance.voice = voice;

    utterance.onend = () => setIsSpeakingPart(null);
    utterance.onerror = () => setIsSpeakingPart(null);

    setIsSpeakingPart(partId);
    window.speechSynthesis.speak(utterance);
  };

  if (!clozeConfig) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 shadow-xs">
        <p className="text-slate-600">No reading fill-in-the-blanks exercise defined for this unit.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Exercise Intro Card */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-sky-800">
                Exercise 2 • Reading & Gap-Fill
              </span>
              <span className="text-xs font-medium text-slate-500">
                {filledCount} of {totalGaps} blanks filled
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {clozeConfig.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {clozeConfig.subtitle}
            </p>
          </div>

          {/* Quick Score Badge & Actions */}
          <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end">
            <button
              onClick={() => setShowHints((prev) => !prev)}
              id="toggle-hints-btn"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                showHints
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{showHints ? 'Hide Hints' : 'Show MK Hints'}</span>
            </button>

            <button
              onClick={handleReset}
              id="reset-cloze-btn"
              title="Reset all blanks"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Instructions banner */}
        <div className="mt-4 p-3 rounded-xl bg-sky-50/70 border border-sky-100/80 flex items-start gap-2.5 text-xs sm:text-sm text-sky-900">
          <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <p>{clozeConfig.instructions}</p>
        </div>
      </div>

      {/* Vocabulary Bank */}
      <div className="sticky top-3 z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-sky-200 shadow-md p-4 sm:p-5 transition-all">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-700" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">
              Vocabulary Bank ({clozeConfig.wordBank.length} items)
            </h3>
          </div>
          {selectedWord && (
            <span className="text-xs font-semibold text-sky-700 animate-pulse bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
              Active: &ldquo;{selectedWord}&rdquo; &rarr; Tap a blank below
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {clozeConfig.wordBank.map((word, idx) => {
            const isUsed = usedWords.includes(word);
            const isSelected = selectedWord === word;

            return (
              <button
                key={`bank-word-${idx}`}
                id={`bank-word-${idx}`}
                onClick={() => handleSelectWord(word)}
                className={`text-xs sm:text-sm font-medium px-3 py-1.5 rounded-xl border transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm scale-105 ring-2 ring-sky-300'
                    : isUsed
                    ? 'bg-slate-100 text-slate-400 border-slate-200 line-through opacity-60'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-sky-400 hover:bg-sky-50/60 shadow-2xs'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reading Text with Interactive Gaps */}
      <div className="space-y-6">
        {clozeConfig.paragraphs.map((p) => {
          // Construct full readable string for TTS
          const paragraphFullText = p.segments
            .map((seg) => {
              if (seg.type === 'text') return seg.content || '';
              return answers[seg.gapId || ''] || seg.targetAnswer || 'something';
            })
            .join('');

          return (
            <section
              key={p.id}
              id={`cloze-paragraph-${p.id}`}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-7 relative overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                    {p.badge}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-800">
                    {p.title}
                  </h4>
                </div>

                <button
                  onClick={() => playParagraphAudio(paragraphFullText, p.id)}
                  id={`play-audio-para-${p.id}`}
                  title="Listen to this section"
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                    isSpeakingPart === p.id
                      ? 'bg-sky-600 text-white border-sky-600 ring-2 ring-sky-300'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isSpeakingPart === p.id ? 'Stop' : 'Listen'}</span>
                </button>
              </div>

              {/* Text content with inline gaps */}
              <div className="text-base sm:text-lg leading-loose text-slate-800 font-normal">
                {p.segments.map((seg, sIdx) => {
                  if (seg.type === 'text') {
                    return <span key={`text-${sIdx}`}>{seg.content}</span>;
                  }

                  const gapId = seg.gapId || `gap-${sIdx}`;
                  const currentWord = answers[gapId];
                  const isCorrect = isGapCorrect(gapId);
                  const isHintActive = activeHintGapId === gapId || showHints;

                  return (
                    <span key={gapId} className="inline-block mx-1 relative align-middle my-1">
                      {currentWord ? (
                        <span
                          id={`filled-gap-${gapId}`}
                          onClick={() => handleGapClick(gapId)}
                          className={`group inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-sm sm:text-base font-semibold border transition-all cursor-pointer select-none shadow-2xs ${
                            hasChecked
                              ? isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border-emerald-400 ring-1 ring-emerald-300'
                                : 'bg-rose-50 text-rose-900 border-rose-300 ring-1 ring-rose-200'
                              : 'bg-sky-50 text-sky-900 border-sky-300 hover:bg-sky-100'
                          }`}
                        >
                          <span>{currentWord}</span>
                          {hasChecked && (
                            <span className="ml-0.5">
                              {isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 inline" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-rose-500 inline" />
                              )}
                            </span>
                          )}
                          <button
                            onClick={(e) => handleClearGap(gapId, e)}
                            title="Remove word"
                            className="text-xs text-slate-400 hover:text-slate-700 ml-1 rounded-full hover:bg-black/5 p-0.5"
                          >
                            &times;
                          </button>
                        </span>
                      ) : (
                        <button
                          id={`empty-gap-${gapId}`}
                          onClick={() => handleGapClick(gapId)}
                          className={`inline-flex items-center justify-center min-w-[130px] sm:min-w-[160px] px-3 py-1 rounded-xl text-xs sm:text-sm font-medium border-2 border-dashed transition-all cursor-pointer ${
                            selectedWord
                              ? 'border-sky-400 bg-sky-50/70 text-sky-700 animate-pulse hover:bg-sky-100'
                              : 'border-slate-300 bg-slate-50/70 text-slate-500 hover:border-sky-300 hover:bg-sky-50/30'
                          }`}
                        >
                          <span>[ Blank {gapId.replace('g', '')} ]</span>
                        </button>
                      )}

                      {/* Hint trigger icon */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHintGapId((prev) => (prev === gapId ? null : gapId));
                        }}
                        id={`hint-btn-${gapId}`}
                        title="Show Macedonian hint"
                        className="inline-flex items-center justify-center w-4 h-4 ml-1 text-slate-400 hover:text-amber-600 transition-colors"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                      </button>

                      {/* Hint Popover */}
                      {isHintActive && seg.hint && (
                        <div className="absolute left-0 bottom-full mb-1 z-30 w-64 p-2.5 rounded-xl bg-slate-900 text-white text-xs shadow-xl border border-slate-700 pointer-events-auto">
                          <p className="font-semibold text-amber-300 mb-0.5">Hint (Помош):</p>
                          <p className="text-slate-200 leading-snug">{seg.hint}</p>
                          {hasChecked && !isCorrect && (
                            <p className="mt-1 pt-1 border-t border-slate-800 text-emerald-400 font-medium">
                              Target answer: &ldquo;{seg.targetAnswer}&rdquo;
                            </p>
                          )}
                        </div>
                      )}
                    </span>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Control Bar & Results Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-base font-bold text-slate-800">
              Progress & Completion Status
            </h4>
            <p className="text-xs sm:text-sm text-slate-500">
              {filledCount === totalGaps
                ? 'All 16 blanks are filled! Press "Check Answers" to verify your work.'
                : `${filledCount} of ${totalGaps} blanks filled. Tap words from the bank to place them.`}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleCheck}
              id="check-cloze-answers-btn"
              disabled={filledCount === 0}
              className={`w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-all shadow-sm ${
                filledCount === 0
                  ? 'bg-slate-300 cursor-not-allowed opacity-60'
                  : 'bg-sky-600 hover:bg-sky-700 active:scale-98 cursor-pointer'
              }`}
            >
              Check Answers
            </button>

            {hasChecked && onNextTab && (
              <button
                onClick={onNextTab}
                id="next-tab-to-quiz-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold text-sky-800 bg-sky-100 hover:bg-sky-200 transition-colors"
              >
                <span>Go to Exercise 3: Quiz</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Feedback Banner after checking */}
        {hasChecked && (
          <div
            className={`mt-4 p-4 rounded-xl border flex items-start gap-3 transition-all ${
              correctCount === totalGaps
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : correctCount >= totalGaps * 0.7
                ? 'bg-sky-50 border-sky-200 text-sky-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            {correctCount === totalGaps ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="font-bold text-sm">
                Score: {correctCount} / {totalGaps} Correct (
                {Math.round((correctCount / totalGaps) * 100)}%)
              </p>
              <p className="text-xs sm:text-sm mt-0.5 opacity-90">
                {correctCount === totalGaps
                  ? 'Outstanding work! You have mastered all 16 target collocations, phrases, and idioms in context!'
                  : correctCount >= totalGaps * 0.7
                  ? 'Great effort! Review the highlighted red blanks and check the hints to refine your answers.'
                  : 'Take a close look at the context clues and Macedonian hints, then give it another try.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
