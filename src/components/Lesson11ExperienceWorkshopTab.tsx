import React, { useState } from 'react';
import { PenTool, Sparkles, CheckCircle2, RotateCcw, ArrowRight, Award, Zap, BookOpen, HelpCircle, Layers, CheckSquare, MessageSquare } from 'lucide-react';
import { Lesson11WorkshopConfig, StudentProfile } from '../types';

interface Lesson11ExperienceWorkshopTabProps {
  config: Lesson11WorkshopConfig;
  profile: StudentProfile;
  savedTransformIntensifiers?: Record<string, string>;
  savedTransformAdjectives?: Record<string, string>;
  savedTransformChecked?: boolean;
  savedComparativeAnswers?: Record<string, string>;
  savedComparativeChecked?: boolean;
  savedReflectionText?: string;
  savedReflectionPrompt?: string;
  onSaveState?: (
    transInts: Record<string, string>,
    transAdjs: Record<string, string>,
    transChecked: boolean,
    compAnswers: Record<string, string>,
    compChecked: boolean,
    reflectionText: string,
    reflectionPrompt: string
  ) => void;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson11ExperienceWorkshopTab: React.FC<Lesson11ExperienceWorkshopTabProps> = ({
  config,
  profile,
  savedTransformIntensifiers = {},
  savedTransformAdjectives = {},
  savedTransformChecked = false,
  savedComparativeAnswers = {},
  savedComparativeChecked = false,
  savedReflectionText = '',
  savedReflectionPrompt = 'prompt-1',
  onSaveState,
  onUpdateProfile,
  onComplete,
  onNextTab,
}) => {
  // Exercise 1: Transformations
  const [transformIntensifiers, setTransformIntensifiers] = useState<Record<string, string>>(savedTransformIntensifiers);
  const [transformAdjectives, setTransformAdjectives] = useState<Record<string, string>>(savedTransformAdjectives);
  const [isTransformChecked, setIsTransformChecked] = useState(savedTransformChecked);

  // Exercise 2: Comparatives
  const [comparativeAnswers, setComparativeAnswers] = useState<Record<string, string>>(savedComparativeAnswers);
  const [isComparativeChecked, setIsComparativeChecked] = useState(savedComparativeChecked);

  // Exercise 3: Personal Experience Reflection
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    profile.unit11Reflection?.reflectionPrompt || savedReflectionPrompt
  );
  const [reflectionText, setReflectionText] = useState<string>(
    profile.unit11Reflection?.reflectionText || savedReflectionText
  );

  const [activeSubTab, setActiveSubTab] = useState<'transform' | 'comparatives' | 'reflection'>('transform');
  const [showMkTips, setShowMkTips] = useState(true);

  const selectedPrompt = config.reflectionPrompts.find((p) => p.id === selectedPromptId) || config.reflectionPrompts[0];

  // Detect used keywords in reflection
  const detectedExtremeAdjectives = [
    'freezing', 'boiling', 'exhausted', 'furious', 'filthy', 'enormous', 'huge',
    'tiny', 'hilarious', 'fascinating', 'terrible', 'awful', 'fantastic', 'brilliant',
    'packed', 'terrified', 'astonished', 'delicious'
  ].filter((word) => reflectionText.toLowerCase().includes(word));

  const detectedModifiers = [
    'absolutely', 'completely', 'totally', 'utterly', 'really',
    'far', 'much', 'a lot', 'slightly', 'a bit', 'nowhere near', 'by far'
  ].filter((word) => reflectionText.toLowerCase().includes(word));

  // Scores
  const calculateTransformScore = () => {
    let count = 0;
    config.transformSentences.forEach((ts) => {
      const chosenInt = transformIntensifiers[ts.id];
      const chosenAdj = transformAdjectives[ts.id];
      const isIntOk = ts.acceptableIntensifiers.includes(chosenInt);
      const isAdjOk = chosenAdj === ts.extremeAdjective;
      if (isIntOk && isAdjOk) count++;
    });
    return count;
  };

  const calculateComparativeScore = () => {
    let count = 0;
    config.comparativeItems.forEach((ci) => {
      if (comparativeAnswers[ci.gapId] === ci.correctAnswer) count++;
    });
    return count;
  };

  const transformScore = calculateTransformScore(); // max 5
  const comparativeScore = calculateComparativeScore(); // max 4
  const reflectionScore = Math.min(
    3,
    (reflectionText.trim().split(/\s+/).filter(Boolean).length >= 40 ? 1 : 0) +
    (detectedExtremeAdjectives.length >= 2 ? 1 : 0) +
    (detectedModifiers.length >= 2 ? 1 : 0)
  ); // max 3

  const totalWorkshopScore = transformScore + comparativeScore + reflectionScore;
  const maxWorkshopTotal = 12; // 5 + 4 + 3

  // Handlers
  const handleCheckTransform = () => {
    setIsTransformChecked(true);
    onSaveState?.(
      transformIntensifiers,
      transformAdjectives,
      true,
      comparativeAnswers,
      isComparativeChecked,
      reflectionText,
      selectedPromptId
    );
    onComplete(totalWorkshopScore, maxWorkshopTotal);
  };

  const handleCheckComparative = () => {
    setIsComparativeChecked(true);
    onSaveState?.(
      transformIntensifiers,
      transformAdjectives,
      isTransformChecked,
      comparativeAnswers,
      true,
      reflectionText,
      selectedPromptId
    );
    onComplete(totalWorkshopScore, maxWorkshopTotal);
  };

  const handleSaveReflection = () => {
    const feedback = {
      overallScore: reflectionScore,
      cefrLevel: reflectionScore === 3 ? 'B1+ Competent' : 'B1 Developing',
      vocabularyAccuracy: `Used ${detectedExtremeAdjectives.length} extreme adjectives (${detectedExtremeAdjectives.join(', ') || 'none yet'})`,
      comparativeAccuracy: `Used ${detectedModifiers.length} modifiers (${detectedModifiers.join(', ') || 'none yet'})`,
      teacherComment:
        reflectionScore === 3
          ? 'Exceptional expressive writing! Your use of non-gradable adjectives and intensifiers creates vivid emotional resonance.'
          : 'Good effort! Enrich your reflection by combining extreme adjectives with absolute intensifiers like "absolutely" or "completely".'
    };

    onUpdateProfile({
      unit11Reflection: {
        reflectionPrompt: selectedPromptId,
        reflectionText,
        adjectivesUsed: detectedExtremeAdjectives,
        modifiersUsed: detectedModifiers,
        feedback
      }
    });

    onSaveState?.(
      transformIntensifiers,
      transformAdjectives,
      isTransformChecked,
      comparativeAnswers,
      isComparativeChecked,
      reflectionText,
      selectedPromptId
    );

    onComplete(totalWorkshopScore, maxWorkshopTotal);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-teal-700 via-emerald-700 to-sky-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-emerald-100 text-xs font-black uppercase tracking-wider border border-white/30">
              <PenTool className="w-3.5 h-3.5 text-amber-300" />
              Lesson 11 • Production & Communicative Studio
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              {config.title}
            </h1>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed font-medium">
              {config.instructions}
            </p>
          </div>

          {/* Quick Score Badge */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[140px] shrink-0 self-start md:self-auto">
            <div className="text-xs uppercase tracking-wider text-emerald-200 font-bold mb-1">
              Studio Score
            </div>
            <div className="text-3xl font-black text-amber-300">
              {totalWorkshopScore}
              <span className="text-lg text-white/80 font-semibold">/{maxWorkshopTotal}</span>
            </div>
            <div className="text-[11px] text-emerald-100 font-medium mt-1">
              12 points total
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/20">
          <button
            onClick={() => setActiveSubTab('transform')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
              activeSubTab === 'transform'
                ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[0_3px_0_0_#0f172a]'
                : 'bg-white/15 text-white border-transparent hover:bg-white/25'
            }`}
          >
            <Zap className="w-4 h-4" />
            1. Sentence Upgrade ({transformScore}/5 pts)
          </button>

          <button
            onClick={() => setActiveSubTab('comparatives')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
              activeSubTab === 'comparatives'
                ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[0_3px_0_0_#0f172a]'
                : 'bg-white/15 text-white border-transparent hover:bg-white/25'
            }`}
          >
            <Layers className="w-4 h-4" />
            2. Comparative Modifiers ({comparativeScore}/4 pts)
          </button>

          <button
            onClick={() => setActiveSubTab('reflection')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
              activeSubTab === 'reflection'
                ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[0_3px_0_0_#0f172a]'
                : 'bg-white/15 text-white border-transparent hover:bg-white/25'
            }`}
          >
            <PenTool className="w-4 h-4" />
            3. Experience Reflection ({reflectionScore}/3 pts)
          </button>

          <div className="ml-auto">
            <button
              onClick={() => setShowMkTips(!showMkTips)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-emerald-100 flex items-center gap-1.5 transition-colors border border-white/20"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {showMkTips ? 'Hide Tips' : 'Show Tips'}
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: SENTENCE TRANSFORMATIONS */}
      {activeSubTab === 'transform' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {config.transformSentences.map((ts, idx) => {
              const chosenInt = transformIntensifiers[ts.id] || '';
              const chosenAdj = transformAdjectives[ts.id] || '';
              const isIntOk = ts.acceptableIntensifiers.includes(chosenInt);
              const isAdjOk = chosenAdj === ts.extremeAdjective;
              const isFullCorrect = isTransformChecked && isIntOk && isAdjOk;
              const isWrong = isTransformChecked && (!isIntOk || !isAdjOk);

              return (
                <div
                  key={ts.id}
                  className={`bg-white rounded-3xl p-6 border-3 shadow-sm transition-all space-y-3 ${
                    isFullCorrect
                      ? 'border-emerald-500 bg-emerald-50/20'
                      : isWrong
                      ? 'border-rose-500 bg-rose-50/20'
                      : 'border-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black uppercase tracking-wider border border-emerald-200">
                      Transformation #{idx + 1}
                    </span>
                    {isTransformChecked && (
                      <span className={`text-xs font-black flex items-center gap-1 ${isFullCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {isFullCorrect ? <CheckCircle2 className="w-4 h-4" /> : 'Needs Revision'}
                      </span>
                    )}
                  </div>

                  {/* Original Sentence */}
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                      Original (Everyday base language):
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5">
                      "{ts.original}"
                    </div>
                  </div>

                  {/* Transformation Interface */}
                  <div className="p-4 bg-sky-50/60 rounded-2xl border border-sky-200 space-y-2">
                    <div className="text-[11px] font-black text-sky-900 uppercase tracking-wide">
                      Upgrade with Extreme Adjective & Intensifier:
                    </div>
                    <div className="text-xs sm:text-sm text-slate-900 leading-relaxed font-medium">
                      Select Intensifier:{' '}
                      <select
                        value={chosenInt}
                        onChange={(e) => {
                          const updated = { ...transformIntensifiers, [ts.id]: e.target.value };
                          setTransformIntensifiers(updated);
                          setIsTransformChecked(false);
                          onSaveState?.(updated, transformAdjectives, false, comparativeAnswers, isComparativeChecked, reflectionText, selectedPromptId);
                        }}
                        className="font-black text-xs px-2.5 py-1 rounded-lg border-2 border-slate-900 bg-white cursor-pointer mx-1 focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="">(choose intensifier...)</option>
                        {ts.options.intensifierOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      {' + '}
                      Extreme Adjective:{' '}
                      <select
                        value={chosenAdj}
                        onChange={(e) => {
                          const updated = { ...transformAdjectives, [ts.id]: e.target.value };
                          setTransformAdjectives(updated);
                          setIsTransformChecked(false);
                          onSaveState?.(transformIntensifiers, updated, false, comparativeAnswers, isComparativeChecked, reflectionText, selectedPromptId);
                        }}
                        className="font-black text-xs px-2.5 py-1 rounded-lg border-2 border-slate-900 bg-white cursor-pointer mx-1 focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="">(choose extreme adjective...)</option>
                        {ts.options.adjectiveOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Explanations & Translations */}
                  {isTransformChecked && (
                    <div className={`p-3 rounded-2xl border text-xs leading-relaxed ${isFullCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
                      <strong>Teacher Feedback:</strong> {ts.explanation}
                    </div>
                  )}

                  {showMkTips && (
                    <div className="text-[11px] text-slate-600 italic">
                      🇲🇰 Превод: {ts.mkTranslation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <button
              onClick={handleCheckTransform}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-[0_4px_0_0_#065f46] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Check Sentence Upgrades
            </button>

            <button
              onClick={() => setActiveSubTab('comparatives')}
              className="px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-black text-sm shadow-[0_4px_0_0_#0f766e] hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              Next: Comparative Modifiers <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: COMPARATIVE MODIFIERS */}
      {activeSubTab === 'comparatives' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {config.comparativeItems.map((ci, idx) => {
              const selectedAns = comparativeAnswers[ci.gapId] || '';
              const isCorrect = isComparativeChecked && selectedAns === ci.correctAnswer;
              const isWrong = isComparativeChecked && selectedAns !== '' && selectedAns !== ci.correctAnswer;

              return (
                <div
                  key={ci.gapId}
                  className={`bg-white rounded-3xl p-6 border-3 shadow-sm space-y-4 transition-all ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50/20'
                      : isWrong
                      ? 'border-rose-500 bg-rose-50/20'
                      : 'border-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-xs font-black uppercase tracking-wider border border-teal-200">
                      Comparative #{idx + 1} • {ci.differenceType.replace('_', ' ')}
                    </span>
                    {isComparativeChecked && (
                      <span className={`text-xs font-black flex items-center gap-1 ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : 'Incorrect'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 font-semibold">
                    Situation: {ci.prompt}
                  </p>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-900 leading-relaxed font-medium">
                    <span>{ci.sentenceBefore} </span>
                    <select
                      value={selectedAns}
                      onChange={(e) => {
                        const updated = { ...comparativeAnswers, [ci.gapId]: e.target.value };
                        setComparativeAnswers(updated);
                        setIsComparativeChecked(false);
                        onSaveState?.(transformIntensifiers, transformAdjectives, isTransformChecked, updated, false, reflectionText, selectedPromptId);
                      }}
                      className="font-black text-xs px-2.5 py-1 rounded-lg border-2 border-teal-500 bg-white cursor-pointer mx-1 focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="">(choose comparative structure...)</option>
                      {ci.options.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <span> {ci.sentenceAfter}</span>
                  </div>

                  {isComparativeChecked && (
                    <div className={`p-3 rounded-2xl border text-xs leading-relaxed ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
                      <strong>Explanation:</strong> {ci.explanation}
                    </div>
                  )}

                  {showMkTips && (
                    <div className="text-[11px] text-teal-900 font-medium bg-teal-50/60 p-2 rounded-xl border border-teal-200">
                      💡 {ci.mkHint}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <button
              onClick={handleCheckComparative}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-[0_4px_0_0_#065f46] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Check Comparatives
            </button>

            <button
              onClick={() => setActiveSubTab('reflection')}
              className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm shadow-[0_4px_0_0_#3730a3] hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              Next: Experience Reflection <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: AUTHENTIC REFLECTION */}
      {activeSubTab === 'reflection' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-slate-900 shadow-md space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <PenTool className="w-5 h-5 text-emerald-600" />
                Step 1: Choose Your Experience Writing Prompt
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Select one of Teacher Marina's three communicative scenarios:
              </p>
            </div>

            {/* Prompt Selector Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {config.reflectionPrompts.map((prompt) => {
                const isSelected = selectedPromptId === prompt.id;
                return (
                  <button
                    key={prompt.id}
                    onClick={() => {
                      setSelectedPromptId(prompt.id);
                      onSaveState?.(transformIntensifiers, transformAdjectives, isTransformChecked, comparativeAnswers, isComparativeChecked, reflectionText, prompt.id);
                    }}
                    className={`text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-600 shadow-[0_4px_0_0_#059669] -translate-y-0.5'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div>
                      <h4 className="text-sm font-black text-slate-900">{prompt.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 font-medium">{prompt.description}</p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-200 text-[11px] font-bold text-emerald-800">
                      Target: ≥3 Extreme Adjs & ≥2 Modifiers
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Guiding Questions */}
            <div className="p-4 bg-sky-50 rounded-2xl border border-sky-200 space-y-2">
              <div className="text-xs font-black text-sky-950 uppercase tracking-wide">
                Guiding Questions to Answer in Your Reflection:
              </div>
              <ul className="list-disc list-inside text-xs text-sky-900 space-y-1 font-medium">
                {selectedPrompt.guidingQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>

            {/* Textarea */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black text-slate-900 uppercase tracking-wide">
                  Your Personal Reflection (Write 50–120 words):
                </label>
                <span className="text-xs font-bold text-slate-500">
                  {reflectionText.trim().split(/\s+/).filter(Boolean).length} words
                </span>
              </div>

              <textarea
                value={reflectionText}
                onChange={(e) => {
                  setReflectionText(e.target.value);
                  onSaveState?.(transformIntensifiers, transformAdjectives, isTransformChecked, comparativeAnswers, isComparativeChecked, e.target.value, selectedPromptId);
                }}
                rows={6}
                placeholder="Last September, my friends and I decided to climb Mount Vodno during an early morning fog. The air at the bottom was cold, but near the Millennium Cross it felt absolutely freezing! We were completely exhausted by the time we reached the summit, but the view was utterly fascinating..."
                className="w-full p-4 rounded-2xl border-2 border-slate-900 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            {/* Live Vocab & Modifier Tracker */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-purple-950 uppercase">
                    Extreme Adjectives Detected ({detectedExtremeAdjectives.length}/3 target):
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 min-h-[28px]">
                  {detectedExtremeAdjectives.length === 0 ? (
                    <span className="text-xs text-purple-600 italic">None yet (try: freezing, exhausted, packed, hilarious...)</span>
                  ) : (
                    detectedExtremeAdjectives.map((w) => (
                      <span key={w} className="px-2 py-0.5 rounded-md bg-purple-200 text-purple-900 text-xs font-bold border border-purple-300">
                        {w}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-950 uppercase">
                    Intensifiers / Modifiers Detected ({detectedModifiers.length}/2 target):
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 min-h-[28px]">
                  {detectedModifiers.length === 0 ? (
                    <span className="text-xs text-amber-700 italic">None yet (try: absolutely, completely, far, slightly...)</span>
                  ) : (
                    detectedModifiers.map((w) => (
                      <span key={w} className="px-2 py-0.5 rounded-md bg-amber-200 text-amber-950 text-xs font-bold border border-amber-300">
                        {w}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Save & Feedback Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <button
                onClick={handleSaveReflection}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-[0_4px_0_0_#065f46] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Save Reflection & Score (3 pts)
              </button>

              <button
                onClick={onNextTab}
                className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-[0_4px_0_0_#1e3a8a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                Next Tab: Summary & Final Submission <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
