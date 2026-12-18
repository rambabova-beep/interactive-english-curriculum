import React, { useState } from 'react';
import {
  Heart,
  ThumbsUp,
  Meh,
  ThumbsDown,
  XCircle,
  CheckCircle2,
  RotateCcw,
  Volume2,
  HelpCircle,
  ArrowRight,
  Sparkles,
  BookOpen,
  Check,
  X,
  Info,
  Layers,
  Award,
  ChevronRight,
  Flame,
  Lightbulb
} from 'lucide-react';
import {
  Lesson16PreferenceScaleConfig,
  PreferenceTier,
  Lesson16PreferenceVerbItem
} from '../types';

interface Lesson16PreferenceScaleTabProps {
  config: Lesson16PreferenceScaleConfig;
  savedScaleAnswers?: Record<string, PreferenceTier>;
  savedScaleChecked?: boolean;
  savedStructureAnswers?: Record<string, 'noun' | 'gerund'>;
  savedStructureChecked?: boolean;
  savedNuanceAnswers?: Record<string, number>;
  savedNuanceChecked?: boolean;
  onSaveState?: (
    scaleAns: Record<string, PreferenceTier>,
    scaleChk: boolean,
    structAns: Record<string, 'noun' | 'gerund'>,
    structChk: boolean,
    nuanceAns: Record<string, number>,
    nuanceChk: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

const TIER_META: Record<
  PreferenceTier,
  {
    label: string;
    symbol: string;
    mkLabel: string;
    color: string;
    badgeBg: string;
    border: string;
    icon: React.ComponentType<{ className?: string }>;
    accentColor: string;
    desc: string;
  }
> = {
  love: {
    label: 'Love / Passion (++++ )',
    symbol: '++++',
    mkLabel: 'Обожава / Лудува по',
    color: 'text-rose-600',
    badgeBg: 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-300',
    border: 'border-rose-400',
    icon: Heart,
    accentColor: 'from-rose-500 to-pink-600',
    desc: 'Extreme positive affection or deep passion for an activity or object.'
  },
  like: {
    label: 'Like / Enjoy (+++ )',
    symbol: '+++',
    mkLabel: 'Сака / Ужива / Претпочита',
    color: 'text-emerald-600',
    badgeBg: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-300',
    border: 'border-emerald-400',
    icon: ThumbsUp,
    accentColor: 'from-emerald-500 to-teal-600',
    desc: 'Moderate positive preference, pleasure, and comparative favor.'
  },
  dont_mind: {
    label: "Don't mind / Neutral (++ )",
    symbol: '++',
    mkLabel: 'Не му пречи / Нема ништо против',
    color: 'text-amber-600',
    badgeBg: 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300',
    border: 'border-amber-400',
    icon: Meh,
    accentColor: 'from-amber-500 to-yellow-600',
    desc: 'Neutral tolerance; causes no distress, but not an enthusiastic passion.'
  },
  dislike: {
    label: 'Dislike / Not keen (+ )',
    symbol: '+',
    mkLabel: 'Не сака / Не му се допаѓа',
    color: 'text-orange-600',
    badgeBg: 'bg-orange-50 hover:bg-orange-100 text-orange-800 border-orange-300',
    border: 'border-orange-400',
    icon: ThumbsDown,
    accentColor: 'from-orange-500 to-amber-600',
    desc: 'Mild aversion; slight dissatisfaction or reluctance.'
  },
  cant_stand: {
    label: "Can't stand / Hate (--- )",
    symbol: '---',
    mkLabel: 'Не може да поднесе / Мрази',
    color: 'text-purple-600',
    badgeBg: 'bg-purple-50 hover:bg-purple-100 text-purple-800 border-purple-300',
    border: 'border-purple-400',
    icon: XCircle,
    accentColor: 'from-purple-600 to-red-600',
    desc: 'Extreme negative irritation, detestation, and total intolerance.'
  }
};

export const Lesson16PreferenceScaleTab: React.FC<Lesson16PreferenceScaleTabProps> = ({
  config,
  savedScaleAnswers = {},
  savedScaleChecked = false,
  savedStructureAnswers = {},
  savedStructureChecked = false,
  savedNuanceAnswers = {},
  savedNuanceChecked = false,
  onSaveState,
  onComplete,
  onNextTab
}) => {
  const [activeSubSection, setActiveSubSection] = useState<'spectrum' | 'scaleSort' | 'structure' | 'nuance'>('spectrum');

  // Sub-section 1: Scale Sorting (10 items = 10 pts)
  const [scaleAnswers, setScaleAnswers] = useState<Record<string, PreferenceTier>>(savedScaleAnswers);
  const [isScaleChecked, setIsScaleChecked] = useState(savedScaleChecked);

  // Sub-section 2: Structure Classifier (10 items = 7 pts)
  const [structureAnswers, setStructureAnswers] = useState<Record<string, 'noun' | 'gerund'>>(savedStructureAnswers);
  const [isStructureChecked, setIsStructureChecked] = useState(savedStructureChecked);

  // Sub-section 3: Nuance Check Questions (3 items = 3 pts)
  const [nuanceAnswers, setNuanceAnswers] = useState<Record<string, number>>(savedNuanceAnswers);
  const [isNuanceChecked, setIsNuanceChecked] = useState(savedNuanceChecked);

  // Audio speech synthesis helper
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  // Calculations
  const scaleCorrectCount = config.scaleSortingItems.reduce((acc, item) => {
    return scaleAnswers[item.id] === item.correctTier ? acc + 1 : acc;
  }, 0);
  const scaleScore = scaleCorrectCount; // 10 pts max

  const structureCorrectCount = config.structureClassifierItems.reduce((acc, item) => {
    return structureAnswers[item.id] === item.followerType ? acc + 1 : acc;
  }, 0);
  const structureScore = Math.round((structureCorrectCount / (config.structureClassifierItems.length || 10)) * 7); // 7 pts max

  const nuanceCorrectCount = config.nuanceCheckItems.reduce((acc, item) => {
    return nuanceAnswers[item.id] === item.correctIndex ? acc + 1 : acc;
  }, 0);
  const nuanceScore = nuanceCorrectCount; // 3 pts max

  const totalScore = scaleScore + structureScore + nuanceScore; // 20 pts max
  const maxTotal = 20;

  const handleCheckScale = () => {
    setIsScaleChecked(true);
    triggerSave(scaleAnswers, true, structureAnswers, isStructureChecked, nuanceAnswers, isNuanceChecked);
    updateTotalScore(scaleScore, structureScore, nuanceScore);
  };

  const handleResetScale = () => {
    setScaleAnswers({});
    setIsScaleChecked(false);
    triggerSave({}, false, structureAnswers, isStructureChecked, nuanceAnswers, isNuanceChecked);
  };

  const handleCheckStructure = () => {
    setIsStructureChecked(true);
    triggerSave(scaleAnswers, isScaleChecked, structureAnswers, true, nuanceAnswers, isNuanceChecked);
    updateTotalScore(scaleScore, structureScore, nuanceScore);
  };

  const handleResetStructure = () => {
    setStructureAnswers({});
    setIsStructureChecked(false);
    triggerSave(scaleAnswers, isScaleChecked, {}, false, nuanceAnswers, isNuanceChecked);
  };

  const handleCheckNuance = () => {
    setIsNuanceChecked(true);
    triggerSave(scaleAnswers, isScaleChecked, structureAnswers, isStructureChecked, nuanceAnswers, true);
    updateTotalScore(scaleScore, structureScore, nuanceScore);
  };

  const handleResetNuance = () => {
    setNuanceAnswers({});
    setIsNuanceChecked(false);
    triggerSave(scaleAnswers, isScaleChecked, structureAnswers, isStructureChecked, {}, false);
  };

  const triggerSave = (
    sAns: Record<string, PreferenceTier>,
    sChk: boolean,
    stAns: Record<string, 'noun' | 'gerund'>,
    stChk: boolean,
    nAns: Record<string, number>,
    nChk: boolean
  ) => {
    if (onSaveState) {
      onSaveState(sAns, sChk, stAns, stChk, nAns, nChk);
    }
  };

  const updateTotalScore = (sc: number, st: number, nu: number) => {
    onComplete(sc + st + nu, maxTotal);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-amber-300" />
              Gateway to the World B1+ • Unit 1 Lesson 16
            </span>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full font-mono font-bold text-sm">
              <Award className="w-4 h-4 text-amber-300" />
              Task 1 Score: {totalScore} / {maxTotal} pts
            </div>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Verbs of Preference & Grammatical Structure Lab
          </h1>
          <p className="text-rose-100 text-sm sm:text-base max-w-3xl leading-relaxed">
            Master the 5-tier intensity spectrum from <strong className="text-white underline decoration-rose-300">love / adore (++++)</strong> down to <strong className="text-white underline decoration-purple-300">can’t stand / hate (---)</strong>. Discover when preference verbs require a direct <strong className="text-amber-200">Noun</strong> or an action <strong className="text-amber-200">Gerund (-ing)</strong>.
          </p>
        </div>

        {/* Sub-navigation tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-5 border-t border-white/20">
          <button
            onClick={() => setActiveSubSection('spectrum')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubSection === 'spectrum'
                ? 'bg-white text-rose-800 shadow-md scale-105'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Layers className="w-4 h-4" />
            1. The 5-Point Spectrum
          </button>
          <button
            onClick={() => setActiveSubSection('scaleSort')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubSection === 'scaleSort'
                ? 'bg-white text-rose-800 shadow-md scale-105'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Heart className="w-4 h-4" />
            2. Scale Classifier ({scaleScore}/10 pts)
          </button>
          <button
            onClick={() => setActiveSubSection('structure')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubSection === 'structure'
                ? 'bg-white text-rose-800 shadow-md scale-105'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            3. Noun vs. Gerund Lab ({structureScore}/7 pts)
          </button>
          <button
            onClick={() => setActiveSubSection('nuance')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubSection === 'nuance'
                ? 'bg-white text-rose-800 shadow-md scale-105'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            4. B1+ Nuance Traps ({nuanceScore}/3 pts)
          </button>
        </div>
      </div>

      {/* SECTION 1: THE 5-POINT PREFERENCE SPECTRUM REFERENCE */}
      {activeSubSection === 'spectrum' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-2xl bg-rose-100 text-rose-700">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">The 5 Intensity Tiers of English Preference</h2>
                <p className="text-slate-500 text-sm">
                  In Gateway B1+, preference verbs range on an exact emotional scale. Click any card to hear pronunciation.
                </p>
              </div>
            </div>

            {/* Spectrum visual strip */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 my-6">
              {(['love', 'like', 'dont_mind', 'dislike', 'cant_stand'] as PreferenceTier[]).map((tierKey) => {
                const meta = TIER_META[tierKey];
                const TierIcon = meta.icon;
                return (
                  <div
                    key={tierKey}
                    className={`rounded-2xl border-2 ${meta.border} p-4 bg-gradient-to-b from-white to-slate-50 flex flex-col justify-between shadow-sm`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`font-mono font-black text-lg ${meta.color}`}>{meta.symbol}</span>
                        <TierIcon className={`w-5 h-5 ${meta.color}`} />
                      </div>
                      <div className="font-bold text-slate-900 text-sm mb-0.5">{meta.label.split('(')[0]}</div>
                      <div className="text-xs font-medium text-slate-500 mb-2">{meta.mkLabel}</div>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">{meta.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Detailed table of all preference verbs */}
            <div className="space-y-3 mt-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Core Verbs Catalog & Rules</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {config.preferenceVerbs.map((item: Lesson16PreferenceVerbItem) => {
                  const meta = TIER_META[item.tier];
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-slate-300 hover:bg-white transition-all shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-base text-slate-900">{item.verbPhrase}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-mono font-bold ${meta.badgeBg}`}>
                              {item.symbol} {item.tier}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 font-medium italic mt-0.5">🇲🇰 {item.mkTranslation}</div>
                        </div>
                        <button
                          onClick={() => speakText(`${item.verbPhrase}. ${item.exampleGerund}`)}
                          className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
                          title="Listen to pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-700 bg-white rounded-xl p-3 border border-slate-100 mb-2">
                        <div>
                          <span className="font-semibold text-rose-700">+ Noun:</span> {item.exampleNoun}
                        </div>
                        <div>
                          <span className="font-semibold text-emerald-700">+ Gerund (-ing):</span> {item.exampleGerund}
                        </div>
                      </div>

                      <div className="text-[11px] text-amber-900 bg-amber-50 rounded-lg p-2 border border-amber-200/60 leading-relaxed">
                        <strong className="font-semibold">Rule:</strong> {item.usageNote}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveSubSection('scaleSort')}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 transition-all"
              >
                Start Exercise 2: Scale Classifier <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: SCALE SORTING EXERCISE (10 ITEMS = 10 PTS) */}
      {activeSubSection === 'scaleSort' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">Exercise A • 10 Points</span>
                <h2 className="text-xl font-bold text-slate-900">Classify Expressions into the 5-Point Spectrum</h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Select the appropriate intensity tier (+ + + +, + + +, + +, +, or - - -) for each expression based on context.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-700">
                  {Object.keys(scaleAnswers).length}/{config.scaleSortingItems.length} answered
                </span>
                {isScaleChecked && (
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800">
                    Score: {scaleScore}/10 pts
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {config.scaleSortingItems.map((item, idx) => {
                const userChoice = scaleAnswers[item.id];
                const isCorrect = userChoice === item.correctTier;
                const correctMeta = TIER_META[item.correctTier];

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 transition-all p-4.5 ${
                      isScaleChecked
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : userChoice
                        ? 'border-slate-300 bg-white'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold w-6 h-6 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span className="font-extrabold text-base text-slate-900">{item.expression}</span>
                          <span className="text-xs text-slate-500 font-medium">({item.mkTranslation})</span>
                          <button
                            onClick={() => speakText(item.contextSentence)}
                            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                            title="Hear example sentence"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 italic pl-8.5">
                          "{item.contextSentence}"
                        </p>
                      </div>

                      {isScaleChecked && (
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          {isCorrect ? (
                            <span className="text-emerald-700 flex items-center gap-1 bg-emerald-100 px-2.5 py-1 rounded-full">
                              <Check className="w-3.5 h-3.5" /> Correct (+1 pt)
                            </span>
                          ) : (
                            <span className="text-rose-700 flex items-center gap-1 bg-rose-100 px-2.5 py-1 rounded-full">
                              <X className="w-3.5 h-3.5" /> Correct: {correctMeta.symbol} {correctMeta.label}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Tier selector buttons */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-2">
                      {(['love', 'like', 'dont_mind', 'dislike', 'cant_stand'] as PreferenceTier[]).map((tierKey) => {
                        const meta = TIER_META[tierKey];
                        const isSelected = userChoice === tierKey;
                        const isThisCorrect = item.correctTier === tierKey;

                        return (
                          <button
                            key={tierKey}
                            disabled={isScaleChecked}
                            onClick={() => {
                              setScaleAnswers((prev) => ({ ...prev, [item.id]: tierKey }));
                            }}
                            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                              isSelected
                                ? isScaleChecked
                                  ? isThisCorrect
                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow'
                                    : 'bg-rose-600 text-white border-rose-600 shadow'
                                  : 'bg-slate-900 text-white border-slate-900 shadow'
                                : isScaleChecked && isThisCorrect
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-400 font-extrabold'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span className="font-mono text-xs">{meta.symbol}</span>
                            <span>{meta.label.split('/')[0]}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isScaleChecked && (
                      <div className="mt-3 text-xs text-slate-600 bg-white/80 p-2.5 rounded-xl border border-slate-200/80">
                        <strong className="font-semibold text-slate-800">Explanation:</strong> {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-slate-200">
              <button
                onClick={handleResetScale}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Choices
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCheckScale}
                  disabled={Object.keys(scaleAnswers).length === 0}
                  className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Check Answers (10 Pts)
                </button>
                <button
                  onClick={() => setActiveSubSection('structure')}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 transition-all"
                >
                  Next: Noun vs. Gerund <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: STRUCTURE CLASSIFIER (NOUN VS GERUND - 7 PTS) */}
      {activeSubSection === 'structure' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Exercise B • 7 Points</span>
                <h2 className="text-xl font-bold text-slate-900">Grammar Structure: Followed by Noun or Gerund?</h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Analyze what follows each preference verb: a direct <strong className="text-slate-800">Noun / Noun Phrase</strong> or an action <strong className="text-slate-800">Gerund (-ing)</strong>.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-700">
                  {Object.keys(structureAnswers).length}/{config.structureClassifierItems.length} classified
                </span>
                {isStructureChecked && (
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800">
                    Score: {structureScore}/7 pts ({structureCorrectCount}/10 correct)
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.structureClassifierItems.map((item, idx) => {
                const userChoice = structureAnswers[item.id];
                const isCorrect = userChoice === item.followerType;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 p-4 flex flex-col justify-between transition-all ${
                      isStructureChecked
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : userChoice
                        ? 'border-slate-300 bg-white'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-bold w-6 h-6 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <button
                          onClick={() => speakText(item.sentence)}
                          className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                          title="Listen to sentence"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-sm font-semibold text-slate-900 leading-snug mb-1">
                        {item.sentence}
                      </div>
                      <div className="text-xs text-slate-500 italic mb-2">
                        🇲🇰 {item.mkTranslation}
                      </div>

                      <div className="bg-white rounded-xl p-2 border border-slate-100 text-xs text-slate-700 mb-3">
                        <span className="font-semibold text-slate-500">Target element:</span>{' '}
                        <span className="font-mono font-bold text-slate-900">{item.followedElement}</span>
                      </div>
                    </div>

                    <div>
                      {/* Noun vs Gerund toggle */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          disabled={isStructureChecked}
                          onClick={() => setStructureAnswers((prev) => ({ ...prev, [item.id]: 'noun' }))}
                          className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                            userChoice === 'noun'
                              ? isStructureChecked
                                ? item.followerType === 'noun'
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow'
                                  : 'bg-rose-600 text-white border-rose-600 shadow'
                                : 'bg-slate-900 text-white border-slate-900 shadow'
                              : isStructureChecked && item.followerType === 'noun'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-400 font-extrabold'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          Direct Noun
                        </button>
                        <button
                          disabled={isStructureChecked}
                          onClick={() => setStructureAnswers((prev) => ({ ...prev, [item.id]: 'gerund' }))}
                          className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                            userChoice === 'gerund'
                              ? isStructureChecked
                                ? item.followerType === 'gerund'
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow'
                                  : 'bg-rose-600 text-white border-rose-600 shadow'
                                : 'bg-slate-900 text-white border-slate-900 shadow'
                              : isStructureChecked && item.followerType === 'gerund'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-400 font-extrabold'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          Gerund (-ing)
                        </button>
                      </div>

                      {isStructureChecked && (
                        <div className="mt-2.5 text-[11px] text-slate-600 bg-white/90 p-2 rounded-lg border border-slate-200">
                          {item.ruleExplanation}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-slate-200">
              <button
                onClick={handleResetStructure}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Classifications
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCheckStructure}
                  disabled={Object.keys(structureAnswers).length === 0}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Check Structure (7 Pts)
                </button>
                <button
                  onClick={() => setActiveSubSection('nuance')}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 transition-all"
                >
                  Next: Nuance Traps <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: NUANCE TRAPS QUIZ (3 ITEMS = 3 PTS) */}
      {activeSubSection === 'nuance' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Exercise C • 3 Points</span>
                <h2 className="text-xl font-bold text-slate-900">B1+ Diagnostic Nuance Traps</h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Three high-frequency exam traps on Gateway B1+: "enjoy + -ing", "don't mind", and "prefer X to Y".
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-700">
                  {Object.keys(nuanceAnswers).length}/{config.nuanceCheckItems.length} answered
                </span>
                {isNuanceChecked && (
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800">
                    Score: {nuanceScore}/3 pts
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-5">
              {config.nuanceCheckItems.map((item, qIdx) => {
                const userChoice = nuanceAnswers[item.id];
                const isCorrect = userChoice === item.correctIndex;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 p-5 transition-all ${
                      isNuanceChecked
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : userChoice !== undefined
                        ? 'border-slate-300 bg-white'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span className="font-mono text-xs font-bold w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                        {qIdx + 1}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">{item.question}</h3>
                    </div>

                    <div className="space-y-2 pl-9">
                      {item.options.map((opt, optIdx) => {
                        const isSelected = userChoice === optIdx;
                        const isThisCorrect = item.correctIndex === optIdx;

                        return (
                          <button
                            key={optIdx}
                            disabled={isNuanceChecked}
                            onClick={() => setNuanceAnswers((prev) => ({ ...prev, [item.id]: optIdx }))}
                            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all flex items-center justify-between ${
                              isSelected
                                ? isNuanceChecked
                                  ? isThisCorrect
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : 'bg-rose-600 text-white border-rose-600'
                                  : 'bg-slate-900 text-white border-slate-900'
                                : isNuanceChecked && isThisCorrect
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span>{opt}</span>
                            {isNuanceChecked && isThisCorrect && <Check className="w-4 h-4 text-emerald-700" />}
                          </button>
                        );
                      })}
                    </div>

                    {isNuanceChecked && (
                      <div className="mt-4 ml-9 space-y-1.5 text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                        <div>
                          <strong className="text-slate-900">Grammar Rule:</strong> {item.explanation}
                        </div>
                        <div className="text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200/60">
                          🇲🇰 <strong>Совет на наставничката:</strong> {item.mkTip}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-slate-200">
              <button
                onClick={handleResetNuance}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Traps
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCheckNuance}
                  disabled={Object.keys(nuanceAnswers).length === 0}
                  className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Check Traps (3 Pts)
                </button>
                <button
                  onClick={onNextTab}
                  className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 transition-all"
                >
                  Continue to Task 2: Gerund Workshop <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
