import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, Volume2, ArrowRight, ArrowLeft, Award, HelpCircle, AlertCircle, BookCheck } from 'lucide-react';
import { CurriculumUnit, Lesson4QuizQuestion } from '../types';

interface Lesson4QuizTabProps {
  currentUnit: CurriculumUnit;
  savedAnswers?: Record<string, number>;
  onSaveAnswers?: (answers: Record<string, number>, score: number, total: number, completed: boolean) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab?: () => void;
}

export const Lesson4QuizTab: React.FC<Lesson4QuizTabProps> = ({
  currentUnit,
  savedAnswers,
  onSaveAnswers,
  onScoreUpdate,
  onNextTab,
}) => {
  const questions: Lesson4QuizQuestion[] = currentUnit.lesson4Quiz || [];
  const totalQuestions = questions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(savedAnswers || {});
  const [filterCategory, setFilterCategory] = useState<string>('All');

  // Categories present in quiz
  const categories = ['All', 'Collocations', 'Phrases & Expressions', 'Idioms'];

  const filteredQuestions = questions.filter((q) => {
    if (filterCategory === 'All') return true;
    return q.category === filterCategory;
  });

  const currentQuestion = filteredQuestions[currentIndex] || filteredQuestions[0];

  // Sync initial score if saved answers exist
  useEffect(() => {
    if (savedAnswers && Object.keys(savedAnswers).length > 0) {
      const score = questions.reduce((acc, q) => {
        return savedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
      }, 0);
      const isAllDone = Object.keys(savedAnswers).length === totalQuestions;
      onScoreUpdate(score, totalQuestions, isAllDone);
    }
  }, []);

  // Calculate score across all questions
  const correctCount = questions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const answeredCount = Object.keys(selectedAnswers).length;
  const isFinished = answeredCount === totalQuestions;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (selectedAnswers[questionId] !== undefined) return; // Prevent changing after answered

    const updated = { ...selectedAnswers, [questionId]: optionIndex };
    setSelectedAnswers(updated);

    const newScore = questions.reduce((acc, q) => {
      return updated[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);

    const isAllDone = Object.keys(updated).length === totalQuestions;
    onSaveAnswers?.(updated, newScore, totalQuestions, isAllDone);
    onScoreUpdate(newScore, totalQuestions, isAllDone);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    onSaveAnswers?.({}, 0, totalQuestions, false);
    onScoreUpdate(0, totalQuestions, false);
  };

  const playQuestionAudio = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  if (questions.length === 0) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <p className="text-slate-600">No quiz questions configured for this unit.</p>
      </div>
    );
  }

  const isCurrentAnswered = currentQuestion && selectedAnswers[currentQuestion.id] !== undefined;
  const currentSelectedOption = currentQuestion ? selectedAnswers[currentQuestion.id] : undefined;
  const isCurrentCorrect = currentQuestion && currentSelectedOption === currentQuestion.correctIndex;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Quiz Intro & Progress Header */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-sky-800">
                Exercise 3 • Mastery Quiz
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {answeredCount} of {totalQuestions} Answered
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Collocations, Phrases & Idioms Quiz
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Test your understanding of relationships vocabulary in context.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-sky-50 px-4 py-2 rounded-xl border border-sky-200 text-center">
              <p className="text-xs uppercase font-bold text-sky-700 tracking-wider">Score</p>
              <p className="text-lg font-extrabold text-sky-900">
                {correctCount} / {totalQuestions}
              </p>
            </div>

            <button
              onClick={handleReset}
              id="reset-quiz-btn"
              title="Reset Quiz"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilterCategory(cat);
                  setCurrentIndex(0);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  filterCategory === cat
                    ? 'bg-sky-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Showing question {currentIndex + 1} of {filteredQuestions.length}
          </div>
        </div>
      </div>

      {/* Question Stepper Indicator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-xs">
        <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
          {filteredQuestions.map((q, idx) => {
            const isAnswered = selectedAnswers[q.id] !== undefined;
            const isCorrect = isAnswered && selectedAnswers[q.id] === q.correctIndex;
            const isCurrent = idx === currentIndex;

            return (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
                  isCurrent
                    ? 'ring-2 ring-sky-500 ring-offset-2 scale-105'
                    : 'hover:opacity-80'
                } ${
                  isAnswered
                    ? isCorrect
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-500 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Active Question Card */}
      {currentQuestion && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Question Category & Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-sky-50 text-sky-700 border border-sky-200">
                {currentQuestion.category}
              </span>
              <span className="text-xs font-medium text-slate-400">
                Question {currentIndex + 1} of {filteredQuestions.length}
              </span>
            </div>

            <button
              onClick={() => playQuestionAudio(currentQuestion.question)}
              id="listen-question-btn"
              title="Listen to question"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-sky-600 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              <span>Listen</span>
            </button>
          </div>

          {/* Question Text */}
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
            {currentQuestion.question}
          </h3>

          {/* 4 Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {currentQuestion.options.map((option, optIdx) => {
              const letter = String.fromCharCode(65 + optIdx); // A, B, C, D
              const isSelected = currentSelectedOption === optIdx;
              const isCorrectAnswer = optIdx === currentQuestion.correctIndex;

              let btnStyle = 'bg-slate-50 border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 text-slate-800';

              if (isCurrentAnswered) {
                if (isCorrectAnswer) {
                  btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 ring-2 ring-emerald-300 shadow-2xs';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-200 shadow-2xs';
                } else {
                  btnStyle = 'bg-slate-50 border-slate-200 opacity-50 text-slate-500';
                }
              }

              return (
                <button
                  key={`opt-${optIdx}`}
                  id={`q-${currentQuestion.id}-opt-${optIdx}`}
                  onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                  disabled={isCurrentAnswered}
                  className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${btnStyle} ${
                    !isCurrentAnswered ? 'cursor-pointer active:scale-98' : 'cursor-default'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                      isCurrentAnswered && isCorrectAnswer
                        ? 'bg-emerald-600 text-white'
                        : isCurrentAnswered && isSelected
                        ? 'bg-rose-500 text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base font-medium flex-1">
                    {option}
                  </span>
                  {isCurrentAnswered && isCorrectAnswer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {isCurrentAnswered && isSelected && !isCorrectAnswer && (
                    <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box (Revealed after answering) */}
          {isCurrentAnswered && (
            <div
              className={`p-4 sm:p-5 rounded-2xl border transition-all animate-in fade-in duration-200 ${
                isCurrentCorrect
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/80 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-3">
                {isCurrentCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-bold text-sm">
                    {isCurrentCorrect ? 'Correct!' : 'Incorrect'}
                  </p>
                  <p className="text-sm mt-1 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                  {currentQuestion.mkTranslation && (
                    <p className="text-xs font-semibold mt-1 text-slate-600">
                      МК превод / клуч: <span className="underline">{currentQuestion.mkTranslation}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls between questions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                currentIndex === 0
                  ? 'opacity-40 cursor-not-allowed border-slate-200 text-slate-400'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentIndex < filteredQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => Math.min(filteredQuestions.length - 1, prev + 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-sky-600 text-white hover:bg-sky-700 transition-colors shadow-xs cursor-pointer"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <span className="text-xs font-medium text-slate-500">
                {isFinished ? 'All questions answered!' : 'Last question in this view'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Completion Banner */}
      {isFinished && (
        <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-sky-50 rounded-2xl border border-emerald-200 p-6 sm:p-8 shadow-sm text-center">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xs">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            Quiz Completed!
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
            You scored <strong className="text-emerald-700">{correctCount}</strong> out of{' '}
            <strong>{totalQuestions}</strong> ({Math.round((correctCount / totalQuestions) * 100)}%).
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleReset}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Retake Quiz
            </button>
            {onNextTab && (
              <button
                onClick={onNextTab}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <BookCheck className="w-4 h-4" />
                <span>Summary & Reflection</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
