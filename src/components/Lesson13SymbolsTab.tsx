import React, { useState } from 'react';
import {
  Landmark,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  Volume2,
  HelpCircle,
  ArrowRight,
  Award,
  Globe,
  Flag,
  Vote,
  Shield,
  BookOpen,
  Building,
  Check,
  X,
  ChevronRight,
  Info
} from 'lucide-react';
import { Lesson13SymbolsConfig, NationalSymbolCategory, GovernmentTypeKey } from '../types';

interface Lesson13SymbolsTabProps {
  config: Lesson13SymbolsConfig;
  savedWalesAnswers?: Record<string, string>;
  savedWalesChecked?: boolean;
  savedGovAnswers?: Record<string, string>;
  savedGovChecked?: boolean;
  savedClozeAnswers?: Record<string, string>;
  savedClozeChecked?: boolean;
  onSaveState?: (
    walesAns: Record<string, string>,
    walesChk: boolean,
    govAns: Record<string, string>,
    govChk: boolean,
    clozeAns: Record<string, string>,
    clozeChk: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson13SymbolsTab: React.FC<Lesson13SymbolsTabProps> = ({
  config,
  savedWalesAnswers = {},
  savedWalesChecked = false,
  savedGovAnswers = {},
  savedGovChecked = false,
  savedClozeAnswers = {},
  savedClozeChecked = false,
  onSaveState,
  onComplete,
  onNextTab,
}) => {
  // Navigation tabs within Tab 2
  const [activeSubSection, setActiveSubSection] = useState<'wales' | 'governments' | 'cloze'>('wales');

  // Section 1: Wales Symbols Matching (8 points)
  const [walesAnswers, setWalesAnswers] = useState<Record<string, string>>(savedWalesAnswers);
  const [isWalesChecked, setIsWalesChecked] = useState(savedWalesChecked);
  const [selectedWalesItem, setSelectedWalesItem] = useState<string | null>(null);

  // Section 2: Governments Matching (4 points)
  const [govAnswers, setGovAnswers] = useState<Record<string, string>>(savedGovAnswers);
  const [isGovChecked, setIsGovChecked] = useState(savedGovChecked);

  // Section 3: Cloze Passage (8 points: 7 gaps + 1 bonus)
  const [clozeAnswers, setClozeAnswers] = useState<Record<string, string>>(savedClozeAnswers);
  const [isClozeChecked, setIsClozeChecked] = useState(savedClozeChecked);

  const [showMkHints, setShowMkHints] = useState(true);

  // Speech TTS
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Category choices for Wales matching
  const categoryOptions: { key: NationalSymbolCategory; label: string; mk: string }[] = [
    { key: 'capital_city', label: 'capital city', mk: 'главен град' },
    { key: 'currency', label: 'currency', mk: 'валута' },
    { key: 'flag', label: 'flag', mk: 'знаме' },
    { key: 'national_anthem', label: 'national anthem', mk: 'државна химна' },
    { key: 'national_symbol', label: 'national symbol / emblem', mk: 'национален симбол / амблем' },
    { key: 'official_language', label: 'official language', mk: 'службен јазик' },
    { key: 'population', label: 'population', mk: 'население' },
    { key: 'royal_family', label: 'royal family', mk: 'кралско семејство' },
  ];

  // Wales score
  const getWalesScore = () => {
    let score = 0;
    config.walesItems.forEach((item) => {
      if (walesAnswers[item.id] === item.category) {
        score += 1;
      }
    });
    return score;
  };

  // Governments score
  const getGovScore = () => {
    let score = 0;
    config.governmentTypes.forEach((item) => {
      if (govAnswers[item.id] === item.type) {
        score += 1;
      }
    });
    return score;
  };

  // Cloze score (7 gaps + 1 bonus if all 7 correct)
  const getClozeScore = () => {
    let score = 0;
    const gaps = config.clozePassage.gaps;
    Object.keys(gaps).forEach((k) => {
      if (clozeAnswers[k]?.toLowerCase().trim() === gaps[k].correctAnswer.toLowerCase().trim()) {
        score += 1;
      }
    });
    if (score === Object.keys(gaps).length) {
      score += 1; // bonus point for 100% cloze accuracy
    }
    return score;
  };

  const walesScore = getWalesScore();
  const govScore = getGovScore();
  const clozeScore = getClozeScore();
  const totalScore = walesScore + govScore + clozeScore;
  const maxScore = 20;

  const handleWalesSelect = (itemId: string, category: string) => {
    if (isWalesChecked) return;
    const next = { ...walesAnswers, [itemId]: category };
    setWalesAnswers(next);
    onSaveState?.(next, false, govAnswers, isGovChecked, clozeAnswers, isClozeChecked);
  };

  const handleGovSelect = (govId: string, typeKey: string) => {
    if (isGovChecked) return;
    const next = { ...govAnswers, [govId]: typeKey };
    setGovAnswers(next);
    onSaveState?.(walesAnswers, isWalesChecked, next, false, clozeAnswers, isClozeChecked);
  };

  const handleClozeSelect = (gapKey: string, val: string) => {
    if (isClozeChecked) return;
    const next = { ...clozeAnswers, [gapKey]: val };
    setClozeAnswers(next);
    onSaveState?.(walesAnswers, isWalesChecked, govAnswers, isGovChecked, next, false);
  };

  const handleCheckWales = () => {
    setIsWalesChecked(true);
    onSaveState?.(walesAnswers, true, govAnswers, isGovChecked, clozeAnswers, isClozeChecked);
    onComplete(totalScore, maxScore);
  };

  const handleResetWales = () => {
    setWalesAnswers({});
    setIsWalesChecked(false);
    onSaveState?.({}, false, govAnswers, isGovChecked, clozeAnswers, isClozeChecked);
  };

  const handleCheckGov = () => {
    setIsGovChecked(true);
    onSaveState?.(walesAnswers, isWalesChecked, govAnswers, true, clozeAnswers, isClozeChecked);
    onComplete(totalScore, maxScore);
  };

  const handleResetGov = () => {
    setGovAnswers({});
    setIsGovChecked(false);
    onSaveState?.(walesAnswers, isWalesChecked, {}, false, clozeAnswers, isClozeChecked);
  };

  const handleCheckCloze = () => {
    setIsClozeChecked(true);
    onSaveState?.(walesAnswers, isWalesChecked, govAnswers, isGovChecked, clozeAnswers, true);
    onComplete(totalScore, maxScore);
  };

  const handleResetCloze = () => {
    setClozeAnswers({});
    setIsClozeChecked(false);
    onSaveState?.(walesAnswers, isWalesChecked, govAnswers, isGovChecked, {}, false);
  };

  const handleFinishAll = () => {
    onComplete(totalScore, maxScore);
    onNextTab();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Tab Header Banner */}
      <div className="bg-linear-to-r from-emerald-700 via-teal-700 to-cyan-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-black tracking-wide uppercase border border-white/30">
              <Landmark className="w-3.5 h-3.5 text-amber-300" />
              <span>Unit 1 Lesson 13 • Gateway B1+ p. 110</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-display">
              National Symbols & Systems of Government
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              Match the national identity features of Wales, classify world government structures (Republic vs. Constitutional Monarchy), and master British parliamentary governance.
            </p>
          </div>

          {/* Live Score Counter */}
          <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-4 border-2 border-emerald-400/40 text-center min-w-[160px] shadow-lg">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-300 block">
              Tab 2 Score
            </span>
            <div className="text-3xl sm:text-4xl font-black text-white font-mono mt-0.5">
              {totalScore}
              <span className="text-emerald-400 text-lg sm:text-xl">/{maxScore}</span>
            </div>
            <span className="text-[11px] text-slate-300 font-semibold block mt-1">
              {Math.round((totalScore / maxScore) * 100)}% Accuracy
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-2.5 rounded-2xl border-2 border-slate-900/10 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveSubSection('wales')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubSection === 'wales'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Flag className="w-4 h-4" />
            <span>1. Wales & Symbols ({walesScore}/8 pts)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubSection('governments')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubSection === 'governments'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>2. Government Systems ({govScore}/4 pts)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubSection('cloze')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubSection === 'cloze'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Vote className="w-4 h-4" />
            <span>3. UK Government Cloze ({clozeScore}/8 pts)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowMkHints(!showMkHints)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors border border-slate-200"
        >
          <Info className="w-3.5 h-3.5 text-indigo-600" />
          <span>{showMkHints ? 'Hide Macedonian Translations' : 'Show Macedonian Translations'}</span>
        </button>
      </div>

      {/* SUB-SECTION 1: Wales Symbols Matching */}
      {activeSubSection === 'wales' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase text-emerald-700 tracking-wider">
                  Exercise 1 & 2 • Gateway B1+ Page 110
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                  Match Wales Examples to the National Symbol Category
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Select the correct category for each example from Wales, then inspect how each symbol compares to North Macedonia, the UK, and the USA!
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isWalesChecked ? (
                  <button
                    type="button"
                    onClick={handleCheckWales}
                    disabled={Object.keys(walesAnswers).length === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Answers</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetWales}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>

            {/* Grid of 8 Wales Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.walesItems.map((item, index) => {
                const userVal = walesAnswers[item.id];
                const isCorrect = isWalesChecked && userVal === item.category;
                const isWrong = isWalesChecked && userVal && userVal !== item.category;

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-400 ring-2 ring-emerald-200'
                        : isWrong
                        ? 'bg-rose-50/70 border-rose-300 ring-2 ring-rose-200'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-black text-slate-900 text-sm sm:text-base">
                              "{item.walesExample}"
                            </span>
                            <button
                              type="button"
                              onClick={() => speakText(item.walesExample)}
                              className="text-slate-400 hover:text-emerald-600 transition-colors p-1"
                              title="Listen to pronunciation"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">{item.walesDetails}</p>
                          {showMkHints && (
                            <span className="inline-block mt-1 text-[11px] font-semibold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                              МК: {item.mkTranslation}
                            </span>
                          )}
                        </div>
                      </div>

                      {isWalesChecked && (
                        <div className="shrink-0 mt-1">
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 text-xs font-black px-2 py-1 rounded-lg">
                              <Check className="w-3.5 h-3.5" /> +1
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-100 text-xs font-black px-2 py-1 rounded-lg">
                              <X className="w-3.5 h-3.5" /> Correct: {item.categoryLabel}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Selector */}
                    <div className="mt-3 pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <label className="text-xs font-bold text-slate-600">Select Category:</label>
                      <select
                        value={userVal || ''}
                        disabled={isWalesChecked}
                        onChange={(e) => handleWalesSelect(item.id, e.target.value)}
                        className={`text-xs font-bold rounded-xl px-3 py-1.5 border-2 focus:outline-none focus:ring-2 cursor-pointer transition-all ${
                          isCorrect
                            ? 'bg-emerald-100/80 border-emerald-500 text-emerald-900 font-extrabold'
                            : isWrong
                            ? 'bg-rose-100/80 border-rose-400 text-rose-900'
                            : 'bg-white border-slate-300 hover:border-slate-400 text-slate-800'
                        }`}
                      >
                        <option value="">-- Choose Category --</option>
                        {categoryOptions.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.label} {showMkHints ? `(${opt.mk})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Comparative Drawer: North Macedonia vs UK vs US */}
                    <div className="mt-2.5 pt-2 border-t border-slate-200/60 bg-white/60 rounded-xl p-2.5 text-[11px] space-y-1">
                      <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider flex items-center gap-1">
                        <Globe className="w-3 h-3 text-indigo-600" />
                        <span>Cultural Equivalents:</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-slate-700">
                        <div>
                          <strong className="text-emerald-700">🇲🇰 North Macedonia:</strong> {item.mkEquivalent}
                        </div>
                        <div>
                          <strong className="text-blue-700">🇬🇧 UK:</strong> {item.ukEquivalent}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Next Tab Action */}
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveSubSection('governments')}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Next: Systems of Government (Part 2)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 2: Systems of Government */}
      {activeSubSection === 'governments' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase text-emerald-700 tracking-wider">
                  Exercise 3 • Gateway B1+ Page 110
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                  Match These Types of Government to Their Explanations
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Classify Republic, Democracy, Monarchy, and Constitutional Monarchy (4 points).
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isGovChecked ? (
                  <button
                    type="button"
                    onClick={handleCheckGov}
                    disabled={Object.keys(govAnswers).length === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Answers</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetGov}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>

            {/* Government Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {config.governmentTypes.map((gov, idx) => {
                const userChoice = govAnswers[gov.id];
                const isCorrect = isGovChecked && userChoice === gov.type;
                const isWrong = isGovChecked && userChoice && userChoice !== gov.type;

                return (
                  <div
                    key={gov.id}
                    className={`rounded-2xl p-5 border-2 transition-all ${
                      isCorrect
                        ? 'bg-emerald-50/80 border-emerald-400 ring-2 ring-emerald-200'
                        : isWrong
                        ? 'bg-rose-50/80 border-rose-300 ring-2 ring-rose-200'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          Explanation {idx + 1}
                        </span>
                        <p className="text-base font-bold text-slate-900 mt-2 leading-relaxed">
                          "{gov.definition}"
                        </p>
                      </div>

                      {isGovChecked && (
                        <div className="shrink-0">
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 text-xs font-black px-2 py-1 rounded-lg">
                              <Check className="w-3.5 h-3.5" /> +1
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-100 text-xs font-black px-2 py-1 rounded-lg">
                              <X className="w-3.5 h-3.5" /> {gov.term}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Selector */}
                    <div className="mt-4 pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-slate-700">Type of Government:</span>
                      <select
                        value={userChoice || ''}
                        disabled={isGovChecked}
                        onChange={(e) => handleGovSelect(gov.id, e.target.value)}
                        className={`text-xs font-bold rounded-xl px-3 py-1.5 border-2 focus:outline-none focus:ring-2 cursor-pointer transition-all ${
                          isCorrect
                            ? 'bg-emerald-100 border-emerald-500 text-emerald-900 font-extrabold'
                            : isWrong
                            ? 'bg-rose-100 border-rose-400 text-rose-900'
                            : 'bg-white border-slate-300 hover:border-slate-400 text-slate-800'
                        }`}
                      >
                        <option value="">-- Select Type --</option>
                        <option value="constitutional_monarchy">Constitutional Monarchy (уставна монархија)</option>
                        <option value="democracy">Democracy (демократија)</option>
                        <option value="monarchy">Monarchy (монархија)</option>
                        <option value="republic">Republic (република)</option>
                      </select>
                    </div>

                    {/* Educational Deep Dive */}
                    <div className="mt-3 pt-2.5 border-t border-slate-200/60 text-xs space-y-1.5 text-slate-600">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">Real-world examples:</span>
                        <div className="flex flex-wrap gap-1">
                          {gov.exampleCountries.map((c) => (
                            <span key={c} className="bg-slate-200/80 text-slate-800 px-1.5 py-0.5 rounded text-[11px] font-medium">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-500 italic">{gov.explanation}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Civic Vocabulary Reference Deck */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <Vote className="w-5 h-5 text-indigo-600" />
                <h4 className="text-base font-black text-slate-900">
                  Civic & Election Terminology Bank (Ex 4, p. 110)
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {config.civicTerms.map((t) => (
                  <div key={t.id} className="bg-slate-50 hover:bg-indigo-50/50 p-3 rounded-xl border border-slate-200 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-slate-900 text-xs">{t.term}</span>
                      <button
                        type="button"
                        onClick={() => speakText(t.term)}
                        className="text-slate-400 hover:text-indigo-600"
                        title="Listen"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{t.definition}</p>
                    {showMkHints && (
                      <span className="text-[10px] font-bold text-indigo-800 block mt-1">
                        МК: {t.mkTranslation}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Next Tab Action */}
            <div className="mt-8 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setActiveSubSection('wales')}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs cursor-pointer transition-all"
              >
                ← Back to Wales
              </button>
              <button
                type="button"
                onClick={() => setActiveSubSection('cloze')}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Next: UK Government Cloze (Part 3)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 3: UK Government Culture Exchange Cloze */}
      {activeSubSection === 'cloze' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase text-emerald-700 tracking-wider">
                  Exercise 5a • Gateway B1+ Page 110
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                  Culture Exchange: An Introduction to UK Government
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Complete the text with the correct form of civic terms from Exercise 4 (8 points).
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isClozeChecked ? (
                  <button
                    type="button"
                    onClick={handleCheckCloze}
                    disabled={Object.keys(clozeAnswers).length === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Cloze</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetCloze}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>

            {/* Word Bank */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 mb-6">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-900 block mb-2">
                Word Bank (Available terms):
              </span>
              <div className="flex flex-wrap gap-2">
                {['campaigns', 'general election', 'laws', 'member', 'political parties', 'runs', 'vote'].map((w) => (
                  <span
                    key={w}
                    className="bg-white border border-emerald-300 text-emerald-950 font-bold text-xs px-3 py-1 rounded-full shadow-xs"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>

            {/* The Authentic Paragraph with Select Drops */}
            <div className="bg-slate-50 border-2 border-slate-200 rounded-3xl p-6 sm:p-8 text-base sm:text-lg leading-loose text-slate-800">
              {config.clozePassage.textParts.map((part, i) => {
                if (!part.gapKey) {
                  return <span key={i}>{part.text}</span>;
                }

                const gapKey = part.gapKey;
                const gapData = config.clozePassage.gaps[gapKey];
                const userChoice = clozeAnswers[gapKey];
                const isCorrect = isClozeChecked && userChoice?.toLowerCase() === gapData.correctAnswer.toLowerCase();
                const isWrong = isClozeChecked && userChoice && userChoice.toLowerCase() !== gapData.correctAnswer.toLowerCase();

                return (
                  <span key={i} className="inline-block mx-1 my-1 align-middle">
                    <span className="relative inline-flex items-center">
                      <select
                        value={userChoice || ''}
                        disabled={isClozeChecked}
                        onChange={(e) => handleClozeSelect(gapKey, e.target.value)}
                        className={`text-xs sm:text-sm font-extrabold px-3 py-1.5 rounded-xl border-2 cursor-pointer transition-all ${
                          isCorrect
                            ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                            : isWrong
                            ? 'bg-rose-100 border-rose-400 text-rose-900'
                            : 'bg-white border-slate-300 text-indigo-900 hover:border-indigo-400 shadow-xs'
                        }`}
                      >
                        <option value="">({gapKey}) [select word]</option>
                        {gapData.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>

                      {isClozeChecked && (
                        <span className="ml-1">
                          {isCorrect ? (
                            <Check className="w-4 h-4 text-emerald-600 inline" />
                          ) : (
                            <span className="text-xs text-rose-600 font-bold">
                              ({gapData.correctAnswer})
                            </span>
                          )}
                        </span>
                      )}
                    </span>
                  </span>
                );
              })}
            </div>

            {/* Results Card */}
            {isClozeChecked && (
              <div className="mt-6 p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-indigo-600" />
                  <div>
                    <h5 className="font-black text-slate-900 text-sm">
                      Cloze Passage Complete!
                    </h5>
                    <p className="text-xs text-slate-600">
                      You scored {clozeScore}/8 points on UK Government civic terminology.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleFinishAll}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                >
                  <span>Advance to Flying the Flag Reading</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="mt-8 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setActiveSubSection('governments')}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs cursor-pointer transition-all"
              >
                ← Back to Governments
              </button>
              <button
                type="button"
                onClick={handleFinishAll}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Complete Tab 2 & Proceed to Reading</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
