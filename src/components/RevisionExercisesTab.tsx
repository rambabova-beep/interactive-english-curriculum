import React, { useState, useEffect, useMemo } from 'react';
import {
  Layers,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Award,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Check,
  Zap,
  Clock,
  Send,
  Trophy,
} from 'lucide-react';
import {
  REVISION_SORTING_CATEGORIES,
  REVISION_SORTING_ITEMS,
  REVISION_TRANSFORMATION_ITEMS,
  REVISION_SPEED_MATCH_ITEMS,
  REVISION_CLOZE_PARAGRAPHS,
  REVISION_CLOZE_OPTIONS,
  RevisionSortingItem,
  RevisionSortingCategory,
} from '../data/revisionExercisesData';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface RevisionExercisesTabProps {
  onScoreUpdate?: (score: number, total: number, completed: boolean) => void;
  onNavigateToExam?: () => void;
}

export const RevisionExercisesTab: React.FC<RevisionExercisesTabProps> = ({
  onScoreUpdate,
  onNavigateToExam,
}) => {
  const [activeExerciseMode, setActiveExerciseMode] = useState<
    'sorter' | 'transformation' | 'speed-match' | 'cloze'
  >('sorter');

  // =========================================================================
  // EXERCISE 1: CONCEPT SORTER STATE (20 items -> 4 categories)
  // =========================================================================
  const [sortingAssignments, setSortingAssignments] = useState<Record<string, string>>(() => {
    try {
      const stored = localStorage.getItem('gateway_b1_rev_sorting_assignments');
      if (stored) return JSON.parse(stored);
    } catch {}
    return {};
  });
  const [sortingChecked, setSortingChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_rev_sorting_checked') === 'true';
    } catch {
      return false;
    }
  });

  const handleAssignWord = (itemId: string, categoryId: string) => {
    if (sortingChecked) setSortingChecked(false);
    setSortingAssignments((prev) => {
      const next = { ...prev };
      if (next[itemId] === categoryId) {
        delete next[itemId];
      } else {
        next[itemId] = categoryId;
      }
      try {
        localStorage.setItem('gateway_b1_rev_sorting_assignments', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleCheckSorting = () => {
    setSortingChecked(true);
    try {
      localStorage.setItem('gateway_b1_rev_sorting_checked', 'true');
    } catch {}
    let correct = 0;
    REVISION_SORTING_ITEMS.forEach((item) => {
      if (sortingAssignments[item.id] === item.category) correct++;
    });
    if (correct >= 18) {
      triggerCelebrationConfetti({ particleMultiplier: 0.8 });
    }
  };

  const handleResetSorting = () => {
    setSortingAssignments({});
    setSortingChecked(false);
    try {
      localStorage.removeItem('gateway_b1_rev_sorting_assignments');
      localStorage.removeItem('gateway_b1_rev_sorting_checked');
    } catch {}
  };

  const sortingScore = useMemo(() => {
    let count = 0;
    REVISION_SORTING_ITEMS.forEach((item) => {
      if (sortingAssignments[item.id] === item.category) count++;
    });
    return count;
  }, [sortingAssignments]);

  // =========================================================================
  // EXERCISE 2: SENTENCE TRANSFORMATION & ERROR FIXER (12 items)
  // =========================================================================
  const [transformationAnswers, setTransformationAnswers] = useState<Record<number, number>>(() => {
    try {
      const stored = localStorage.getItem('gateway_b1_rev_transformation_answers');
      if (stored) return JSON.parse(stored);
    } catch {}
    return {};
  });
  const [transformationChecked, setTransformationChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_rev_transformation_checked') === 'true';
    } catch {
      return false;
    }
  });

  const handleSelectTransformation = (itemId: number, optionIdx: number) => {
    setTransformationAnswers((prev) => {
      const next = { ...prev, [itemId]: optionIdx };
      try {
        localStorage.setItem('gateway_b1_rev_transformation_answers', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleCheckTransformation = () => {
    setTransformationChecked(true);
    try {
      localStorage.setItem('gateway_b1_rev_transformation_checked', 'true');
    } catch {}
    let correct = 0;
    REVISION_TRANSFORMATION_ITEMS.forEach((item) => {
      if (transformationAnswers[item.id] === item.correctOptionIndex) correct++;
    });
    if (correct >= 10) {
      triggerCelebrationConfetti({ particleMultiplier: 0.8 });
    }
  };

  const handleResetTransformation = () => {
    setTransformationAnswers({});
    setTransformationChecked(false);
    try {
      localStorage.removeItem('gateway_b1_rev_transformation_answers');
      localStorage.removeItem('gateway_b1_rev_transformation_checked');
    } catch {}
  };

  const transformationScore = useMemo(() => {
    let count = 0;
    REVISION_TRANSFORMATION_ITEMS.forEach((item) => {
      if (transformationAnswers[item.id] === item.correctOptionIndex) count++;
    });
    return count;
  }, [transformationAnswers]);

  // =========================================================================
  // EXERCISE 3: SPEED MATCH TERMINOLOGY (12 pairs)
  // =========================================================================
  const [speedMatchSelectedTerm, setSpeedMatchSelectedTerm] = useState<string | null>(null);
  const [speedMatchCompletedPairs, setSpeedMatchCompletedPairs] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('gateway_b1_rev_speed_match');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [];
  });

  const handleSelectTerm = (id: string) => {
    setSpeedMatchSelectedTerm(id);
  };

  const handleMatchWithMeaning = (targetId: string) => {
    if (!speedMatchSelectedTerm) return;
    if (speedMatchSelectedTerm === targetId) {
      setSpeedMatchCompletedPairs((prev) => {
        if (prev.includes(targetId)) return prev;
        const next = [...prev, targetId];
        try {
          localStorage.setItem('gateway_b1_rev_speed_match', JSON.stringify(next));
        } catch {}
        if (next.length === REVISION_SPEED_MATCH_ITEMS.length) {
          triggerCelebrationConfetti({ particleMultiplier: 0.9 });
        }
        return next;
      });
      setSpeedMatchSelectedTerm(null);
    } else {
      setSpeedMatchSelectedTerm(null);
    }
  };

  const handleResetSpeedMatch = () => {
    setSpeedMatchCompletedPairs([]);
    setSpeedMatchSelectedTerm(null);
    try {
      localStorage.removeItem('gateway_b1_rev_speed_match');
    } catch {}
  };

  // =========================================================================
  // EXERCISE 4: CLOZE READING (4 gaps)
  // =========================================================================
  const [clozeAnswers, setClozeAnswers] = useState<Record<string, string>>(() => {
    try {
      const stored = localStorage.getItem('gateway_b1_rev_cloze_answers');
      if (stored) return JSON.parse(stored);
    } catch {}
    return {};
  });
  const [clozeChecked, setClozeChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_rev_cloze_checked') === 'true';
    } catch {
      return false;
    }
  });

  const handleSelectCloze = (gapKey: string, val: string) => {
    if (clozeChecked) setClozeChecked(false);
    setClozeAnswers((prev) => {
      const next = { ...prev, [gapKey]: val };
      try {
        localStorage.setItem('gateway_b1_rev_cloze_answers', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleCheckCloze = () => {
    setClozeChecked(true);
    try {
      localStorage.setItem('gateway_b1_rev_cloze_checked', 'true');
    } catch {}
    let correct = 0;
    REVISION_CLOZE_PARAGRAPHS.forEach((p) => {
      if (clozeAnswers[p.gapKey] === p.targetAnswer) correct++;
    });
    if (correct === 4) {
      triggerCelebrationConfetti({ particleMultiplier: 0.8 });
    }
  };

  const handleResetCloze = () => {
    setClozeAnswers({});
    setClozeChecked(false);
    try {
      localStorage.removeItem('gateway_b1_rev_cloze_answers');
      localStorage.removeItem('gateway_b1_rev_cloze_checked');
    } catch {}
  };

  const clozeScore = useMemo(() => {
    let count = 0;
    REVISION_CLOZE_PARAGRAPHS.forEach((p) => {
      if (clozeAnswers[p.gapKey] === p.targetAnswer) count++;
    });
    return count;
  }, [clozeAnswers]);

  // =========================================================================
  // OVERALL REVISION EXERCISES SCORE
  // =========================================================================
  // Sorter: 10 pts max (20 items * 0.5)
  // Transformation: 15 pts max (12 items * 1.25)
  // Speed Match: 10 pts max (12 items * 0.833)
  // Cloze: 5 pts max (4 items * 1.25)
  // Total = 40 Points
  const totalEarnedPoints = useMemo(() => {
    const sPts = Math.round((sortingScore / 20) * 10 * 10) / 10;
    const tPts = Math.round((transformationScore / 12) * 15 * 10) / 10;
    const mPts = Math.round((speedMatchCompletedPairs.length / 12) * 10 * 10) / 10;
    const cPts = Math.round((clozeScore / 4) * 5 * 10) / 10;
    return Math.min(40, Math.round((sPts + tPts + mPts + cPts) * 10) / 10);
  }, [sortingScore, transformationScore, speedMatchCompletedPairs.length, clozeScore]);

  const isCompleted = sortingChecked && transformationChecked && speedMatchCompletedPairs.length >= 8;

  useEffect(() => {
    if (onScoreUpdate) {
      onScoreUpdate(totalEarnedPoints, 40, isCompleted);
    }
  }, [totalEarnedPoints, isCompleted, onScoreUpdate]);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Exercise Banner */}
      <section className="bg-linear-to-r from-amber-500 via-orange-500 to-rose-500 text-slate-950 rounded-3xl p-6 sm:p-8 border-2 border-slate-950 shadow-[0_8px_0_0_#0f172a]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 text-amber-300 text-xs font-black uppercase tracking-wider mb-2">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Interactive Practice Zone</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight font-display text-slate-950">
              Interactive Revision Exercises: Lessons 1–17
            </h1>
            <p className="mt-1 text-xs sm:text-sm md:text-base font-bold text-slate-900 max-w-2xl">
              Sharpen your grammar accuracy, idiomatic recall, error detection, and register before the 40-question milestone test.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl border-2 border-slate-950 shadow-sm shrink-0">
            <Trophy className="w-7 h-7 text-amber-600" />
            <div>
              <div className="text-[11px] font-black uppercase tracking-wider text-slate-600">
                Exercises Score
              </div>
              <div className="text-xl sm:text-2xl font-black text-slate-950">
                {totalEarnedPoints} <span className="text-sm font-bold text-slate-500">/ 40 pts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-slate-950/20">
          <button
            type="button"
            onClick={() => setActiveExerciseMode('sorter')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-black border-2 border-slate-950 transition-all cursor-pointer flex items-center gap-2 ${
              activeExerciseMode === 'sorter'
                ? 'bg-white text-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-white/40 hover:bg-white/70 text-slate-950'
            }`}
          >
            <span>1. Concept Sorter</span>
            <span className="text-[10px] bg-slate-950 text-amber-300 px-1.5 py-0.5 rounded-full font-bold">
              {sortingScore}/20
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveExerciseMode('transformation')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-black border-2 border-slate-950 transition-all cursor-pointer flex items-center gap-2 ${
              activeExerciseMode === 'transformation'
                ? 'bg-white text-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-white/40 hover:bg-white/70 text-slate-950'
            }`}
          >
            <span>2. Error Transformation</span>
            <span className="text-[10px] bg-slate-950 text-amber-300 px-1.5 py-0.5 rounded-full font-bold">
              {transformationScore}/12
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveExerciseMode('speed-match')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-black border-2 border-slate-950 transition-all cursor-pointer flex items-center gap-2 ${
              activeExerciseMode === 'speed-match'
                ? 'bg-white text-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-white/40 hover:bg-white/70 text-slate-950'
            }`}
          >
            <span>3. Terminology Match</span>
            <span className="text-[10px] bg-slate-950 text-amber-300 px-1.5 py-0.5 rounded-full font-bold">
              {speedMatchCompletedPairs.length}/12
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveExerciseMode('cloze')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-black border-2 border-slate-950 transition-all cursor-pointer flex items-center gap-2 ${
              activeExerciseMode === 'cloze'
                ? 'bg-white text-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-white/40 hover:bg-white/70 text-slate-950'
            }`}
          >
            <span>4. Cloze Synthesis</span>
            <span className="text-[10px] bg-slate-950 text-amber-300 px-1.5 py-0.5 rounded-full font-bold">
              {clozeScore}/4
            </span>
          </button>
        </div>
      </section>

      {/* EXERCISE 1: CONCEPT SORTER */}
      {activeExerciseMode === 'sorter' && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase text-blue-700 tracking-wider">
                Exercise 1 of 4 • 20 Concept Cards
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 font-display">
                Curriculum Concept & Category Sorter
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Assign each expression to its correct curriculum category. Click a word, then click the target category box to place it!
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetSorting}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleCheckSorting}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Check Answers ({sortingScore}/20)</span>
              </button>
            </div>
          </div>

          {/* 4 Category Bins */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {REVISION_SORTING_CATEGORIES.map((cat) => {
              const assignedItems = REVISION_SORTING_ITEMS.filter(
                (item) => sortingAssignments[item.id] === cat.id
              );
              return (
                <div
                  key={cat.id}
                  className={`p-4 rounded-2xl border-2 flex flex-col justify-between min-h-[220px] ${cat.colorClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-black text-sm">{cat.label}</h3>
                      <span className="text-[10px] font-black bg-white px-2 py-0.5 rounded-full border border-slate-300">
                        {assignedItems.length}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold opacity-80 mb-2">{cat.labelMk}</div>
                    <p className="text-[10px] opacity-75 mb-3 leading-tight">{cat.description}</p>

                    {/* Assigned Cards in this Category */}
                    <div className="space-y-1.5">
                      {assignedItems.map((item) => {
                        const isCorrect = item.category === cat.id;
                        return (
                          <div
                            key={item.id}
                            className={`p-2 rounded-xl text-xs font-bold border flex items-center justify-between gap-1.5 transition-all ${
                              sortingChecked
                                ? isCorrect
                                  ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                                  : 'bg-rose-100 border-rose-400 text-rose-950'
                                : 'bg-white border-slate-300 text-slate-900'
                            }`}
                          >
                            <span className="text-[11px] font-bold leading-tight">{item.word}</span>
                            <button
                              type="button"
                              onClick={() => handleAssignWord(item.id, cat.id)}
                              className="text-slate-400 hover:text-slate-700 text-xs px-1 cursor-pointer"
                              title="Remove card"
                            >
                              ✕
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unassigned Word Bank */}
          <div>
            <h4 className="text-xs font-black uppercase text-slate-600 tracking-wider mb-2">
              Word Bank (Click category buttons to assign):
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {REVISION_SORTING_ITEMS.map((item) => {
                const assignedCat = sortingAssignments[item.id];
                return (
                  <div
                    key={item.id}
                    className={`p-3 rounded-2xl border-2 transition-all ${
                      assignedCat
                        ? 'bg-slate-100/70 border-slate-300 opacity-60'
                        : 'bg-white border-slate-900 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-black text-slate-500 uppercase">
                        {item.lessonTag}
                      </span>
                      {assignedCat && (
                        <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-slate-950 text-white uppercase">
                          Assigned
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-black text-slate-950 mt-1">{item.word}</div>
                    <div className="text-[10px] text-slate-500 italic mt-0.5">{item.hintMk}</div>

                    {/* Quick Category Buttons */}
                    <div className="mt-2.5 grid grid-cols-2 gap-1">
                      {REVISION_SORTING_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleAssignWord(item.id, cat.id)}
                          className={`text-[9px] font-bold py-1 px-1 rounded-lg border text-center transition-colors cursor-pointer truncate ${
                            assignedCat === cat.id
                              ? 'bg-slate-950 text-white border-slate-950'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                          title={`Assign to ${cat.label}`}
                        >
                          {cat.label.split('&')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* EXERCISE 2: SENTENCE TRANSFORMATION & ERROR FIXER */}
      {activeExerciseMode === 'transformation' && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase text-rose-700 tracking-wider">
                Exercise 2 of 4 • 12 High-Yield Error Fixers
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 font-display">
                Sentence Transformation & Error Correction
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Spot the exact grammatical pitfall and choose the correct standard transformation.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetTransformation}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleCheckTransformation}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Check All ({transformationScore}/12)</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {REVISION_TRANSFORMATION_ITEMS.map((item) => {
              const selectedIdx = transformationAnswers[item.id];
              const isAnswered = selectedIdx !== undefined;
              const isCorrect = selectedIdx === item.correctOptionIndex;

              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    transformationChecked && isAnswered
                      ? isCorrect
                        ? 'bg-emerald-50/70 border-emerald-400'
                        : 'bg-rose-50/70 border-rose-400'
                      : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      Challenge {item.id} • {item.lessonTag}
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 italic">
                      🇲🇰 {item.hintMk}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800">
                    <span className="text-rose-600 font-black mr-1">Incorrect:</span>
                    "{item.incorrectSentence}"
                  </div>

                  {/* Multiple Choice Options */}
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.multipleChoiceOptions.map((opt, optIdx) => {
                      const isSelected = selectedIdx === optIdx;
                      let btnStyle = 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200';
                      if (isSelected) {
                        btnStyle = 'bg-slate-950 text-white border-slate-950 shadow-xs';
                      }
                      if (transformationChecked) {
                        if (optIdx === item.correctOptionIndex) {
                          btnStyle = 'bg-emerald-500 text-white border-emerald-700 font-black';
                        } else if (isSelected) {
                          btnStyle = 'bg-rose-500 text-white border-rose-700 line-through';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectTransformation(item.id, optIdx)}
                          className={`p-2.5 rounded-xl text-xs font-bold border text-left transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {transformationChecked && optIdx === item.correctOptionIndex && (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation after checking */}
                  {transformationChecked && (
                    <div className="mt-3 text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200 leading-relaxed">
                      <span className="font-bold text-slate-900">Grammar Rule: </span>
                      {item.ruleExplanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* EXERCISE 3: SPEED MATCH TERMINOLOGY */}
      {activeExerciseMode === 'speed-match' && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase text-amber-600 tracking-wider">
                Exercise 3 of 4 • 12 Milestone Key Terms
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 font-display">
                Speed Terminology & Idiom Match Challenge
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Select an English term on the left, then click its corresponding definition or Macedonian meaning on the right!
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetSpeedMatch}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Match Score Meter */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-black text-amber-950">
            <span>Pairs Completed: {speedMatchCompletedPairs.length} of {REVISION_SPEED_MATCH_ITEMS.length}</span>
            <span>{Math.round((speedMatchCompletedPairs.length / REVISION_SPEED_MATCH_ITEMS.length) * 100)}% Mastered</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: English Terms */}
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-600 mb-2">
                Step 1: Choose English Concept / Idiom
              </h3>
              {REVISION_SPEED_MATCH_ITEMS.map((item) => {
                const isMatched = speedMatchCompletedPairs.includes(item.id);
                const isSelected = speedMatchSelectedTerm === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleSelectTerm(item.id)}
                    className={`w-full p-3 rounded-2xl border-2 text-left font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between ${
                      isMatched
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-950 line-through opacity-70 cursor-not-allowed'
                        : isSelected
                        ? 'bg-amber-400 border-slate-950 text-slate-950 shadow-md scale-[1.02]'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-300 text-slate-900'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-black uppercase text-slate-500 block">
                        {item.category} • {item.lessonTag}
                      </span>
                      <span className="font-black text-sm">{item.term}</span>
                    </div>
                    {isMatched ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Column: Definitions / Macedonian Meanings */}
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-600 mb-2">
                Step 2: Match with Meaning / Definition
              </h3>
              {REVISION_SPEED_MATCH_ITEMS.map((item) => {
                const isMatched = speedMatchCompletedPairs.includes(item.id);

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleMatchWithMeaning(item.id)}
                    className={`w-full p-3 rounded-2xl border-2 text-left font-medium text-xs transition-all cursor-pointer flex flex-col justify-between ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 opacity-60 cursor-not-allowed'
                        : speedMatchSelectedTerm
                        ? 'bg-white hover:bg-amber-50 hover:border-amber-400 border-slate-300 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="font-black text-indigo-900 text-xs">
                      🇲🇰 {item.mkMeaning}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                      {item.definition}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* EXERCISE 4: CLOZE SYNTHESIS */}
      {activeExerciseMode === 'cloze' && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase text-purple-700 tracking-wider">
                Exercise 4 of 4 • Synthesis Cloze Passage
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 font-display">
                The Architecture of Fluency: Lessons 1–17 Mastery
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Complete the milestone summary passage tracing the grammatical and conversational journey of the curriculum.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetCloze}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleCheckCloze}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Check Cloze ({clozeScore}/4)</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {REVISION_CLOZE_PARAGRAPHS.map((p) => {
              const selectedAnswer = clozeAnswers[p.gapKey];
              const isCorrect = selectedAnswer === p.targetAnswer;

              return (
                <div key={p.id} className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-black ${p.badgeBg}`}>
                      {p.badgeText}
                    </span>
                    {clozeChecked && (
                      <span className={`text-xs font-black flex items-center gap-1 ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        {isCorrect ? 'Correct!' : 'Incorrect'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {p.textBefore}{' '}
                    <span className="inline-block my-1 font-bold">
                      <select
                        value={selectedAnswer || ''}
                        onChange={(e) => handleSelectCloze(p.gapKey, e.target.value)}
                        className={`px-3 py-1.5 rounded-xl border-2 font-black text-xs sm:text-sm cursor-pointer outline-hidden transition-all ${
                          clozeChecked
                            ? isCorrect
                              ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                              : 'bg-rose-100 border-rose-600 text-rose-950'
                            : 'bg-white border-slate-900 text-slate-950'
                        }`}
                      >
                        <option value="">-- Choose Milestone Concept --</option>
                        {REVISION_CLOZE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </span>{' '}
                    {p.textAfter}
                  </p>

                  {clozeChecked && (
                    <div className="text-xs text-slate-600 italic pl-1 border-t border-slate-200 pt-2">
                      💡 {p.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Action Footer */}
      {onNavigateToExam && (
        <section className="p-6 rounded-3xl bg-slate-950 text-white border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black font-display text-white">
              Ready to take the milestone test?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              You have completed interactive revision exercises. Test your skills on the 40-question milestone assessment!
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateToExam}
            className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center gap-2 self-start sm:self-auto shrink-0"
          >
            <Award className="w-4 h-4" />
            <span>Launch Milestone Exam (40 Qs)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}
    </div>
  );
};
