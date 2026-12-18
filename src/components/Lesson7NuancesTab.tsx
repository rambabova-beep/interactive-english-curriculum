import React, { useState } from 'react';
import { CheckSquare, Sparkles, CheckCircle2, RotateCcw, Volume2, HelpCircle, ArrowRight, AlertCircle, Award } from 'lucide-react';
import { Lesson7NuancesConfig } from '../types';

interface Lesson7NuancesTabProps {
  config: Lesson7NuancesConfig;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson7NuancesTab: React.FC<Lesson7NuancesTabProps> = ({
  config,
  onComplete,
  onNextTab,
}) => {
  // Part 1 Dilemmas State
  const [dilemmaAnswers, setDilemmaAnswers] = useState<Record<string, string>>({});
  const [isDilemmasChecked, setIsDilemmasChecked] = useState(false);

  // Part 2 Context Sentences State
  const [sentenceAnswers, setSentenceAnswers] = useState<Record<string, string>>({});
  const [isSentencesChecked, setIsSentencesChecked] = useState(false);

  // Audio helper
  const speakWord = (word: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-GB';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const calculateDilemmasScore = () => {
    let correct = 0;
    config.dilemmas.forEach((d) => {
      if (dilemmaAnswers[d.id] === d.correctAnswer) {
        correct++;
      }
    });
    return correct; // 4 pts
  };

  const calculateSentencesScore = () => {
    let correct = 0;
    config.contextSentences.forEach((s) => {
      if (sentenceAnswers[s.id] === s.targetWord) {
        correct++;
      }
    });
    return correct; // 6 pts
  };

  const totalScore = calculateDilemmasScore() + calculateSentencesScore();
  const maxScore = 10;
  const allDilemmasAnswered = Object.keys(dilemmaAnswers).length === config.dilemmas.length;
  const allSentencesAnswered = Object.keys(sentenceAnswers).length === config.contextSentences.length;

  const handleCheckAll = () => {
    setIsDilemmasChecked(true);
    setIsSentencesChecked(true);
    onComplete(totalScore, maxScore);
  };

  const handleReset = () => {
    setDilemmaAnswers({});
    setSentenceAnswers({});
    setIsDilemmasChecked(false);
    setIsSentencesChecked(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 rounded-[28px] p-6 sm:p-8 text-white shadow-[0_8px_0_0_#3b0764] border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/25 backdrop-blur-xs text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-amber-300" />
            Gateway to the World B1+ • pp. 6, 9 • Language Nuances
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white mb-2">
            {config.title}
          </h2>
          <p className="text-purple-100 text-sm sm:text-base font-medium max-w-3xl leading-relaxed">
            {config.instructions}
          </p>
        </div>
      </div>

      {/* PART 1: The Language Dilemmas */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100 mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
              Part 1 (4 Points)
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-2">
              The Language Nuance Dilemmas
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              Explore critical differences: 'sensible' vs 'sensitive' and 'confident' vs 'overconfident'.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-500">Dilemmas Score</span>
            <div className="text-2xl font-black text-purple-600">
              {isDilemmasChecked ? `${calculateDilemmasScore()}/4 pts` : '--/4 pts'}
            </div>
          </div>
        </div>

        {/* Dilemma Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {config.dilemmas.map((d, index) => {
            const currentSelected = dilemmaAnswers[d.id];
            const isCorrect = isDilemmasChecked && currentSelected === d.correctAnswer;
            const isWrong = isDilemmasChecked && currentSelected && currentSelected !== d.correctAnswer;

            return (
              <div
                key={d.id}
                className={`p-5 rounded-2xl border-2 transition-all ${
                  isCorrect
                    ? 'bg-emerald-50/70 border-emerald-500'
                    : isWrong
                    ? 'bg-rose-50/70 border-rose-500'
                    : 'bg-slate-50 border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-black uppercase tracking-wider text-indigo-700">
                    Dilemma {index + 1}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                    {d.wordA} vs. {d.wordB}
                  </span>
                </div>

                <h4 className="text-sm font-black text-slate-900 mb-2">{d.question}</h4>
                <p className="text-xs sm:text-sm text-slate-700 mb-4 bg-white p-3 rounded-xl border border-slate-200 leading-relaxed font-medium">
                  {d.scenario}
                </p>

                {/* Option Choices */}
                <div className="flex items-center gap-2 mb-3">
                  {[d.wordA, d.wordB].map((option) => {
                    const isChosen = currentSelected === option;
                    return (
                      <button
                        key={option}
                        onClick={() => {
                          setDilemmaAnswers((prev) => ({ ...prev, [d.id]: option }));
                          setIsDilemmasChecked(false);
                        }}
                        className={`flex-1 py-2 px-3 rounded-xl font-black text-xs sm:text-sm border-2 transition-all ${
                          isChosen
                            ? 'bg-indigo-600 text-white border-indigo-950 shadow-[0_3px_0_0_#1e1b4b] -translate-y-0.5'
                            : 'bg-white text-slate-800 border-slate-300 hover:border-slate-800'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation / Macedonian nuance */}
                {isDilemmasChecked && (
                  <div className="mt-2 text-xs p-2.5 rounded-xl bg-white/80 border border-slate-200 space-y-1">
                    <p className="text-slate-800 font-semibold">{d.explanation}</p>
                    <p className="text-amber-700 font-bold text-[11px]">MK: {d.mkContrast}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* PART 2: Contextual Sentence Completion */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100 mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
              Part 2 (6 Points)
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-2">
              Contextual Sentences: Classmates & Characters
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              Choose the correct compound adjective or personality trait to complete each authentic B1+ sentence.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-500">Sentences Score</span>
            <div className="text-2xl font-black text-teal-600">
              {isSentencesChecked ? `${calculateSentencesScore()}/6 pts` : '--/6 pts'}
            </div>
          </div>
        </div>

        {/* Sentences List */}
        <div className="space-y-4">
          {config.contextSentences.map((item, index) => {
            const currentAnswer = sentenceAnswers[item.id];
            const isCorrect = isSentencesChecked && currentAnswer === item.targetWord;
            const isWrong = isSentencesChecked && currentAnswer && currentAnswer !== item.targetWord;

            return (
              <div
                key={item.id}
                className={`p-4 sm:p-5 rounded-2xl border-2 transition-all ${
                  isCorrect
                    ? 'bg-emerald-50/70 border-emerald-500'
                    : isWrong
                    ? 'bg-rose-50/70 border-rose-500'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                      {item.sentenceBefore}{' '}
                      <span className="inline-block px-3 py-0.5 rounded-lg border-2 font-black text-indigo-700 bg-indigo-50 border-indigo-300">
                        {currentAnswer || '_______________'}
                      </span>{' '}
                      {item.sentenceAfter}
                    </p>

                    {/* Options Pills */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.options.map((opt) => {
                        const isSelected = currentAnswer === opt;
                        return (
                          <button
                            key={opt}
                            onClick={() => {
                              setSentenceAnswers((prev) => ({ ...prev, [item.id]: opt }));
                              setIsSentencesChecked(false);
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all ${
                              isSelected
                                ? 'bg-indigo-600 text-white border-indigo-950 shadow-[0_3px_0_0_#1e1b4b] -translate-y-0.5'
                                : 'bg-white text-slate-800 border-slate-300 hover:border-slate-800'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => speakWord(item.targetWord)}
                        className="p-1.5 hover:bg-slate-200 rounded-full"
                        title="Pronounce target word"
                      >
                        <Volume2 className="w-4 h-4 text-slate-500" />
                      </button>
                    </div>

                    {/* Explanation */}
                    {isSentencesChecked && (
                      <div className="mt-3 text-xs p-2.5 rounded-xl bg-white border border-slate-200 space-y-1">
                        <p className="text-slate-700 font-semibold">{item.explanation}</p>
                        <p className="text-amber-700 font-bold">Насока: {item.mkHint}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Controls & Navigation */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 p-5 shadow-[0_5px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl border-2 border-slate-300 text-slate-700 font-bold hover:bg-slate-100 flex items-center gap-2 text-sm transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            onClick={handleCheckAll}
            disabled={!allDilemmasAnswered || !allSentencesAnswered}
            className={`px-6 py-2.5 rounded-xl font-black text-sm border-2 flex items-center gap-2 transition-all ${
              allDilemmasAnswered && allSentencesAnswered
                ? 'bg-purple-500 hover:bg-purple-400 text-white border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer'
                : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            Check Answers & Score ({totalScore}/{maxScore} pts)
          </button>
        </div>

        <button
          onClick={onNextTab}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-black text-sm bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-indigo-950 shadow-[0_4px_0_0_#1e1b4b] flex items-center justify-center gap-2 transition-all"
        >
          Continue to Personality Portrait & Photo
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
