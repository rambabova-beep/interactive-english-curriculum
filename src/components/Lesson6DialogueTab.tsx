import React, { useState } from 'react';
import {
  CurriculumUnit,
  Lesson6DialogueConfig,
  Lesson6DialogueTurn,
} from '../types';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Volume2,
  ArrowRight,
  Eye,
  Info,
  MapPin,
  Sparkles,
} from 'lucide-react';

interface Lesson6DialogueTabProps {
  currentUnit: CurriculumUnit;
  savedAnswers?: Record<string, string>;
  savedChecked?: boolean;
  onSaveAnswers?: (
    answers: Record<string, string>,
    hasChecked: boolean,
    score: number,
    total: number,
    completed: boolean
  ) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab: () => void;
}

export const Lesson6DialogueTab: React.FC<Lesson6DialogueTabProps> = ({
  currentUnit,
  savedAnswers = {},
  savedChecked = false,
  onSaveAnswers,
  onScoreUpdate,
  onNextTab,
}) => {
  const config: Lesson6DialogueConfig | undefined = currentUnit.lesson6Dialogue;

  if (!config) {
    return (
      <div className="bg-white rounded-2xl p-8 border-2 border-slate-900/10 text-center">
        <p className="text-slate-600 font-bold">Dialogue exercise data not found.</p>
      </div>
    );
  }

  const [answers, setAnswers] = useState<Record<string, string>>(savedAnswers);
  const [isChecked, setIsChecked] = useState<boolean>(savedChecked);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [activeSpeechTurn, setActiveSpeechTurn] = useState<string | null>(null);

  // Normalize string for checking: trim, collapse spaces, handle apostrophes
  const normalize = (str: string) => {
    return str
      .trim()
      .toLowerCase()
      .replace(/’/g, "'")
      .replace(/\s+/g, ' ');
  };

  // Helper to test if a gap answer matches any acceptable answer
  const isGapCorrect = (gapId: string, acceptable: string[] = []): boolean => {
    const studentAns = normalize(answers[gapId] || '');
    if (!studentAns) return false;

    return acceptable.some((target) => {
      const normTarget = normalize(target);
      return studentAns === normTarget;
    });
  };

  // Calculate score out of 9 gaps:
  // dial-a, dial-b, dial-c, dial-d, dial-e, dial-f, dial-g, dial-h, dial-i
  const gapIds = ['dial-a', 'dial-b', 'dial-c', 'dial-d', 'dial-e', 'dial-f', 'dial-g', 'dial-h', 'dial-i'];
  const totalGaps = gapIds.length;

  // Build target answers lookup
  const gapTargetsMap: Record<string, string[]> = {
    'dial-a': ['have you been living', 'have you lived', "'ve you been living", "have been living", "lived", "been living"],
    'dial-b': ['have been studying', "'ve been studying", 'have studied'],
    'dial-c': ["haven't finished", 'have not finished', "'ve not finished"],
    'dial-d': ['have you been studying', 'have you studied', 'been studying', 'studied'],
    'dial-e': ['have been working', "'ve been working", 'have worked', "'ve worked"],
    'dial-f': ['have you been living', 'have you lived', 'been living', 'lived'],
    'dial-g': ['have made', "'ve made"],
    'dial-h': ['have been living', "'ve been living", 'have lived', "'ve lived"],
    'dial-i': ['have lived', "'ve lived", 'have been living', "'ve been living"],
  };

  const currentScore = React.useMemo(() => {
    let score = 0;
    gapIds.forEach((id) => {
      const targets = gapTargetsMap[id] || [];
      if (isGapCorrect(id, targets)) {
        score++;
      }
    });
    return score;
  }, [answers]);

  const handleInputChange = (gapId: string, val: string) => {
    const updated = {
      ...answers,
      [gapId]: val,
    };
    setAnswers(updated);
    setIsChecked(false);
    if (onSaveAnswers) {
      onSaveAnswers(updated, false, currentScore, totalGaps, false);
    }
  };

  const handleCheckAnswers = () => {
    setIsChecked(true);
    const completed = true;
    onScoreUpdate(currentScore, totalGaps, completed);
    if (onSaveAnswers) {
      onSaveAnswers(answers, true, currentScore, totalGaps, completed);
    }
  };

  const handleRevealSolutions = () => {
    const solved: Record<string, string> = {
      'dial-a': 'have you been living',
      'dial-b': 'have been studying',
      'dial-c': "haven't finished",
      'dial-d': 'have you been studying',
      'dial-e': 'have been working',
      'dial-f': 'have you been living',
      'dial-g': 'have made',
      'dial-h': 'have been living',
      'dial-i': 'have lived',
    };
    setAnswers(solved);
    setIsChecked(true);
    onScoreUpdate(totalGaps, totalGaps, true);
    if (onSaveAnswers) {
      onSaveAnswers(solved, true, totalGaps, totalGaps, true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setIsChecked(false);
    onScoreUpdate(0, totalGaps, false);
    if (onSaveAnswers) {
      onSaveAnswers({}, false, 0, totalGaps, false);
    }
  };

  // Text-To-Speech Synthesis
  const handleSpeakDialogue = (turnId?: string) => {
    if (!('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();

    if (turnId) {
      const turn = config.turns.find((t) => t.id === turnId);
      if (!turn) return;

      const fullTurnText = `${turn.speaker}: ${turn.textBefore} ${answers[turn.gapId || ''] || turn.defaultAnswer || ''} ${turn.textMid || ''} ${answers[turn.secondGapId || ''] || turn.secondDefaultAnswer || ''} ${turn.textAfter || ''}`;
      const utterance = new SpeechSynthesisUtterance(fullTurnText);
      utterance.lang = 'en-GB';
      utterance.rate = 0.95;
      setActiveSpeechTurn(turnId);
      utterance.onend = () => setActiveSpeechTurn(null);
      utterance.onerror = () => setActiveSpeechTurn(null);
      window.speechSynthesis.speak(utterance);
      return;
    }

    // Play all dialogue lines sequentially
    setIsPlayingAudio(true);
    const lines = config.turns.map((t) => {
      const p1 = answers[t.gapId || ''] || t.defaultAnswer || '';
      const p2 = t.secondGapId ? (answers[t.secondGapId] || t.secondDefaultAnswer || '') : '';
      return `${t.speaker} says: ${t.textBefore} ${p1} ${t.textMid || ''} ${p2} ${t.textAfter || ''}`;
    });

    let index = 0;
    const playNext = () => {
      if (index >= lines.length) {
        setIsPlayingAudio(false);
        return;
      }
      const u = new SpeechSynthesisUtterance(lines[index]);
      u.lang = 'en-GB';
      u.rate = 0.95;
      u.onend = () => {
        index++;
        playNext();
      };
      u.onerror = () => {
        setIsPlayingAudio(false);
      };
      window.speechSynthesis.speak(u);
    };

    playNext();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white rounded-[24px] p-6 sm:p-8 shadow-[0_8px_0_0_#1e1b4b] border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-blue-400/20 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase mb-3 border border-blue-200/30">
            <MapPin className="w-3.5 h-3.5 text-blue-200" />
            {config.location}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            {config.title}
          </h2>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed font-medium">
            {config.instructions}
          </p>
        </div>

        {/* Listen Button & Score */}
        <div className="mt-4 sm:mt-0 sm:absolute sm:top-8 sm:right-8 flex flex-row sm:flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => handleSpeakDialogue()}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 rounded-2xl px-4 py-2.5 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer hover:scale-105 active:scale-95"
          >
            <Volume2 className={`w-4 h-4 ${isPlayingAudio ? 'animate-pulse text-amber-300' : ''}`} />
            {isPlayingAudio ? 'Playing Conversation...' : 'Listen to Full Dialogue'}
          </button>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-2 text-center">
            <span className="text-xs uppercase tracking-wider text-blue-200 font-bold block">
              Score
            </span>
            <span className="text-2xl font-black text-white">
              {currentScore} <span className="text-sm font-semibold text-blue-200">/ {totalGaps}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Grammar Reminder Pill */}
      <div className="bg-sky-50 border-2 border-slate-900 rounded-[20px] p-4 shadow-[0_4px_0_0_#0f172a] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-slate-800">
          <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
          <span>
            <strong>Reminder:</strong> Use <em>have/has been + -ing</em> for ongoing temporary activities, and <em>have/has + V3</em> for results, completed counts, or negatives with <em>yet</em>.
          </span>
        </div>
        <span className="text-[11px] font-bold text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200">
          Both full forms & contractions ('ve / haven't) accepted!
        </span>
      </div>

      {/* Dialogue Conversation Turns */}
      <div className="space-y-4">
        {config.turns.map((turn, idx) => {
          const isKate = turn.speaker === 'Kate';
          const isTurnSpeaking = activeSpeechTurn === turn.id;

          const gap1Id = turn.gapId || '';
          const gap1Val = answers[gap1Id] || '';
          const gap1Correct = isChecked && isGapCorrect(gap1Id, gapTargetsMap[gap1Id]);
          const gap1Wrong = isChecked && gap1Val.trim().length > 0 && !gap1Correct;

          const hasGap2 = Boolean(turn.secondGapId);
          const gap2Id = turn.secondGapId || '';
          const gap2Val = answers[gap2Id] || '';
          const gap2Correct = isChecked && isGapCorrect(gap2Id, gapTargetsMap[gap2Id]);
          const gap2Wrong = isChecked && gap2Val.trim().length > 0 && !gap2Correct;

          return (
            <div
              key={turn.id}
              className={`rounded-[24px] p-5 sm:p-6 border-2 border-slate-900 transition-all ${
                isKate
                  ? 'bg-white shadow-[0_6px_0_0_rgba(15,23,42,0.06)] ml-0 mr-4 sm:mr-16'
                  : 'bg-emerald-50/70 shadow-[0_6px_0_0_rgba(5,150,105,0.2)] ml-4 sm:ml-16 mr-0'
              }`}
            >
              {/* Speaker Header with Audio Button */}
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200/80">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-white font-black text-xs shadow-xs ${
                      isKate ? 'bg-blue-600' : 'bg-emerald-600'
                    }`}
                  >
                    {isKate ? 'K' : 'E'}
                  </div>
                  <span className="font-extrabold text-sm sm:text-base text-slate-900">
                    {turn.speaker}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {isKate ? '• British Student (Chester native)' : '• Mexican Exchange Student'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleSpeakDialogue(turn.id)}
                  title="Listen to this line"
                  className="p-1.5 rounded-full hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <Volume2 className={`w-4 h-4 ${isTurnSpeaking ? 'text-blue-600 animate-pulse' : ''}`} />
                </button>
              </div>

              {/* Turn Text with Gap 1 (and Gap 2 if present) */}
              <div className="leading-loose text-base sm:text-lg text-slate-800 font-medium">
                <span>{turn.textBefore} </span>

                {/* Gap 1 Input */}
                <span className="inline-flex items-center gap-1 mx-1.5 align-middle">
                  <span className="text-xs font-black text-slate-600 uppercase">
                    ({turn.letter})
                  </span>
                  <span className="relative inline-block">
                    <input
                      type="text"
                      value={gap1Val}
                      onChange={(e) => handleInputChange(gap1Id, e.target.value)}
                      placeholder={`(${turn.verb})`}
                      className={`w-44 sm:w-56 px-3 py-1 text-sm sm:text-base font-extrabold rounded-xl border-2 transition-all outline-none shadow-[0_2px_0_0_#0f172a] ${
                        gap1Correct
                          ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                          : gap1Wrong
                          ? 'bg-rose-100 border-rose-600 text-rose-950'
                          : 'bg-white border-slate-900 text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-200'
                      }`}
                    />
                    {gap1Correct && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 absolute right-2.5 top-2.5" />
                    )}
                    {gap1Wrong && (
                      <XCircle className="w-4 h-4 text-rose-600 absolute right-2.5 top-2.5" />
                    )}
                  </span>
                </span>

                {turn.textMid && <span>{turn.textMid} </span>}

                {/* Gap 2 Input (if turn has two gaps) */}
                {hasGap2 && (
                  <span className="inline-flex items-center gap-1 mx-1.5 align-middle">
                    <span className="text-xs font-black text-slate-600 uppercase">
                      ({turn.secondLetter})
                    </span>
                    <span className="relative inline-block">
                      <input
                        type="text"
                        value={gap2Val}
                        onChange={(e) => handleInputChange(gap2Id, e.target.value)}
                        placeholder={`(${turn.secondVerb})`}
                        className={`w-44 sm:w-56 px-3 py-1 text-sm sm:text-base font-extrabold rounded-xl border-2 transition-all outline-none shadow-[0_2px_0_0_#0f172a] ${
                          gap2Correct
                            ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                            : gap2Wrong
                            ? 'bg-rose-100 border-rose-600 text-rose-950'
                            : 'bg-white border-slate-900 text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-200'
                        }`}
                      />
                      {gap2Correct && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 absolute right-2.5 top-2.5" />
                      )}
                      {gap2Wrong && (
                        <XCircle className="w-4 h-4 text-rose-600 absolute right-2.5 top-2.5" />
                      )}
                    </span>
                  </span>
                )}

                {turn.textAfter && <span>{turn.textAfter}</span>}
              </div>

              {/* Explanations & Model target (Shown after Check) */}
              {isChecked && (
                <div className="mt-3 pt-3 border-t border-slate-200 space-y-1.5 text-xs">
                  {turn.explanation && (
                    <div className="text-slate-700">
                      <strong className="text-blue-700">({turn.letter}) Target:</strong>{' '}
                      <span className="font-extrabold bg-blue-50 text-blue-900 px-2 py-0.5 rounded border border-blue-200">
                        {turn.defaultAnswer}
                      </span>{' '}
                      — {turn.explanation}
                    </div>
                  )}
                  {turn.secondExplanation && (
                    <div className="text-slate-700">
                      <strong className="text-blue-700">({turn.secondLetter}) Target:</strong>{' '}
                      <span className="font-extrabold bg-blue-50 text-blue-900 px-2 py-0.5 rounded border border-blue-200">
                        {turn.secondDefaultAnswer}
                      </span>{' '}
                      — {turn.secondExplanation}
                    </div>
                  )}
                  {turn.mkTranslation && (
                    <p className="text-[11px] text-slate-500 italic">
                      🇲🇰 {turn.mkTranslation}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCheckAnswers}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base px-6 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5" />
            Check Dialogue ({currentScore}/{totalGaps})
          </button>

          <button
            type="button"
            onClick={handleRevealSolutions}
            className="flex items-center gap-2 bg-purple-100 hover:bg-purple-200 text-purple-900 font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-purple-700" />
            Show Solutions
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-full border border-slate-300 hover:-translate-y-0.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={onNextTab}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm sm:text-base px-6 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          Next: Speaking & Creativity
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
