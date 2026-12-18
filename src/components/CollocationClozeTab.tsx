import React, { useState } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, Volume2, ArrowRight, HelpCircle } from 'lucide-react';
import { CurriculumUnit, CollocationClozeSentence } from '../types';

interface CollocationClozeTabProps {
  currentUnit: CurriculumUnit;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab?: () => void;
}

// Available token options in the bank
const VOCAB_BANK = [
  'childhood friend',
  'misunderstanding',
  'respect',
  'trust',
  'acquaintance',
  'distance',
  'separation',
  'soulmate',
  'betrayal',
  'loyalty',
];

export const CollocationClozeTab: React.FC<CollocationClozeTabProps> = ({
  currentUnit,
  onScoreUpdate,
  onNextTab,
}) => {
  const sentences: CollocationClozeSentence[] = currentUnit.collocationSentences || [];
  
  // Total gaps: 7
  // S1: g1 (childhood friend)
  // S2: g2 (misunderstanding)
  // S3: g3a (respect|trust), g3b (trust|respect)
  // S4: g4 (acquaintance)
  // S5: g5a (distance), g5b (separation)
  const totalGaps = 7;

  // Selected answers: gapId -> token
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);

  // Check which words from bank are already used
  const usedWords = Object.values(answers);

  const handleSelectWord = (word: string) => {
    if (selectedWord === word) {
      setSelectedWord(null);
    } else {
      setSelectedWord(word);
    }
  };

  const handleFillGap = (gapId: string) => {
    if (selectedWord) {
      const updated = { ...answers, [gapId]: selectedWord };
      setAnswers(updated);
      setSelectedWord(null);
      checkScore(updated);
    } else if (answers[gapId]) {
      // Remove word on click if no new word selected
      const updated = { ...answers };
      delete updated[gapId];
      setAnswers(updated);
      checkScore(updated);
    }
  };

  const handleClearGap = (gapId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = { ...answers };
    delete updated[gapId];
    setAnswers(updated);
    checkScore(updated);
  };

  const isGapCorrect = (gapId: string, currentAnswers: Record<string, string>): boolean => {
    const val = currentAnswers[gapId];
    if (!val) return false;

    if (gapId === 'g1') return val === 'childhood friend';
    if (gapId === 'g2') return val === 'misunderstanding';
    if (gapId === 'g3a') {
      const other = currentAnswers['g3b'];
      return (val === 'respect' || val === 'trust') && val !== other;
    }
    if (gapId === 'g3b') {
      const other = currentAnswers['g3a'];
      return (val === 'respect' || val === 'trust') && val !== other;
    }
    if (gapId === 'g4') return val === 'acquaintance';
    if (gapId === 'g5a') return val === 'distance';
    if (gapId === 'g5b') return val === 'separation';

    return false;
  };

  const calculateScore = (currentAnswers: Record<string, string>): number => {
    let count = 0;
    const gapIds = ['g1', 'g2', 'g3a', 'g3b', 'g4', 'g5a', 'g5b'];
    gapIds.forEach((gid) => {
      if (isGapCorrect(gid, currentAnswers)) {
        count += 1;
      }
    });
    return count;
  };

  const checkScore = (currentAnswers: Record<string, string>) => {
    const score = calculateScore(currentAnswers);
    const filledCount = Object.keys(currentAnswers).length;
    onScoreUpdate(score, totalGaps, filledCount >= totalGaps);
  };

  const handleCheckAnswers = () => {
    setHasChecked(true);
    const score = calculateScore(answers);
    const filledCount = Object.keys(answers).length;
    onScoreUpdate(score, totalGaps, filledCount >= totalGaps);
  };

  const handleReset = () => {
    setAnswers({});
    setSelectedWord(null);
    setHasChecked(false);
    onScoreUpdate(0, totalGaps, false);
  };

  const speakSentence = (fullText: string, id: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeakingId(id);
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.lang = 'en-GB';
      utterance.onend = () => setIsSpeakingId(null);
      utterance.onerror = () => setIsSpeakingId(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  const currentScore = calculateScore(answers);
  const isComplete = Object.keys(answers).length >= totalGaps;
  const isPerfect = currentScore === totalGaps;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Card */}
      <div className="bg-white/95 rounded-[24px] p-5 sm:p-6 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-emerald-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-[0_2px_0_0_#0f172a]">
                Task 2 • Collocation Cloze
              </span>
              <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full">
                5 Context Sentences
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
              Collocation & Cloze Sentence Builder
            </h2>
            <p className="text-sm font-semibold text-slate-600 mt-1">
              Select or tap words from the bank to complete each authentic friendship collocation.
            </p>
          </div>

          {/* Live Score Counter */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-emerald-50 border-2 border-slate-900 rounded-[18px] px-4 py-2.5 text-center shadow-[0_3px_0_0_#0f172a]">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                Score
              </span>
              <span className="text-xl font-black text-emerald-700 font-display">
                {currentScore} / {totalGaps}
              </span>
            </div>

            <button
              onClick={handleReset}
              title="Reset all gap fills"
              className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-900 rounded-[16px] shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Vocabulary Bank */}
      <div className="bg-white/95 rounded-[24px] p-5 sm:p-6 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a]">
        <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Vocabulary Bank
            </span>
            {selectedWord && (
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full animate-pulse border border-blue-200">
                Active: &quot;{selectedWord}&quot; (click a blank to fill)
              </span>
            )}
          </div>
          <span className="text-[11px] font-bold text-slate-500">
            Tap a word, then tap a gap slot
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {VOCAB_BANK.map((word) => {
            const isSelected = selectedWord === word;
            const isUsed = usedWords.includes(word);
            return (
              <button
                key={word}
                onClick={() => handleSelectWord(word)}
                className={`px-3.5 py-2 rounded-[16px] font-black text-sm border-2 transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-blue-600 text-white border-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-1 ring-2 ring-blue-300'
                    : isUsed
                    ? 'bg-slate-100 text-slate-400 border-slate-300 opacity-60 hover:opacity-90'
                    : 'bg-amber-200 hover:bg-amber-300 text-slate-950 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sentence Cards List */}
      <div className="space-y-4">
        {sentences.map((sent) => {
          const isSpeaking = isSpeakingId === sent.id;
          return (
            <div
              key={sent.id}
              className="bg-white rounded-[22px] p-5 sm:p-6 border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] transition-all hover:border-blue-700"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="bg-sky-100 text-sky-900 border border-sky-300 text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Sentence #{sent.sentenceNumber}
                </span>

                <button
                  type="button"
                  onClick={() => speakSentence(sent.fullText, sent.id)}
                  title="Listen to authentic pronunciation"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                    isSpeaking
                      ? 'bg-blue-600 text-white shadow-inner scale-95'
                      : 'bg-white hover:bg-sky-50 text-slate-800 shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isSpeaking ? 'Playing...' : 'Audio'}</span>
                </button>
              </div>

              {/* Interactive Sentence Text with Blank Targets */}
              <div className="text-base sm:text-lg font-bold text-slate-900 leading-loose">
                {sent.parts.map((part, idx) => {
                  if (part.type === 'text') {
                    return <span key={idx}>{part.text}</span>;
                  }

                  const gapId = part.gapId!;
                  const filledValue = answers[gapId];
                  const isCorrect = isGapCorrect(gapId, answers);

                  return (
                    <span
                      key={idx}
                      onClick={() => handleFillGap(gapId)}
                      className={`inline-flex items-center gap-1.5 align-middle mx-1.5 px-3 py-1 rounded-[14px] border-2 cursor-pointer transition-all select-none ${
                        filledValue
                          ? hasChecked
                            ? isCorrect
                              ? 'bg-emerald-200 text-emerald-950 border-emerald-800 shadow-[0_2px_0_0_#065f46]'
                              : 'bg-rose-200 text-rose-950 border-rose-800 shadow-[0_2px_0_0_#9f1239]'
                            : 'bg-blue-100 text-blue-950 border-blue-900 shadow-[0_2px_0_0_#1e3a8a]'
                          : selectedWord
                          ? 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-500 border-dashed animate-pulse ring-2 ring-amber-300'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-500 border-dashed border-slate-400'
                      }`}
                    >
                      <span className="font-black text-sm">
                        {filledValue || '[ tap to fill ]'}
                      </span>
                      {filledValue && (
                        <button
                          type="button"
                          onClick={(e) => handleClearGap(gapId, e)}
                          className="w-4 h-4 rounded-full bg-black/10 hover:bg-rose-600 hover:text-white flex items-center justify-center text-[10px] font-black transition-colors"
                          title="Remove word"
                        >
                          ✕
                        </button>
                      )}
                    </span>
                  );
                })}
              </div>

              {/* Explanation Note (after checking or when complete) */}
              {hasChecked && (
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-start gap-2 text-xs font-semibold text-slate-600">
                  <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{sent.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="bg-white/95 rounded-[24px] p-5 sm:p-6 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          {hasChecked && isPerfect ? (
            <div className="flex items-center gap-2 text-emerald-700">
              <Sparkles className="w-5 h-5 text-amber-500 animate-spin" />
              <span className="font-black text-sm">
                Magnificent! All 7 collocation slots solved correctly!
              </span>
            </div>
          ) : hasChecked ? (
            <div className="flex items-center gap-2 text-slate-700">
              <span className="font-bold text-sm">
                Score: {currentScore} / {totalGaps}. Review highlighted items or swap words.
              </span>
            </div>
          ) : (
            <p className="text-xs font-bold text-slate-500">
              {isComplete
                ? 'All blanks filled! Check answers to finalize Task 2.'
                : `Fill the remaining ${totalGaps - Object.keys(answers).length} gaps.`}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleCheckAnswers}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-black text-sm rounded-[18px] border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Check Answers</span>
          </button>

          {onNextTab && (
            <button
              onClick={onNextTab}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-black text-sm rounded-[18px] border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Next: Reflection & Submit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
