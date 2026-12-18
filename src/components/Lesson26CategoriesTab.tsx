import React, { useState } from 'react';
import {
  Sparkles,
  Layers,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Volume2,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  Eye,
  EyeOff,
  BookOpen,
} from 'lucide-react';
import { Lesson26Config, Lesson26SemanticCategory } from '../types';
import { playCorrectChime, playErrorBuzz } from '../utils/halloweenAudio';

interface Lesson26CategoriesTabProps {
  config: Lesson26Config;
  savedAnswers?: Record<string, Lesson26SemanticCategory>;
  savedChecked?: boolean;
  onSaveState: (
    answers: Record<string, Lesson26SemanticCategory>,
    checked: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson26CategoriesTab: React.FC<Lesson26CategoriesTabProps> = ({
  config,
  savedAnswers = {},
  savedChecked = false,
  onSaveState,
  onComplete,
  onNextTab,
}) => {
  const [answers, setAnswers] = useState<Record<string, Lesson26SemanticCategory>>(
    savedAnswers
  );
  const [checked, setChecked] = useState<boolean>(savedChecked);
  const [selectedVerbId, setSelectedVerbId] = useState<string | null>(null);
  const [showBoardTranslations, setShowBoardTranslations] = useState<Record<number, boolean>>({});

  const categories: {
    id: Lesson26SemanticCategory;
    title: string;
    mkTitle: string;
    description: string;
    colorClasses: {
      border: string;
      headerBg: string;
      tagBg: string;
      activeRing: string;
    };
    icon: string;
  }[] = [
    {
      id: 'family_growing',
      title: '1. Family & Growing',
      mkTitle: 'Семејство и созревање',
      description: 'Origins, childhood, genetic resemblance, and emotional distance over time.',
      colorClasses: {
        border: 'border-amber-400',
        headerBg: 'bg-amber-100 text-amber-950',
        tagBg: 'bg-amber-50 text-amber-800 border-amber-200',
        activeRing: 'ring-amber-400',
      },
      icon: '🏡',
    },
    {
      id: 'friendship_socializing',
      title: '2. Friendship & Socializing',
      mkTitle: 'Пријателство и дружење',
      description: 'Meeting up, spending free time, getting along well, and opening up.',
      colorClasses: {
        border: 'border-emerald-400',
        headerBg: 'bg-emerald-100 text-emerald-950',
        tagBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        activeRing: 'ring-emerald-400',
      },
      icon: '🤝',
    },
    {
      id: 'emotions_support',
      title: '3. Emotions & Support',
      mkTitle: 'Емоции и поддршка',
      description: 'Soothing stress, lifting spirits, admiring idols, and resolving hurdles.',
      colorClasses: {
        border: 'border-indigo-400',
        headerBg: 'bg-indigo-100 text-indigo-950',
        tagBg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
        activeRing: 'ring-indigo-400',
      },
      icon: '💖',
    },
    {
      id: 'encounters_communication',
      title: '4. Encounters & Communication',
      mkTitle: 'Средби и комуникација',
      description: 'Chance discoveries, phone dropouts, confused identity, and declining offers.',
      colorClasses: {
        border: 'border-sky-400',
        headerBg: 'bg-sky-100 text-sky-950',
        tagBg: 'bg-sky-50 text-sky-800 border-sky-200',
        activeRing: 'ring-sky-400',
      },
      icon: '📬',
    },
  ];

  const handleSelectCategoryForVerb = (verbId: string, category: Lesson26SemanticCategory) => {
    if (checked) return;
    const nextAnswers = { ...answers, [verbId]: category };
    setAnswers(nextAnswers);
    onSaveState(nextAnswers, false);
    setSelectedVerbId(null);
  };

  const handleRemoveVerb = (verbId: string) => {
    if (checked) return;
    const nextAnswers = { ...answers };
    delete nextAnswers[verbId];
    setAnswers(nextAnswers);
    onSaveState(nextAnswers, false);
  };

  const handleCheck = () => {
    setChecked(true);
    let correctCount = 0;
    config.phrasalVerbs.forEach((pv) => {
      if (answers[pv.id] === pv.category) {
        correctCount += 1;
      }
    });

    if (correctCount === config.phrasalVerbs.length) {
      playCorrectChime();
    } else {
      playErrorBuzz();
    }

    onSaveState(answers, true);
    onComplete(correctCount, config.phrasalVerbs.length);
  };

  const handleReset = () => {
    setAnswers({});
    setChecked(false);
    setSelectedVerbId(null);
    onSaveState({}, false);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const unassignedVerbs = config.phrasalVerbs.filter((pv) => !answers[pv.id]);
  const score = config.phrasalVerbs.filter((pv) => answers[pv.id] === pv.category).length;
  const isAllAssigned = Object.keys(answers).length === config.phrasalVerbs.length;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Teacher Marina's Warm-up Board Banner */}
      <div className="bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 border-4 border-amber-400 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 font-black text-2xl flex items-center justify-center shadow-md">
              📝
            </span>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black uppercase tracking-wider">
                Воведна активност на табла • Warm-Up
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                The Chalkboard Discovery Challenge
              </h2>
            </div>
          </div>
          <div className="text-xs bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/20 text-amber-200">
            Gateway to the World B1+ • стр. 87 & 106
          </div>
        </div>

        <p className="text-sm text-slate-300 mb-4 max-w-3xl leading-relaxed">
          {config.boardWarmUp.introHeading} — Наставничката пишува две реченици на табла. Погодете го значењето на фразалните глаголи пред да започнеме со класификација:
        </p>

        {/* Board Sentences Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {config.boardWarmUp.introSentences.map((bs, idx) => (
            <div
              key={idx}
              className="bg-slate-800/90 border-2 border-slate-700 hover:border-amber-400/60 transition-all rounded-2xl p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-amber-400 text-slate-950 font-mono">
                    Board Sentence #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(bs.sentence)}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-amber-300 hover:text-white transition-colors cursor-pointer"
                    title="Listen to audio"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-base font-bold text-amber-100 font-mono leading-snug">
                  "{bs.sentence}"
                </p>
                <div className="text-xs text-slate-400 mt-2 italic">
                  {bs.teacherNote}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center justify-between">
                <div className="text-xs font-semibold text-slate-300">
                  Target: <span className="text-amber-300 font-bold underline">{bs.verb}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setShowBoardTranslations((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-300 hover:bg-amber-400 hover:text-slate-950 transition-colors cursor-pointer"
                >
                  {showBoardTranslations[idx] ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Скриј
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" /> Откриј значење
                    </>
                  )}
                </button>
              </div>

              {showBoardTranslations[idx] && (
                <div className="mt-2.5 p-2.5 bg-amber-400/10 border border-amber-400/30 rounded-xl text-xs font-bold text-amber-200 animate-in fade-in">
                  🇲🇰 Значење: <span className="text-white font-extrabold">{bs.mkMeaning}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Sorter Matrix Header */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-black text-2xl flex items-center justify-center shadow-[0_3px_0_0_#312e81]">
              🗂️
            </span>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                Главна активност 1 • Activity 1
              </span>
              <h1 className="text-2xl font-black text-slate-900 mt-0.5">
                Категоризација на 18 фразални глаголи (Sorter Matrix)
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-100 border-2 border-slate-900 px-4 py-2 rounded-2xl text-center">
              <span className="block text-[10px] font-black uppercase text-slate-500">
                Categorized
              </span>
              <span className="text-lg font-black text-slate-900">
                {Object.keys(answers).length} / {config.phrasalVerbs.length}
              </span>
            </div>

            {checked && (
              <div
                className={`px-4 py-2 rounded-2xl border-2 font-black text-sm flex items-center gap-1.5 shadow-[0_3px_0_0_#0f172a] ${
                  score === config.phrasalVerbs.length
                    ? 'bg-emerald-400 text-slate-950 border-slate-900'
                    : 'bg-amber-300 text-slate-950 border-slate-900'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Score: {score} / {config.phrasalVerbs.length}
              </div>
            )}
          </div>
        </div>

        <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-4xl">
          Класифицирајте ги сите 18 фразални глаголи во 4-те семантички категории: 
          <strong> Семејство и созревање</strong>, <strong>Пријателство и дружење</strong>, 
          <strong> Емоции и поддршка</strong>, и <strong>Средби и комуникација</strong>. 
          Кликнете на збор од банката долу, па одберете категорија (или кликнете директно на копчињата за категорија).
        </p>

        {/* Unassigned Word Bank */}
        <div className="mt-5 p-4 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <span>Phrasal Verb Bank</span>
              <span className="bg-slate-200 text-slate-800 px-2 py-0.5 rounded-full text-[10px]">
                {unassignedVerbs.length} remaining
              </span>
            </div>
            {selectedVerbId && (
              <span className="text-xs font-bold text-indigo-700 animate-pulse">
                👉 Now click on one of the 4 category boxes below!
              </span>
            )}
          </div>

          {unassignedVerbs.length === 0 ? (
            <div className="text-center py-4 text-sm font-bold text-emerald-700 bg-emerald-50 rounded-xl border border-emerald-200">
              🎉 Сите 18 фразални глаголи се распределени во категориите! Кликнете на копчето "Check Answers" подолу.
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {unassignedVerbs.map((pv) => {
                const isSelected = selectedVerbId === pv.id;
                return (
                  <button
                    key={pv.id}
                    type="button"
                    onClick={() => {
                      if (checked) return;
                      setSelectedVerbId(isSelected ? null : pv.id);
                    }}
                    className={`group relative px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm border-2 transition-all cursor-pointer flex items-center gap-2 select-none shadow-[0_3px_0_0_#0f172a] active:translate-y-0.5 ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-slate-900 -translate-y-1 ring-4 ring-indigo-300'
                        : 'bg-white hover:bg-indigo-50 text-slate-800 border-slate-900'
                    }`}
                  >
                    <span>{pv.emoji}</span>
                    <span>{pv.verb}</span>
                    <span className="text-[10px] text-slate-400 group-hover:text-indigo-600">
                      ({pv.mkTranslation.split('/')[0].trim()})
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 4 Category Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map((cat) => {
          const assignedInCat = config.phrasalVerbs.filter(
            (pv) => answers[pv.id] === cat.id
          );

          return (
            <div
              key={cat.id}
              onClick={() => {
                if (selectedVerbId && !checked) {
                  handleSelectCategoryForVerb(selectedVerbId, cat.id);
                }
              }}
              className={`bg-white border-3 ${cat.colorClasses.border} rounded-3xl p-5 shadow-[0_6px_0_0_#0f172a] flex flex-col justify-between transition-all ${
                selectedVerbId && !checked
                  ? 'hover:scale-[1.01] hover:shadow-[0_8px_0_0_#0f172a] cursor-pointer ring-2 ' +
                    cat.colorClasses.activeRing
                  : ''
              }`}
            >
              <div>
                {/* Category Header */}
                <div
                  className={`p-3.5 rounded-2xl mb-3 flex items-start justify-between gap-3 ${cat.colorClasses.headerBg}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{cat.icon}</span>
                    <div>
                      <h3 className="text-base font-black tracking-tight">{cat.title}</h3>
                      <p className="text-xs font-bold opacity-80">{cat.mkTitle}</p>
                    </div>
                  </div>
                  <span className="text-xs font-black px-2.5 py-1 rounded-full bg-white/70 border border-slate-900/10 shrink-0">
                    {assignedInCat.length} verbs
                  </span>
                </div>

                <p className="text-xs text-slate-500 font-medium mb-4 px-1">
                  {cat.description}
                </p>

                {/* Assigned Verb Tokens */}
                <div className="space-y-2 min-h-36 bg-slate-50/70 border-2 border-dashed border-slate-200 rounded-2xl p-3">
                  {assignedInCat.length === 0 ? (
                    <div className="h-32 flex flex-col items-center justify-center text-center text-xs text-slate-400 font-medium">
                      <span>No verbs placed here yet.</span>
                      {selectedVerbId && (
                        <span className="text-indigo-600 font-bold mt-1">
                          Click here to assign "{config.phrasalVerbs.find((v) => v.id === selectedVerbId)?.verb}"!
                        </span>
                      )}
                    </div>
                  ) : (
                    assignedInCat.map((pv) => {
                      const isCorrect = pv.category === cat.id;

                      return (
                        <div
                          key={pv.id}
                          className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border-2 transition-all ${
                            checked
                              ? isCorrect
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                                : 'bg-rose-50 border-rose-500 text-rose-950'
                              : 'bg-white border-slate-900 text-slate-900 shadow-[0_2px_0_0_#0f172a]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{pv.emoji}</span>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-black text-sm">{pv.verb}</span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    speakText(pv.verb);
                                  }}
                                  className="text-slate-400 hover:text-indigo-600 p-0.5 cursor-pointer"
                                  title="Pronounce"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="text-[11px] text-slate-500 font-medium">
                                🇲🇰 {pv.mkTranslation}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {checked ? (
                              <div className="flex items-center gap-1 text-xs font-black">
                                {isCorrect ? (
                                  <span className="text-emerald-700 flex items-center gap-1">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Correct
                                  </span>
                                ) : (
                                  <span className="text-rose-700 flex items-center gap-1">
                                    <AlertCircle className="w-4 h-4 text-rose-600" /> Should be:{' '}
                                    {pv.categoryLabel.split('&')[0]}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRemoveVerb(pv.id);
                                }}
                                className="text-slate-400 hover:text-rose-600 text-xs font-black p-1 hover:bg-slate-100 rounded-lg cursor-pointer"
                                title="Remove and return to bank"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Bottom Quick-Assign Button if a verb is active */}
              {selectedVerbId && !checked && (
                <button
                  type="button"
                  onClick={() => handleSelectCategoryForVerb(selectedVerbId, cat.id)}
                  className={`mt-3 w-full py-2 rounded-xl text-xs font-black border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] transition-all cursor-pointer ${cat.colorClasses.headerBg}`}
                >
                  Place "{config.phrasalVerbs.find((v) => v.id === selectedVerbId)?.verb}" Here
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Control Buttons & Score Section */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-0.5"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Matrix
          </button>
          {checked && (
            <span className="text-xs font-bold text-slate-600">
              Score: <strong className="text-slate-900">{score}</strong> / {config.phrasalVerbs.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!checked ? (
            <button
              type="button"
              onClick={handleCheck}
              disabled={!isAllAssigned}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] transition-all cursor-pointer ${
                isAllAssigned
                  ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 active:translate-y-0.5'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-70'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              Check Answers ({Object.keys(answers).length}/{config.phrasalVerbs.length})
            </button>
          ) : (
            <button
              type="button"
              onClick={onNextTab}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] transition-all cursor-pointer active:translate-y-0.5"
            >
              <span>Next: Contextual Dialogues (стр. 87 & 106)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
