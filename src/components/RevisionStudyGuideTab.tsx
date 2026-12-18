import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Search,
  Volume2,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Award,
  ArrowRight,
  Filter,
  Check,
  Copy,
  Layers,
  ChevronDown,
  ChevronUp,
  Bookmark,
  Share2,
} from 'lucide-react';
import {
  REVISION_MODULES,
  HIGH_YIELD_CHEAT_SHEET,
  RevisionModule,
  RevisionStudyTerm,
  RevisionGrammarRule,
} from '../data/revisionStudyData';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface RevisionStudyGuideTabProps {
  onNavigateToExercises?: () => void;
  onNavigateToExam?: () => void;
}

export const RevisionStudyGuideTab: React.FC<RevisionStudyGuideTabProps> = ({
  onNavigateToExercises,
  onNavigateToExam,
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showMacedonian, setShowMacedonian] = useState<boolean>(true);
  const [showExamTrapsOnly, setShowExamTrapsOnly] = useState<boolean>(false);
  const [activeSpeechWord, setActiveSpeechWord] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState<boolean>(false);

  // Lesson Review Checkbox Tracker (Lessons 1 to 17)
  const [reviewedLessons, setReviewedLessons] = useState<Record<number, boolean>>(() => {
    try {
      const stored = localStorage.getItem('gateway_b1_revision_reviewed_lessons');
      if (stored) return JSON.parse(stored);
    } catch {}
    return {};
  });

  // Track expanded grammar rules
  const [expandedRules, setExpandedRules] = useState<Record<string, boolean>>({
    'rule-stative-verbs': true,
    'rule-for-vs-since': true,
    'rule-letter-closings': true,
    'rule-extreme-adjectives': true,
    'rule-pee-debate-structure': true,
  });

  const toggleRuleExpand = (ruleId: string) => {
    setExpandedRules((prev) => ({
      ...prev,
      [ruleId]: !prev[ruleId],
    }));
  };

  const toggleLessonReviewed = (lessonNum: number) => {
    setReviewedLessons((prev) => {
      const next = { ...prev, [lessonNum]: !prev[lessonNum] };
      try {
        localStorage.setItem('gateway_b1_revision_reviewed_lessons', JSON.stringify(next));
      } catch {}
      const completedCount = Object.values(next).filter(Boolean).length;
      if (completedCount === 17) {
        triggerCelebrationConfetti({ particleMultiplier: 1.2 });
      }
      return next;
    });
  };

  const markAllLessonsReviewed = () => {
    const all: Record<number, boolean> = {};
    for (let i = 1; i <= 17; i++) all[i] = true;
    setReviewedLessons(all);
    try {
      localStorage.setItem('gateway_b1_revision_reviewed_lessons', JSON.stringify(all));
    } catch {}
    triggerCelebrationConfetti({ particleMultiplier: 1.0 });
  };

  const resetReviewedLessons = () => {
    setReviewedLessons({});
    try {
      localStorage.removeItem('gateway_b1_revision_reviewed_lessons');
    } catch {}
  };

  const reviewedCount = useMemo(() => {
    let count = 0;
    for (let i = 1; i <= 17; i++) {
      if (reviewedLessons[i]) count++;
    }
    return count;
  }, [reviewedLessons]);

  const reviewedPercentage = Math.round((reviewedCount / 17) * 100);

  // Audio Pronunciation via Web Speech Synthesis
  const handleSpeak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.9;
    setActiveSpeechWord(text);
    utterance.onend = () => setActiveSpeechWord(null);
    utterance.onerror = () => setActiveSpeechWord(null);
    window.speechSynthesis.speak(utterance);
  };

  // Copy Cheat Sheet to Clipboard
  const handleCopyCheatSheet = () => {
    const text = HIGH_YIELD_CHEAT_SHEET.map(
      (c) => `• ${c.category}\n  Rule: ${c.rule}\n  Examples: ${c.examples}\n  ⚠️ Trap: ${c.trap}`
    ).join('\n\n');
    navigator.clipboard.writeText(`GATEWAY B1+ HIGH-YIELD REVISION CHEAT SHEET (LESSONS 1–17)\n\n${text}`);
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  // Filter modules and items by query and module selection
  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REVISION_MODULES.filter((mod) => {
      if (selectedModuleId !== 'all' && mod.id !== selectedModuleId) return false;
      if (!q) return true;

      const titleMatch = mod.title.toLowerCase().includes(q) || mod.titleMk.toLowerCase().includes(q);
      const summaryMatch = mod.summary.toLowerCase().includes(q);
      const vocabMatch = mod.vocabulary.some(
        (v) =>
          v.word.toLowerCase().includes(q) ||
          v.mk.toLowerCase().includes(q) ||
          v.definition.toLowerCase().includes(q)
      );
      const grammarMatch = mod.grammarRules.some(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.titleMk.toLowerCase().includes(q) ||
          g.ruleExplanation.toLowerCase().includes(q)
      );

      return titleMatch || summaryMatch || vocabMatch || grammarMatch;
    });
  }, [selectedModuleId, searchQuery]);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Banner: Comprehensive Review Material */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-indigo-950 to-blue-950 text-white p-6 sm:p-8 md:p-10 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a]">
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black tracking-wide uppercase shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>Gateway B1+ Milestone Study Guide</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-display leading-tight">
            Complete Review Material: Lessons 1–17
          </h1>

          <p className="mt-3 text-sm sm:text-base md:text-lg text-slate-200 font-medium leading-relaxed max-w-3xl">
            Everything you need to master your milestone exam in one place. Systematic grammar rules, authentic vocabulary with Macedonian translations, audio pronunciations, exam trap warnings, and quick revision formulas.
          </p>

          {/* Action Links & Review Progress Meter */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20">
              <BookOpen className="w-5 h-5 text-amber-300" />
              <div>
                <div className="text-xs font-semibold text-slate-300">Curriculum Progress:</div>
                <div className="text-sm font-black text-amber-300">
                  {reviewedCount} of 17 Lessons Reviewed ({reviewedPercentage}%)
                </div>
              </div>
            </div>

            {onNavigateToExercises && (
              <button
                type="button"
                onClick={onNavigateToExercises}
                className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center gap-2"
              >
                <Layers className="w-4 h-4" />
                <span>Practice Revision Exercises</span>
              </button>
            )}

            {onNavigateToExam && (
              <button
                type="button"
                onClick={onNavigateToExam}
                className="px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center gap-2"
              >
                <Award className="w-4 h-4" />
                <span>Take 40-Question Exam</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Background Decorative Rings */}
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-blue-500/10 pointer-events-none blur-2xl" />
        <div className="absolute -right-8 -bottom-16 w-60 h-60 rounded-full bg-amber-500/10 pointer-events-none blur-2xl" />
      </section>

      {/* Lesson Revision Checklist Bar (Lessons 1–17) */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              Interactive Revision Tracker (17 Lessons)
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={markAllLessonsReviewed}
              className="px-3 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-200 cursor-pointer transition-colors"
            >
              Mark All Reviewed
            </button>
            <button
              type="button"
              onClick={resetReviewedLessons}
              className="px-3 py-1 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold border border-slate-200 cursor-pointer transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200 mb-4">
          <div
            className="bg-emerald-500 h-full transition-all duration-500 rounded-full"
            style={{ width: `${reviewedPercentage}%` }}
          />
        </div>

        {/* Lesson Checkbox Chips */}
        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-17 gap-1.5">
          {Array.from({ length: 17 }, (_, i) => i + 1).map((lessonNum) => {
            const isChecked = !!reviewedLessons[lessonNum];
            return (
              <button
                key={lessonNum}
                type="button"
                onClick={() => toggleLessonReviewed(lessonNum)}
                className={`py-2 px-1 rounded-xl border-2 font-black text-xs flex flex-col items-center justify-center transition-all cursor-pointer ${
                  isChecked
                    ? 'bg-emerald-100 border-emerald-600 text-emerald-950 shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
                }`}
                title={`Toggle Lesson ${lessonNum} review status`}
              >
                <span className="text-[10px] uppercase font-bold text-slate-500">L{lessonNum}</span>
                <span className="mt-0.5 text-xs">{isChecked ? '✓' : '○'}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-white rounded-3xl p-5 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a] space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search grammar rules, idioms, vocabulary, or Macedonian words..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 text-slate-900 rounded-2xl font-bold text-xs sm:text-sm border-2 border-slate-200 focus:border-slate-950 focus:bg-white outline-hidden transition-all"
            />
          </div>

          {/* Quick Toggles */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowMacedonian(!showMacedonian)}
              className={`px-3 py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                showMacedonian
                  ? 'bg-indigo-100 text-indigo-900 border-indigo-400'
                  : 'bg-slate-100 text-slate-600 border-slate-300'
              }`}
            >
              🇲🇰 {showMacedonian ? 'Macedonian On' : 'Macedonian Off'}
            </button>

            <button
              type="button"
              onClick={() => setShowExamTrapsOnly(!showExamTrapsOnly)}
              className={`px-3 py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                showExamTrapsOnly
                  ? 'bg-amber-300 text-slate-950 border-slate-950'
                  : 'bg-slate-100 text-slate-600 border-slate-300'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>Exam Traps Only</span>
            </button>

            <button
              type="button"
              onClick={handleCopyCheatSheet}
              className="px-3 py-2 rounded-xl text-xs font-black bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-300 transition-all cursor-pointer flex items-center gap-1.5"
            >
              {copiedCheatSheet ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCheatSheet ? 'Copied!' : 'Copy Cheat Sheet'}</span>
            </button>
          </div>
        </div>

        {/* Module Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
          <button
            type="button"
            onClick={() => setSelectedModuleId('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-black border-2 shrink-0 cursor-pointer transition-all ${
              selectedModuleId === 'all'
                ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
            }`}
          >
            All 17 Lessons
          </button>
          {REVISION_MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedModuleId(m.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-black border-2 shrink-0 cursor-pointer transition-all flex items-center gap-1.5 ${
                selectedModuleId === m.id
                  ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
            >
              <span>Part {m.moduleNumber}</span>
              <span className="text-[10px] opacity-70">({m.coveredLessons})</span>
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Modules */}
      <div className="space-y-10">
        {filteredModules.map((module) => (
          <article
            key={module.id}
            id={module.id}
            className="bg-white rounded-3xl border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] overflow-hidden"
          >
            {/* Module Header */}
            <div className={`p-6 border-b-2 border-slate-900 ${module.color.headerBg}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${module.color.badgeBg}`}>
                    {module.coveredLessons}
                  </span>
                  <span className="text-xs font-black text-slate-700 uppercase tracking-wider">
                    Part {module.moduleNumber} of 5
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {module.lessonsList.map((num) => (
                    <span
                      key={num}
                      className={`text-[11px] font-black px-2 py-0.5 rounded-md border ${
                        reviewedLessons[num]
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                          : 'bg-white text-slate-600 border-slate-300'
                      }`}
                    >
                      L{num} {reviewedLessons[num] ? '✓' : ''}
                    </span>
                  ))}
                </div>
              </div>

              <h2 className="mt-3 text-xl sm:text-2xl font-black text-slate-950 tracking-tight font-display">
                {module.title}
              </h2>
              {showMacedonian && (
                <p className="mt-1 text-xs sm:text-sm font-bold text-indigo-900">
                  {module.titleMk}
                </p>
              )}
              <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {module.summary}
              </p>
            </div>

            {/* Module Body: Grammar Rules */}
            <div className="p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-600">
                    Core Grammar Architecture & Rules
                  </h3>
                </div>

                <div className="space-y-4">
                  {module.grammarRules.map((rule) => {
                    const isExpanded = expandedRules[rule.id] ?? false;
                    return (
                      <div
                        key={rule.id}
                        className="rounded-2xl border-2 border-slate-200 overflow-hidden bg-slate-50/50 hover:border-slate-300 transition-colors"
                      >
                        {/* Rule Accordion Header */}
                        <button
                          type="button"
                          onClick={() => toggleRuleExpand(rule.id)}
                          className="w-full p-4 text-left flex items-center justify-between gap-3 bg-white cursor-pointer hover:bg-slate-50 transition-colors"
                        >
                          <div>
                            <span className="text-[10px] font-black text-blue-700 uppercase tracking-wider block">
                              {rule.lessonName}
                            </span>
                            <div className="text-sm sm:text-base font-black text-slate-950 mt-0.5">
                              {rule.title}
                            </div>
                            {showMacedonian && (
                              <div className="text-xs font-bold text-indigo-700 mt-0.5">
                                {rule.titleMk}
                              </div>
                            )}
                          </div>
                          <div className="p-1 rounded-lg bg-slate-100 text-slate-700">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </button>

                        {/* Rule Details */}
                        {isExpanded && (
                          <div className="p-4 pt-2 border-t border-slate-200 space-y-4 text-xs sm:text-sm">
                            <p className="text-slate-800 leading-relaxed font-medium">
                              {rule.ruleExplanation}
                            </p>

                            {rule.formulaOrPattern && (
                              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-950 font-mono font-bold text-xs">
                                📐 <span className="font-sans font-bold text-blue-900">Pattern Formula: </span>
                                {rule.formulaOrPattern}
                              </div>
                            )}

                            {/* Comparison Table if present */}
                            {rule.comparisonTable && (
                              <div className="overflow-x-auto rounded-xl border border-slate-200">
                                <table className="w-full text-left text-xs">
                                  <thead className="bg-slate-100 text-slate-800 font-black uppercase text-[10px]">
                                    <tr>
                                      <th className="p-2.5">{rule.comparisonTable.headerA}</th>
                                      <th className="p-2.5">{rule.comparisonTable.headerB}</th>
                                      <th className="p-2.5">Grammar Note</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-200 bg-white">
                                    {rule.comparisonTable.rows.map((row, idx) => (
                                      <tr key={idx} className="hover:bg-slate-50">
                                        <td className="p-2.5 font-bold text-slate-900">{row.itemA}</td>
                                        <td className="p-2.5 font-medium text-slate-700">{row.itemB}</td>
                                        <td className="p-2.5 text-slate-500 italic text-[11px]">{row.note}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}

                            {/* Exam Trap Alert */}
                            <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-1">
                              <div className="flex items-center gap-2 font-black text-xs text-amber-900">
                                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                                <span>CRITICAL EXAM TRAP WARNING</span>
                              </div>
                              <p className="text-xs leading-relaxed font-semibold text-amber-900 pl-6">
                                {rule.examTrap}
                              </p>
                            </div>

                            {/* Contrast Examples */}
                            <div className="space-y-2">
                              {rule.examples.map((ex, idx) => (
                                <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
                                  <div className="flex items-start gap-2">
                                    <span className="text-emerald-600 font-bold">✓</span>
                                    <span className="font-bold text-slate-900">{ex.correct}</span>
                                  </div>
                                  <div className="flex items-start gap-2">
                                    <span className="text-rose-600 font-bold">✗</span>
                                    <span className="font-semibold text-slate-500 line-through">{ex.incorrect}</span>
                                  </div>
                                  <div className="text-[11px] text-slate-600 pl-5">
                                    Why: {ex.reason}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Module Vocabulary Cards */}
              {!showExamTrapsOnly && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-600">
                      High-Yield Vocabulary & Expressions
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {module.vocabulary.map((voc) => {
                      const isSpeaking = activeSpeechWord === voc.word;
                      return (
                        <div
                          key={voc.id}
                          className="p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-300 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                                  {voc.type} • {voc.lessonName}
                                </span>
                                <div className="text-base font-black text-slate-950">{voc.word}</div>
                                {voc.phonetic && (
                                  <span className="text-xs text-slate-500 font-mono">{voc.phonetic}</span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => handleSpeak(voc.word)}
                                className={`p-2 rounded-xl border border-slate-300 cursor-pointer transition-colors ${
                                  isSpeaking ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300' : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                                }`}
                                title="Listen to pronunciation"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>

                            {showMacedonian && (
                              <div className="mt-2 text-xs font-bold text-indigo-900 bg-indigo-50/70 p-2 rounded-lg border border-indigo-100">
                                🇲🇰 {voc.mk}
                              </div>
                            )}

                            <p className="mt-2 text-xs text-slate-700 leading-relaxed font-medium">
                              {voc.definition}
                            </p>

                            <div className="mt-2 p-2 rounded-lg bg-slate-50 text-[11px] text-slate-800 font-medium italic border border-slate-200">
                              "{voc.example}"
                            </div>

                            {voc.examTrap && (
                              <div className="mt-2 text-[11px] text-amber-900 font-semibold flex items-start gap-1.5 bg-amber-50 p-2 rounded-lg border border-amber-200">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                <span>{voc.examTrap}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Module Quick Exam Tips */}
              <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200">
                <div className="flex items-center gap-2 mb-2 font-black text-xs text-indigo-950 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>Teacher Marina's Exam Survival Rules</span>
                </div>
                <ul className="space-y-1.5 text-xs text-indigo-950 font-medium">
                  {module.quickExamTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-indigo-600 font-black">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* High-Yield Master Cheat Sheet Section */}
      <section className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Curriculum Cheat Sheet</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2 font-display">
              High-Yield Exam Rules Matrix (Lessons 1–17)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Rapid reference cards for last-minute revision before taking your milestone assessment.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyCheatSheet}
            className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center gap-2 self-start sm:self-auto"
          >
            {copiedCheatSheet ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedCheatSheet ? 'Copied to Clipboard!' : 'Copy Matrix'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGH_YIELD_CHEAT_SHEET.map((card, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 block mb-1">
                  Rule {idx + 1}
                </span>
                <h4 className="text-sm font-black text-white">{card.category}</h4>
                <div className="mt-2 text-xs text-slate-300 font-semibold">{card.rule}</div>
                <div className="mt-2 p-2 rounded-xl bg-black/40 text-[11px] font-mono text-emerald-300 border border-white/5">
                  {card.examples}
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-white/10 text-[11px] text-amber-200/90 font-medium">
                ⚠️ {card.trap}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
