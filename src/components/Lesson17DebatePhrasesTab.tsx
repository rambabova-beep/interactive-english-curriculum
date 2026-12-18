import React, { useState } from 'react';
import {
  BookOpen,
  Volume2,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Lightbulb,
  Check,
  X,
  Search,
  Filter,
  ArrowRight,
  Layers,
  Award,
  ThumbsUp,
  ThumbsDown,
  MessageSquare
} from 'lucide-react';
import {
  DebatePhraseItem,
  DebateQuizQuestion,
  Lesson17DebatePhrasesConfig
} from '../types';

interface Lesson17DebatePhrasesTabProps {
  config: Lesson17DebatePhrasesConfig;
  quizAnswers: Record<string, number>;
  quizChecked: boolean;
  matchingAnswers: Record<string, string>;
  matchingChecked: boolean;
  onQuizAnswer: (questionId: string, optionIndex: number) => void;
  onQuizCheck: () => void;
  onQuizReset: () => void;
  onMatchingAnswer: (phraseId: string, category: string) => void;
  onMatchingCheck: () => void;
  onMatchingReset: () => void;
  onCompleteTask: (score: number, total: number) => void;
  isCompleted?: boolean;
}

export const Lesson17DebatePhrasesTab: React.FC<Lesson17DebatePhrasesTabProps> = ({
  config,
  quizAnswers,
  quizChecked,
  matchingAnswers,
  matchingChecked,
  onQuizAnswer,
  onQuizCheck,
  onQuizReset,
  onMatchingAnswer,
  onMatchingCheck,
  onMatchingReset,
  onCompleteTask,
  isCompleted = false
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [playingPhraseId, setPlayingPhraseId] = useState<string | null>(null);

  // Filter phrases
  const filteredPhrases = config.phrases.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.phrase.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.mkTranslation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.exampleSentence.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Audio player
  const speakPhrase = (text: string, id: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setPlayingPhraseId(id);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.95;
    utterance.onend = () => setPlayingPhraseId(null);
    utterance.onerror = () => setPlayingPhraseId(null);
    window.speechSynthesis.speak(utterance);
  };

  // 10 phrases selected for the Interactive Sorter/Matcher challenge
  const matchingPhrases = config.phrases.slice(0, 10);

  // Score calculation:
  // Matching: 1 pt per correct match (up to 10 pts)
  let matchingScore = 0;
  if (matchingChecked) {
    matchingPhrases.forEach((p) => {
      if (matchingAnswers[p.id] === p.category) {
        matchingScore += 1;
      }
    });
  }

  // Quiz: 1 pt per correct scenario question (up to 5 pts)
  let quizScore = 0;
  if (quizChecked) {
    config.practiceQuiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        quizScore += 1;
      }
    });
  }

  const currentTotalScore = matchingScore + quizScore;
  const maxTotalScore = 15;

  const handleCheckAll = () => {
    onMatchingCheck();
    onQuizCheck();
    const finalMatching = matchingPhrases.reduce((acc, p) => (matchingAnswers[p.id] === p.category ? acc + 1 : acc), 0);
    const finalQuiz = config.practiceQuiz.reduce((acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc), 0);
    onCompleteTask(finalMatching + finalQuiz, maxTotalScore);
  };

  const categories = [
    { id: 'all', label: 'All 20 Phrases' },
    { id: 'opinion', label: 'Personal Opinion' },
    { id: 'agreement', label: 'Agreement' },
    { id: 'disagreement', label: 'Polite Disagreement' },
    { id: 'countering', label: 'Conceding & Countering' },
    { id: 'thinking_time', label: 'Buying Thinking Time' }
  ];

  const categoryOptions = [
    { id: 'opinion', label: 'Expressing Opinion' },
    { id: 'agreement', label: 'Expressing Agreement' },
    { id: 'disagreement', label: 'Polite Disagreement' },
    { id: 'countering', label: 'Conceding & Countering' },
    { id: 'thinking_time', label: 'Buying Thinking Time' }
  ];

  const getFormalityBadge = (formality: 'casual' | 'standard' | 'formal') => {
    switch (formality) {
      case 'casual':
        return <span className="text-[10px] font-black uppercase text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">Casual Spoken</span>;
      case 'formal':
        return <span className="text-[10px] font-black uppercase text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md">Formal Debate</span>;
      default:
        return <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">Standard B1+</span>;
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-linear-to-r from-teal-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-teal-400/20 text-teal-200 border border-teal-300/30 text-xs font-black tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Lesson 17 Phrases Matrix
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 text-xs font-black">
                20 Spoken Expressions
              </span>
              <span className="px-3 py-1 rounded-full bg-white/20 text-white border border-white/30 text-xs font-black">
                Diplomatic Scenario Quiz
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              {config.title}
            </h2>
            <p className="text-teal-100 text-sm sm:text-base leading-relaxed">
              {config.subtitle}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[140px] shrink-0">
            <div className="text-xs uppercase tracking-wider text-teal-200 font-bold mb-1">
              Task Score
            </div>
            <div className="text-3xl font-black text-amber-300">
              {matchingChecked || quizChecked ? currentTotalScore : 0}
              <span className="text-sm font-semibold text-teal-200"> / {maxTotalScore} pts</span>
            </div>
            <div className="text-[11px] text-teal-100 mt-1">
              Matching (10) + Quiz (5)
            </div>
          </div>
        </div>
      </div>

      {/* Part 1: Interactive Phrases Dictionary & Audio Explorer */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-teal-600" />
              1. The 20 Spoken Debate Expressions
            </h3>
            <p className="text-xs text-slate-600">
              Listen to native audio pronunciation, examine Macedonian equivalents, and review authentic usage notes.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search phrases or words..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <Filter className="w-3.5 h-3.5 text-slate-400 ml-1 shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Phrases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPhrases.map((item) => {
            const isPlaying = playingPhraseId === item.id;
            return (
              <div
                key={item.id}
                className="bg-slate-50/70 hover:bg-white rounded-2xl p-4 sm:p-5 border-2 border-slate-200 hover:border-teal-500 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black uppercase text-teal-800 bg-teal-100 px-2 py-0.5 rounded-md">
                      {item.categoryLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      {getFormalityBadge(item.formality)}
                      <button
                        type="button"
                        onClick={() => speakPhrase(item.phrase, item.id)}
                        className={`p-1.5 rounded-lg text-slate-600 hover:text-teal-700 hover:bg-teal-100 transition-colors cursor-pointer ${
                          isPlaying ? 'text-teal-600 bg-teal-100 animate-pulse' : ''
                        }`}
                        title="Listen to phrase"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h4 className="text-base font-black text-slate-900 mb-1 leading-snug">
                    &ldquo;{item.phrase}&rdquo;
                  </h4>

                  <p className="text-xs text-slate-600 font-medium mb-3 italic">
                    🇲🇰 {item.mkTranslation}
                  </p>

                  <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs font-mono text-slate-800 mb-2">
                    <span className="text-slate-400 font-sans block text-[10px] font-bold uppercase mb-0.5">Example:</span>
                    &ldquo;{item.exampleSentence}&rdquo;
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-500 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{item.tip}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Part 2: Interactive Function Sorter / Matcher (10 items = 10 pts) */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              2. Phrase Function Matching Lab (10 Pts)
            </h3>
            <p className="text-xs text-slate-600">
              Assign each debate phrase to its correct functional purpose in English discourse.
            </p>
          </div>
          <div className="text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
            {matchingChecked ? `${matchingScore} / 10 correct` : '10 expressions to match'}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {matchingPhrases.map((phrase, idx) => {
            const userAnswer = matchingAnswers[phrase.id];
            const isCorrect = matchingChecked && userAnswer === phrase.category;
            const isWrong = matchingChecked && userAnswer && userAnswer !== phrase.category;

            return (
              <div
                key={phrase.id}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50/60'
                    : isWrong
                    ? 'border-rose-500 bg-rose-50/60'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-black uppercase text-slate-500">
                      Expression #{idx + 1}
                    </span>
                    {matchingChecked && (
                      <span className="text-xs font-black">
                        {isCorrect ? (
                          <span className="text-emerald-700 flex items-center gap-1">
                            <Check className="w-4 h-4 stroke-[3]" /> Correct
                          </span>
                        ) : (
                          <span className="text-rose-700 flex items-center gap-1">
                            <X className="w-4 h-4 stroke-[3]" /> {phrase.categoryLabel}
                          </span>
                        )}
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-black text-slate-900 mb-1">
                    &ldquo;{phrase.phrase}&rdquo;
                  </p>
                  <p className="text-[11px] text-slate-500 mb-3 italic">
                    {phrase.mkTranslation}
                  </p>
                </div>

                <div className="pt-2">
                  <select
                    disabled={matchingChecked}
                    value={userAnswer || ''}
                    onChange={(e) => onMatchingAnswer(phrase.id, e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-80"
                  >
                    <option value="">Select communication function...</option>
                    {categoryOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sorter Controls */}
        <div className="flex items-center justify-end gap-3 pt-2">
          {matchingChecked && (
            <button
              type="button"
              onClick={onMatchingReset}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Try Again
            </button>
          )}
          <button
            type="button"
            onClick={onMatchingCheck}
            disabled={matchingChecked || Object.keys(matchingAnswers).length < 5}
            className="px-5 py-2.5 rounded-xl text-xs font-black bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Check Matching ({Object.keys(matchingAnswers).length}/10 selected)
          </button>
        </div>
      </div>

      {/* Part 3: Diplomatic Debate Scenario Quiz (5 questions = 5 pts) */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              3. Diplomatic Debate Scenario Quiz (5 Pts)
            </h3>
            <p className="text-xs text-slate-600">
              Select the most tactful, persuasive B1+ response to navigate real-world disagreement with elegance.
            </p>
          </div>
          <div className="text-xs font-black text-amber-800 bg-amber-100 px-3 py-1.5 rounded-xl border border-amber-300">
            {quizChecked ? `${quizScore} / 5 correct` : '5 scenario challenges'}
          </div>
        </div>

        <div className="space-y-6">
          {config.practiceQuiz.map((q, idx) => {
            const userAnswer = quizAnswers[q.id];
            const isCorrect = quizChecked && userAnswer === q.correctIndex;
            const isWrong = quizChecked && userAnswer !== undefined && userAnswer !== q.correctIndex;

            return (
              <div
                key={q.id}
                className={`p-5 rounded-2xl border-2 transition-all ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50/50'
                    : isWrong
                    ? 'border-rose-500 bg-rose-50/50'
                    : 'border-slate-200 bg-slate-50/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                    Scenario #{idx + 1} • {q.context}
                  </span>
                  {quizChecked && (
                    <span className="text-xs font-black">
                      {isCorrect ? (
                        <span className="text-emerald-700 flex items-center gap-1">
                          <Check className="w-4 h-4 stroke-[3]" /> Correct
                        </span>
                      ) : (
                        <span className="text-rose-700 flex items-center gap-1">
                          <X className="w-4 h-4 stroke-[3]" /> Review option below
                        </span>
                      )}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm font-semibold text-slate-800 mb-2 leading-relaxed">
                  {q.scenario}
                </p>
                <p className="text-xs font-extrabold text-slate-900 mb-3">
                  {q.prompt}
                </p>

                {/* Options */}
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userAnswer === optIdx;
                    const isTheCorrectOne = optIdx === q.correctIndex;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={quizChecked}
                        onClick={() => onQuizAnswer(q.id, optIdx)}
                        className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer ${
                          quizChecked
                            ? isTheCorrectOne
                              ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold'
                              : isSelected
                              ? 'bg-rose-100 border-rose-500 text-rose-950'
                              : 'bg-white border-slate-200 opacity-60 text-slate-600'
                            : isSelected
                            ? 'bg-amber-100 border-amber-500 text-slate-950 font-bold ring-1 ring-amber-400'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Feedback */}
                {quizChecked && (
                  <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1">
                    <p className="font-bold text-slate-900">
                      💡 {q.explanation}
                    </p>
                    <p className="text-teal-700 font-semibold italic text-[11px]">
                      ★ {q.diplomaticFeedback}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quiz Controls */}
        <div className="flex items-center justify-end gap-3 pt-2">
          {quizChecked && (
            <button
              type="button"
              onClick={onQuizReset}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Try Quiz Again
            </button>
          )}
          <button
            type="button"
            onClick={onQuizCheck}
            disabled={quizChecked || Object.keys(quizAnswers).length < config.practiceQuiz.length}
            className="px-5 py-2.5 rounded-xl text-xs font-black bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Check Scenario Quiz ({Object.keys(quizAnswers).length}/{config.practiceQuiz.length} answered)
          </button>
        </div>
      </div>

      {/* Global Check & Save Score Button */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border-2 border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-black text-base text-white">
            Complete Task 2: Phrases Matrix & Dilemma Quiz
          </h4>
          <p className="text-xs text-slate-300">
            Check your matching lab and quiz scores to claim your Task 2 marks (up to 15 points).
          </p>
        </div>

        <button
          type="button"
          onClick={handleCheckAll}
          className="px-6 py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-black text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
        >
          Check All & Submit Task 2 ({currentTotalScore}/15 Pts)
        </button>
      </div>
    </div>
  );
};
