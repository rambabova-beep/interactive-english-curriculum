import React, { useState } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, ArrowRight, ShieldCheck, AlertTriangle, Users, Volume2 } from 'lucide-react';
import { CurriculumUnit, RelationshipSorterItem } from '../types';

interface RelationshipSorterTabProps {
  currentUnit: CurriculumUnit;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab?: () => void;
}

export const RelationshipSorterTab: React.FC<RelationshipSorterTabProps> = ({
  currentUnit,
  onScoreUpdate,
  onNextTab,
}) => {
  const sorterConfig = currentUnit.relationshipSorter;
  const items: RelationshipSorterItem[] = sorterConfig?.items || [];
  const totalTokens = items.length;

  // Placements: item.id -> 'green_flags' | 'red_flags' | 'circles'
  const [placements, setPlacements] = useState<Record<string, 'green_flags' | 'red_flags' | 'circles'>>({});
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [activeDropZone, setActiveDropZone] = useState<'green_flags' | 'red_flags' | 'circles' | null>(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [activeItemForTap, setActiveItemForTap] = useState<string | null>(null);

  const unplacedItems = items.filter((item) => !placements[item.id]);

  const greenPlaced = items.filter((item) => placements[item.id] === 'green_flags');
  const redPlaced = items.filter((item) => placements[item.id] === 'red_flags');
  const circlesPlaced = items.filter((item) => placements[item.id] === 'circles');

  // Drag handlers
  const handleDragStart = (id: string) => {
    setDraggedItemId(id);
  };

  const handleDragEnd = () => {
    setDraggedItemId(null);
    setActiveDropZone(null);
  };

  const handleDragOver = (e: React.DragEvent, zone: 'green_flags' | 'red_flags' | 'circles') => {
    e.preventDefault();
    if (activeDropZone !== zone) {
      setActiveDropZone(zone);
    }
  };

  const handleDragLeave = () => {
    setActiveDropZone(null);
  };

  const handleDrop = (e: React.DragEvent, zone: 'green_flags' | 'red_flags' | 'circles') => {
    e.preventDefault();
    if (draggedItemId) {
      placeItem(draggedItemId, zone);
    }
    setDraggedItemId(null);
    setActiveDropZone(null);
  };

  const placeItem = (id: string, zone: 'green_flags' | 'red_flags' | 'circles') => {
    const updated = { ...placements, [id]: zone };
    setPlacements(updated);
    setActiveItemForTap(null);

    // Calculate live score
    let correctCount = 0;
    items.forEach((item) => {
      if (updated[item.id] === item.category) {
        correctCount += 1;
      }
    });

    const isDone = Object.keys(updated).length === totalTokens;
    onScoreUpdate(correctCount, totalTokens, isDone);
  };

  const removeItem = (id: string) => {
    const updated = { ...placements };
    delete updated[id];
    setPlacements(updated);

    let correctCount = 0;
    items.forEach((item) => {
      if (updated[item.id] === item.category) {
        correctCount += 1;
      }
    });
    onScoreUpdate(correctCount, totalTokens, false);
    setHasChecked(false);
  };

  const handleCheck = () => {
    setHasChecked(true);
    let correctCount = 0;
    items.forEach((item) => {
      if (placements[item.id] === item.category) {
        correctCount += 1;
      }
    });
    const isDone = Object.keys(placements).length === totalTokens;
    onScoreUpdate(correctCount, totalTokens, isDone);
  };

  const handleReset = () => {
    setPlacements({});
    setHasChecked(false);
    setActiveItemForTap(null);
    onScoreUpdate(0, totalTokens, false);
  };

  // Pronounce word
  const speakWord = (word: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-GB';
      window.speechSynthesis.speak(utterance);
    }
  };

  // Calculate score
  let currentScore = 0;
  items.forEach((item) => {
    if (placements[item.id] === item.category) {
      currentScore += 1;
    }
  });

  const allPlaced = Object.keys(placements).length === totalTokens;
  const isPerfect = currentScore === totalTokens;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header & Instructions Card */}
      <div className="bg-white/95 rounded-[24px] p-5 sm:p-6 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-[0_2px_0_0_#0f172a]">
                Task 1 • Interactive Sorter
              </span>
              <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {totalTokens} Target Tokens
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
              3-Column Relationship Sorter
            </h2>
            <p className="text-sm font-semibold text-slate-600 mt-1">
              Drag tokens or tap to sort values, conflicts, and relationship circles into the right column.
            </p>
          </div>

          {/* Live Score Counter */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-sky-50 border-2 border-slate-900 rounded-[18px] px-4 py-2.5 text-center shadow-[0_3px_0_0_#0f172a]">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                Score
              </span>
              <span className="text-xl font-black text-blue-700 font-display">
                {currentScore} / {totalTokens}
              </span>
            </div>

            <button
              onClick={handleReset}
              title="Reset placements"
              className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-900 rounded-[16px] shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Unassigned Tokens Bank */}
      <div className="bg-white/95 rounded-[24px] p-5 sm:p-6 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Token Bank ({unplacedItems.length} remaining)
            </span>
            {activeItemForTap && (
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full animate-pulse border border-blue-200">
                Tap a column below to place!
              </span>
            )}
          </div>
          <span className="text-[11px] font-bold text-slate-500">
            Tip: Drag tokens or tap to select, then click a column
          </span>
        </div>

        {unplacedItems.length === 0 ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <p className="text-sm font-black text-slate-800">
              All tokens have been placed! Click &quot;Check Placements&quot; below.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            {unplacedItems.map((item) => {
              const isSelectedForTap = activeItemForTap === item.id;
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => handleDragStart(item.id)}
                  onDragEnd={handleDragEnd}
                  onClick={() => setActiveItemForTap(isSelectedForTap ? null : item.id)}
                  className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-[16px] border-2 font-black text-sm cursor-grab active:cursor-grabbing transition-all select-none ${
                    isSelectedForTap
                      ? 'bg-blue-600 text-white border-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-1 ring-2 ring-blue-400'
                      : 'bg-amber-100/90 hover:bg-amber-200 text-slate-900 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5'
                  }`}
                >
                  <span>{item.word}</span>
                  <button
                    type="button"
                    onClick={(e) => speakWord(item.word, e)}
                    className="p-1 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
                    title={`Pronounce ${item.word}`}
                  >
                    <Volume2 className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3 Drop Zone Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Column 1: Green Flags (Values & Bonds) */}
        <div
          onDragOver={(e) => handleDragOver(e, 'green_flags')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'green_flags')}
          onClick={() => {
            if (activeItemForTap) placeItem(activeItemForTap, 'green_flags');
          }}
          className={`rounded-[24px] p-5 border-3 transition-all flex flex-col min-h-[380px] cursor-pointer ${
            activeDropZone === 'green_flags'
              ? 'bg-emerald-100 border-emerald-600 shadow-[0_8px_0_0_#059669] scale-[1.01]'
              : 'bg-emerald-50/90 border-slate-900 shadow-[0_8px_0_0_#0f172a]'
          } ${activeItemForTap ? 'ring-2 ring-emerald-400 hover:bg-emerald-100/80' : ''}`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b-2 border-emerald-900/10">
            <div>
              <div className="flex items-center gap-1.5 text-emerald-800 font-black text-xs uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Green Flags</span>
              </div>
              <h3 className="text-base font-black text-slate-900 font-display leading-tight">
                Values & Bonds
              </h3>
              <p className="text-xs font-semibold text-emerald-900/70 mt-0.5">
                Drop loyalty, honesty, respect...
              </p>
            </div>
            <span className="bg-white text-emerald-800 border-2 border-emerald-900 text-xs font-black px-2.5 py-1 rounded-full shadow-[0_2px_0_0_#059669] shrink-0">
              {greenPlaced.length} / 7
            </span>
          </div>

          {/* Tokens Placed */}
          <div className="flex-1 flex flex-col gap-2">
            {greenPlaced.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-4 text-center border-2 border-dashed border-emerald-300 rounded-[18px]">
                <ShieldCheck className="w-7 h-7 text-emerald-400 mb-1" />
                <p className="text-xs font-bold text-emerald-700">
                  Drop positive virtues & healthy relationship values here
                </p>
              </div>
            ) : (
              greenPlaced.map((item) => {
                const isCorrect = item.category === 'green_flags';
                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeItem(item.id);
                    }}
                    title="Click to remove token back to bank"
                    className={`flex items-center justify-between px-3.5 py-2 rounded-[14px] border-2 font-extrabold text-sm transition-all group ${
                      hasChecked
                        ? isCorrect
                          ? 'bg-emerald-400/90 text-emerald-950 border-emerald-900 shadow-[0_2px_0_0_#065f46]'
                          : 'bg-rose-200 text-rose-950 border-rose-900 shadow-[0_2px_0_0_#9f1239]'
                        : 'bg-white hover:bg-emerald-100/70 text-slate-900 border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                    }`}
                  >
                    <span>{item.word}</span>
                    <span className="text-[10px] font-black uppercase text-slate-500 group-hover:text-rose-600">
                      ✕
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Column 2: Red Flags (Conflicts & Challenges) */}
        <div
          onDragOver={(e) => handleDragOver(e, 'red_flags')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'red_flags')}
          onClick={() => {
            if (activeItemForTap) placeItem(activeItemForTap, 'red_flags');
          }}
          className={`rounded-[24px] p-5 border-3 transition-all flex flex-col min-h-[380px] cursor-pointer ${
            activeDropZone === 'red_flags'
              ? 'bg-rose-100 border-rose-600 shadow-[0_8px_0_0_#e11d48] scale-[1.01]'
              : 'bg-rose-50/90 border-slate-900 shadow-[0_8px_0_0_#0f172a]'
          } ${activeItemForTap ? 'ring-2 ring-rose-400 hover:bg-rose-100/80' : ''}`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b-2 border-rose-900/10">
            <div>
              <div className="flex items-center gap-1.5 text-rose-800 font-black text-xs uppercase tracking-wider mb-1">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Red Flags</span>
              </div>
              <h3 className="text-base font-black text-slate-900 font-display leading-tight">
                Conflicts & Challenges
              </h3>
              <p className="text-xs font-semibold text-rose-900/70 mt-0.5">
                Drop jealousy, betrayal, quarrel...
              </p>
            </div>
            <span className="bg-white text-rose-800 border-2 border-rose-900 text-xs font-black px-2.5 py-1 rounded-full shadow-[0_2px_0_0_#e11d48] shrink-0">
              {redPlaced.length} / 6
            </span>
          </div>

          {/* Tokens Placed */}
          <div className="flex-1 flex flex-col gap-2">
            {redPlaced.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-4 text-center border-2 border-dashed border-rose-300 rounded-[18px]">
                <AlertTriangle className="w-7 h-7 text-rose-400 mb-1" />
                <p className="text-xs font-bold text-rose-700">
                  Drop warning signs, hurdles & interpersonal friction here
                </p>
              </div>
            ) : (
              redPlaced.map((item) => {
                const isCorrect = item.category === 'red_flags';
                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeItem(item.id);
                    }}
                    title="Click to remove token back to bank"
                    className={`flex items-center justify-between px-3.5 py-2 rounded-[14px] border-2 font-extrabold text-sm transition-all group ${
                      hasChecked
                        ? isCorrect
                          ? 'bg-emerald-400/90 text-emerald-950 border-emerald-900 shadow-[0_2px_0_0_#065f46]'
                          : 'bg-rose-200 text-rose-950 border-rose-900 shadow-[0_2px_0_0_#9f1239]'
                        : 'bg-white hover:bg-rose-100/70 text-slate-900 border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                    }`}
                  >
                    <span>{item.word}</span>
                    <span className="text-[10px] font-black uppercase text-slate-500 group-hover:text-rose-600">
                      ✕
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Column 3: Relationship Circles (Types of Connection) */}
        <div
          onDragOver={(e) => handleDragOver(e, 'circles')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'circles')}
          onClick={() => {
            if (activeItemForTap) placeItem(activeItemForTap, 'circles');
          }}
          className={`rounded-[24px] p-5 border-3 transition-all flex flex-col min-h-[380px] cursor-pointer ${
            activeDropZone === 'circles'
              ? 'bg-sky-100 border-sky-600 shadow-[0_8px_0_0_#0284c7] scale-[1.01]'
              : 'bg-sky-50/90 border-slate-900 shadow-[0_8px_0_0_#0f172a]'
          } ${activeItemForTap ? 'ring-2 ring-sky-400 hover:bg-sky-100/80' : ''}`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b-2 border-sky-900/10">
            <div>
              <div className="flex items-center gap-1.5 text-sky-800 font-black text-xs uppercase tracking-wider mb-1">
                <Users className="w-4 h-4 text-sky-600" />
                <span>Relationship Circles</span>
              </div>
              <h3 className="text-base font-black text-slate-900 font-display leading-tight">
                Types of Connection
              </h3>
              <p className="text-xs font-semibold text-sky-900/70 mt-0.5">
                Drop soulmate, peer, classmate...
              </p>
            </div>
            <span className="bg-white text-sky-800 border-2 border-sky-900 text-xs font-black px-2.5 py-1 rounded-full shadow-[0_2px_0_0_#0284c7] shrink-0">
              {circlesPlaced.length} / 6
            </span>
          </div>

          {/* Tokens Placed */}
          <div className="flex-1 flex flex-col gap-2">
            {circlesPlaced.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-4 text-center border-2 border-dashed border-sky-300 rounded-[18px]">
                <Users className="w-7 h-7 text-sky-400 mb-1" />
                <p className="text-xs font-bold text-sky-700">
                  Drop roles & relationship circle categories here
                </p>
              </div>
            ) : (
              circlesPlaced.map((item) => {
                const isCorrect = item.category === 'circles';
                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeItem(item.id);
                    }}
                    title="Click to remove token back to bank"
                    className={`flex items-center justify-between px-3.5 py-2 rounded-[14px] border-2 font-extrabold text-sm transition-all group ${
                      hasChecked
                        ? isCorrect
                          ? 'bg-emerald-400/90 text-emerald-950 border-emerald-900 shadow-[0_2px_0_0_#065f46]'
                          : 'bg-rose-200 text-rose-950 border-rose-900 shadow-[0_2px_0_0_#9f1239]'
                        : 'bg-white hover:bg-sky-100/70 text-slate-900 border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                    }`}
                  >
                    <span>{item.word}</span>
                    <span className="text-[10px] font-black uppercase text-slate-500 group-hover:text-rose-600">
                      ✕
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Action Footer Bar */}
      <div className="bg-white/95 rounded-[24px] p-5 sm:p-6 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          {hasChecked && isPerfect ? (
            <div className="flex items-center gap-2 text-emerald-700">
              <Sparkles className="w-5 h-5 text-amber-500 animate-spin" />
              <span className="font-black text-sm">
                Sensational! All 19 tokens are categorized with 100% precision!
              </span>
            </div>
          ) : hasChecked ? (
            <div className="flex items-center gap-2 text-slate-700">
              <span className="font-bold text-sm">
                Score: {currentScore} / {totalTokens}. Review tokens marked in red, or tap them to fix!
              </span>
            </div>
          ) : (
            <p className="text-xs font-bold text-slate-500">
              {allPlaced
                ? 'All tokens placed! Check your score to lock in Task 1 results.'
                : `Sort the remaining ${unplacedItems.length} tokens to complete Task 1.`}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleCheck}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-black text-sm rounded-[18px] border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Check Placements</span>
          </button>

          {onNextTab && (
            <button
              onClick={onNextTab}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-black text-sm rounded-[18px] border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Next: Collocation Builder</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
