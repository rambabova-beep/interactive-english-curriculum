import React, { useState } from 'react';
import {
  FileText,
  Volume2,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  HelpCircle,
  Award,
  BookOpen,
  Check,
  X,
  Compass,
  Lightbulb,
  ChevronRight,
  Anchor,
  ShieldCheck,
  Search
} from 'lucide-react';
import { Lesson15TreasureHuntConfig } from '../types';

interface Lesson15TreasureHuntTabProps {
  config: Lesson15TreasureHuntConfig;
  savedAnswers?: Record<string, string>;
  savedChecked?: boolean;
  savedQuizAnswers?: Record<string, number>;
  savedQuizChecked?: boolean;
  onSaveState?: (
    answers: Record<string, string>,
    checked: boolean,
    quizAnswers: Record<string, number>,
    quizChecked: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson15TreasureHuntTab: React.FC<Lesson15TreasureHuntTabProps> = ({
  config,
  savedAnswers = {},
  savedChecked = false,
  savedQuizAnswers = {},
  savedQuizChecked = false,
  onSaveState,
  onComplete,
  onNextTab
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>(savedAnswers);
  const [isChecked, setIsChecked] = useState(savedChecked);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(savedQuizAnswers);
  const [isQuizChecked, setIsQuizChecked] = useState(savedQuizChecked);

  const [showMkHints, setShowMkHints] = useState(true);
  const [playingParagraphId, setPlayingParagraphId] = useState<string | null>(null);

  // Audio Speech Synthesis
  const speakParagraph = (paraId: string, text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (playingParagraphId === paraId) {
        setPlayingParagraphId(null);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.9;
      utterance.onend = () => setPlayingParagraphId(null);
      utterance.onerror = () => setPlayingParagraphId(null);
      setPlayingParagraphId(paraId);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Gap fill score (12 points)
  const getGapScore = () => {
    let score = 0;
    Object.entries(config.gaps).forEach(([id, item]) => {
      const userVal = answers[id]?.toLowerCase().trim();
      if (userVal === item.correctWord.toLowerCase()) {
        score += 1;
      }
    });
    return score;
  };
  const gapTotal = Object.keys(config.gaps).length; // 12

  // Comprehension quiz score (3 points)
  const getQuizScore = () => {
    let score = 0;
    config.comprehensionQuestions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswerIndex) {
        score += 1;
      }
    });
    return score;
  };
  const quizTotal = config.comprehensionQuestions.length; // 3

  const totalScore = getGapScore() + getQuizScore(); // 15 points
  const maxScore = gapTotal + quizTotal;

  const handleCheckAll = () => {
    setIsChecked(true);
    setIsQuizChecked(true);
    const score = getGapScore() + getQuizScore();
    onComplete(score, maxScore);
    onSaveState?.(answers, true, quizAnswers, true);
  };

  const handleReset = () => {
    setAnswers({});
    setIsChecked(false);
    setQuizAnswers({});
    setIsQuizChecked(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 border border-cyan-400 text-cyan-900 text-xs font-black uppercase tracking-wider mb-2">
              <Anchor className="w-3.5 h-3.5 text-cyan-700" />
              <span>Gateway B1+ p. 113 • Developing Vocabulary (Exercise 2)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {config.title}
            </h1>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
              {config.instructions}
            </p>
          </div>

          <div className="flex items-center gap-3 self-end md:self-center">
            <button
              onClick={() => setShowMkHints(!showMkHints)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-slate-900 bg-amber-50 hover:bg-amber-100 text-slate-800 text-xs font-bold shadow-[0_2px_0_0_#0f172a] transition-all"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>{showMkHints ? 'Hide Hints' : 'Show Hints'}</span>
            </button>

            <div className="bg-cyan-50 border-2 border-cyan-600 px-4 py-2 rounded-2xl flex items-center gap-3">
              <Award className="w-6 h-6 text-cyan-600 shrink-0" />
              <div>
                <div className="text-[11px] font-black uppercase text-cyan-800 tracking-wider">
                  Treasure Score
                </div>
                <div className="text-lg font-black text-cyan-700">
                  {totalScore} / {maxScore} pts
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reading Text with Inline Gap-Fills */}
      <div className="space-y-6">
        {config.paragraphs.map((para) => {
          // Construct raw text for speech reading
          const plainText = para.textParts
            .map((part) => {
              if (part.gapId) {
                const gap = config.gaps[part.gapId];
                return answers[part.gapId] || gap.correctWord;
              }
              return part.text;
            })
            .join('');

          const isPlaying = playingParagraphId === para.id;

          return (
            <div
              key={para.id}
              className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-7 shadow-[0_4px_0_0_#0f172a] transition-all"
            >
              {/* Paragraph Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center font-mono">
                    {para.paragraphNumber}
                  </span>
                  <h2 className="font-black text-base sm:text-lg text-slate-900">
                    {para.title}
                  </h2>
                </div>

                <button
                  onClick={() => speakParagraph(para.id, plainText)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                    isPlaying
                      ? 'bg-rose-400 text-slate-950 animate-pulse'
                      : 'bg-cyan-100 text-cyan-900 hover:bg-cyan-200'
                  }`}
                  title="Listen to paragraph narration"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isPlaying ? 'Listening...' : 'Listen'}</span>
                </button>
              </div>

              {/* Text Flow with Embedded Gaps */}
              <div className="text-sm sm:text-base leading-loose font-medium text-slate-800">
                {para.textParts.map((part, pIdx) => {
                  if (!part.gapId) {
                    return <span key={pIdx}>{part.text}</span>;
                  }

                  const gap = config.gaps[part.gapId];
                  const userVal = answers[part.gapId] || '';
                  const isCorrect = isChecked && userVal.toLowerCase().trim() === gap.correctWord.toLowerCase();
                  const isWrong = isChecked && !isCorrect;

                  return (
                    <span key={part.gapId} className="inline-block mx-1 my-1 align-middle">
                      <span className="relative inline-flex items-center">
                        <input
                          type="text"
                          value={userVal}
                          onChange={(e) => {
                            setAnswers((prev) => ({
                              ...prev,
                              [gap.id]: e.target.value
                            }));
                          }}
                          placeholder={`(${gap.gapNumber}) [${gap.baseWord}]`}
                          className={`w-40 sm:w-44 px-3 py-1 text-xs sm:text-sm font-black rounded-lg border-2 text-center transition-all ${
                            isCorrect
                              ? 'border-emerald-600 bg-emerald-100 text-emerald-950'
                              : isWrong
                              ? 'border-rose-500 bg-rose-100 text-rose-950 ring-1 ring-rose-400'
                              : 'border-slate-900 bg-amber-50 focus:bg-white focus:ring-2 focus:ring-cyan-400'
                          }`}
                        />
                        {isCorrect && (
                          <Check className="absolute -right-4 top-1.5 w-4 h-4 text-emerald-600" />
                        )}
                        {isWrong && (
                          <X className="absolute -right-4 top-1.5 w-4 h-4 text-rose-600" />
                        )}
                      </span>

                      {/* Dropdown Options Fallback */}
                      {isWrong && (
                        <div className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300 mt-1">
                          Correct: {gap.correctWord} ({gap.suffixUsed})
                        </div>
                      )}
                    </span>
                  );
                })}
              </div>

              {/* Did You Know & Spelling Tip Cards */}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs">
                <div className="bg-amber-50/80 p-3 rounded-2xl border border-amber-200 text-amber-950">
                  <div className="font-black flex items-center gap-1.5 mb-1 text-amber-900">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Did You Know?</span>
                  </div>
                  <p className="text-slate-700">{para.didYouKnow}</p>
                </div>

                <div className="bg-cyan-50/80 p-3 rounded-2xl border border-cyan-200 text-cyan-950">
                  <div className="font-black flex items-center gap-1.5 mb-1 text-cyan-900">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" />
                    <span>Spelling & Derivation Rule</span>
                  </div>
                  <p className="text-slate-700">{para.spellingTip}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reading Comprehension Questions (3 points) */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-7 shadow-[0_4px_0_0_#0f172a] space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5 text-indigo-700" />
          <h2 className="text-lg font-black text-slate-900">
            Reading Comprehension & Critical Analysis (3 pts)
          </h2>
        </div>
        <p className="text-xs text-slate-600">
          Verify your reading comprehension of the Treasure Hunters article before proceeding to the creative portfolio.
        </p>

        <div className="space-y-4 mt-4">
          {config.comprehensionQuestions.map((q, idx) => {
            const selectedOpt = quizAnswers[q.id];
            const isCorrect = isQuizChecked && selectedOpt === q.correctAnswerIndex;
            const isWrong = isQuizChecked && selectedOpt !== undefined && !isCorrect;

            return (
              <div
                key={q.id}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50/40'
                    : isWrong
                    ? 'border-rose-400 bg-rose-50/30'
                    : 'border-slate-800 bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black uppercase text-indigo-900 bg-indigo-100 px-2 py-0.5 rounded font-mono">
                    Question {idx + 1}
                  </span>
                  {isCorrect && (
                    <span className="text-xs font-black text-emerald-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> 1 pt
                    </span>
                  )}
                </div>

                <p className="font-extrabold text-sm text-slate-900 mb-3">
                  {q.question}
                </p>

                <div className="space-y-2">
                  {q.options.map((optText, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    const isRightOption = isQuizChecked && optIdx === q.correctAnswerIndex;
                    const isWrongSelection = isQuizChecked && isSelected && optIdx !== q.correctAnswerIndex;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => {
                          setQuizAnswers((prev) => ({
                            ...prev,
                            [q.id]: optIdx
                          }));
                        }}
                        className={`w-full text-left p-3 rounded-xl border-2 font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                          isRightOption
                            ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-black'
                            : isWrongSelection
                            ? 'border-rose-500 bg-rose-100 text-rose-950'
                            : isSelected
                            ? 'border-slate-900 bg-cyan-200 text-slate-950'
                            : 'border-slate-300 hover:border-slate-500 bg-white text-slate-800'
                        }`}
                      >
                        <span>{optText}</span>
                      </button>
                    );
                  })}
                </div>

                {isQuizChecked && (
                  <div className="mt-3 pt-2 border-t border-slate-200 text-xs">
                    <p className="text-slate-700 font-semibold">{q.explanation}</p>
                    {showMkHints && (
                      <p className="text-amber-800 font-bold italic mt-0.5">💡 {q.mkHint}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons Bar */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold shadow-[0_2px_0_0_#0f172a]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Exercise</span>
        </button>

        <button
          onClick={handleCheckAll}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-slate-900 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all"
        >
          <CheckCircle2 className="w-4 h-4 text-slate-950" />
          <span>Check All Gaps & Quiz (15 pts)</span>
        </button>
      </div>

      {/* Bottom Nav to Tab 4 */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_5px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xs font-black uppercase text-slate-500 tracking-wider">
            Tab Progress
          </div>
          <div className="text-lg font-black text-slate-900">
            Treasure Hunters Score: {totalScore} / {maxScore} points
          </div>
          <div className="text-xs text-slate-600">
            Proceed to the Creative Studio to apply your skills to hobbies and multi-derivation quizzes.
          </div>
        </div>

        <button
          onClick={onNextTab}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border-2 border-slate-900 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
        >
          <span>Continue to Creative Studio</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
