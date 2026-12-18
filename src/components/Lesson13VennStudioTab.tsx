import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  RotateCcw,
  HelpCircle,
  ArrowRight,
  Award,
  Globe,
  PenTool,
  Check,
  X,
  Layers,
  GitCompare,
  MessageSquare,
  BookmarkCheck,
  Flame,
  FileCheck2,
  Info
} from 'lucide-react';
import {
  Lesson13VennStudioConfig,
  VennCategoryKey,
  StudentProfile
} from '../types';

interface Lesson13VennStudioTabProps {
  config: Lesson13VennStudioConfig;
  profile?: StudentProfile;
  savedVennPlacements?: Record<string, VennCategoryKey>;
  savedVennChecked?: boolean;
  savedPhraseAnswers?: Record<string, string>;
  savedPhraseChecked?: boolean;
  savedReflectionText?: string;
  savedReflectionCustom?: string;
  savedReflectionSelectedPrompt?: string;
  onSaveState?: (
    vennPlacements: Record<string, VennCategoryKey>,
    vennChecked: boolean,
    phraseAnswers: Record<string, string>,
    phraseChecked: boolean,
    reflectionText: string,
    reflectionCustom: string,
    selectedPrompt: string
  ) => void;
  onUpdateProfile?: (updatedProfile: Partial<StudentProfile>) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson13VennStudioTab: React.FC<Lesson13VennStudioTabProps> = ({
  config,
  profile,
  savedVennPlacements = {},
  savedVennChecked = false,
  savedPhraseAnswers = {},
  savedPhraseChecked = false,
  savedReflectionText = '',
  savedReflectionCustom = '',
  savedReflectionSelectedPrompt = 'prompt-1',
  onSaveState,
  onUpdateProfile,
  onComplete,
  onNextTab,
}) => {
  const [activeStudioTab, setActiveStudioTab] = useState<'venn' | 'phrases' | 'reflection'>('venn');

  // Activity 1: Venn Diagram placements (6 pts)
  const [vennPlacements, setVennPlacements] = useState<Record<string, VennCategoryKey>>(savedVennPlacements);
  const [isVennChecked, setIsVennChecked] = useState(savedVennChecked);
  const [selectedHolidayFilter, setSelectedHolidayFilter] = useState<'all' | 'new_year_winter' | 'easter_spring' | 'national_patriotic'>('all');

  // Activity 2: Comparison Phrases (4 pts)
  const [phraseAnswers, setPhraseAnswers] = useState<Record<string, string>>(savedPhraseAnswers);
  const [isPhraseChecked, setIsPhraseChecked] = useState(savedPhraseChecked);

  // Activity 3: Reflection Studio (5 pts)
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    profile?.unit13Reflection?.reflectionPrompt || savedReflectionSelectedPrompt
  );
  const [customExperienced, setCustomExperienced] = useState<string>(
    profile?.unit13Reflection?.customExperienced || savedReflectionCustom
  );
  const [reflectionText, setReflectionText] = useState<string>(
    profile?.unit13Reflection?.reflectionText || savedReflectionText
  );
  const [isReflectionSaved, setIsReflectionSaved] = useState<boolean>(
    Boolean(profile?.unit13Reflection?.reflectionText || savedReflectionText)
  );

  // Scoring
  const getVennScore = () => {
    let correct = 0;
    config.vennItems.forEach((item) => {
      if (vennPlacements[item.id] === item.correctCategory) {
        correct += 1;
      }
    });
    // Scaled to 6 points (12 items total -> 0.5 pt each)
    return Math.round((correct / config.vennItems.length) * 6);
  };

  const getPhraseScore = () => {
    let score = 0;
    config.comparisonPhrases.forEach((p) => {
      if (phraseAnswers[p.id] === p.correctAnswer) {
        score += 1;
      }
    });
    return score;
  };

  const getReflectionScore = () => {
    const wordCount = reflectionText.trim() ? reflectionText.trim().split(/\s+/).length : 0;
    if (wordCount >= 50) return 5;
    if (wordCount >= 30) return 3;
    if (wordCount >= 10) return 1;
    return 0;
  };

  const vennScore = getVennScore();
  const phraseScore = getPhraseScore();
  const reflectionScore = getReflectionScore();
  const totalScore = vennScore + phraseScore + reflectionScore;
  const maxScore = 15;

  const handlePlaceVennItem = (itemId: string, cat: VennCategoryKey) => {
    if (isVennChecked) return;
    const next = { ...vennPlacements, [itemId]: cat };
    setVennPlacements(next);
    onSaveState?.(next, false, phraseAnswers, isPhraseChecked, reflectionText, customExperienced, selectedPromptId);
  };

  const handleCheckVenn = () => {
    setIsVennChecked(true);
    onSaveState?.(vennPlacements, true, phraseAnswers, isPhraseChecked, reflectionText, customExperienced, selectedPromptId);
    onComplete(totalScore, maxScore);
  };

  const handleResetVenn = () => {
    setVennPlacements({});
    setIsVennChecked(false);
    onSaveState?.({}, false, phraseAnswers, isPhraseChecked, reflectionText, customExperienced, selectedPromptId);
  };

  const handleSelectPhrase = (pId: string, val: string) => {
    if (isPhraseChecked) return;
    const next = { ...phraseAnswers, [pId]: val };
    setPhraseAnswers(next);
    onSaveState?.(vennPlacements, isVennChecked, next, false, reflectionText, customExperienced, selectedPromptId);
  };

  const handleCheckPhrases = () => {
    setIsPhraseChecked(true);
    onSaveState?.(vennPlacements, isVennChecked, phraseAnswers, true, reflectionText, customExperienced, selectedPromptId);
    onComplete(totalScore, maxScore);
  };

  const handleResetPhrases = () => {
    setPhraseAnswers({});
    setIsPhraseChecked(false);
    onSaveState?.(vennPlacements, isVennChecked, {}, false, reflectionText, customExperienced, selectedPromptId);
  };

  // Analyze reflection text
  const currentPrompt = config.reflectionPrompts.find((p) => p.id === selectedPromptId) || config.reflectionPrompts[0];
  const wordCount = reflectionText.trim() ? reflectionText.trim().split(/\s+/).length : 0;

  const detectPhrasesUsed = (text: string) => {
    const list: string[] = [];
    const checkPhrases = [
      'in both cultures',
      'unlike in our country',
      'while in the uk',
      'custom',
      'tradition',
      'heritage',
      'celebrate',
      'both cultures',
      'similar to'
    ];
    const lower = text.toLowerCase();
    checkPhrases.forEach((p) => {
      if (lower.includes(p)) list.push(p);
    });
    return list;
  };

  const usedPhrases = detectPhrasesUsed(reflectionText);

  const handleSaveReflection = () => {
    setIsReflectionSaved(true);
    const updatedProfile: Partial<StudentProfile> = {
      unit13Reflection: {
        reflectionPrompt: currentPrompt.title,
        reflectionText,
        customExperienced,
        comparisonPhrasesUsed: usedPhrases,
        feedback: {
          overallScore: reflectionScore,
          cefrLevel: wordCount >= 50 ? 'B1+' : 'B1',
          interculturalAccuracy: `${usedPhrases.length} intercultural comparison patterns used`,
          teacherComment: 'Excellent intercultural analysis aligning with Teacher Marina\'s formative checklist.'
        }
      }
    };
    onUpdateProfile?.(updatedProfile);
    onSaveState?.(vennPlacements, isVennChecked, phraseAnswers, isPhraseChecked, reflectionText, customExperienced, selectedPromptId);
    onComplete(totalScore, maxScore);
  };

  const filteredVennItems = config.vennItems.filter((item) => {
    if (selectedHolidayFilter === 'all') return true;
    return item.holidayCategory === selectedHolidayFilter;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-linear-to-r from-purple-700 via-indigo-700 to-rose-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-black tracking-wide uppercase border border-white/30">
              <Globe className="w-3.5 h-3.5 text-amber-300" />
              <span>Unit 1 Lesson 13 • Intercultural Communication</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-display">
              Intercultural Venn Studio & Traditions Workshop
            </h2>
            <p className="text-purple-100 text-sm sm:text-base leading-relaxed">
              Compare North Macedonian and British customs in the Venn Diagram, apply scaffolded comparison sentence patterns, and write your personal reflection on a custom you would love to experience.
            </p>
          </div>

          {/* Live Score Counter */}
          <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-4 border-2 border-purple-400/40 text-center min-w-[160px] shadow-lg">
            <span className="text-[11px] font-black uppercase tracking-wider text-purple-300 block">
              Tab 4 Score
            </span>
            <div className="text-3xl sm:text-4xl font-black text-white font-mono mt-0.5">
              {totalScore}
              <span className="text-purple-400 text-lg sm:text-xl">/{maxScore}</span>
            </div>
            <span className="text-[11px] text-slate-300 font-semibold block mt-1">
              {Math.round((totalScore / maxScore) * 100)}% Accuracy
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-2.5 rounded-2xl border-2 border-slate-900/10 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveStudioTab('venn')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeStudioTab === 'venn'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <GitCompare className="w-4 h-4" />
            <span>1. Intercultural Venn Diagram ({vennScore}/6 pts)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveStudioTab('phrases')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeStudioTab === 'phrases'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>2. Scaffolding Comparison Sentences ({phraseScore}/4 pts)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveStudioTab('reflection')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeStudioTab === 'reflection'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>3. Concluding Reflection Studio ({reflectionScore}/5 pts)</span>
          </button>
        </div>

        <span className="text-xs font-bold text-slate-500 hidden sm:inline">
          Teacher Marina's Lesson Plan • Октомври 2026
        </span>
      </div>

      {/* SUB-TAB 1: Interactive Venn Diagram */}
      {activeStudioTab === 'venn' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase text-purple-700 tracking-wider">
                  Главна активност 2 • Венов дијаграм
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                  Compare Traditional Holidays: North Macedonia vs. Great Britain
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Sort the 12 holiday practices into the 3 Venn regions: Only North Macedonia (🇲🇰), Shared by Both Cultures (🌐), or Only UK (🇬🇧).
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isVennChecked ? (
                  <button
                    type="button"
                    onClick={handleCheckVenn}
                    disabled={Object.keys(vennPlacements).length === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Venn Diagram</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetVenn}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                type="button"
                onClick={() => setSelectedHolidayFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedHolidayFilter === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                All 12 Traditions
              </button>
              <button
                type="button"
                onClick={() => setSelectedHolidayFilter('new_year_winter')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedHolidayFilter === 'new_year_winter'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                🎄 New Year & Winter (Нова Година / Божиќ)
              </button>
              <button
                type="button"
                onClick={() => setSelectedHolidayFilter('easter_spring')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedHolidayFilter === 'easter_spring'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                🐣 Easter & Spring (Велигден)
              </button>
              <button
                type="button"
                onClick={() => setSelectedHolidayFilter('national_patriotic')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedHolidayFilter === 'national_patriotic'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                🏛️ National Holidays & Remembrance
              </button>
            </div>

            {/* Venn 3-Column Display */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
              {config.vennCategories.map((cat) => {
                const placedItems = config.vennItems.filter((i) => vennPlacements[i.id] === cat.id);

                return (
                  <div
                    key={cat.id}
                    className={`rounded-2xl p-4 border-2 bg-linear-to-b ${cat.bgGradient} flex flex-col justify-between min-h-[300px] shadow-xs`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-200/80">
                        <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${cat.badgeColor}`}>
                          {cat.id === 'mk_only' ? '🇲🇰 North Macedonia' : cat.id === 'uk_only' ? '🇬🇧 United Kingdom' : '🌐 Shared Tradition'}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-600">
                          {placedItems.length} items
                        </span>
                      </div>
                      <h4 className="text-sm font-black text-slate-900">{cat.title}</h4>
                      <p className="text-[11px] text-slate-500 mb-3">{cat.mkTitle}</p>

                      <div className="space-y-2">
                        {placedItems.length === 0 ? (
                          <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center text-xs text-slate-400 italic">
                            Select items below to place them here
                          </div>
                        ) : (
                          placedItems.map((item) => {
                            const isCorrect = isVennChecked && item.correctCategory === cat.id;
                            const isWrong = isVennChecked && item.correctCategory !== cat.id;

                            return (
                              <div
                                key={item.id}
                                className={`p-2.5 rounded-xl border text-xs leading-relaxed transition-all shadow-2xs ${
                                  isCorrect
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold'
                                    : isWrong
                                    ? 'bg-rose-50 border-rose-300 text-rose-950'
                                    : 'bg-white border-slate-200 text-slate-800'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-1">
                                  <span>{item.text}</span>
                                  {isVennChecked && (
                                    <span className="shrink-0 mt-0.5">
                                      {isCorrect ? (
                                        <Check className="w-3.5 h-3.5 text-emerald-600 inline" />
                                      ) : (
                                        <X className="w-3.5 h-3.5 text-rose-600 inline" />
                                      )}
                                    </span>
                                  )}
                                </div>
                                <span className="text-[10px] text-slate-500 block mt-1">
                                  Context: {item.holidayName}
                                </span>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Items Sorting Bank */}
            <div className="space-y-3 pt-6 border-t border-slate-200">
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                Cultural Practices to Classify:
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredVennItems.map((item) => {
                  const currentCategory = vennPlacements[item.id];
                  const isCorrect = isVennChecked && currentCategory === item.correctCategory;
                  const isWrong = isVennChecked && currentCategory && currentCategory !== item.correctCategory;

                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-2xl border-2 transition-all ${
                        isCorrect
                          ? 'bg-emerald-50/70 border-emerald-400'
                          : isWrong
                          ? 'bg-rose-50/70 border-rose-300'
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          {item.text}
                        </span>
                        {isVennChecked && (
                          <span className="shrink-0">
                            {isCorrect ? (
                              <span className="text-emerald-700 bg-emerald-100 text-[10px] font-black px-1.5 py-0.5 rounded">
                                +0.5
                              </span>
                            ) : (
                              <span className="text-rose-700 bg-rose-100 text-[10px] font-black px-1.5 py-0.5 rounded">
                                Correct: {item.correctCategory === 'mk_only' ? 'Only MK' : item.correctCategory === 'uk_only' ? 'Only UK' : 'Shared'}
                              </span>
                            )}
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-500 mt-1 italic">
                        {item.culturalNote}
                      </p>

                      {/* 3 Choice Buttons */}
                      <div className="grid grid-cols-3 gap-1.5 mt-3 pt-2.5 border-t border-slate-200/80">
                        <button
                          type="button"
                          disabled={isVennChecked}
                          onClick={() => handlePlaceVennItem(item.id, 'mk_only')}
                          className={`py-1 px-2 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                            currentCategory === 'mk_only'
                              ? 'bg-red-600 text-white border-red-700 shadow-2xs font-extrabold'
                              : 'bg-white hover:bg-red-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          🇲🇰 Only MK
                        </button>

                        <button
                          type="button"
                          disabled={isVennChecked}
                          onClick={() => handlePlaceVennItem(item.id, 'shared')}
                          className={`py-1 px-2 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                            currentCategory === 'shared'
                              ? 'bg-purple-600 text-white border-purple-700 shadow-2xs font-extrabold'
                              : 'bg-white hover:bg-purple-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          🌐 Shared
                        </button>

                        <button
                          type="button"
                          disabled={isVennChecked}
                          onClick={() => handlePlaceVennItem(item.id, 'uk_only')}
                          className={`py-1 px-2 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                            currentCategory === 'uk_only'
                              ? 'bg-blue-600 text-white border-blue-700 shadow-2xs font-extrabold'
                              : 'bg-white hover:bg-blue-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          🇬🇧 Only UK
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveStudioTab('phrases')}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Next: Scaffolding Comparison Sentences</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Scaffolding Comparison Sentences */}
      {activeStudioTab === 'phrases' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase text-purple-700 tracking-wider">
                  Диференцирани активности • Фрази за споредба на традиции
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                  Master Scaffolded Comparison Sentence Patterns
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Complete the sentences using Teacher Marina's required patterns: "In both cultures...", "Unlike in our country...", "While in the UK they celebrate..., in North Macedonia we..." (4 points).
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isPhraseChecked ? (
                  <button
                    type="button"
                    onClick={handleCheckPhrases}
                    disabled={Object.keys(phraseAnswers).length === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Sentences</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetPhrases}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>

            {/* Comparison Patterns */}
            <div className="space-y-5">
              {config.comparisonPhrases.map((phrase, idx) => {
                const userChoice = phraseAnswers[phrase.id];
                const isCorrect = isPhraseChecked && userChoice === phrase.correctAnswer;
                const isWrong = isPhraseChecked && userChoice && userChoice !== phrase.correctAnswer;

                return (
                  <div
                    key={phrase.id}
                    className={`p-5 rounded-2xl border-2 transition-all ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-400'
                        : isWrong
                        ? 'bg-rose-50/70 border-rose-300'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 font-black text-xs">
                          Pattern {idx + 1}
                        </span>
                        <strong className="text-xs text-slate-500 uppercase tracking-wider">
                          Stem: "{phrase.stem}"
                        </strong>
                      </div>

                      {isPhraseChecked && (
                        <div>
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 text-xs font-black px-2 py-1 rounded-lg">
                              <Check className="w-3.5 h-3.5" /> +1
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-100 text-xs font-black px-2 py-1 rounded-lg">
                              <X className="w-3.5 h-3.5" /> Review
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="text-sm sm:text-base font-bold text-slate-900 mt-2 mb-3">
                      <span>{phrase.sentenceBefore}</span>
                      <span className="underline decoration-purple-500 decoration-2 font-black text-purple-900 bg-purple-100/60 px-2 py-0.5 rounded">
                        {userChoice || '[choose ending]'}
                      </span>
                      <span>{phrase.sentenceAfter}</span>
                    </div>

                    {/* Options Radio */}
                    <div className="space-y-1.5 pl-4">
                      {phrase.options.map((opt) => {
                        const isSelected = userChoice === opt;
                        const isThisCorrect = isPhraseChecked && opt === phrase.correctAnswer;

                        return (
                          <label
                            key={opt}
                            onClick={() => handleSelectPhrase(phrase.id, opt)}
                            className={`flex items-center gap-3 p-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                              isThisCorrect
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold'
                                : isSelected && isWrong
                                ? 'bg-rose-100 border-rose-400 text-rose-950 line-through'
                                : isSelected
                                ? 'bg-purple-100 border-purple-500 text-purple-950 font-bold'
                                : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-800'
                            }`}
                          >
                            <input
                              type="radio"
                              name={phrase.id}
                              checked={isSelected}
                              disabled={isPhraseChecked}
                              onChange={() => {}}
                              className="text-purple-600 focus:ring-purple-500 w-4 h-4 cursor-pointer"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>

                    {isPhraseChecked && (
                      <div className="mt-3 pt-2 border-t border-slate-200 text-xs text-slate-600">
                        <strong>Teacher Marina's Note:</strong> {phrase.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setActiveStudioTab('venn')}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs cursor-pointer transition-all"
              >
                ← Back to Venn Diagram
              </button>
              <button
                type="button"
                onClick={() => setActiveStudioTab('reflection')}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Next: Concluding Reflection Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Concluding Reflection Studio */}
      {activeStudioTab === 'reflection' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="mb-6">
              <span className="text-xs font-black uppercase text-purple-700 tracking-wider">
                Завршна активност • Формативно следење
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Секој ученик наведува 1 обичај што би сакал да го доживее во друга земја
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Write a short paragraph (minimum 50 words) describing an international holiday custom you would love to experience in person, comparing it with our Macedonian culture (5 points).
              </p>
            </div>

            {/* Prompt Selector */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              {config.reflectionPrompts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPromptId(p.id)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    selectedPromptId === p.id
                      ? 'bg-purple-50 border-purple-600 shadow-md ring-2 ring-purple-200'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span className="text-xs font-black text-purple-700 uppercase tracking-wider block mb-1">
                    Option: {p.id === 'prompt-1' ? 'A' : 'B'}
                  </span>
                  <h4 className="text-sm font-black text-slate-900">{p.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{p.mkTitle}</p>
                </button>
              ))}
            </div>

            {/* Prompt Guiding Card */}
            <div className="bg-purple-50/70 border border-purple-200 rounded-2xl p-5 mb-6">
              <h4 className="text-sm font-black text-purple-950 mb-2">
                Guiding Questions & Suggested Phrases:
              </h4>
              <ul className="space-y-1 text-xs text-purple-900 mb-4 list-disc pl-5">
                {currentPrompt.guidingQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-purple-200/80">
                <span className="text-[11px] font-bold text-purple-800 self-center mr-1">
                  Click to copy phrase:
                </span>
                {currentPrompt.suggestedPhrases.map((phrase) => (
                  <button
                    key={phrase}
                    type="button"
                    onClick={() => {
                      const newText = reflectionText ? `${reflectionText} ${phrase}` : phrase;
                      setReflectionText(newText);
                    }}
                    className="bg-white hover:bg-purple-100 text-purple-900 font-bold text-xs px-2.5 py-1 rounded-lg border border-purple-300 transition-colors shadow-2xs cursor-pointer"
                  >
                    + {phrase}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom specification input */}
            <div className="mb-4">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Name of the specific custom and foreign country:
              </label>
              <input
                type="text"
                value={customExperienced}
                onChange={(e) => setCustomExperienced(e.target.value)}
                placeholder="e.g. Bonfire Night in England, Hogmanay in Scotland, St. Patrick's Day in Ireland, Māori Haka in NZ..."
                className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:outline-none focus:border-purple-600 text-xs sm:text-sm font-semibold"
              />
            </div>

            {/* Writing Textarea */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <label className="font-bold">Your Reflection & Intercultural Comparison:</label>
                <span
                  className={`font-mono font-bold ${
                    wordCount >= 50 ? 'text-emerald-600' : 'text-amber-600'
                  }`}
                >
                  {wordCount} / 50 words required {wordCount >= 50 ? '✓' : ''}
                </span>
              </div>

              <textarea
                rows={7}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="In both cultures, holidays bring people together... One custom I would love to experience in another country is... Unlike in North Macedonia where we... This tradition is significant because..."
                className="w-full p-4 rounded-2xl border-2 border-slate-300 focus:outline-none focus:border-purple-600 text-sm leading-relaxed"
              />
            </div>

            {/* Live Checklist Indicator */}
            <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-black uppercase text-slate-700 tracking-wider block mb-2">
                Teacher Marina's Intercultural Evaluation Checklist (Формативно следење):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div className="flex items-center gap-2">
                  {wordCount >= 50 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                  )}
                  <span className={wordCount >= 50 ? 'font-bold text-slate-900' : 'text-slate-500'}>
                    50+ Words written
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {customExperienced.trim() ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                  )}
                  <span className={customExperienced.trim() ? 'font-bold text-slate-900' : 'text-slate-500'}>
                    Foreign custom specified
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {usedPhrases.length > 0 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                  )}
                  <span className={usedPhrases.length > 0 ? 'font-bold text-slate-900' : 'text-slate-500'}>
                    {usedPhrases.length} Comparison patterns used
                  </span>
                </div>
              </div>
            </div>

            {/* Save & Finish Button */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleSaveReflection}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm shadow-md transition-all cursor-pointer"
              >
                <BookmarkCheck className="w-4 h-4" />
                <span>Save Reflection & Check In</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleSaveReflection();
                  onNextTab();
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Proceed to Summary & Submit (Tab 5)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
