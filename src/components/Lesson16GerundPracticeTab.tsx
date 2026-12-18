import React, { useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Volume2,
  ArrowRight,
  BookOpen,
  Check,
  X,
  Layers,
  Award,
  Sparkles,
  HelpCircle,
  Lightbulb,
  FileCheck,
  PenTool,
  Bookmark
} from 'lucide-react';
import {
  Lesson16GerundConsolidationConfig,
  Lesson16GerundSentenceItem
} from '../types';

interface Lesson16GerundPracticeTabProps {
  config: Lesson16GerundConsolidationConfig;
  savedGerundAnswers?: Record<string, string>;
  savedGerundChecked?: boolean;
  savedQuizAnswers?: Record<string, number>;
  savedQuizChecked?: boolean;
  onSaveState?: (
    gerundAns: Record<string, string>,
    gerundChk: boolean,
    quizAns: Record<string, number>,
    quizChk: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson16GerundPracticeTab: React.FC<Lesson16GerundPracticeTabProps> = ({
  config,
  savedGerundAnswers = {},
  savedGerundChecked = false,
  savedQuizAnswers = {},
  savedQuizChecked = false,
  onSaveState,
  onComplete,
  onNextTab
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'rules' | 'sentences' | 'quiz'>('sentences');

  // Part A: 15 Curriculum sentences (10 pts)
  const [gerundAnswers, setGerundAnswers] = useState<Record<string, string>>(savedGerundAnswers);
  const [isGerundChecked, setIsGerundChecked] = useState(savedGerundChecked);

  // Part B: 5 Comprehension / Diagnostic questions (5 pts)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(savedQuizAnswers);
  const [isQuizChecked, setIsQuizChecked] = useState(savedQuizChecked);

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
  const sentencesCorrectCount = config.sentences.reduce((acc, item) => {
    return gerundAnswers[item.id] === item.correctGerund ? acc + 1 : acc;
  }, 0);
  const sentencesScore = Math.round((sentencesCorrectCount / (config.sentences.length || 15)) * 10); // 10 pts max

  const quizCorrectCount = config.comprehensionQuiz.reduce((acc, item) => {
    return quizAnswers[item.id] === item.correctIndex ? acc + 1 : acc;
  }, 0);
  const quizScore = quizCorrectCount; // 5 pts max

  const totalScore = sentencesScore + quizScore; // 15 pts max
  const maxTotal = 15;

  const handleCheckSentences = () => {
    setIsGerundChecked(true);
    triggerSave(gerundAnswers, true, quizAnswers, isQuizChecked);
    updateTotalScore(sentencesScore, quizScore);
  };

  const handleResetSentences = () => {
    setGerundAnswers({});
    setIsGerundChecked(false);
    triggerSave({}, false, quizAnswers, isQuizChecked);
  };

  const handleCheckQuiz = () => {
    setIsQuizChecked(true);
    triggerSave(gerundAnswers, isGerundChecked, quizAnswers, true);
    updateTotalScore(sentencesScore, quizScore);
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setIsQuizChecked(false);
    triggerSave(gerundAnswers, isGerundChecked, {}, false);
  };

  const triggerSave = (
    gAns: Record<string, string>,
    gChk: boolean,
    qAns: Record<string, number>,
    qChk: boolean
  ) => {
    if (onSaveState) {
      onSaveState(gAns, gChk, qAns, qChk);
    }
  };

  const updateTotalScore = (sScore: number, qScore: number) => {
    onComplete(sScore + qScore, maxTotal);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-amber-300" />
              Gateway to the World B1+ • Unit 1 Lesson 16
            </span>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full font-mono font-bold text-sm">
              <Award className="w-4 h-4 text-amber-300" />
              Task 2 Score: {totalScore} / {maxTotal} pts
            </div>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Gerund Consolidation Workshop (Gateway B1+ p. 77 Ex. 6d & 8)
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base max-w-3xl leading-relaxed">
            Consolidate 15 textbook sentences where verbs of preference govern actions with gerunds <strong className="text-white underline decoration-emerald-300">(-ing)</strong>. Master the spelling transformations: silent <strong className="text-amber-200">-e</strong> dropping, <strong className="text-amber-200">CVC consonant doubling</strong>, and keeping <strong className="text-amber-200">-y</strong> intact.
          </p>
        </div>

        {/* Sub-nav tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-5 border-t border-white/20">
          <button
            onClick={() => setActiveSubTab('rules')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubTab === 'rules'
                ? 'bg-white text-emerald-900 shadow-md scale-105'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            1. Spelling Rules Reference
          </button>
          <button
            onClick={() => setActiveSubTab('sentences')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubTab === 'sentences'
                ? 'bg-white text-emerald-900 shadow-md scale-105'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <PenTool className="w-4 h-4" />
            2. 15 Textbook Sentences ({sentencesScore}/10 pts)
          </button>
          <button
            onClick={() => setActiveSubTab('quiz')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubTab === 'quiz'
                ? 'bg-white text-emerald-900 shadow-md scale-105'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            3. Gerund Diagnostic Quiz ({quizScore}/5 pts)
          </button>
        </div>
      </div>

      {/* SUB-SECTION 1: SPELLING RULES SUMMARY */}
      {activeSubTab === 'rules' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-teal-100 text-teal-800">
                <Bookmark className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">Gateway B1+ Gerund (-ing) Spelling Rules</h2>
                <p className="text-slate-500 text-sm">
                  Review these 5 rules before tackling the 15 sentences to avoid common spelling errors.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.spellingRulesSummary.map((rule, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-5 hover:border-teal-300 hover:bg-white transition-all shadow-sm"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-6 h-6 rounded-full bg-teal-600 text-white font-mono font-bold text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <h3 className="font-extrabold text-base text-slate-900">{rule.ruleName}</h3>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed mb-3">
                    {rule.ruleDescription}
                  </p>

                  <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-3 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block mb-1">
                      Examples:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {rule.examples.map((ex, exIdx) => (
                        <span
                          key={exIdx}
                          className="font-mono text-xs font-bold px-2.5 py-1 bg-white rounded-lg border border-emerald-300 text-emerald-950 shadow-2xs"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 bg-white p-2.5 rounded-xl border border-slate-100">
                    🇲🇰 <strong>Македонско објаснување:</strong> {rule.mkExplanation}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveSubTab('sentences')}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 transition-all"
              >
                Go to Exercise: 15 Sentences <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 2: 15 TEXTBOOK SENTENCES (10 PTS) */}
      {activeSubTab === 'sentences' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">Exercise A • 10 Points</span>
                <h2 className="text-xl font-bold text-slate-900">Transform Base Verbs into Correct Gerunds</h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Choose the correct gerund form following each verb of preference.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-700">
                  {Object.keys(gerundAnswers).length}/{config.sentences.length} completed
                </span>
                {isGerundChecked && (
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800">
                    Score: {sentencesScore}/10 pts ({sentencesCorrectCount}/15 correct)
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {config.sentences.map((item: Lesson16GerundSentenceItem) => {
                const userChoice = gerundAnswers[item.id];
                const isCorrect = userChoice === item.correctGerund;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 p-4.5 transition-all ${
                      isGerundChecked
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : userChoice
                        ? 'border-slate-300 bg-white'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold w-6 h-6 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center">
                          {item.sentenceNumber}
                        </span>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800">
                          {item.bookSource}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          Base: <strong className="font-mono text-slate-900">[{item.baseVerb}]</strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            speakText(
                              `${item.sentencePrefix} ${item.correctGerund} ${item.sentenceSuffix}`
                            )
                          }
                          className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                          title="Listen to full sentence"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        {isGerundChecked && (
                          <div className="text-xs font-bold">
                            {isCorrect ? (
                              <span className="text-emerald-700 flex items-center gap-1 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                                <Check className="w-3 h-3" /> Correct
                              </span>
                            ) : (
                              <span className="text-rose-700 flex items-center gap-1 bg-rose-100 px-2.5 py-0.5 rounded-full">
                                <X className="w-3 h-3" /> Correct: {item.correctGerund}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Sentence display */}
                    <div className="text-sm text-slate-800 font-medium leading-relaxed my-2 pl-8.5">
                      {item.sentencePrefix}{' '}
                      <span className="font-extrabold text-teal-900 bg-teal-100/70 px-2 py-0.5 rounded-md border border-teal-200">
                        {item.preferenceVerb}
                      </span>{' '}
                      <span className="inline-block mx-1 font-mono font-bold text-slate-900 underline decoration-2 decoration-teal-500">
                        {userChoice || `[${item.baseVerb}]`}
                      </span>{' '}
                      {item.sentenceSuffix}
                    </div>

                    <div className="text-xs text-slate-500 italic pl-8.5 mb-3">
                      🇲🇰 {item.mkTranslation}
                    </div>

                    {/* Multiple-choice options */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pl-8.5">
                      {item.options.map((opt, optIdx) => {
                        const isSelected = userChoice === opt;
                        const isThisCorrect = item.correctGerund === opt;

                        return (
                          <button
                            key={optIdx}
                            disabled={isGerundChecked}
                            onClick={() => setGerundAnswers((prev) => ({ ...prev, [item.id]: opt }))}
                            className={`py-2 px-3 rounded-xl text-xs font-mono font-bold border transition-all text-center ${
                              isSelected
                                ? isGerundChecked
                                  ? isThisCorrect
                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow'
                                    : 'bg-rose-600 text-white border-rose-600 shadow'
                                  : 'bg-slate-900 text-white border-slate-900 shadow'
                                : isGerundChecked && isThisCorrect
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-extrabold'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isGerundChecked && (
                      <div className="mt-3 ml-8.5 text-xs text-slate-700 bg-white/80 p-2.5 rounded-xl border border-slate-200">
                        <strong className="text-slate-900">Spelling Rule:</strong> {item.spellingRule}. {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-slate-200">
              <button
                onClick={handleResetSentences}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Sentences
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCheckSentences}
                  disabled={Object.keys(gerundAnswers).length === 0}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Check 15 Sentences (10 Pts)
                </button>
                <button
                  onClick={() => setActiveSubTab('quiz')}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 transition-all"
                >
                  Next: Diagnostic Quiz <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 3: DIAGNOSTIC QUIZ (5 PTS) */}
      {activeSubTab === 'quiz' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-cyan-600 uppercase tracking-wider">Exercise B • 5 Points</span>
                <h2 className="text-xl font-bold text-slate-900">Gerund Spelling & Grammar Diagnostic</h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Confirm your mastery of complex gerund rules, British conventions, and tricky stress patterns.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-700">
                  {Object.keys(quizAnswers).length}/{config.comprehensionQuiz.length} answered
                </span>
                {isQuizChecked && (
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800">
                    Score: {quizScore}/5 pts
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-5">
              {config.comprehensionQuiz.map((item, qIdx) => {
                const userChoice = quizAnswers[item.id];
                const isCorrect = userChoice === item.correctIndex;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 p-5 transition-all ${
                      isQuizChecked
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : userChoice !== undefined
                        ? 'border-slate-300 bg-white'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span className="font-mono text-xs font-bold w-6 h-6 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center shrink-0">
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
                            disabled={isQuizChecked}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [item.id]: optIdx }))}
                            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all flex items-center justify-between ${
                              isSelected
                                ? isQuizChecked
                                  ? isThisCorrect
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : 'bg-rose-600 text-white border-rose-600'
                                  : 'bg-slate-900 text-white border-slate-900'
                                : isQuizChecked && isThisCorrect
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span>{opt}</span>
                            {isQuizChecked && isThisCorrect && <Check className="w-4 h-4 text-emerald-700" />}
                          </button>
                        );
                      })}
                    </div>

                    {isQuizChecked && (
                      <div className="mt-4 ml-9 text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                        <strong className="text-slate-900">Explanation:</strong> {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-slate-200">
              <button
                onClick={handleResetQuiz}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Quiz
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCheckQuiz}
                  disabled={Object.keys(quizAnswers).length === 0}
                  className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-300 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Check Quiz (5 Pts)
                </button>
                <button
                  onClick={onNextTab}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 transition-all"
                >
                  Continue to Task 3: Pair Interview Studio <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
