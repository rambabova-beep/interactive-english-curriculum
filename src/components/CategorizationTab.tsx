import React, { useState, useEffect } from 'react';
import { CheckCircle, RotateCcw, HelpCircle, MoveRight, Check, X } from 'lucide-react';
import { Category, SortingWord } from '../types';

interface CategorizationTabProps {
  sortingData?: {
    title: string;
    instructions: string;
    categories: Category[];
    words: SortingWord[];
  } | null;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
}

export const CategorizationTab: React.FC<CategorizationTabProps> = ({
  sortingData,
  onScoreUpdate
}) => {
  // Placement state: map of categoryId -> list of wordIds
  // 'bank' represents unassigned words in the word bank
  const [placements, setPlacements] = useState<Record<string, string[]>>(() => ({
    bank: (sortingData?.words || []).map((w) => w.id),
  }));

  // Selected token for click-to-place accessibility
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);

  // Validation results: map of wordId -> boolean (true: correct, false: incorrect)
  const [validation, setValidation] = useState<Record<string, boolean> | null>(null);
  const [scoreResult, setScoreResult] = useState<{ score: number; total: number } | null>(null);

  // Reset when unit or sortingData changes
  useEffect(() => {
    if (!sortingData?.words) return;
    setPlacements({
      bank: sortingData.words.map((w) => w.id),
      ...Object.fromEntries((sortingData.categories || []).map((c) => [c.id, []])),
    });
    setSelectedWordId(null);
    setValidation(null);
    setScoreResult(null);
    onScoreUpdate(0, sortingData.words.length, false);
  }, [sortingData]);

  if (!sortingData || !sortingData.words || sortingData.words.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500 bg-white rounded-2xl shadow-sm border border-slate-200">
        No categorization activity available for this unit.
      </div>
    );
  }

  // Fast map to lookup word by id
  const wordMap = new Map<string, SortingWord>((sortingData.words || []).map((w) => [w.id, w]));

  // Drag and Drop Handlers
  const handleDragStart = (e: React.DragEvent, wordId: string) => {
    e.dataTransfer.setData('text/plain', wordId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const moveWordToCategory = (wordId: string, targetCatId: string) => {
    setPlacements((prev) => {
      const next: Record<string, string[]> = {};
      // Remove wordId from whatever category it is currently in
      Object.keys(prev).forEach((key) => {
        next[key] = (prev[key] || []).filter((id) => id !== wordId);
      });
      // Add to target category
      if (!next[targetCatId]) {
        next[targetCatId] = [];
      }
      next[targetCatId].push(wordId);
      return next;
    });

    // Clear validation when user moves tokens
    if (validation) {
      setValidation(null);
      setScoreResult(null);
    }
  };

  const handleDrop = (e: React.DragEvent, targetCatId: string) => {
    e.preventDefault();
    const wordId = e.dataTransfer.getData('text/plain');
    if (!wordId) return;
    moveWordToCategory(wordId, targetCatId);
  };

  // Click-to-place interaction
  const handleWordClick = (wordId: string) => {
    if (selectedWordId === wordId) {
      setSelectedWordId(null);
    } else {
      setSelectedWordId(wordId);
    }
  };

  const handleCategoryClick = (targetCatId: string) => {
    if (selectedWordId) {
      moveWordToCategory(selectedWordId, targetCatId);
      setSelectedWordId(null);
    }
  };

  // Check Answers
  const handleValidate = () => {
    const results: Record<string, boolean> = {};
    let correctCount = 0;

    sortingData.words.forEach((item) => {
      // Find which category this word is placed in
      let placedIn: string | null = null;
      Object.entries(placements).forEach(([catId, wordIds]) => {
        const ids = wordIds as string[];
        if (catId !== 'bank' && ids.includes(item.id)) {
          placedIn = catId;
        }
      });

      if (!placedIn) {
        results[item.id] = false;
        return;
      }

      const isCorrect = Array.isArray(item.category)
        ? item.category.includes(placedIn)
        : item.category === placedIn;

      results[item.id] = isCorrect;
      if (isCorrect) {
        correctCount++;
      }
    });

    setValidation(results);
    const total = sortingData.words.length;
    setScoreResult({ score: correctCount, total });
    onScoreUpdate(correctCount, total, true);
  };

  const handleReset = () => {
    setPlacements({
      bank: sortingData.words.map((w) => w.id),
      ...Object.fromEntries(sortingData.categories.map((c) => [c.id, []])),
    });
    setSelectedWordId(null);
    setValidation(null);
    setScoreResult(null);
    onScoreUpdate(0, sortingData.words.length, false);
  };

  const bankWordIds = placements['bank'] || [];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header card */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              {sortingData.title}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {sortingData.instructions}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              id="validate-sort-btn"
              onClick={handleValidate}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Check Answers</span>
            </button>
            <button
              id="reset-sort-btn"
              onClick={handleReset}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Score banner */}
        {scoreResult && (
          <div
            className={`mt-4 p-3.5 rounded-xl border flex items-center justify-between ${
              scoreResult.score === scoreResult.total
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-indigo-50 border-indigo-200 text-indigo-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-base">
                Score: {scoreResult.score} / {scoreResult.total}
              </span>
              <span className="text-xs font-medium opacity-80">
                ({Math.round((scoreResult.score / scoreResult.total) * 100)}% accuracy)
              </span>
            </div>
            <span className="text-xs font-semibold">
              {scoreResult.score === scoreResult.total
                ? 'Outstanding work! All descriptors are categorized correctly.'
                : 'Review the tokens marked with red borders and try placing them again.'}
            </span>
          </div>
        )}
      </div>

      {/* Word Bank */}
      <div
        id="word-bank-container"
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, 'bank')}
        onClick={() => handleCategoryClick('bank')}
        className={`bg-slate-100/90 border-2 ${
          selectedWordId ? 'border-dashed border-indigo-300' : 'border-slate-200'
        } rounded-2xl p-4 sm:p-5 min-h-[110px] transition-colors`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Word Bank ({bankWordIds.length} remaining)
            </span>
            <span className="text-xs text-slate-400">
              Drag or tap a token to select & place
            </span>
          </div>
          {selectedWordId && (
            <span className="text-xs font-semibold text-indigo-600 animate-pulse">
              Token selected: Tap any box to place!
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {bankWordIds.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-2">
              All words have been placed in the categories below!
            </p>
          ) : (
            bankWordIds.map((id) => {
              const wordObj = wordMap.get(id);
              if (!wordObj) return null;
              const isSelected = selectedWordId === id;
              return (
                <div
                  key={id}
                  id={`token-${id}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleWordClick(id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-grab active:cursor-grabbing transition-all select-none border shadow-2xs ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-700 ring-2 ring-indigo-400 scale-105'
                      : 'bg-white text-slate-800 hover:bg-indigo-50/60 border-slate-300 hover:border-indigo-300'
                  }`}
                >
                  {wordObj.word}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Category Drop Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sortingData.categories.map((category) => {
          const placedWordIds = placements[category.id] || [];
          const isTargetActive = selectedWordId !== null;

          return (
            <div
              key={category.id}
              id={`zone-${category.id}`}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, category.id)}
              onClick={() => handleCategoryClick(category.id)}
              className={`bg-white rounded-2xl border-2 transition-all p-4 flex flex-col min-h-[260px] ${
                isTargetActive
                  ? 'border-dashed border-indigo-400 bg-indigo-50/20 hover:bg-indigo-50/40 cursor-pointer'
                  : 'border-slate-200 shadow-xs'
              }`}
            >
              <div className="border-b border-slate-100 pb-2.5 mb-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-800 text-sm font-display">
                    {category.label}
                  </h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {placedWordIds.length}
                  </span>
                </div>
                {category.description && (
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                    {category.description}
                  </p>
                )}
              </div>

              {/* Tokens Placed in this Category */}
              <div className="flex-1 flex flex-wrap gap-2 content-start">
                {placedWordIds.map((id) => {
                  const wordObj = wordMap.get(id);
                  if (!wordObj) return null;

                  const isSelected = selectedWordId === id;
                  const valStatus = validation ? validation[id] : null;

                  let badgeStyle = 'bg-slate-50 border-slate-300 text-slate-800';
                  if (valStatus === true) {
                    badgeStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800';
                  } else if (valStatus === false) {
                    badgeStyle = 'bg-rose-50 border-rose-400 text-rose-800';
                  }

                  return (
                    <div
                      key={id}
                      id={`token-placed-${id}`}
                      draggable
                      onDragStart={(e) => handleDragStart(e, id)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWordClick(id);
                      }}
                      className={`group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-grab select-none transition-all ${badgeStyle} ${
                        isSelected ? 'ring-2 ring-indigo-500 scale-105' : ''
                      }`}
                    >
                      <span>{wordObj.word}</span>
                      {valStatus === true && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                      {valStatus === false && <X className="w-3.5 h-3.5 text-rose-600" />}
                      
                      {/* Return to bank icon */}
                      <button
                        type="button"
                        title="Return to word bank"
                        onClick={(e) => {
                          e.stopPropagation();
                          moveWordToCategory(id, 'bank');
                        }}
                        className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600 ml-0.5 transition-opacity"
                      >
                        &times;
                      </button>
                    </div>
                  );
                })}

                {placedWordIds.length === 0 && (
                  <div className="w-full h-28 flex flex-col items-center justify-center text-center text-xs text-slate-300 border border-dashed border-slate-200 rounded-xl">
                    <span>Drop descriptors here</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
