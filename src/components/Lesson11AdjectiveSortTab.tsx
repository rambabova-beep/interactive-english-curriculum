import React, { useState } from 'react';
import { Layers, Sparkles, CheckCircle2, RotateCcw, Volume2, HelpCircle, ArrowRight, Award, Zap, BookOpen, AlertCircle } from 'lucide-react';
import { Lesson11AdjectiveSortConfig, AdjectiveType, IntensifierCompatibility } from '../types';

interface Lesson11AdjectiveSortTabProps {
  config: Lesson11AdjectiveSortConfig;
  savedAdjectiveAnswers?: Record<string, string>;
  savedAdjectiveChecked?: boolean;
  savedIntensifierAnswers?: Record<string, string>;
  savedIntensifierChecked?: boolean;
  onSaveState?: (
    adjAnswers: Record<string, string>,
    adjChecked: boolean,
    intAnswers: Record<string, string>,
    intChecked: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson11AdjectiveSortTab: React.FC<Lesson11AdjectiveSortTabProps> = ({
  config,
  savedAdjectiveAnswers = {},
  savedAdjectiveChecked = false,
  savedIntensifierAnswers = {},
  savedIntensifierChecked = false,
  onSaveState,
  onComplete,
  onNextTab,
}) => {
  // Part 1: Adjectives
  const [selectedAdjId, setSelectedAdjId] = useState<string | null>(null);
  const [adjectivePlacements, setAdjectivePlacements] = useState<Record<string, AdjectiveType>>(
    savedAdjectiveAnswers as Record<string, AdjectiveType>
  );
  const [isAdjectivesChecked, setIsAdjectivesChecked] = useState(savedAdjectiveChecked);

  // Part 2: Intensifiers
  const [selectedIntId, setSelectedIntId] = useState<string | null>(null);
  const [intensifierPlacements, setIntensifierPlacements] = useState<Record<string, IntensifierCompatibility>>(
    savedIntensifierAnswers as Record<string, IntensifierCompatibility>
  );
  const [isIntensifiersChecked, setIsIntensifiersChecked] = useState(savedIntensifierChecked);

  // Sub-tabs
  const [activeSubTab, setActiveSubTab] = useState<'rules' | 'adjectives' | 'intensifiers'>('rules');
  const [showMkHints, setShowMkHints] = useState(true);

  // Audio speech
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  const activeAdj = config.adjectives.find((a) => a.id === selectedAdjId);
  const activeInt = config.intensifiers.find((i) => i.id === selectedIntId);

  // Adjective actions
  const handlePlaceAdjective = (category: AdjectiveType) => {
    if (!selectedAdjId) return;
    const updated = { ...adjectivePlacements, [selectedAdjId]: category };
    setAdjectivePlacements(updated);
    setSelectedAdjId(null);
    setIsAdjectivesChecked(false);
    onSaveState?.(updated, false, intensifierPlacements, isIntensifiersChecked);
  };

  const handleRemoveAdjective = (id: string) => {
    const updated = { ...adjectivePlacements };
    delete updated[id];
    setAdjectivePlacements(updated);
    setIsAdjectivesChecked(false);
    onSaveState?.(updated, false, intensifierPlacements, isIntensifiersChecked);
  };

  // Intensifier actions
  const handlePlaceIntensifier = (compatibility: IntensifierCompatibility) => {
    if (!selectedIntId) return;
    const updated = { ...intensifierPlacements, [selectedIntId]: compatibility };
    setIntensifierPlacements(updated);
    setSelectedIntId(null);
    setIsIntensifiersChecked(false);
    onSaveState?.(adjectivePlacements, isAdjectivesChecked, updated, false);
  };

  const handleRemoveIntensifier = (id: string) => {
    const updated = { ...intensifierPlacements };
    delete updated[id];
    setIntensifierPlacements(updated);
    setIsIntensifiersChecked(false);
    onSaveState?.(adjectivePlacements, isAdjectivesChecked, updated, false);
  };

  // Scores calculation
  const calculateAdjScore = () => {
    let correct = 0;
    config.adjectives.forEach((item) => {
      if (adjectivePlacements[item.id] === item.type) correct++;
    });
    return correct;
  };

  const calculateIntScore = () => {
    let correct = 0;
    config.intensifiers.forEach((item) => {
      if (intensifierPlacements[item.id] === item.compatibility) correct++;
    });
    return correct;
  };

  const adjScore = calculateAdjScore();
  const adjTotal = config.adjectives.length; // e.g. 24 or 16
  const intScore = calculateIntScore();
  const intTotal = config.intensifiers.length; // 7

  const combinedTotalScore = adjScore + intScore;
  const combinedMaxScore = 24; // Normalized target total for Tab 2

  const checkAdjectives = () => {
    setIsAdjectivesChecked(true);
    onSaveState?.(adjectivePlacements, true, intensifierPlacements, isIntensifiersChecked);
    const scaledScore = Math.round(((adjScore + (isIntensifiersChecked ? intScore : 0)) / (adjTotal + intTotal)) * 24);
    onComplete(scaledScore, 24);
  };

  const checkIntensifiers = () => {
    setIsIntensifiersChecked(true);
    onSaveState?.(adjectivePlacements, isAdjectivesChecked, intensifierPlacements, true);
    const scaledScore = Math.round((((isAdjectivesChecked ? adjScore : 0) + intScore) / (adjTotal + intTotal)) * 24);
    onComplete(scaledScore, 24);
  };

  const unplacedAdjectives = config.adjectives.filter((a) => !adjectivePlacements[a.id]);
  const unplacedIntensifiers = config.intensifiers.filter((i) => !intensifierPlacements[i.id]);

  const gradablePlacements = config.adjectives.filter((a) => adjectivePlacements[a.id] === 'gradable');
  const extremePlacements = config.adjectives.filter((a) => adjectivePlacements[a.id] === 'extreme');

  const gradableIntensifiers = config.intensifiers.filter((i) => intensifierPlacements[i.id] === 'gradable_only');
  const extremeIntensifiers = config.intensifiers.filter((i) => intensifierPlacements[i.id] === 'extreme_only');
  const bothIntensifiers = config.intensifiers.filter((i) => intensifierPlacements[i.id] === 'both');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-sky-100 text-xs font-black uppercase tracking-wider border border-white/30">
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              Lesson 11 • Form & Vocabulary Classification
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              {config.title}
            </h1>
            <p className="text-sky-100 text-sm sm:text-base leading-relaxed font-medium">
              {config.instructions}
            </p>
          </div>

          {/* Quick Score Badge */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[140px] shrink-0 self-start md:self-auto">
            <div className="text-xs uppercase tracking-wider text-sky-200 font-bold mb-1">
              Matrix Score
            </div>
            <div className="text-3xl font-black text-amber-300">
              {isAdjectivesChecked || isIntensifiersChecked ? Math.round(((adjScore + intScore) / (adjTotal + intTotal)) * 24) : 0}
              <span className="text-lg text-white/80 font-semibold">/24</span>
            </div>
            <div className="text-[11px] text-sky-100 font-medium mt-1">
              {isAdjectivesChecked && isIntensifiersChecked ? 'All Sections Checked' : 'In Progress'}
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/20">
          <button
            onClick={() => setActiveSubTab('rules')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
              activeSubTab === 'rules'
                ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[0_3px_0_0_#0f172a]'
                : 'bg-white/15 text-white border-transparent hover:bg-white/25'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            1. Teacher Marina's Rule Guide
          </button>

          <button
            onClick={() => setActiveSubTab('adjectives')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
              activeSubTab === 'adjectives'
                ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[0_3px_0_0_#0f172a]'
                : 'bg-white/15 text-white border-transparent hover:bg-white/25'
            }`}
          >
            <Layers className="w-4 h-4" />
            2. Adjectives Sorter ({gradablePlacements.length + extremePlacements.length}/{adjTotal})
          </button>

          <button
            onClick={() => setActiveSubTab('intensifiers')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
              activeSubTab === 'intensifiers'
                ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[0_3px_0_0_#0f172a]'
                : 'bg-white/15 text-white border-transparent hover:bg-white/25'
            }`}
          >
            <Zap className="w-4 h-4" />
            3. Intensifier Collocation Rules ({gradableIntensifiers.length + extremeIntensifiers.length + bothIntensifiers.length}/{intTotal})
          </button>

          <div className="ml-auto">
            <button
              onClick={() => setShowMkHints(!showMkHints)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-sky-100 flex items-center gap-1.5 transition-colors border border-white/20"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {showMkHints ? 'Hide MK Hints' : 'Show MK Hints'}
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: RULE GUIDE */}
      {activeSubTab === 'rules' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Gradable Card */}
            <div className="bg-sky-50 border-3 border-sky-300 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-600 text-white flex items-center justify-center font-black text-lg shadow-md">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-black text-sky-950">Gradable (Base)</h3>
                  <span className="text-xs font-bold text-sky-700">Scalable on a thermometer</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {config.ruleSummary.gradableRule}
              </p>
              <div className="bg-white rounded-2xl p-3 border border-sky-200 space-y-2">
                <div className="text-[11px] font-black uppercase text-sky-800 tracking-wide">
                  Valid Intensifiers:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['very', 'extremely', 'quite', 'fairly', 'slightly', 'a bit'].map((w) => (
                    <span key={w} className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 text-xs font-bold border border-sky-300">
                      {w}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-slate-600 pt-1 font-semibold italic">
                  Example: <span className="text-sky-900 font-bold">very tired</span>, <span className="text-sky-900 font-bold">quite cold</span>
                </div>
              </div>
            </div>

            {/* Extreme Card */}
            <div className="bg-rose-50 border-3 border-rose-300 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-black text-lg shadow-md">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-black text-rose-950">Extreme (Absolute)</h3>
                  <span className="text-xs font-bold text-rose-700">Already 100% at the limit</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {config.ruleSummary.extremeRule}
              </p>
              <div className="bg-white rounded-2xl p-3 border border-rose-200 space-y-2">
                <div className="text-[11px] font-black uppercase text-rose-800 tracking-wide">
                  Valid Intensifiers:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['absolutely', 'completely', 'totally', 'utterly'].map((w) => (
                    <span key={w} className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-900 text-xs font-bold border border-rose-300">
                      {w}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-slate-600 pt-1 font-semibold italic">
                  Example: <span className="text-rose-900 font-bold">absolutely freezing</span>, <span className="text-rose-900 font-bold">completely exhausted</span>
                </div>
              </div>
            </div>

            {/* Universal Bridge */}
            <div className="bg-amber-50 border-3 border-amber-300 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-lg shadow-md">
                  ★
                </div>
                <div>
                  <h3 className="text-lg font-black text-amber-950">The "Really" Bridge</h3>
                  <span className="text-xs font-bold text-amber-800">Works with BOTH categories</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {config.ruleSummary.bridgeRule}
              </p>
              <div className="bg-white rounded-2xl p-3 border border-amber-200 space-y-2">
                <div className="text-[11px] font-black uppercase text-amber-800 tracking-wide">
                  Versatile Bridge:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-200 text-slate-950 text-xs font-black border border-amber-400">
                    really (universal)
                  </span>
                </div>
                <div className="text-xs text-slate-700 pt-1 font-medium space-y-1">
                  <div>✓ <span className="font-bold text-sky-900">really tired</span> (Gradable)</div>
                  <div>✓ <span className="font-bold text-rose-900">really exhausted</span> (Extreme)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Teacher Marina's Crucial Warning Box */}
          <div className="bg-amber-100/80 border-2 border-amber-400 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-2xl shrink-0 shadow-md">
                ⚠️
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900">
                  Teacher Marina's Golden Rule & Common Trap!
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 mt-1 font-medium">
                  <strong>NEVER</strong> say <span className="line-through text-rose-600 font-bold">"very exhausted"</span> or <span className="line-through text-rose-600 font-bold">"very freezing"</span>! 
                  And <strong>NEVER</strong> say <span className="line-through text-rose-600 font-bold">"absolutely tired"</span> or <span className="line-through text-rose-600 font-bold">"absolutely cold"</span>! 
                  Always match: <em>Very + Base</em> or <em>Absolutely + Extreme</em>.
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveSubTab('adjectives')}
              className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm flex items-center gap-2 shrink-0 shadow-md hover:-translate-y-0.5 transition-all"
            >
              Start Sorting Adjectives <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: ADJECTIVES SORTER */}
      {activeSubTab === 'adjectives' && (
        <div className="space-y-6">
          {/* Active Word Focus Bar */}
          {activeAdj && (
            <div className="bg-amber-300 border-3 border-slate-900 rounded-2xl p-4 shadow-[0_4px_0_0_#0f172a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in duration-200">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => speakText(activeAdj.word)}
                  className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shrink-0 transition-transform active:scale-95"
                  title="Pronounce"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-slate-950 uppercase tracking-wide">
                      {activeAdj.word}
                    </span>
                    {showMkHints && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-900 text-amber-200 font-bold">
                        {activeAdj.mkTranslation}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-800 font-medium">
                    {activeAdj.definition}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handlePlaceAdjective('gradable')}
                  className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs transition-all shadow-[0_3px_0_0_#0369a1] active:translate-y-0.5"
                >
                  Place as Gradable
                </button>
                <button
                  onClick={() => handlePlaceAdjective('extreme')}
                  className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs transition-all shadow-[0_3px_0_0_#be123c] active:translate-y-0.5"
                >
                  Place as Extreme
                </button>
              </div>
            </div>
          )}

          {/* Unplaced Token Bank */}
          <div className="bg-white border-2 border-slate-900 rounded-3xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                Adjective Word Bank ({unplacedAdjectives.length} remaining)
              </h3>
              <span className="text-xs text-slate-500 font-medium">
                Tap a token to select, then click a column
              </span>
            </div>

            {unplacedAdjectives.length === 0 ? (
              <div className="p-6 text-center text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-300 font-medium text-sm">
                🎉 All adjective tokens have been placed into the matrix! Click <strong>Check Answers</strong> below to evaluate.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {unplacedAdjectives.map((item) => {
                  const isSelected = item.id === selectedAdjId;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedAdjId(isSelected ? null : item.id);
                        speakText(item.word);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all flex items-center gap-2 ${
                        isSelected
                          ? 'bg-amber-300 text-slate-950 border-slate-900 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span>{item.word}</span>
                      {showMkHints && (
                        <span className="text-[11px] text-slate-500 font-semibold">
                          ({item.mkTranslation.split('/')[0].trim()})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Two Classification Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Column 1: Gradable Adjectives */}
            <div className="bg-sky-50/70 border-3 border-sky-300 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-sky-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center font-black text-sm">
                    G
                  </div>
                  <div>
                    <h4 className="text-base font-black text-sky-950">Gradable (Base) Adjectives</h4>
                    <p className="text-xs text-sky-700 font-medium">Scalable with <em>very, extremely, slightly</em></p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-200 text-sky-950 font-black text-xs border border-sky-300">
                  {gradablePlacements.length} items
                </span>
              </div>

              {/* Click to drop zone */}
              <div
                onClick={() => selectedAdjId && handlePlaceAdjective('gradable')}
                className={`flex-1 min-h-[160px] p-3 rounded-2xl border-2 transition-colors flex flex-wrap gap-2 content-start ${
                  selectedAdjId
                    ? 'border-sky-500 bg-sky-100/50 cursor-pointer border-dashed'
                    : 'border-sky-200/80 bg-white/60'
                }`}
              >
                {gradablePlacements.length === 0 ? (
                  <div className="w-full h-full flex items-center justify-center text-xs text-sky-600 font-medium text-center p-4">
                    {selectedAdjId ? 'Click here to place in Gradable' : 'Gradable adjectives will appear here (e.g., cold, tired)'}
                  </div>
                ) : (
                  gradablePlacements.map((item) => {
                    const isCorrect = isAdjectivesChecked && item.type === 'gradable';
                    const isWrong = isAdjectivesChecked && item.type !== 'gradable';
                    return (
                      <div
                        key={item.id}
                        className={`group px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-2 shadow-xs transition-all ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                            : isWrong
                            ? 'bg-rose-100 text-rose-900 border-rose-400'
                            : 'bg-white text-slate-800 border-sky-300'
                        }`}
                      >
                        <span className="font-extrabold">{item.word}</span>
                        {isAdjectivesChecked && (
                          <span>{isCorrect ? '✓' : `✗ (Is ${item.type})`}</span>
                        )}
                        {!isAdjectivesChecked && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveAdjective(item.id);
                            }}
                            className="text-slate-400 hover:text-rose-600 font-black text-sm ml-1"
                            title="Remove"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Column 2: Extreme Adjectives */}
            <div className="bg-rose-50/70 border-3 border-rose-300 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-rose-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center font-black text-sm">
                    E
                  </div>
                  <div>
                    <h4 className="text-base font-black text-rose-950">Extreme (Absolute) Adjectives</h4>
                    <p className="text-xs text-rose-700 font-medium">Limit quality; modified with <em>absolutely</em></p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-rose-200 text-rose-950 font-black text-xs border border-rose-300">
                  {extremePlacements.length} items
                </span>
              </div>

              {/* Click to drop zone */}
              <div
                onClick={() => selectedAdjId && handlePlaceAdjective('extreme')}
                className={`flex-1 min-h-[160px] p-3 rounded-2xl border-2 transition-colors flex flex-wrap gap-2 content-start ${
                  selectedAdjId
                    ? 'border-rose-500 bg-rose-100/50 cursor-pointer border-dashed'
                    : 'border-rose-200/80 bg-white/60'
                }`}
              >
                {extremePlacements.length === 0 ? (
                  <div className="w-full h-full flex items-center justify-center text-xs text-rose-600 font-medium text-center p-4">
                    {selectedAdjId ? 'Click here to place in Extreme' : 'Extreme adjectives will appear here (e.g., freezing, exhausted)'}
                  </div>
                ) : (
                  extremePlacements.map((item) => {
                    const isCorrect = isAdjectivesChecked && item.type === 'extreme';
                    const isWrong = isAdjectivesChecked && item.type !== 'extreme';
                    return (
                      <div
                        key={item.id}
                        className={`group px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-2 shadow-xs transition-all ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                            : isWrong
                            ? 'bg-rose-100 text-rose-900 border-rose-400'
                            : 'bg-white text-slate-800 border-rose-300'
                        }`}
                      >
                        <span className="font-extrabold">{item.word}</span>
                        {isAdjectivesChecked && (
                          <span>{isCorrect ? '✓' : `✗ (Is ${item.type})`}</span>
                        )}
                        {!isAdjectivesChecked && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveAdjective(item.id);
                            }}
                            className="text-slate-400 hover:text-rose-600 font-black text-sm ml-1"
                            title="Remove"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <button
                onClick={checkAdjectives}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-[0_4px_0_0_#065f46] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Check Adjective Placements
              </button>

              <button
                onClick={() => {
                  setAdjectivePlacements({});
                  setIsAdjectivesChecked(false);
                  onSaveState?.({}, false, intensifierPlacements, isIntensifiersChecked);
                }}
                className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors flex items-center gap-2 border border-slate-300"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>

            {isAdjectivesChecked && (
              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-slate-900">
                  Adjectives Score: <span className="text-emerald-600">{adjScore}</span>/{adjTotal}
                </span>
                <button
                  onClick={() => setActiveSubTab('intensifiers')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm shadow-md flex items-center gap-2"
                >
                  Continue to Intensifiers Rules <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 3: INTENSIFIERS COLLOCATION RULES */}
      {activeSubTab === 'intensifiers' && (
        <div className="space-y-6">
          {/* Active Intensifier Focus */}
          {activeInt && (
            <div className="bg-amber-300 border-3 border-slate-900 rounded-2xl p-4 shadow-[0_4px_0_0_#0f172a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in duration-200">
              <div className="space-y-1">
                <span className="text-lg font-black text-slate-950 uppercase tracking-wide">
                  {activeInt.modifier}
                </span>
                <p className="text-xs text-slate-800 font-medium">
                  {activeInt.explanation}
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handlePlaceIntensifier('gradable_only')}
                  className="flex-1 sm:flex-none px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs transition-all shadow-xs"
                >
                  Gradable Only
                </button>
                <button
                  onClick={() => handlePlaceIntensifier('extreme_only')}
                  className="flex-1 sm:flex-none px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs transition-all shadow-xs"
                >
                  Extreme Only
                </button>
                <button
                  onClick={() => handlePlaceIntensifier('both')}
                  className="flex-1 sm:flex-none px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs transition-all shadow-xs"
                >
                  Works with Both!
                </button>
              </div>
            </div>
          )}

          {/* Unplaced Intensifier Bank */}
          <div className="bg-white border-2 border-slate-900 rounded-3xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" />
                Intensifier Modifier Bank ({unplacedIntensifiers.length} remaining)
              </h3>
              <span className="text-xs text-slate-500 font-medium">
                Tap a modifier, then choose which adjective category it pairs with
              </span>
            </div>

            {unplacedIntensifiers.length === 0 ? (
              <div className="p-6 text-center text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-300 font-medium text-sm">
                ✨ All intensifiers categorized! Click <strong>Check Intensifier Rules</strong> to finalize your matrix score.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {unplacedIntensifiers.map((item) => {
                  const isSelected = item.id === selectedIntId;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedIntId(isSelected ? null : item.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all flex items-center gap-2 ${
                        isSelected
                          ? 'bg-amber-300 text-slate-950 border-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                      }`}
                    >
                      <span>{item.modifier}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3 Collocation Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Col 1: Gradable Only */}
            <div className="bg-sky-50 border-3 border-sky-300 rounded-3xl p-5 shadow-sm space-y-3 flex flex-col">
              <div className="pb-2 border-b border-sky-200">
                <h4 className="text-base font-black text-sky-950">Gradable Only</h4>
                <p className="text-xs text-sky-700 font-medium">e.g. <em>very cold, extremely tired</em></p>
              </div>

              <div
                onClick={() => selectedIntId && handlePlaceIntensifier('gradable_only')}
                className={`flex-1 min-h-[140px] p-3 rounded-2xl border-2 flex flex-col gap-2 ${
                  selectedIntId ? 'border-sky-500 bg-sky-100/50 cursor-pointer border-dashed' : 'border-sky-200 bg-white/70'
                }`}
              >
                {gradableIntensifiers.map((item) => {
                  const isCorrect = isIntensifiersChecked && item.compatibility === 'gradable_only';
                  const isWrong = isIntensifiersChecked && item.compatibility !== 'gradable_only';
                  return (
                    <div
                      key={item.id}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                          : isWrong
                          ? 'bg-rose-100 text-rose-900 border-rose-400'
                          : 'bg-white text-slate-800 border-sky-300'
                      }`}
                    >
                      <span>{item.modifier}</span>
                      <div className="flex items-center gap-1.5">
                        {isIntensifiersChecked && <span>{isCorrect ? '✓' : '✗'}</span>}
                        {!isIntensifiersChecked && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveIntensifier(item.id);
                            }}
                            className="text-slate-400 hover:text-rose-600 font-black text-sm ml-1"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Col 2: Extreme Only */}
            <div className="bg-rose-50 border-3 border-rose-300 rounded-3xl p-5 shadow-sm space-y-3 flex flex-col">
              <div className="pb-2 border-b border-rose-200">
                <h4 className="text-base font-black text-rose-950">Extreme Only</h4>
                <p className="text-xs text-rose-700 font-medium">e.g. <em>absolutely freezing, totally exhausted</em></p>
              </div>

              <div
                onClick={() => selectedIntId && handlePlaceIntensifier('extreme_only')}
                className={`flex-1 min-h-[140px] p-3 rounded-2xl border-2 flex flex-col gap-2 ${
                  selectedIntId ? 'border-rose-500 bg-rose-100/50 cursor-pointer border-dashed' : 'border-rose-200 bg-white/70'
                }`}
              >
                {extremeIntensifiers.map((item) => {
                  const isCorrect = isIntensifiersChecked && item.compatibility === 'extreme_only';
                  const isWrong = isIntensifiersChecked && item.compatibility !== 'extreme_only';
                  return (
                    <div
                      key={item.id}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                          : isWrong
                          ? 'bg-rose-100 text-rose-900 border-rose-400'
                          : 'bg-white text-slate-800 border-rose-300'
                      }`}
                    >
                      <span>{item.modifier}</span>
                      <div className="flex items-center gap-1.5">
                        {isIntensifiersChecked && <span>{isCorrect ? '✓' : '✗'}</span>}
                        {!isIntensifiersChecked && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveIntensifier(item.id);
                            }}
                            className="text-slate-400 hover:text-rose-600 font-black text-sm ml-1"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Col 3: Universal Bridge */}
            <div className="bg-amber-50 border-3 border-amber-300 rounded-3xl p-5 shadow-sm space-y-3 flex flex-col">
              <div className="pb-2 border-b border-amber-200">
                <h4 className="text-base font-black text-amber-950">Works with Both!</h4>
                <p className="text-xs text-amber-800 font-medium">The universal bridge modifier</p>
              </div>

              <div
                onClick={() => selectedIntId && handlePlaceIntensifier('both')}
                className={`flex-1 min-h-[140px] p-3 rounded-2xl border-2 flex flex-col gap-2 ${
                  selectedIntId ? 'border-amber-500 bg-amber-100/50 cursor-pointer border-dashed' : 'border-amber-200 bg-white/70'
                }`}
              >
                {bothIntensifiers.map((item) => {
                  const isCorrect = isIntensifiersChecked && item.compatibility === 'both';
                  const isWrong = isIntensifiersChecked && item.compatibility !== 'both';
                  return (
                    <div
                      key={item.id}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                          : isWrong
                          ? 'bg-rose-100 text-rose-900 border-rose-400'
                          : 'bg-white text-slate-800 border-amber-300'
                      }`}
                    >
                      <span>{item.modifier}</span>
                      <div className="flex items-center gap-1.5">
                        {isIntensifiersChecked && <span>{isCorrect ? '✓' : '✗'}</span>}
                        {!isIntensifiersChecked && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveIntensifier(item.id);
                            }}
                            className="text-slate-400 hover:text-rose-600 font-black text-sm ml-1"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <button
                onClick={checkIntensifiers}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-[0_4px_0_0_#065f46] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Check Intensifier Rules
              </button>

              <button
                onClick={() => {
                  setIntensifierPlacements({});
                  setIsIntensifiersChecked(false);
                  onSaveState?.(adjectivePlacements, isAdjectivesChecked, {}, false);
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
              Next Tab: Nuances & Dialogues <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
