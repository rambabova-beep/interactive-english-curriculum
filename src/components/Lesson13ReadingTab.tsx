import React, { useState } from 'react';
import {
  FileText,
  Volume2,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  HelpCircle,
  ArrowRight,
  Award,
  Globe,
  Flag,
  BookOpen,
  Info,
  Check,
  X,
  ExternalLink,
  Compass
} from 'lucide-react';
import {
  Lesson13ReadingConfig,
  Lesson13ReadingQuestion,
  Lesson13VocabularyInContextItem,
  Lesson13FlagInfo
} from '../types';

interface Lesson13ReadingTabProps {
  config: Lesson13ReadingConfig;
  savedReadingAnswers?: Record<string, number>;
  savedReadingChecked?: boolean;
  savedVocabAnswers?: Record<string, string>;
  savedVocabChecked?: boolean;
  onSaveState?: (
    readAns: Record<string, number>,
    readChk: boolean,
    vocAns: Record<string, string>,
    vocChk: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson13ReadingTab: React.FC<Lesson13ReadingTabProps> = ({
  config,
  savedReadingAnswers = {},
  savedReadingChecked = false,
  savedVocabAnswers = {},
  savedVocabChecked = false,
  onSaveState,
  onComplete,
  onNextTab,
}) => {
  const [activeReadingSubTab, setActiveReadingSubTab] = useState<'article' | 'flags' | 'questions' | 'vocab'>('article');

  // Comprehension questions (8 pts)
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>(savedReadingAnswers);
  const [isReadingChecked, setIsReadingChecked] = useState(savedReadingChecked);

  // Vocabulary in context (7 pts)
  const [vocabAnswers, setVocabAnswers] = useState<Record<string, string>>(savedVocabAnswers);
  const [isVocabChecked, setIsVocabChecked] = useState(savedVocabChecked);

  const [activeFlagId, setActiveFlagId] = useState<string>('flag-uk');
  const [showQuotes, setShowQuotes] = useState(true);

  // TTS audio playback
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Scores
  const getQuestionsScore = () => {
    let score = 0;
    config.questions.forEach((q) => {
      if (readingAnswers[q.id] === q.correctAnswerIndex) {
        score += 1;
      }
    });
    return score;
  };

  const getVocabScore = () => {
    let score = 0;
    config.vocabularyItems.forEach((v) => {
      if (vocabAnswers[v.id] === v.correctOption) {
        score += 1;
      }
    });
    return score;
  };

  const questionsScore = getQuestionsScore();
  const vocabScore = getVocabScore();
  const totalScore = questionsScore + vocabScore;
  const maxScore = 15;

  const handleSelectQuestion = (qId: string, optIdx: number) => {
    if (isReadingChecked) return;
    const next = { ...readingAnswers, [qId]: optIdx };
    setReadingAnswers(next);
    onSaveState?.(next, false, vocabAnswers, isVocabChecked);
  };

  const handleSelectVocab = (vId: string, opt: string) => {
    if (isVocabChecked) return;
    const next = { ...vocabAnswers, [vId]: opt };
    setVocabAnswers(next);
    onSaveState?.(readingAnswers, isReadingChecked, next, false);
  };

  const handleCheckQuestions = () => {
    setIsReadingChecked(true);
    onSaveState?.(readingAnswers, true, vocabAnswers, isVocabChecked);
    onComplete(totalScore, maxScore);
  };

  const handleResetQuestions = () => {
    setReadingAnswers({});
    setIsReadingChecked(false);
    onSaveState?.({}, false, vocabAnswers, isVocabChecked);
  };

  const handleCheckVocab = () => {
    setIsVocabChecked(true);
    onSaveState?.(readingAnswers, isReadingChecked, vocabAnswers, true);
    onComplete(totalScore, maxScore);
  };

  const handleResetVocab = () => {
    setVocabAnswers({});
    setIsVocabChecked(false);
    onSaveState?.(readingAnswers, isReadingChecked, {}, false);
  };

  const handleFinishAll = () => {
    onComplete(totalScore, maxScore);
    onNextTab();
  };

  const currentFlag = config.flags.find((f) => f.id === activeFlagId) || config.flags[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-linear-to-r from-blue-700 via-indigo-800 to-purple-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-black tracking-wide uppercase border border-white/30">
              <Compass className="w-3.5 h-3.5 text-amber-300" />
              <span>Unit 1 Lesson 13 • Gateway B1+ p. 111</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-display">
              Flying the Flag: Reading & Intercultural Symbolism
            </h2>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Analyze the historical origins, heraldic emblems, referendums, and maritime communication behind the world's most iconic flags.
            </p>
          </div>

          {/* Live Score Counter */}
          <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-4 border-2 border-blue-400/40 text-center min-w-[160px] shadow-lg">
            <span className="text-[11px] font-black uppercase tracking-wider text-blue-300 block">
              Tab 3 Score
            </span>
            <div className="text-3xl sm:text-4xl font-black text-white font-mono mt-0.5">
              {totalScore}
              <span className="text-blue-400 text-lg sm:text-xl">/{maxScore}</span>
            </div>
            <span className="text-[11px] text-slate-300 font-semibold block mt-1">
              {Math.round((totalScore / maxScore) * 100)}% Accuracy
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-2.5 rounded-2xl border-2 border-slate-900/10 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveReadingSubTab('article')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeReadingSubTab === 'article'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Authentic Article (p. 111)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveReadingSubTab('flags')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeReadingSubTab === 'flags'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Flag className="w-4 h-4" />
            <span>2. Interactive Flag Dossiers</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveReadingSubTab('questions')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeReadingSubTab === 'questions'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>3. Comprehension Quiz ({questionsScore}/8 pts)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveReadingSubTab('vocab')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeReadingSubTab === 'vocab'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>4. Vocabulary in Context ({vocabScore}/7 pts)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowQuotes(!showQuotes)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors border border-slate-200"
        >
          <Info className="w-3.5 h-3.5 text-blue-600" />
          <span>{showQuotes ? 'Hide Text Evidence' : 'Show Text Evidence'}</span>
        </button>
      </div>

      {/* SUB-TAB 1: Authentic Reading Article */}
      {activeReadingSubTab === 'article' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-black uppercase tracking-wider text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                Gateway to the World B1+ • Page 111 Reading
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2 font-display">
                FLYING THE FLAG
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Read through the 5 sections below. Click the speaker icon to listen to British English pronunciation.
              </p>
            </div>

            {/* Paragraphs Grid */}
            <div className="space-y-6">
              {config.paragraphs.map((p) => {
                const flagMatch = config.flags.find((f) => f.id === p.flagKey);

                return (
                  <div
                    key={p.id}
                    className="p-5 sm:p-6 rounded-2xl bg-slate-50 border-2 border-slate-200/80 hover:border-blue-300 transition-all shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-4 mb-3 border-b border-slate-200/80 pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-blue-700 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {p.paragraphNumber}
                        </span>
                        <div>
                          <h4 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                            <span>{p.title}</span>
                            {flagMatch && <span className="text-lg">{flagMatch.flagEmoji}</span>}
                          </h4>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => speakText(p.text)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold transition-all shadow-2xs"
                        title="Listen to this paragraph"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Listen</span>
                      </button>
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {p.text}
                    </p>

                    <div className="mt-4 p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-bold">Did you know?</strong> {p.didYouKnow}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Next Steps */}
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveReadingSubTab('questions')}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Answer Comprehension Questions (Ex 3)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Interactive Flag Dossiers */}
      {activeReadingSubTab === 'flags' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="mb-6">
              <span className="text-xs font-black uppercase text-blue-700 tracking-wider">
                Visual Symbolism & Heraldry
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Explore the Flag Dossiers
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Click any flag to inspect its heraldic elements, cultural history, and North Macedonian comparison.
              </p>
            </div>

            {/* Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
              {config.flags.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFlagId(f.id)}
                  className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    activeFlagId === f.id
                      ? 'bg-blue-50 border-blue-600 shadow-md ring-2 ring-blue-300'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span className="text-3xl block mb-1">{f.flagEmoji}</span>
                  <span className="text-xs font-black text-slate-900 line-clamp-1 block">
                    {f.country}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Flag Card */}
            <div className="p-6 rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-blue-950 text-white shadow-xl border-4 border-slate-900">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/20 pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-5xl">{currentFlag.flagEmoji}</span>
                  <div>
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
                      {currentFlag.country}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-black text-white">
                      {currentFlag.flagName}
                    </h4>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {currentFlag.colors.map((c) => (
                    <span key={c} className="text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-3">
                  <h5 className="text-xs font-black uppercase text-blue-300 tracking-wider">
                    Heraldic Elements & Symbols
                  </h5>
                  <ul className="space-y-1.5 text-sm text-slate-200">
                    {currentFlag.heraldicSymbols.map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <h5 className="text-xs font-black uppercase text-blue-300 tracking-wider">
                      Historical Significance
                    </h5>
                    <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                      {currentFlag.historicalMeaning}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                    <h5 className="text-xs font-black uppercase text-amber-300 tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Fascinating Historical Trivia</span>
                    </h5>
                    <p className="text-sm text-slate-100 mt-1.5 leading-relaxed">
                      {currentFlag.trivia}
                    </p>
                  </div>

                  <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-400/30">
                    <h5 className="text-xs font-black uppercase text-emerald-300 tracking-wider">
                      Македонски преглед:
                    </h5>
                    <p className="text-xs text-emerald-100 mt-1.5 leading-relaxed">
                      {currentFlag.mkSummary}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveReadingSubTab('questions')}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Proceed to Comprehension Questions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Comprehension Questions (Ex 3, p. 111) */}
      {activeReadingSubTab === 'questions' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase text-blue-700 tracking-wider">
                  Exercise 3 • Gateway B1+ Page 111
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                  Read the Text Again and Answer the Questions
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Answer the 8 authentic textbook questions. Check answers to reveal text quotes and explanations (8 points).
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isReadingChecked ? (
                  <button
                    type="button"
                    onClick={handleCheckQuestions}
                    disabled={Object.keys(readingAnswers).length === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Answers</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetQuestions}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-5">
              {config.questions.map((q) => {
                const userChoice = readingAnswers[q.id];
                const isCorrect = isReadingChecked && userChoice === q.correctAnswerIndex;
                const isWrong = isReadingChecked && userChoice !== undefined && userChoice !== q.correctAnswerIndex;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-2xl border-2 transition-all ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-400'
                        : isWrong
                        ? 'bg-rose-50/70 border-rose-300'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-start gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-blue-800 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {q.questionNumber}
                        </span>
                        <h4 className="text-sm sm:text-base font-black text-slate-900">
                          {q.question}
                        </h4>
                      </div>

                      {isReadingChecked && (
                        <div className="shrink-0">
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

                    {/* Radio Options */}
                    <div className="space-y-2 mt-3 pl-8">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userChoice === optIdx;
                        const isThisCorrect = isReadingChecked && optIdx === q.correctAnswerIndex;

                        return (
                          <label
                            key={optIdx}
                            onClick={() => handleSelectQuestion(q.id, optIdx)}
                            className={`flex items-center gap-3 p-3 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                              isThisCorrect
                                ? 'bg-emerald-100/80 border-emerald-500 text-emerald-950 font-bold'
                                : isSelected && isWrong
                                ? 'bg-rose-100/80 border-rose-400 text-rose-950 line-through'
                                : isSelected
                                ? 'bg-blue-100/80 border-blue-500 text-blue-950 font-bold shadow-2xs'
                                : 'bg-white border-slate-200 hover:bg-slate-100/80 text-slate-800'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={isSelected}
                              disabled={isReadingChecked}
                              onChange={() => {}}
                              className="text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>

                    {/* Quote & Explanation reveal */}
                    {isReadingChecked && showQuotes && (
                      <div className="mt-3.5 ml-8 p-3 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
                        <div className="text-slate-700">
                          <strong className="text-blue-700">Evidence in text:</strong> "{q.quoteFromText}"
                        </div>
                        <div className="text-slate-600">
                          <strong className="text-slate-800">Explanation:</strong> {q.explanation}
                        </div>
                        <div className="text-slate-500 italic">
                          <strong>МК помош:</strong> {q.mkHint}
                        </div>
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
                onClick={() => setActiveReadingSubTab('article')}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs cursor-pointer transition-all"
              >
                ← Back to Article
              </button>
              <button
                type="button"
                onClick={() => setActiveReadingSubTab('vocab')}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Next: Vocabulary in Context (Ex 4)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: Vocabulary in Context (Ex 4, p. 111) */}
      {activeReadingSubTab === 'vocab' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase text-blue-700 tracking-wider">
                  Exercise 4 • Gateway B1+ Page 111
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                  What do the underlined words in the text mean?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Guess the meanings of the 7 authentic words used in the article (7 points).
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isVocabChecked ? (
                  <button
                    type="button"
                    onClick={handleCheckVocab}
                    disabled={Object.keys(vocabAnswers).length === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Vocabulary</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetVocab}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>

            {/* Vocab Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.vocabularyItems.map((item, idx) => {
                const userChoice = vocabAnswers[item.id];
                const isCorrect = isVocabChecked && userChoice === item.correctOption;
                const isWrong = isVocabChecked && userChoice && userChoice !== item.correctOption;

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-400'
                        : isWrong
                        ? 'bg-rose-50/70 border-rose-300'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <span className="text-xs font-black text-blue-700 uppercase tracking-wider">
                          Word {idx + 1}
                        </span>
                        <h4 className="text-base sm:text-lg font-black text-slate-900">
                          {item.word}
                        </h4>
                      </div>

                      {isVocabChecked && (
                        <div className="shrink-0">
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 text-xs font-black px-2 py-1 rounded-lg">
                              <Check className="w-3.5 h-3.5" /> +1
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-100 text-xs font-black px-2 py-1 rounded-lg">
                              <X className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 italic bg-white p-2.5 rounded-xl border border-slate-200 mb-3">
                      "{item.sentenceFromText}"
                    </p>

                    <div className="space-y-1.5">
                      {item.options.map((opt) => {
                        const isSelected = userChoice === opt;
                        const isThisCorrect = isVocabChecked && opt === item.correctOption;

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={isVocabChecked}
                            onClick={() => handleSelectVocab(item.id, opt)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                              isThisCorrect
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold'
                                : isSelected && isWrong
                                ? 'bg-rose-100 border-rose-400 text-rose-950'
                                : isSelected
                                ? 'bg-blue-100 border-blue-500 text-blue-950 font-bold'
                                : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-800'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                      <strong>МК:</strong> {item.mkTranslation}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setActiveReadingSubTab('questions')}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs cursor-pointer transition-all"
              >
                ← Back to Questions
              </button>
              <button
                type="button"
                onClick={handleFinishAll}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Proceed to Intercultural Venn Studio (Tab 4)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
