import React, { useState } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, HelpCircle, Layers, ArrowRight, ArrowLeft } from 'lucide-react';
import { RuleSortingItem, CurriculumUnit } from '../types';

interface RuleSignalSorterTabProps {
  currentUnit: CurriculumUnit;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab?: () => void;
}

export const RuleSignalSorterTab: React.FC<RuleSignalSorterTabProps> = ({
  currentUnit,
  onScoreUpdate,
  onNextTab,
}) => {
  const items: RuleSortingItem[] = currentUnit.ruleSorting?.items || [];
  const totalItems = items.length;

  // Placements: item.id -> 'present_simple' | 'present_continuous' | null
  const [placements, setPlacements] = useState<Record<string, 'present_simple' | 'present_continuous'>>({});
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [activeDropZone, setActiveDropZone] = useState<'present_simple' | 'present_continuous' | null>(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'rule' | 'time_signal'>('all');
  const [activeItemForTap, setActiveItemForTap] = useState<string | null>(null);

  // Unplaced items
  const unplacedItems = items.filter((item) => !placements[item.id]);
  const filteredUnplaced = unplacedItems.filter((item) => {
    if (selectedFilter === 'all') return true;
    return item.type === selectedFilter;
  });

  const simplePlaced = items.filter((item) => placements[item.id] === 'present_simple');
  const continuousPlaced = items.filter((item) => placements[item.id] === 'present_continuous');

  // Drag handlers
  const handleDragStart = (id: string) => {
    setDraggedItemId(id);
  };

  const handleDragEnd = () => {
    setDraggedItemId(null);
    setActiveDropZone(null);
  };

  const handleDragOver = (e: React.DragEvent, zone: 'present_simple' | 'present_continuous') => {
    e.preventDefault();
    if (activeDropZone !== zone) {
      setActiveDropZone(zone);
    }
  };

  const handleDragLeave = () => {
    setActiveDropZone(null);
  };

  const handleDrop = (e: React.DragEvent, zone: 'present_simple' | 'present_continuous') => {
    e.preventDefault();
    if (draggedItemId) {
      placeItem(draggedItemId, zone);
    }
    setDraggedItemId(null);
    setActiveDropZone(null);
  };

  const placeItem = (id: string, zone: 'present_simple' | 'present_continuous') => {
    const updated = { ...placements, [id]: zone };
    setPlacements(updated);
    setActiveItemForTap(null);
    setHasChecked(false);
  };

  const removeItem = (id: string) => {
    const updated = { ...placements };
    delete updated[id];
    setPlacements(updated);
    setHasChecked(false);
  };

  const handleCheckAnswers = () => {
    setHasChecked(true);
    let correctCount = 0;
    items.forEach((item) => {
      if (placements[item.id] === item.category) {
        correctCount++;
      }
    });
    const completed = Object.keys(placements).length === totalItems && correctCount === totalItems;
    onScoreUpdate(correctCount, totalItems, completed);
  };

  const handleReset = () => {
    setPlacements({});
    setHasChecked(false);
    setActiveItemForTap(null);
    onScoreUpdate(0, totalItems, false);
  };

  const correctCount = items.filter((item) => placements[item.id] === item.category).length;
  const isAllPlaced = Object.keys(placements).length === totalItems;
  const isPerfect = isAllPlaced && correctCount === totalItems && hasChecked;

  return (
    <section id="grammar-rule-sorter" className="max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_rgba(15,23,42,0.06)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-amber-300 text-slate-950 text-xs font-black uppercase tracking-wider mb-2.5 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <Layers className="w-3.5 h-3.5 text-slate-900" />
              <span>Exercise 1 • Grammar Rules & Time Signals</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight font-display">
              {currentUnit.ruleSorting?.title || "Grammar Rule & Time Signal Sorter"}
            </h2>
            <p className="text-sm font-medium text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Drag each rule description and time adverb into either <strong className="text-emerald-700 font-extrabold">Present Simple</strong> (habits & permanent states) or <strong className="text-blue-700 font-extrabold">Present Continuous</strong> (actions happening right now & temporary trends).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-sky-50 border-2 border-slate-900 rounded-2xl px-4 py-2.5 text-center min-w-[110px] shadow-[0_3px_0_0_#0f172a]">
              <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block">Sorted</span>
              <span className="text-lg font-black text-slate-900 font-display">
                {Object.keys(placements).length} / {totalItems}
              </span>
            </div>
            <button
              id="sorter-reset-btn"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-black text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-100 border-2 border-slate-900 rounded-2xl transition-all cursor-pointer shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Filter bar for unplaced cards */}
        {unplacedItems.length > 0 && (
          <div className="mt-5 pt-4 border-t-2 border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-slate-500 uppercase">Filter:</span>
              <button
                id="filter-all-cards"
                onClick={() => setSelectedFilter('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                  selectedFilter === 'all'
                    ? 'bg-slate-900 text-white shadow-[0_2px_0_0_#0f172a]'
                    : 'bg-white hover:bg-slate-100 text-slate-800'
                }`}
              >
                All ({unplacedItems.length})
              </button>
              <button
                id="filter-rules-cards"
                onClick={() => setSelectedFilter('rule')}
                className={`px-3 py-1.5 rounded-full text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                  selectedFilter === 'rule'
                    ? 'bg-amber-400 text-slate-950 shadow-[0_2px_0_0_#0f172a]'
                    : 'bg-amber-100/80 hover:bg-amber-200 text-slate-800'
                }`}
              >
                Rules ({unplacedItems.filter((i) => i.type === 'rule').length})
              </button>
              <button
                id="filter-signals-cards"
                onClick={() => setSelectedFilter('time_signal')}
                className={`px-3 py-1.5 rounded-full text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                  selectedFilter === 'time_signal'
                    ? 'bg-sky-400 text-slate-950 shadow-[0_2px_0_0_#0f172a]'
                    : 'bg-sky-100/80 hover:bg-sky-200 text-slate-800'
                }`}
              >
                Signals & Adverbs ({unplacedItems.filter((i) => i.type === 'time_signal').length})
              </button>
            </div>
            <span className="text-xs text-slate-500 font-bold italic">
              Tip: Drag cards into a bucket or tap a card, then tap bucket buttons!
            </span>
          </div>
        )}
      </div>

      {/* Unplaced Cards Bank */}
      {unplacedItems.length > 0 ? (
        <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-6 shadow-[0_6px_0_0_rgba(15,23,42,0.05)]">
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <span>Remaining Cards to Sort ({filteredUnplaced.length})</span>
            </h3>
            {activeItemForTap && (
              <span className="text-xs font-black text-emerald-700 animate-pulse bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-300">
                Card selected! Choose a bucket below.
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {filteredUnplaced.map((item) => {
              const isSelected = activeItemForTap === item.id;
              return (
                <div
                  key={item.id}
                  id={`draggable-item-${item.id}`}
                  draggable
                  onDragStart={() => handleDragStart(item.id)}
                  onDragEnd={handleDragEnd}
                  onClick={() => setActiveItemForTap(isSelected ? null : item.id)}
                  className={`group relative flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-bold transition-all duration-150 cursor-grab active:cursor-grabbing select-none ${
                    isSelected
                      ? 'bg-amber-100 border-slate-900 ring-2 ring-slate-900 shadow-[0_4px_0_0_#0f172a] scale-102'
                      : 'bg-white hover:bg-slate-50 border-slate-900/40 hover:border-slate-900 text-slate-800 shadow-[0_3px_0_0_rgba(15,23,42,0.15)] hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    className={`text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded-md shrink-0 border border-slate-900/30 ${
                      item.type === 'rule'
                        ? 'bg-amber-200 text-amber-950'
                        : 'bg-sky-200 text-sky-950'
                    }`}
                  >
                    {item.type === 'rule' ? 'Rule' : 'Signal'}
                  </span>
                  <span className="font-extrabold text-slate-950">{item.text}</span>

                  {/* Tap-to-place quick action controls on mobile/click */}
                  {isSelected && (
                    <div className="flex items-center gap-1 pl-2 border-l border-slate-300">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          placeItem(item.id, 'present_simple');
                        }}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-black border border-slate-900 shadow-2xs cursor-pointer"
                      >
                        → Simple
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          placeItem(item.id, 'present_continuous');
                        }}
                        className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[11px] font-black border border-slate-900 shadow-2xs cursor-pointer"
                      >
                        → Continuous
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="p-4 bg-emerald-50 border-2 border-emerald-300 rounded-[24px] flex items-center justify-between shadow-[0_4px_0_0_rgba(16,185,129,0.2)]">
          <div className="flex items-center gap-2 text-emerald-950 font-black text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>All {totalItems} items have been placed in buckets! Click &quot;Check Answers&quot; below to verify.</span>
          </div>
        </div>
      )}

      {/* Two Buckets Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Bucket 1: Present Simple */}
        <div
          id="bucket-present-simple"
          onDragOver={(e) => handleDragOver(e, 'present_simple')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'present_simple')}
          className={`flex flex-col rounded-[24px] border-3 transition-all duration-200 bg-white ${
            activeDropZone === 'present_simple'
              ? 'border-emerald-500 ring-4 ring-emerald-200 bg-emerald-50/50 scale-101 shadow-[0_8px_0_0_#0f172a]'
              : 'border-slate-900 shadow-[0_8px_0_0_#0f172a]'
          }`}
        >
          {/* Bucket Header */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-50 to-teal-50/50 border-b border-emerald-200/80 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" />
                <h3 className="text-lg font-bold text-emerald-950">
                  Present Simple Bucket
                </h3>
              </div>
              <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200">
                {simplePlaced.length} items
              </span>
            </div>
            <p className="text-xs text-emerald-800 mt-1">
              <strong>Core functions:</strong> Habits, routines, permanent facts, timetables & stative verbs.
            </p>
            <div className="mt-2 inline-block text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-white text-emerald-900 border border-emerald-200">
              Formula: Subject + Verb(s/es)
            </div>
          </div>

          {/* Bucket Drop Content */}
          <div className="p-4 flex-1 min-h-[220px] space-y-2.5">
            {simplePlaced.length === 0 ? (
              <div className="h-full min-h-[180px] border-2 border-dashed border-emerald-200 rounded-xl flex flex-col items-center justify-center text-center p-6 text-emerald-700/70">
                <p className="text-xs sm:text-sm font-medium">Drop Present Simple rules & adverbs here</p>
                <p className="text-[11px] text-emerald-600/60 mt-1">e.g., routines, permanent facts, &apos;usually&apos;</p>
              </div>
            ) : (
              simplePlaced.map((item) => {
                const isCorrect = item.category === 'present_simple';
                return (
                  <div
                    key={item.id}
                    id={`placed-simple-${item.id}`}
                    className={`p-3 rounded-xl border flex items-start justify-between gap-3 text-xs sm:text-sm transition-all ${
                      hasChecked
                        ? isCorrect
                          ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                          : 'bg-rose-50 border-rose-300 text-rose-950'
                        : 'bg-emerald-50/40 border-emerald-200/90 text-slate-900'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded shrink-0 ${
                            item.type === 'rule'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {item.type === 'rule' ? 'Rule' : 'Signal'}
                        </span>
                        <span className="font-semibold text-slate-900">{item.text}</span>
                      </div>
                      {hasChecked && (
                        <p className={`text-[11px] leading-snug font-medium ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {isCorrect ? `✓ ${item.explanation}` : `✗ Belongs to Present Continuous: ${item.explanation}`}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      title="Remove card from bucket"
                      className="text-slate-400 hover:text-rose-600 text-xs font-bold p-1 rounded hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      ✕
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Bucket 2: Present Continuous */}
        <div
          id="bucket-present-continuous"
          onDragOver={(e) => handleDragOver(e, 'present_continuous')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'present_continuous')}
          className={`flex flex-col rounded-[24px] border-3 transition-all duration-200 bg-white ${
            activeDropZone === 'present_continuous'
              ? 'border-blue-500 ring-4 ring-blue-200 bg-sky-50/50 scale-101 shadow-[0_8px_0_0_#0f172a]'
              : 'border-slate-900 shadow-[0_8px_0_0_#0f172a]'
          }`}
        >
          {/* Bucket Header */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-50 to-blue-50/70 border-b-2 border-slate-900/10 rounded-t-[21px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-blue-600 inline-block border border-slate-900" />
                <h3 className="text-lg font-black text-slate-950 font-display">
                  Present Continuous Bucket
                </h3>
              </div>
              <span className="px-3 py-1 text-xs font-black rounded-full bg-blue-100 text-blue-950 border border-slate-900/30">
                {continuousPlaced.length} items
              </span>
            </div>
            <p className="text-xs text-slate-700 font-semibold mt-1">
              <strong>Core functions:</strong> Actions happening right now, temporary states & evolving trends.
            </p>
            <div className="mt-2 inline-block text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-white text-blue-950 border border-slate-900/20 shadow-2xs">
              Formula: Subject + am/is/are + Verb-ing
            </div>
          </div>

          {/* Bucket Drop Content */}
          <div className="p-4 flex-1 min-h-[220px] space-y-2.5">
            {continuousPlaced.length === 0 ? (
              <div className="h-full min-h-[180px] border-2 border-dashed border-blue-200 rounded-2xl flex flex-col items-center justify-center text-center p-6 text-blue-700/70">
                <p className="text-xs sm:text-sm font-bold">Drop Present Continuous rules & signals here</p>
                <p className="text-[11px] text-blue-600/70 mt-1">e.g., right now, temporary situations, &apos;Listen!&apos;</p>
              </div>
            ) : (
              continuousPlaced.map((item) => {
                const isCorrect = item.category === 'present_continuous';
                return (
                  <div
                    key={item.id}
                    id={`placed-continuous-${item.id}`}
                    className={`p-3 rounded-2xl border-2 flex items-start justify-between gap-3 text-xs sm:text-sm transition-all shadow-2xs ${
                      hasChecked
                        ? isCorrect
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                          : 'bg-rose-50 border-rose-400 text-rose-950'
                        : 'bg-sky-50/50 border-slate-900/20 text-slate-900'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[9px] uppercase font-black tracking-wider px-1.5 py-0.2 rounded shrink-0 border border-slate-900/20 ${
                            item.type === 'rule'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {item.type === 'rule' ? 'Rule' : 'Signal'}
                        </span>
                        <span className="font-extrabold text-slate-950">{item.text}</span>
                      </div>
                      {hasChecked && (
                        <p className={`text-[11px] leading-snug font-bold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {isCorrect ? `✓ ${item.explanation}` : `✗ Belongs to Present Simple: ${item.explanation}`}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      title="Remove card from bucket"
                      className="text-slate-400 hover:text-rose-600 text-xs font-black p-1 rounded-lg hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      ✕
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Verification Bar & Action Panel */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 shadow-[0_8px_0_0_rgba(15,23,42,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            id="sorter-check-answers-btn"
            onClick={handleCheckAnswers}
            disabled={Object.keys(placements).length === 0}
            className={`px-5 py-3 rounded-2xl font-black text-sm border-2 border-slate-900 transition-all flex items-center gap-2 cursor-pointer ${
              Object.keys(placements).length === 0
                ? 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Check Answers</span>
          </button>

          {hasChecked && (
            <div className="text-sm font-black text-slate-800 bg-sky-50 px-3.5 py-2 rounded-xl border border-slate-900/20">
              Score:{' '}
              <span className={correctCount === totalItems ? 'text-emerald-600' : 'text-blue-700'}>
                {correctCount} / {totalItems}
              </span>{' '}
              correct ({Math.round((correctCount / totalItems) * 100)}%)
            </div>
          )}
        </div>

        {isPerfect && onNextTab && (
          <button
            id="sorter-proceed-next-btn"
            onClick={onNextTab}
            className="flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Continue to Sentence Unscrambler</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Perfect Completion Card */}
      {isPerfect && (
        <div className="p-5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-[24px] border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] flex items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 border border-white/30">
              <Sparkles className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <h4 className="font-black text-base font-display">Perfect Score! 16 / 16 Rules & Signals Mastered</h4>
              <p className="text-xs text-emerald-100 mt-0.5 font-medium">
                You accurately distinguished between habit-oriented Present Simple and progressive Present Continuous.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
