import React, { useState, useEffect } from 'react';
import { CheckCircle2, RotateCcw, Award, Lightbulb, Eye, EyeOff } from 'lucide-react';
import { ReadingParagraph } from '../types';

interface ReadingGapFillTabProps {
  readingData: {
    heading: string;
    subheading: string;
    options: string[];
    paragraphs: ReadingParagraph[];
  };
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
}

export const ReadingGapFillTab: React.FC<ReadingGapFillTabProps> = ({
  readingData,
  onScoreUpdate
}) => {
  // Map of gapKey -> selected word
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [isChecked, setIsChecked] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [scoreInfo, setScoreInfo] = useState<{ score: number; total: number } | null>(null);

  // Total gaps count
  const allGaps = readingData.paragraphs.flatMap((p) => {
    const gaps = [{ key: p.gapKey, target: p.targetAnswer }];
    if (p.secondGapKey && p.secondTargetAnswer) {
      gaps.push({ key: p.secondGapKey, target: p.secondTargetAnswer });
    }
    return gaps;
  });

  const totalGapsCount = allGaps.length;

  useEffect(() => {
    setSelections({});
    setIsChecked(false);
    setShowAnswers(false);
    setScoreInfo(null);
    onScoreUpdate(0, totalGapsCount, false);
  }, [readingData]);

  const handleSelectChange = (gapKey: string, value: string) => {
    setSelections((prev) => ({
      ...prev,
      [gapKey]: value,
    }));
    if (isChecked) {
      setIsChecked(false);
      setScoreInfo(null);
    }
  };

  const checkAnswers = () => {
    let score = 0;
    allGaps.forEach((gap) => {
      const userVal = (selections[gap.key] || '').toLowerCase().trim();
      if (userVal === gap.target.toLowerCase().trim()) {
        score++;
      }
    });

    setScoreInfo({ score, total: totalGapsCount });
    setIsChecked(true);
    onScoreUpdate(score, totalGapsCount, true);
  };

  const handleReset = () => {
    setSelections({});
    setIsChecked(false);
    setShowAnswers(false);
    setScoreInfo(null);
    onScoreUpdate(0, totalGapsCount, false);
  };

  // Set of words currently selected in any gap
  const usedWords = new Set(Object.values(selections).filter(Boolean));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Exercise Header */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              {readingData.heading}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {readingData.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <button
              id="check-gaps-btn"
              onClick={checkAnswers}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify Answers</span>
            </button>
            <button
              onClick={() => setShowAnswers((prev) => !prev)}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
              title="Toggle answers"
            >
              {showAnswers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showAnswers ? 'Hide Key' : 'Reveal Key'}</span>
            </button>
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Score notification */}
        {scoreInfo && (
          <div
            className={`mt-4 p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              scoreInfo.score === scoreInfo.total
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-indigo-50 border-indigo-200 text-indigo-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-indigo-600" />
              <div>
                <span className="font-bold text-base">
                  Score: {scoreInfo.score} / {scoreInfo.total}
                </span>
                <span className="text-xs ml-2 opacity-80">
                  ({Math.round((scoreInfo.score / scoreInfo.total) * 100)}% accuracy)
                </span>
              </div>
            </div>
            <p className="text-xs font-semibold">
              {scoreInfo.score === scoreInfo.total
                ? 'Perfect score! You comprehend the personality nuances exceptionally well.'
                : 'Good attempt! Re-read the personality descriptions for clues on remaining gaps.'}
            </p>
          </div>
        )}
      </div>

      {/* Word Options Reference Bank */}
      <div className="bg-slate-100/90 border border-slate-200 rounded-2xl p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-2.5">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Available Lexical Bank ({readingData.options.length} terms)
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {readingData.options.map((option) => {
            const isUsed = usedWords.has(option);
            return (
              <span
                key={option}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  isUsed
                    ? 'bg-slate-200 text-slate-400 line-through'
                    : 'bg-white text-indigo-700 border border-slate-200 shadow-2xs'
                }`}
              >
                {option}
              </span>
            );
          })}
        </div>
      </div>

      {/* Reading Text Gaps Grid */}
      <div className="space-y-3">
        {readingData.paragraphs.map((para) => {
          // Gap 1 validation
          const userVal1 = selections[para.gapKey] || '';
          const isCorrect1 = userVal1.toLowerCase() === para.targetAnswer.toLowerCase();
          let style1 = 'border-slate-300 bg-white text-slate-800';
          if (isChecked) {
            style1 = isCorrect1
              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold ring-1 ring-emerald-400'
              : 'border-rose-500 bg-rose-50 text-rose-900 font-bold ring-1 ring-rose-400';
          }

          // Gap 2 validation (if exists)
          const userVal2 = para.secondGapKey ? selections[para.secondGapKey] || '' : '';
          const isCorrect2 =
            para.secondTargetAnswer &&
            userVal2.toLowerCase() === para.secondTargetAnswer.toLowerCase();
          let style2 = 'border-slate-300 bg-white text-slate-800';
          if (isChecked && para.secondGapKey) {
            style2 = isCorrect2
              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold ring-1 ring-emerald-400'
              : 'border-rose-500 bg-rose-50 text-rose-900 font-bold ring-1 ring-rose-400';
          }

          return (
            <div
              key={para.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-colors"
            >
              <div className="flex items-baseline flex-wrap gap-y-3 text-slate-800 text-sm sm:text-base leading-relaxed">
                {/* Color badge */}
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-extrabold uppercase tracking-wide mr-2 shadow-2xs ${para.badgeBg}`}
                >
                  {para.badgeText}
                </span>

                {/* Text Before Gap 1 */}
                <span>{para.textBefore}&nbsp;</span>

                {/* Gap 1 Selector */}
                <span className="inline-flex items-center mx-1">
                  <select
                    id={`gap-select-${para.gapKey}`}
                    value={userVal1}
                    onChange={(e) => handleSelectChange(para.gapKey, e.target.value)}
                    className={`text-sm font-semibold rounded-lg px-2.5 py-1.5 border shadow-2xs focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-all ${style1}`}
                  >
                    <option value="">-- select --</option>
                    {readingData.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {showAnswers && (
                    <span className="text-xs font-bold text-indigo-600 ml-1 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100">
                      [{para.targetAnswer}]
                    </span>
                  )}
                </span>

                {/* Text Between Gaps (if any) */}
                {para.textMid && <span>&nbsp;{para.textMid}&nbsp;</span>}

                {/* Gap 2 Selector (if any) */}
                {para.secondGapKey && para.secondTargetAnswer && (
                  <span className="inline-flex items-center mx-1">
                    <select
                      id={`gap-select-${para.secondGapKey}`}
                      value={userVal2}
                      onChange={(e) => handleSelectChange(para.secondGapKey!, e.target.value)}
                      className={`text-sm font-semibold rounded-lg px-2.5 py-1.5 border shadow-2xs focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-all ${style2}`}
                    >
                      <option value="">-- select --</option>
                      {readingData.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {showAnswers && (
                      <span className="text-xs font-bold text-indigo-600 ml-1 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100">
                        [{para.secondTargetAnswer}]
                      </span>
                    )}
                  </span>
                )}

                {/* Text After */}
                {para.textAfter && <span>&nbsp;{para.textAfter}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
