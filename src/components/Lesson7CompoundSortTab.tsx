import React, { useState } from 'react';
import { Layers, Sparkles, CheckCircle2, RotateCcw, Volume2, HelpCircle, ArrowRight, ShieldAlert, Award } from 'lucide-react';
import { Lesson7CompoundSortConfig } from '../types';

interface Lesson7CompoundSortTabProps {
  config: Lesson7CompoundSortConfig;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson7CompoundSortTab: React.FC<Lesson7CompoundSortTabProps> = ({
  config,
  onComplete,
  onNextTab,
}) => {
  // Part 1: Sorter State
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [placements, setPlacements] = useState<Record<string, 'positive' | 'negative' | 'physical'>>({});
  const [isSorterChecked, setIsSorterChecked] = useState(false);

  // Part 2: Compound Builder State
  const [selectedPrefix, setSelectedPrefix] = useState<string | null>(null);
  const [pairedCompounds, setPairedCompounds] = useState<Record<string, string>>({}); // prefix -> suffix
  const [isBuilderChecked, setIsBuilderChecked] = useState(false);

  // Audio helper
  const speakWord = (word: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-GB';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const activeWord = config.words.find((w) => w.id === selectedWordId);

  // Part 1 logic
  const handlePlaceWord = (category: 'positive' | 'negative' | 'physical') => {
    if (!selectedWordId) return;
    setPlacements((prev) => ({ ...prev, [selectedWordId]: category }));
    setSelectedWordId(null);
    setIsSorterChecked(false);
  };

  const handleRemoveWord = (wordId: string) => {
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[wordId];
      return next;
    });
    setIsSorterChecked(false);
  };

  const calculateSorterScore = () => {
    let correct = 0;
    config.words.forEach((item) => {
      if (placements[item.id] === item.category) {
        correct++;
      }
    });
    // Scale to 5 points
    return Math.round((correct / config.words.length) * 5);
  };

  // Part 2 logic
  const handleSelectPrefix = (prefix: string) => {
    setSelectedPrefix(prefix);
    setIsBuilderChecked(false);
  };

  const handleMatchSuffix = (suffix: string) => {
    if (!selectedPrefix) return;
    setPairedCompounds((prev) => ({
      ...prev,
      [selectedPrefix]: suffix,
    }));
    setSelectedPrefix(null);
    setIsBuilderChecked(false);
  };

  const handleRemovePair = (prefix: string) => {
    setPairedCompounds((prev) => {
      const next = { ...prev };
      delete next[prefix];
      return next;
    });
    setIsBuilderChecked(false);
  };

  const calculateBuilderScore = () => {
    let correct = 0;
    config.compounds.forEach((item) => {
      if (pairedCompounds[item.prefix] === item.suffix) {
        correct++;
      }
    });
    // Scale to 5 points
    return Math.round((correct / config.compounds.length) * 5);
  };

  const totalScore = calculateSorterScore() + calculateBuilderScore();
  const maxScore = 10;
  const allPlaced = Object.keys(placements).length === config.words.length;
  const allPaired = Object.keys(pairedCompounds).length === config.compounds.length;

  const handleCheckAll = () => {
    setIsSorterChecked(true);
    setIsBuilderChecked(true);
    onComplete(totalScore, maxScore);
  };

  const handleReset = () => {
    setPlacements({});
    setPairedCompounds({});
    setSelectedWordId(null);
    setSelectedPrefix(null);
    setIsSorterChecked(false);
    setIsBuilderChecked(false);
  };

  const unplacedWords = config.words.filter((w) => !placements[w.id]);
  const suffixes: string[] = Array.from(new Set(config.compounds.map((c) => c.suffix)));

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-[28px] p-6 sm:p-8 text-white shadow-[0_8px_0_0_#b45309] border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/20 backdrop-blur-xs text-xs font-bold uppercase tracking-wider mb-3">
            <Layers className="w-4 h-4 text-amber-200" />
            Gateway to the World B1+ • p. 6 • Vocabulary & Morphology
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white mb-2">
            {config.title}
          </h2>
          <p className="text-amber-100 text-sm sm:text-base font-medium max-w-3xl leading-relaxed">
            {config.instructions}
          </p>
        </div>
      </div>

      {/* PART 1: Vocabulary Trait Classification */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100 mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              Part 1 (5 Points)
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-2">
              Classify Personality Traits & Compound Adjectives
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              Click a word from the pool, then click a category column to place it.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-500">Classification Score</span>
            <div className="text-2xl font-black text-amber-600">
              {isSorterChecked ? `${calculateSorterScore()}/5 pts` : '--/5 pts'}
            </div>
          </div>
        </div>

        {/* Word Pool */}
        <div className="mb-6 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-slate-700 uppercase tracking-wider">
                Available Word Pool ({unplacedWords.length} remaining of {config.words.length}):
              </span>
            </div>
            <span className="text-xs text-slate-500 font-medium">Click a word to select, then choose its category</span>
          </div>

          <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-1">
            {unplacedWords.length === 0 ? (
              <div className="w-full py-4 text-center bg-emerald-50 border border-emerald-200 rounded-xl">
                <span className="text-sm text-emerald-700 font-black">
                  🎉 All 29 vocabulary words have been classified! Review your categories below.
                </span>
              </div>
            ) : (
              unplacedWords.map((item) => {
                const isSelected = selectedWordId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedWordId(item.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black border-2 transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 border-slate-900 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5 ring-2 ring-amber-300'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-slate-800 hover:bg-slate-100 shadow-xs'
                    }`}
                  >
                    <span>{item.word}</span>
                    {item.isCompound && (
                      <span className="text-[10px] bg-indigo-100 text-indigo-800 font-black px-1 rounded">
                        compound
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(item.word);
                      }}
                      className="p-0.5 hover:bg-slate-200/60 rounded-full"
                      title="Pronounce"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                  </button>
                );
              })
            )}
          </div>

          {/* Quick Action Placement Bar */}
          {activeWord && (
            <div className="mt-4 p-3.5 bg-amber-50/90 border-2 border-amber-300 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black uppercase tracking-wider text-amber-900">Selected:</span>
                <span className="text-sm font-black text-slate-900 bg-white px-2.5 py-0.5 rounded-lg border border-amber-200 shadow-xs">
                  {activeWord.word}
                </span>
                <span className="text-xs text-slate-600 font-medium italic">
                  ({activeWord.mkTranslation})
                </span>
                <button
                  type="button"
                  onClick={() => speakWord(activeWord.word)}
                  className="p-1 hover:bg-amber-200 rounded-full"
                  title="Pronounce"
                >
                  <Volume2 className="w-3.5 h-3.5 text-amber-800" />
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-600">Classify into:</span>
                <button
                  onClick={() => handlePlaceWord('positive')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
                  + Positive
                </button>
                <button
                  onClick={() => handlePlaceWord('negative')}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-black transition-all flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
                  - Negative
                </button>
                <button
                  onClick={() => handlePlaceWord('physical')}
                  className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-black transition-all flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
                  👁️ Physical / Style
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Positive Traits Column */}
          <div
            onClick={() => handlePlaceWord('positive')}
            className={`cursor-pointer rounded-2xl border-2 transition-all p-4 ${
              selectedWordId
                ? 'border-emerald-500 bg-emerald-50/50 hover:bg-emerald-50 ring-2 ring-emerald-400 ring-offset-2'
                : 'border-emerald-300 bg-emerald-50/30'
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-200">
              <span className="text-sm font-black text-emerald-800 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                Positive Traits
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                Позитивни
              </span>
            </div>
            <div className="space-y-2 min-h-[160px]">
              {config.words
                .filter((w) => placements[w.id] === 'positive')
                .map((w) => {
                  const isCorrect = isSorterChecked && w.category === 'positive';
                  const isWrong = isSorterChecked && w.category !== 'positive';
                  return (
                    <div
                      key={w.id}
                      className={`p-2.5 rounded-xl border flex items-center justify-between text-xs font-bold transition-all ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : isWrong
                          ? 'bg-rose-100 border-rose-500 text-rose-950'
                          : 'bg-white border-emerald-200 text-slate-800 shadow-xs'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-black">{w.word}</span>
                        <span className="text-[11px] text-slate-500 font-medium">{w.mkTranslation}</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveWord(w.id);
                        }}
                        className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Negative Traits Column */}
          <div
            onClick={() => handlePlaceWord('negative')}
            className={`cursor-pointer rounded-2xl border-2 transition-all p-4 ${
              selectedWordId
                ? 'border-rose-500 bg-rose-50/50 hover:bg-rose-50 ring-2 ring-rose-400 ring-offset-2'
                : 'border-rose-300 bg-rose-50/30'
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-rose-200">
              <span className="text-sm font-black text-rose-800 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                Negative Traits
              </span>
              <span className="text-xs font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
                Негативни
              </span>
            </div>
            <div className="space-y-2 min-h-[160px]">
              {config.words
                .filter((w) => placements[w.id] === 'negative')
                .map((w) => {
                  const isCorrect = isSorterChecked && w.category === 'negative';
                  const isWrong = isSorterChecked && w.category !== 'negative';
                  return (
                    <div
                      key={w.id}
                      className={`p-2.5 rounded-xl border flex items-center justify-between text-xs font-bold transition-all ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : isWrong
                          ? 'bg-rose-100 border-rose-500 text-rose-950'
                          : 'bg-white border-rose-200 text-slate-800 shadow-xs'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-black">{w.word}</span>
                        <span className="text-[11px] text-slate-500 font-medium">{w.mkTranslation}</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveWord(w.id);
                        }}
                        className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Physical Compound Adjectives Column */}
          <div
            onClick={() => handlePlaceWord('physical')}
            className={`cursor-pointer rounded-2xl border-2 transition-all p-4 ${
              selectedWordId
                ? 'border-sky-500 bg-sky-50/50 hover:bg-sky-50 ring-2 ring-sky-400 ring-offset-2'
                : 'border-sky-300 bg-sky-50/30'
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-sky-200">
              <span className="text-sm font-black text-sky-800 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" />
                Physical Compounds
              </span>
              <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                Физички изглед
              </span>
            </div>
            <div className="space-y-2 min-h-[160px]">
              {config.words
                .filter((w) => placements[w.id] === 'physical')
                .map((w) => {
                  const isCorrect = isSorterChecked && w.category === 'physical';
                  const isWrong = isSorterChecked && w.category !== 'physical';
                  return (
                    <div
                      key={w.id}
                      className={`p-2.5 rounded-xl border flex items-center justify-between text-xs font-bold transition-all ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : isWrong
                          ? 'bg-rose-100 border-rose-500 text-rose-950'
                          : 'bg-white border-sky-200 text-slate-800 shadow-xs'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-black">{w.word}</span>
                        <span className="text-[11px] text-slate-500 font-medium">{w.mkTranslation}</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveWord(w.id);
                        }}
                        className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>

      {/* PART 2: Compound Adjective Puzzle Builder */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100 mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
              Part 2 (5 Points)
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-2">
              Compound Adjective Builder: [Prefix] + [Suffix]
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              Select a prefix on the left, then click its corresponding suffix on the right to assemble the compound adjective.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-500">Builder Score</span>
            <div className="text-2xl font-black text-purple-600">
              {isBuilderChecked ? `${calculateBuilderScore()}/5 pts` : '--/5 pts'}
            </div>
          </div>
        </div>

        {/* Builder Interactive Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Prefixes */}
          <div className="bg-indigo-50/50 border-2 border-indigo-200 rounded-2xl p-4">
            <span className="text-xs font-black uppercase tracking-wider text-indigo-900 block mb-3">
              1. Choose Prefix Word:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {config.compounds.map((c) => {
                const isSelected = selectedPrefix === c.prefix;
                const isPaired = Boolean(pairedCompounds[c.prefix]);
                return (
                  <button
                    key={c.prefix}
                    onClick={() => handleSelectPrefix(c.prefix)}
                    className={`p-3 rounded-xl text-center font-black text-sm border-2 transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-950 shadow-[0_4px_0_0_#1e1b4b] -translate-y-0.5'
                        : isPaired
                        ? 'bg-indigo-100 text-indigo-800 border-indigo-300 opacity-80'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-indigo-600'
                    }`}
                  >
                    {c.prefix}
                    {isPaired && <span className="block text-[10px] text-indigo-600 font-medium">→ paired</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Suffixes */}
          <div className="bg-teal-50/50 border-2 border-teal-200 rounded-2xl p-4">
            <span className="text-xs font-black uppercase tracking-wider text-teal-900 block mb-3">
              2. Attach Suffix (-ed or noun):
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {suffixes.map((suffix) => {
                return (
                  <button
                    key={suffix}
                    onClick={() => handleMatchSuffix(suffix)}
                    disabled={!selectedPrefix}
                    className={`p-3 rounded-xl text-center font-black text-sm border-2 transition-all ${
                      selectedPrefix
                        ? 'bg-white text-teal-900 border-teal-400 hover:bg-teal-500 hover:text-white shadow-xs cursor-pointer'
                        : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                    }`}
                  >
                    {suffix}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Assembled Pairs Showcase */}
        <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4">
          <span className="text-xs font-black uppercase tracking-wider text-slate-700 block mb-3">
            Assembled Compound Adjectives:
          </span>
          {Object.keys(pairedCompounds).length === 0 ? (
            <p className="text-sm text-slate-400 italic">No compounds paired yet. Pick a prefix above.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(pairedCompounds).map(([prefix, suffix]: [string, string]) => {
                const targetCompound = config.compounds.find((c) => c.prefix === prefix);
                const isCorrect = isBuilderChecked && targetCompound?.suffix === suffix;
                const isWrong = isBuilderChecked && targetCompound?.suffix !== suffix;

                return (
                  <div
                    key={prefix}
                    className={`p-3 rounded-xl border-2 flex items-center justify-between text-xs font-bold transition-all ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : isWrong
                        ? 'bg-rose-50 border-rose-500 text-rose-950'
                        : 'bg-white border-slate-300 text-slate-900 shadow-xs'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-black text-indigo-700">
                          {prefix}{suffix}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakWord(`${prefix}${suffix.replace('-', '')}`)}
                          className="p-1 hover:bg-slate-200 rounded-full"
                          title="Listen"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-slate-500" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-600 font-medium">
                        {targetCompound?.definition || ''}
                      </p>
                      <p className="text-[10px] text-amber-700 font-bold">
                        MK: {targetCompound?.mkTranslation || ''}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemovePair(prefix)}
                      className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                      title="Undo Pair"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Action Controls & Bottom Navigation */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 p-5 shadow-[0_5px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl border-2 border-slate-300 text-slate-700 font-bold hover:bg-slate-100 flex items-center gap-2 text-sm transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Reset All
          </button>
          <button
            onClick={handleCheckAll}
            disabled={Object.keys(placements).length === 0 && Object.keys(pairedCompounds).length === 0}
            className={`px-6 py-2.5 rounded-xl font-black text-sm border-2 flex items-center gap-2 transition-all ${
              Object.keys(placements).length > 0 || Object.keys(pairedCompounds).length > 0
                ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer'
                : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            Check Answers & Score ({totalScore}/{maxScore} pts)
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <span className="text-xs text-slate-600 font-bold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            Classified: {Object.keys(placements).length}/{config.words.length} • Paired: {Object.keys(pairedCompounds).length}/{config.compounds.length}
          </span>
          <button
            onClick={onNextTab}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-black text-sm bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-indigo-950 shadow-[0_4px_0_0_#1e1b4b] flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            Continue to Nuances & Dilemmas
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
