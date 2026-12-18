import React, { useState } from 'react';
import {
  CurriculumUnit,
  Lesson6SpeakingConfig,
  Lesson6SpeakingPrompt,
} from '../types';
import {
  Sparkles,
  Volume2,
  CheckCircle2,
  Star,
  Lightbulb,
  ArrowRight,
  BookOpen,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';

interface Lesson6SpeakingTabProps {
  currentUnit: CurriculumUnit;
  savedResponses?: Record<string, string>;
  savedFavoriteId?: string;
  onSaveResponses?: (
    responses: Record<string, string>,
    favoriteId: string,
    score: number,
    total: number,
    completed: boolean
  ) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab: () => void;
}

export const Lesson6SpeakingTab: React.FC<Lesson6SpeakingTabProps> = ({
  currentUnit,
  savedResponses = {},
  savedFavoriteId,
  onSaveResponses,
  onScoreUpdate,
  onNextTab,
}) => {
  const config: Lesson6SpeakingConfig | undefined = currentUnit.lesson6Speaking;

  if (!config) {
    return (
      <div className="bg-white rounded-2xl p-8 border-2 border-slate-900/10 text-center">
        <p className="text-slate-600 font-bold">Speaking exercise data not found.</p>
      </div>
    );
  }

  const [responses, setResponses] = useState<Record<string, string>>(savedResponses);
  const [favoriteId, setFavoriteId] = useState<string>(savedFavoriteId || 'sp-1');
  const [revealedModels, setRevealedModels] = useState<Record<string, boolean>>({});
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);

  const totalPrompts = config.prompts.length;

  // Real-time grammar detector for student sentences
  const detectGrammar = (text: string) => {
    const lower = text.toLowerCase();
    const hasContinuous =
      /(have|has|'ve|'s)\s+been\s+\w+ing/i.test(lower) ||
      /been\s+\w+ing/i.test(lower);
    const hasSimple =
      /(have|has|'ve|'s)\s+(just\s+)?(\w+ed|met|made|seen|broken|cut|touched|eaten|lost|won|drunk|left|got|run|done|slept)/i.test(lower);

    return {
      hasContinuous,
      hasSimple,
      isTargetGrammar: hasContinuous || hasSimple,
    };
  };

  // Calculate score based on non-empty answers that use at least some target verbs
  const currentScore = React.useMemo(() => {
    let count = 0;
    config.prompts.forEach((p) => {
      const text = (responses[p.id] || '').trim();
      if (text.length > 5) {
        count++;
      }
    });
    return count;
  }, [responses, config.prompts]);

  const handleResponseChange = (promptId: string, value: string) => {
    const updated = {
      ...responses,
      [promptId]: value,
    };
    setResponses(updated);

    const completed = (Object.values(updated) as string[]).filter((t) => t.trim().length > 5).length === totalPrompts;
    const score = (Object.values(updated) as string[]).filter((t) => t.trim().length > 5).length;
    onScoreUpdate(score, totalPrompts, completed);

    if (onSaveResponses) {
      onSaveResponses(updated, favoriteId, score, totalPrompts, completed);
    }
  };

  const handleSetFavorite = (promptId: string) => {
    setFavoriteId(promptId);
    if (onSaveResponses) {
      onSaveResponses(responses, promptId, currentScore, totalPrompts, currentScore === totalPrompts);
    }
  };

  const toggleModelAnswer = (promptId: string) => {
    setRevealedModels((prev) => ({
      ...prev,
      [promptId]: !prev[promptId],
    }));
  };

  const handleFillExample = (prompt: Lesson6SpeakingPrompt) => {
    handleResponseChange(prompt.id, prompt.exampleAnswer);
  };

  const handleSpeakQuestion = (text: string, id: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.95;
    setActiveSpeechId(id);
    u.onend = () => setActiveSpeechId(null);
    u.onerror = () => setActiveSpeechId(null);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white rounded-[24px] p-6 sm:p-8 shadow-[0_8px_0_0_#064e3b] border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-emerald-400/20 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase mb-3 border border-emerald-200/30">
            <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
            {config.subtitle}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            {config.title}
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed font-medium">
            {config.instructions}
          </p>
        </div>

        {/* Reach Higher Badge & Score */}
        <div className="mt-4 sm:mt-0 sm:absolute sm:top-8 sm:right-8 flex flex-row sm:flex-col items-center gap-3">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-2.5 text-center">
            <span className="text-xs uppercase tracking-wider text-emerald-200 font-bold block">
              Completed Prompts
            </span>
            <span className="text-2xl font-black text-white">
              {currentScore} <span className="text-sm font-semibold text-emerald-200">/ {totalPrompts}</span>
            </span>
          </div>

          <div className="hidden sm:inline-block bg-amber-400 text-slate-950 font-black text-[11px] px-3 py-1 rounded-full border border-slate-900 shadow-xs">
            {config.reachHigherNote}
          </div>
        </div>
      </div>

      {/* Textbook Example Showcase Card */}
      <div className="bg-amber-50 border-2 border-slate-900 rounded-[20px] p-5 shadow-[0_4px_0_0_#0f172a]">
        <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-900 mb-2">
          <Lightbulb className="w-4 h-4 text-amber-600" />
          Official Textbook Example from Gateway B1+ Page 39:
        </div>
        <div className="bg-white border-2 border-slate-900/20 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-sm font-black text-slate-900">
              Q: "Why are your eyes red?"
            </div>
            <div className="text-sm font-bold text-emerald-800 mt-0.5">
              A: "I've been cutting chilli peppers and I've just touched my eyes!"
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600">
            <span className="bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded border border-emerald-300">
              Continuous (recent ongoing action)
            </span>
            <span>+</span>
            <span className="bg-blue-100 text-blue-900 px-2 py-0.5 rounded border border-blue-300">
              Simple (immediate result with 'just')
            </span>
          </div>
        </div>
      </div>

      {/* Prompts Cards List */}
      <div className="space-y-4">
        {config.prompts.map((prompt) => {
          const studentText = responses[prompt.id] || '';
          const isFavorite = favoriteId === prompt.id;
          const grammar = detectGrammar(studentText);
          const isModelOpen = revealedModels[prompt.id] || false;
          const isQuestionSpeaking = activeSpeechId === prompt.id;

          return (
            <div
              key={prompt.id}
              className={`rounded-[24px] p-5 sm:p-6 border-2 border-slate-900 transition-all shadow-[0_6px_0_0_#0f172a] ${
                isFavorite
                  ? 'bg-amber-50/90 ring-4 ring-amber-300'
                  : 'bg-white'
              }`}
            >
              {/* Card Top: Number, Question, Audio button, Favorite Star */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-slate-900 text-white font-black text-sm flex items-center justify-center shrink-0">
                    {prompt.number}
                  </span>
                  <div>
                    <h3 className="font-black text-lg sm:text-xl text-slate-900 flex items-center gap-2">
                      {prompt.question}
                      <button
                        type="button"
                        onClick={() => handleSpeakQuestion(prompt.question, prompt.id)}
                        className="p-1 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                        title="Pronounce question"
                      >
                        <Volume2 className={`w-4 h-4 ${isQuestionSpeaking ? 'text-blue-600 animate-pulse' : ''}`} />
                      </button>
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold mt-0.5">
                      {prompt.situation} • 🇲🇰 {prompt.mkTranslation}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => handleSetFavorite(prompt.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border transition-all cursor-pointer ${
                      isFavorite
                        ? 'bg-amber-400 text-slate-950 border-slate-900 shadow-xs'
                        : 'bg-slate-100 hover:bg-amber-100 text-slate-600 border-slate-300'
                    }`}
                    title="Vote as your most imaginative answer"
                  >
                    <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-slate-950 text-slate-950' : 'text-slate-400'}`} />
                    {isFavorite ? '⭐ Most Imaginative Answer!' : 'Vote Most Imaginative'}
                  </button>
                </div>
              </div>

              {/* Student Input Area */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-slate-600 flex items-center justify-between">
                  <span>Your Imaginative Answer:</span>
                  {studentText.length > 5 && (
                    <span className="flex items-center gap-1 font-bold lowercase text-[11px]">
                      {grammar.hasContinuous && (
                        <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                          ✓ Present Perfect Continuous detected
                        </span>
                      )}
                      {grammar.hasSimple && (
                        <span className="text-blue-700 bg-blue-100 px-2 py-0.5 rounded border border-blue-300">
                          ✓ Present Perfect Simple detected
                        </span>
                      )}
                    </span>
                  )}
                </label>

                <div className="relative">
                  <textarea
                    rows={2}
                    value={studentText}
                    onChange={(e) => handleResponseChange(prompt.id, e.target.value)}
                    placeholder="e.g. I've been... and I've just..."
                    className="w-full p-3 text-sm sm:text-base font-bold rounded-xl border-2 border-slate-900 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-[0_2px_0_0_#0f172a]"
                  />
                </div>

                {/* Inspiration Chips & Helper Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-slate-500 font-bold">Ideas:</span>
                    {prompt.hints.map((hint, hIdx) => (
                      <span
                        key={hIdx}
                        className="bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded-md border border-slate-200"
                      >
                        {hint}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleFillExample(prompt)}
                      className="text-xs text-blue-700 hover:text-blue-900 font-bold hover:underline cursor-pointer"
                    >
                      Use Model Answer
                    </button>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => toggleModelAnswer(prompt.id)}
                      className="text-xs text-purple-700 hover:text-purple-900 font-bold hover:underline cursor-pointer"
                    >
                      {isModelOpen ? 'Hide Inspiration' : 'Show Inspiration'}
                    </button>
                  </div>
                </div>

                {/* Model Answers Accordion */}
                {isModelOpen && (
                  <div className="mt-2 p-3 bg-purple-50/70 border border-purple-200 rounded-xl space-y-1.5 text-xs text-purple-950">
                    <div className="font-extrabold text-purple-900">
                      💡 Inspiration & Model Answers:
                    </div>
                    {prompt.modelAnswers.map((model, mIdx) => (
                      <div key={mIdx} className="font-medium flex items-start gap-1.5">
                        <span className="text-purple-600 font-bold">•</span>
                        <span>"{model}"</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const fullExamples: Record<string, string> = {};
              config.prompts.forEach((p) => {
                fullExamples[p.id] = p.exampleAnswer;
              });
              setResponses(fullExamples);
              onScoreUpdate(totalPrompts, totalPrompts, true);
              if (onSaveResponses) {
                onSaveResponses(fullExamples, favoriteId, totalPrompts, totalPrompts, true);
              }
            }}
            className="flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-slate-900 font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 text-amber-600" />
            Fill Model Answers
          </button>

          <button
            type="button"
            onClick={() => {
              setResponses({});
              onScoreUpdate(0, totalPrompts, false);
              if (onSaveResponses) {
                onSaveResponses({}, favoriteId, 0, totalPrompts, false);
              }
            }}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-full border border-slate-300 hover:-translate-y-0.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Clear
          </button>
        </div>

        <button
          type="button"
          onClick={onNextTab}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm sm:text-base px-6 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          Review Lesson 6 Summary & Submit
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
