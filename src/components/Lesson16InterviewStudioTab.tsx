import React, { useState } from 'react';
import {
  MessageSquare,
  Sparkles,
  Award,
  CheckCircle2,
  Volume2,
  ArrowRight,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  Send,
  HelpCircle,
  Lightbulb,
  ThumbsUp,
  Heart,
  XCircle,
  PlusCircle
} from 'lucide-react';
import {
  Lesson16InterviewStudioConfig,
  Lesson16InterviewQuestionPrompt
} from '../types';

interface Lesson16InterviewStudioTabProps {
  config: Lesson16InterviewStudioConfig;
  savedCategory?: string;
  savedEnjoyText?: string;
  savedCantStandText?: string;
  savedComparativeText?: string;
  savedChecklist?: string[];
  onSaveState?: (
    category: string,
    enjoyText: string,
    cantStandText: string,
    comparativeText: string,
    checklist: string[]
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson16InterviewStudioTab: React.FC<Lesson16InterviewStudioTabProps> = ({
  config,
  savedCategory = 'sport',
  savedEnjoyText = '',
  savedCantStandText = '',
  savedComparativeText = '',
  savedChecklist = [],
  onSaveState,
  onComplete,
  onNextTab
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(savedCategory);
  const [enjoyText, setEnjoyText] = useState<string>(savedEnjoyText);
  const [cantStandText, setCantStandText] = useState<string>(savedCantStandText);
  const [comparativeText, setComparativeText] = useState<string>(savedComparativeText);
  const [checklist, setChecklist] = useState<string[]>(savedChecklist);
  const [activeFocusField, setActiveFocusField] = useState<'enjoy' | 'cantStand' | 'comparative'>('enjoy');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const selectedCategory: Lesson16InterviewQuestionPrompt =
    config.categories.find((c) => c.category === selectedCategoryId) || config.categories[0];

  // Speech helper
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  // Copy helper
  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Insert helper chip into active textarea
  const insertChip = (chip: string) => {
    if (activeFocusField === 'enjoy') {
      setEnjoyText((prev) => (prev ? `${prev} ${chip}` : chip));
    } else if (activeFocusField === 'cantStand') {
      setCantStandText((prev) => (prev ? `${prev} ${chip}` : chip));
    } else {
      setComparativeText((prev) => (prev ? `${prev} ${chip}` : chip));
    }
  };

  // Scoring rubric:
  // 1. Positive response with verb + gerund: min 15 chars = 5 pts
  // 2. Negative response with verb + gerund: min 15 chars = 5 pts
  // 3. Comparative contrast: min 20 chars = 3 pts
  // 4. Formative checklist: 4 items (0.5 pt each) = 2 pts
  const enjoyScore = enjoyText.trim().length >= 15 ? 5 : enjoyText.trim().length > 0 ? 2 : 0;
  const cantStandScore = cantStandText.trim().length >= 15 ? 5 : cantStandText.trim().length > 0 ? 2 : 0;
  const comparativeScore = comparativeText.trim().length >= 20 ? 3 : comparativeText.trim().length > 0 ? 1 : 0;
  const checklistScore = Math.min(2, Math.round(checklist.length * 0.5));

  const totalScore = enjoyScore + cantStandScore + comparativeScore + checklistScore;
  const maxTotal = 15;

  const toggleChecklistItem = (id: string) => {
    setChecklist((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      triggerSave(selectedCategoryId, enjoyText, cantStandText, comparativeText, next);
      return next;
    });
  };

  const triggerSave = (
    cat: string,
    enj: string,
    cSt: string,
    comp: string,
    chk: string[]
  ) => {
    if (onSaveState) {
      onSaveState(cat, enj, cSt, comp, chk);
    }
    const s1 = enj.trim().length >= 15 ? 5 : enj.trim().length > 0 ? 2 : 0;
    const s2 = cSt.trim().length >= 15 ? 5 : cSt.trim().length > 0 ? 2 : 0;
    const s3 = comp.trim().length >= 20 ? 3 : comp.trim().length > 0 ? 1 : 0;
    const s4 = Math.min(2, Math.round(chk.length * 0.5));
    onComplete(s1 + s2 + s3 + s4, maxTotal);
  };

  const handleTextChange = (
    field: 'enjoy' | 'cantStand' | 'comparative',
    val: string
  ) => {
    if (field === 'enjoy') {
      setEnjoyText(val);
      triggerSave(selectedCategoryId, val, cantStandText, comparativeText, checklist);
    } else if (field === 'cantStand') {
      setCantStandText(val);
      triggerSave(selectedCategoryId, enjoyText, val, comparativeText, checklist);
    } else {
      setComparativeText(val);
      triggerSave(selectedCategoryId, enjoyText, cantStandText, val, checklist);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-amber-300" />
              Gateway to the World B1+ • Speaking & Writing
            </span>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full font-mono font-bold text-sm">
              <Award className="w-4 h-4 text-amber-300" />
              Task 3 Score: {totalScore} / {maxTotal} pts
            </div>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Pair Interview & Tastes Portfolio: "What Are Your Preferences?"
          </h1>
          <p className="text-purple-100 text-sm sm:text-base max-w-3xl leading-relaxed">
            Conduct a communicative interview across 5 life domains. Formulate nuanced sentences with preference verbs, action gerunds <strong className="text-white underline decoration-purple-300">(-ing)</strong>, and comparative contrasts with your classmate.
          </p>
        </div>

        {/* 5 Category Selector Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-5 border-t border-white/20">
          {config.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategoryId(cat.category);
                triggerSave(cat.category, enjoyText, cantStandText, comparativeText, checklist);
              }}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                selectedCategoryId === cat.category
                  ? 'bg-white text-purple-900 shadow-md scale-105'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <span>{cat.iconEmoji}</span>
              <span>{cat.categoryLabel.split('&')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: INTERVIEW PROMPT & MODEL ANSWERS (5 COLS) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{selectedCategory.iconEmoji}</span>
                <div>
                  <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">Interview Theme</span>
                  <h2 className="text-lg font-bold text-slate-900">{selectedCategory.categoryLabel}</h2>
                </div>
              </div>
              <button
                onClick={() => speakText(selectedCategory.questionEn)}
                className="p-2 text-slate-400 hover:text-purple-700 rounded-xl hover:bg-purple-50 transition-colors"
                title="Hear interview question"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Prompt Card */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-2xl p-4.5 mb-5">
              <div className="text-xs font-bold uppercase tracking-wider text-purple-700 mb-1">Target Question:</div>
              <div className="text-sm font-bold text-slate-900 leading-snug mb-1.5">
                "{selectedCategory.questionEn}"
              </div>
              <div className="text-xs text-slate-600 italic">
                🇲🇰 {selectedCategory.questionMk}
              </div>
            </div>

            {/* Suggested Verbs */}
            <div className="mb-5">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                Recommended Preference Verbs:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedCategory.suggestedPreferenceVerbs.map((verb, idx) => (
                  <button
                    key={idx}
                    onClick={() => insertChip(verb.split('(')[0].trim())}
                    className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-900 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
                  >
                    <PlusCircle className="w-3 h-3 text-purple-500" />
                    <span>{verb}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Suggested Activities */}
            <div className="mb-5">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                Suggested Activities with Gerunds (-ing):
              </span>
              <div className="space-y-1.5">
                {selectedCategory.suggestedActivities.map((act, idx) => (
                  <div
                    key={idx}
                    onClick={() => insertChip(act.en)}
                    className="p-2 rounded-xl border border-slate-100 hover:border-purple-200 bg-slate-50/70 hover:bg-purple-50/40 cursor-pointer transition-all flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-semibold text-slate-900">{act.en}</span>
                      <span className="text-slate-500 text-[11px] block italic">🇲🇰 {act.mk}</span>
                    </div>
                    <span className="text-[11px] text-purple-600 font-bold flex items-center gap-0.5">
                      <PlusCircle className="w-3 h-3" /> insert
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Model Answers */}
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                Gateway B1+ Model Dialogue:
              </span>
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex items-center justify-between text-slate-500 font-semibold mb-1">
                    <span>Student A (Positive + Negative):</span>
                    <button
                      onClick={() => speakText(selectedCategory.modelAnswerA)}
                      className="hover:text-purple-700"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-slate-800 leading-relaxed font-medium">
                    "{selectedCategory.modelAnswerA}"
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex items-center justify-between text-slate-500 font-semibold mb-1">
                    <span>Student B (Comparative "prefer X to Y"):</span>
                    <button
                      onClick={() => speakText(selectedCategory.modelAnswerB)}
                      className="hover:text-purple-700"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-slate-800 leading-relaxed font-medium">
                    "{selectedCategory.modelAnswerB}"
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PORTFOLIO WRITING WORKSHOP & CHECKLIST (7 COLS) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                  Portfolio Writing Workshop • 15 Points
                </span>
                <h2 className="text-xl font-bold text-slate-900">Your Personal Preference Profile</h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Compose three complete communicative sentences using verbs of preference and gerunds.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-purple-100 text-purple-800">
                  Total Score: {totalScore}/15 pts
                </span>
              </div>
            </div>

            {/* Quick Grammar Insertion Bar */}
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 mb-6">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                Quick Insert to Active Field:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {config.sentenceStarters.map((starter, idx) => (
                  <button
                    key={idx}
                    onClick={() => insertChip(starter.starter)}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 shadow-2xs transition-all"
                  >
                    <span className="font-semibold text-purple-700">{starter.starter}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Response 1: Positive Preference */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500" />
                  1. What you LOVE / ENJOY doing (5 Pts)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">
                    {enjoyText.trim().length} chars (min 15)
                  </span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      enjoyScore === 5 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {enjoyScore}/5 pts
                  </span>
                </div>
              </div>
              <textarea
                value={enjoyText}
                onFocus={() => setActiveFocusField('enjoy')}
                onChange={(e) => handleTextChange('enjoy', e.target.value)}
                placeholder="e.g. I really enjoy playing volleyball with my classmates because it relieves exam stress..."
                rows={2}
                className="w-full text-xs sm:text-sm p-3 rounded-2xl border-2 border-slate-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition-all resize-none"
              />
            </div>

            {/* Response 2: Negative Preference */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-purple-600" />
                  2. What you CAN'T STAND / DISLIKE doing (5 Pts)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">
                    {cantStandText.trim().length} chars (min 15)
                  </span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      cantStandScore === 5 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {cantStandScore}/5 pts
                  </span>
                </div>
              </div>
              <textarea
                value={cantStandText}
                onFocus={() => setActiveFocusField('cantStand')}
                onChange={(e) => handleTextChange('cantStand', e.target.value)}
                placeholder="e.g. I can't stand waking up early when it is freezing outside, but I don't mind walking to school..."
                rows={2}
                className="w-full text-xs sm:text-sm p-3 rounded-2xl border-2 border-slate-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition-all resize-none"
              />
            </div>

            {/* Response 3: Comparative Comparison */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <ThumbsUp className="w-4 h-4 text-indigo-600" />
                  3. Comparative Contrast with Classmate (3 Pts)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">
                    {comparativeText.trim().length} chars (min 20)
                  </span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      comparativeScore === 3 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {comparativeScore}/3 pts
                  </span>
                </div>
              </div>
              <textarea
                value={comparativeText}
                onFocus={() => setActiveFocusField('comparative')}
                onChange={(e) => handleTextChange('comparative', e.target.value)}
                placeholder="e.g. While my partner prefers studying alone in the library, I prefer studying with friends to prepare for English tests..."
                rows={2}
                className="w-full text-xs sm:text-sm p-3 rounded-2xl border-2 border-slate-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition-all resize-none"
              />
            </div>

            {/* Formative Self-Assessment Checklist (2 Pts) */}
            <div className="bg-purple-50/60 rounded-2xl p-4.5 border border-purple-200 mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-purple-900 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-700" />
                  Formative Self-Assessment Checklist (2 Pts)
                </h3>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-200 text-purple-900">
                  {checklistScore}/2 pts ({checklist.length}/4 checked)
                </span>
              </div>

              <div className="space-y-2">
                {config.formativeChecklist.map((item) => {
                  const isChecked = checklist.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => toggleChecklistItem(item.id)}
                      className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                        isChecked
                          ? 'bg-white border-purple-400 shadow-2xs'
                          : 'bg-white/70 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-purple-600 focus:ring-purple-500"
                      />
                      <div className="text-xs">
                        <div className="font-semibold text-slate-900">{item.criterionEn}</div>
                        <div className="text-slate-500 text-[11px] italic">🇲🇰 {item.criterionMk}</div>
                        <div className="text-[11px] text-purple-700 mt-0.5">
                          <em>Example:</em> {item.example}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-slate-200">
              <button
                onClick={() => {
                  setEnjoyText('');
                  setCantStandText('');
                  setComparativeText('');
                  setChecklist([]);
                  triggerSave(selectedCategoryId, '', '', '', []);
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Portfolio
              </button>

              <button
                onClick={onNextTab}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 transition-all"
              >
                Review & Submit Lesson 16 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
