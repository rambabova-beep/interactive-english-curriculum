import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  RotateCcw,
  Volume2,
  HelpCircle,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  X,
  ChevronRight,
  Info,
  Layers,
  Wand2,
  Puzzle,
  Lightbulb,
  Table
} from 'lucide-react';
import {
  Lesson15SuffixMatrixConfig,
  WordDerivationCategory
} from '../types';

interface Lesson15SuffixMatrixTabProps {
  config: Lesson15SuffixMatrixConfig;
  savedWarmupAnswers?: Record<string, string>;
  savedWarmupChecked?: boolean;
  savedMatrixAnswers?: Record<string, string>;
  savedMatrixChecked?: boolean;
  savedNuanceAnswers?: Record<string, string>;
  savedNuanceChecked?: boolean;
  onSaveState?: (
    warmupAns: Record<string, string>,
    warmupChk: boolean,
    matrixAns: Record<string, string>,
    matrixChk: boolean,
    nuanceAns: Record<string, string>,
    nuanceChk: boolean
  ) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson15SuffixMatrixTab: React.FC<Lesson15SuffixMatrixTabProps> = ({
  config,
  savedWarmupAnswers = {},
  savedWarmupChecked = false,
  savedMatrixAnswers = {},
  savedMatrixChecked = false,
  savedNuanceAnswers = {},
  savedNuanceChecked = false,
  onSaveState,
  onComplete,
  onNextTab
}) => {
  const [activeSubSection, setActiveSubSection] = useState<'warmup' | 'matrix' | 'nuances' | 'rules'>('warmup');

  // Sub-section 1: Warmup Board Activity (4 points)
  const [warmupAnswers, setWarmupAnswers] = useState<Record<string, string>>(savedWarmupAnswers);
  const [isWarmupChecked, setIsWarmupChecked] = useState(savedWarmupChecked);

  // Sub-section 2: Suffix Matrix Sorting (8 points)
  const [matrixAnswers, setMatrixAnswers] = useState<Record<string, string>>(savedMatrixAnswers);
  const [isMatrixChecked, setIsMatrixChecked] = useState(savedMatrixChecked);

  // Sub-section 3: Nuance Cards (8 points)
  const [nuanceAnswers, setNuanceAnswers] = useState<Record<string, string>>(savedNuanceAnswers);
  const [isNuanceChecked, setIsNuanceChecked] = useState(savedNuanceChecked);

  const [showMkHints, setShowMkHints] = useState(true);

  // Audio Speech Synthesis
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Warmup Score (4 base items)
  const getWarmupScore = () => {
    let score = 0;
    const expected = {
      'warmup-happy': 'happiness',
      'warmup-care': 'careful',
      'warmup-fame': 'famous',
      'warmup-starve': 'starving'
    };
    Object.entries(expected).forEach(([key, val]) => {
      if (warmupAnswers[key]?.toLowerCase().trim() === val) {
        score += 1;
      }
    });
    return score;
  };
  const warmupTotal = 4;

  // Matrix Score (8 items scored out of 12)
  const getMatrixScore = () => {
    let score = 0;
    config.sortingItems.slice(0, 8).forEach((item) => {
      if (matrixAnswers[item.id] === item.derivationType) {
        score += 1;
      }
    });
    return score;
  };
  const matrixTotal = 8;

  // Nuance Cards Score (8 questions)
  const getNuanceScore = () => {
    let score = 0;
    config.nuanceCards.forEach((card) => {
      if (nuanceAnswers[card.id] === card.correctAnswer) {
        score += 1;
      }
    });
    return score;
  };
  const nuanceTotal = config.nuanceCards.length;

  const totalScore = getWarmupScore() + getMatrixScore() + getNuanceScore();
  const maxScore = warmupTotal + matrixTotal + nuanceTotal; // 4 + 8 + 8 = 20

  const handleWarmupCheck = () => {
    setIsWarmupChecked(true);
    const wScore = getWarmupScore();
    const mScore = getMatrixScore();
    const nScore = getNuanceScore();
    onComplete(wScore + mScore + nScore, maxScore);
    onSaveState?.(warmupAnswers, true, matrixAnswers, isMatrixChecked, nuanceAnswers, isNuanceChecked);
  };

  const handleMatrixCheck = () => {
    setIsMatrixChecked(true);
    const wScore = getWarmupScore();
    const mScore = getMatrixScore();
    const nScore = getNuanceScore();
    onComplete(wScore + mScore + nScore, maxScore);
    onSaveState?.(warmupAnswers, isWarmupChecked, matrixAnswers, true, nuanceAnswers, isNuanceChecked);
  };

  const handleNuanceCheck = () => {
    setIsNuanceChecked(true);
    const wScore = getWarmupScore();
    const mScore = getMatrixScore();
    const nScore = getNuanceScore();
    onComplete(wScore + mScore + nScore, maxScore);
    onSaveState?.(warmupAnswers, isWarmupChecked, matrixAnswers, isMatrixChecked, nuanceAnswers, true);
  };

  const derivationTypeLabels: { key: WordDerivationCategory; label: string; mk: string }[] = [
    { key: 'noun_to_adjective', label: 'Noun -> Adjective (-ful, -less, -ous, -able, -al)', mk: 'именка во придавка' },
    { key: 'verb_to_adjective', label: 'Verb -> Adjective (-ing, -able)', mk: 'глагол во придавка' },
    { key: 'adjective_to_noun', label: 'Adjective -> Noun (-ness)', mk: 'придавка во именка' },
    { key: 'verb_to_noun', label: 'Verb -> Noun (-ion, -ment)', mk: 'глагол во именка' }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-900 text-xs font-black uppercase tracking-wider mb-2">
              <Puzzle className="w-3.5 h-3.5 text-emerald-700" />
              <span>Gateway B1+ • Developing Vocabulary (p. 113)</span>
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
              <span>{showMkHints ? 'Hide MK Hints' : 'Show MK Hints'}</span>
            </button>

            <div className="bg-emerald-50 border-2 border-emerald-600 px-4 py-2 rounded-2xl flex items-center gap-3">
              <Award className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <div className="text-[11px] font-black uppercase text-emerald-800 tracking-wider">
                  Matrix Mastery
                </div>
                <div className="text-lg font-black text-emerald-700">
                  {totalScore} / {maxScore} pts
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-100 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveSubSection('warmup')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all border-2 border-slate-900 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeSubSection === 'warmup'
                ? 'bg-amber-400 text-slate-950 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-800" />
            <span>1. Teacher Board Warmup</span>
            <span className="px-1.5 py-0.5 rounded-md bg-white/70 text-[10px] font-black">
              {getWarmupScore()}/{warmupTotal}
            </span>
          </button>

          <button
            onClick={() => setActiveSubSection('matrix')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all border-2 border-slate-900 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeSubSection === 'matrix'
                ? 'bg-indigo-400 text-slate-950 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-4 h-4 text-indigo-900" />
            <span>2. Suffix Systematization</span>
            <span className="px-1.5 py-0.5 rounded-md bg-white/70 text-[10px] font-black">
              {getMatrixScore()}/{matrixTotal}
            </span>
          </button>

          <button
            onClick={() => setActiveSubSection('nuances')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all border-2 border-slate-900 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeSubSection === 'nuances'
                ? 'bg-rose-400 text-slate-950 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-rose-900" />
            <span>3. Nuance & Spelling Traps</span>
            <span className="px-1.5 py-0.5 rounded-md bg-white/70 text-[10px] font-black">
              {getNuanceScore()}/{nuanceTotal}
            </span>
          </button>

          <button
            onClick={() => setActiveSubSection('rules')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all border-2 border-slate-900 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeSubSection === 'rules'
                ? 'bg-sky-400 text-slate-950 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Table className="w-4 h-4 text-sky-900" />
            <span>4. Suffix Rulebook</span>
          </button>
        </div>
      </div>

      {/* SUB-SECTION 1: WARMUP BOARD ACTIVITY */}
      {activeSubSection === 'warmup' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-amber-50/80 border-2 border-amber-300 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">📝</span>
              <h2 className="text-lg font-black text-amber-950">
                Teacher Marina's Board Activity (Воведна активност на табла)
              </h2>
            </div>
            <p className="text-amber-900 text-sm font-medium">
              Наставникот пишува коренски зборови на таблата: <strong>happy, care, fame, help, starve</strong>. Додајте ги соодветните наставки за да добиете нови зборови и внимавајте на правописните промени (y -&gt; i, бришење на нема -e).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {config.warmupBoard.map((item) => {
              const currentVal = warmupAnswers[item.id] || '';
              const primaryDeriv = item.derivations[0];
              const isCorrect = isWarmupChecked && currentVal.toLowerCase().trim() === primaryDeriv.derivedWord.toLowerCase();
              const isWrong = isWarmupChecked && !isCorrect;

              return (
                <div
                  key={item.id}
                  className={`bg-white border-2 rounded-2xl p-5 transition-all shadow-[0_4px_0_0_#0f172a] ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50/40'
                      : isWrong
                      ? 'border-rose-400 bg-rose-50/30'
                      : 'border-slate-900 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase px-2 py-0.5 rounded bg-slate-900 text-white font-mono">
                        Base: {item.rootWord}
                      </span>
                      <span className="text-xs text-slate-500 font-bold italic">
                        ({item.rootPartOfSpeech})
                      </span>
                      {showMkHints && (
                        <span className="text-xs text-slate-600 font-semibold">
                          • {item.mkTranslation}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => speakText(primaryDeriv.derivedWord)}
                      className="p-1 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                      title="Listen pronunciation"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-black text-slate-700">Add suffix:</span>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900 text-xs font-black border border-indigo-300">
                      {primaryDeriv.suffix}
                    </span>
                    <span className="text-xs text-slate-500">
                      ({primaryDeriv.targetPartOfSpeech})
                    </span>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      value={currentVal}
                      onChange={(e) => {
                        setWarmupAnswers((prev) => ({
                          ...prev,
                          [item.id]: e.target.value
                        }));
                      }}
                      placeholder={`Type derived ${primaryDeriv.targetPartOfSpeech}...`}
                      className={`w-full px-3.5 py-2.5 rounded-xl border-2 font-bold text-sm focus:outline-none transition-all ${
                        isCorrect
                          ? 'border-emerald-600 bg-emerald-100/50 text-emerald-900'
                          : isWrong
                          ? 'border-rose-500 bg-rose-100/50 text-rose-900'
                          : 'border-slate-800 focus:ring-2 focus:ring-amber-400'
                      }`}
                    />
                    {isCorrect && (
                      <Check className="absolute right-3 top-3 w-4 h-4 text-emerald-600" />
                    )}
                    {isWrong && (
                      <X className="absolute right-3 top-3 w-4 h-4 text-rose-600" />
                    )}
                  </div>

                  {/* Feedback Explanation */}
                  {isWarmupChecked && (
                    <div className="mt-3 text-xs space-y-1 pt-2 border-t border-slate-100">
                      <div className="font-extrabold text-slate-800">
                        Target: <span className="text-emerald-700 underline">{primaryDeriv.derivedWord}</span>
                        {item.derivations.length > 1 && (
                          <span className="text-slate-500 font-medium"> (also: {item.derivations[1].derivedWord})</span>
                        )}
                      </div>
                      <p className="text-slate-600">{primaryDeriv.spellingRule}</p>
                      {showMkHints && (
                        <p className="text-amber-800 font-semibold italic">{primaryDeriv.mkMeaning}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Warmup Action Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => {
                setWarmupAnswers({});
                setIsWarmupChecked(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold shadow-[0_2px_0_0_#0f172a]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Warmup</span>
            </button>

            <button
              onClick={handleWarmupCheck}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-slate-900 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>Check Warmup Answers</span>
            </button>
          </div>
        </div>
      )}

      {/* SUB-SECTION 2: SUFFIX SYSTEMATIZATION MATRIX */}
      {activeSubSection === 'matrix' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-indigo-50/80 border-2 border-indigo-300 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">⚙️</span>
              <h2 className="text-lg font-black text-indigo-950">
                1. Систематизација на наставки (стр. 113, 120)
              </h2>
            </div>
            <p className="text-indigo-900 text-sm font-medium">
              Determine the mechanism of word building: which grammatical category transformation takes place when adding each suffix? Select whether the word was formed from <strong>Noun to Adjective</strong>, <strong>Verb to Adjective</strong>, <strong>Adjective to Noun</strong>, or <strong>Verb to Noun</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {config.sortingItems.slice(0, 8).map((item) => {
              const selectedType = matrixAnswers[item.id];
              const isCorrect = isMatrixChecked && selectedType === item.derivationType;
              const isWrong = isMatrixChecked && !isCorrect;

              return (
                <div
                  key={item.id}
                  className={`bg-white border-2 rounded-2xl p-5 transition-all shadow-[0_4px_0_0_#0f172a] ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50/40'
                      : isWrong
                      ? 'border-rose-400 bg-rose-50/30'
                      : 'border-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-black bg-slate-100 text-slate-900 px-2 py-0.5 rounded border border-slate-300">
                        {item.baseWord} + {item.suffix}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-extrabold text-sm text-indigo-950">
                        {item.derivedWord}
                      </span>
                    </div>

                    <button
                      onClick={() => speakText(item.derivedWord)}
                      className="p-1 rounded-full text-slate-400 hover:text-slate-900"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {showMkHints && (
                    <div className="text-xs text-slate-600 italic font-semibold mb-3">
                      {item.mkTranslation} • Rule: {item.spellingChange}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase text-slate-600 block">
                      Transformation Type:
                    </label>
                    <select
                      value={selectedType || ''}
                      onChange={(e) => {
                        setMatrixAnswers((prev) => ({
                          ...prev,
                          [item.id]: e.target.value
                        }));
                      }}
                      className={`w-full px-3 py-2 rounded-xl border-2 font-bold text-xs sm:text-sm cursor-pointer focus:outline-none ${
                        isCorrect
                          ? 'border-emerald-600 bg-emerald-100/50 text-emerald-900'
                          : isWrong
                          ? 'border-rose-500 bg-rose-100/50 text-rose-900'
                          : 'border-slate-800 bg-slate-50 focus:ring-2 focus:ring-indigo-400'
                      }`}
                    >
                      <option value="">-- Choose Category --</option>
                      {derivationTypeLabels.map((lbl) => (
                        <option key={lbl.key} value={lbl.key}>
                          {lbl.label} {showMkHints ? `(${lbl.mk})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  {isMatrixChecked && (
                    <div className="mt-3 pt-2 border-t border-slate-100 text-xs">
                      <p className="font-semibold text-slate-700">
                        Example: &ldquo;{item.exampleSentence}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Matrix Action Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => {
                setMatrixAnswers({});
                setIsMatrixChecked(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold shadow-[0_2px_0_0_#0f172a]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Matrix</span>
            </button>

            <button
              onClick={handleMatrixCheck}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-slate-900 bg-indigo-400 hover:bg-indigo-300 text-slate-950 font-black text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>Check Matrix (8 pts)</span>
            </button>
          </div>
        </div>
      )}

      {/* SUB-SECTION 3: NUANCE & SPELLING TRAPS */}
      {activeSubSection === 'nuances' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-rose-50/80 border-2 border-rose-300 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🎯</span>
              <h2 className="text-lg font-black text-rose-950">
                Word Formation Traps & False Friends (стр. 113, 120)
              </h2>
            </div>
            <p className="text-rose-900 text-sm font-medium">
              Careful vs. careless? Sensible vs. sensitive? Test your precision with authentic Gateway B1+ multiple choice dilemmas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {config.nuanceCards.map((card, idx) => {
              const selectedAnswer = nuanceAnswers[card.id];
              const isCorrect = isNuanceChecked && selectedAnswer === card.correctAnswer;
              const isWrong = isNuanceChecked && !isCorrect;

              return (
                <div
                  key={card.id}
                  className={`bg-white border-2 rounded-2xl p-5 transition-all shadow-[0_4px_0_0_#0f172a] ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50/30'
                      : isWrong
                      ? 'border-rose-400 bg-rose-50/30'
                      : 'border-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-black uppercase text-rose-800 bg-rose-100 px-2.5 py-0.5 rounded-full border border-rose-200">
                      Card {idx + 1}: {card.baseWord}
                    </span>
                    {isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-700">
                        <Check className="w-3.5 h-3.5" /> Correct
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-slate-900 text-sm mb-2">
                    {card.question}
                  </h3>

                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 font-medium mb-4">
                    &ldquo;{card.context}&rdquo;
                  </p>

                  <div className="space-y-2">
                    {card.options.map((opt) => {
                      const isOptionSelected = selectedAnswer === opt.word;
                      const isOptionRight = isNuanceChecked && opt.word === card.correctAnswer;
                      const isOptionWrongSelected = isNuanceChecked && isOptionSelected && opt.word !== card.correctAnswer;

                      return (
                        <button
                          key={opt.word}
                          type="button"
                          onClick={() => {
                            setNuanceAnswers((prev) => ({
                              ...prev,
                              [card.id]: opt.word
                            }));
                          }}
                          className={`w-full text-left p-3 rounded-xl border-2 font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                            isOptionRight
                              ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-black'
                              : isOptionWrongSelected
                              ? 'border-rose-500 bg-rose-100 text-rose-950'
                              : isOptionSelected
                              ? 'border-slate-900 bg-amber-200 text-slate-950 shadow-[0_2px_0_0_#0f172a]'
                              : 'border-slate-300 hover:border-slate-500 bg-white text-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono">{opt.word}</span>
                            <span className="text-[11px] text-slate-500 font-normal">
                              ({opt.partOfSpeech})
                            </span>
                          </div>
                          {showMkHints && (
                            <span className="text-[11px] text-slate-600 italic">
                              {opt.mkMeaning}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isNuanceChecked && (
                    <div className="mt-3 pt-2 border-t border-slate-100 text-xs space-y-1">
                      <p className="text-slate-700 font-semibold">{card.whyCorrect}</p>
                      {showMkHints && (
                        <p className="text-amber-800 font-bold italic">💡 {card.mkTip}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Nuance Action Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => {
                setNuanceAnswers({});
                setIsNuanceChecked(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold shadow-[0_2px_0_0_#0f172a]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Dilemmas</span>
            </button>

            <button
              onClick={handleNuanceCheck}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-slate-900 bg-rose-400 hover:bg-rose-300 text-slate-950 font-black text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>Check Dilemmas (8 pts)</span>
            </button>
          </div>
        </div>
      )}

      {/* SUB-SECTION 4: SUFFIX RULEBOOK (DIFFERENTIATION / SUPPORT) */}
      {activeSubSection === 'rules' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-sky-50/80 border-2 border-sky-300 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">📖</span>
              <h2 className="text-lg font-black text-sky-950">
                Диференцирана поддршка: Табела со правила за наставки и нивното значење
              </h2>
            </div>
            <p className="text-sky-900 text-sm font-medium">
              Use this reference guide for quick spelling transformations and meaning checks (Gateway to the World B1+ стр. 113, 120).
            </p>
          </div>

          <div className="overflow-x-auto bg-white border-2 border-slate-900 rounded-2xl shadow-[0_4px_0_0_#0f172a]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">
                <tr>
                  <th className="p-3.5">Suffix</th>
                  <th className="p-3.5">Part of Speech</th>
                  <th className="p-3.5">Meaning & Function</th>
                  <th className="p-3.5">Spelling Rules</th>
                  <th className="p-3.5">Textbook Examples</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                {config.rulesReference.map((rule) => (
                  <tr key={rule.suffix} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3.5 font-mono font-black text-indigo-700 whitespace-nowrap">
                      {rule.suffix}
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-black ${
                        rule.type === 'adjective_suffix'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-100 text-emerald-900'
                      }`}>
                        {rule.type === 'adjective_suffix' ? 'Adjective' : 'Noun'}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <div className="text-slate-900 font-bold">{rule.meaning}</div>
                      {showMkHints && (
                        <div className="text-slate-500 text-xs italic">{rule.mkMeaning}</div>
                      )}
                    </td>
                    <td className="p-3.5 text-xs text-slate-600">
                      {rule.spellingNote}
                    </td>
                    <td className="p-3.5">
                      <div className="flex flex-wrap gap-1">
                        {rule.examples.map((ex) => (
                          <span
                            key={ex}
                            className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono font-semibold text-slate-800"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bottom Completion Card */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_5px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xs font-black uppercase text-slate-500 tracking-wider">
            Tab Progress
          </div>
          <div className="text-lg font-black text-slate-900">
            Current Module Score: {totalScore} / {maxScore} points
          </div>
          <div className="text-xs text-slate-600">
            Complete the Treasure Hunters text gap-fill next to earn 15 additional points.
          </div>
        </div>

        <button
          onClick={onNextTab}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border-2 border-slate-900 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
        >
          <span>Continue to Treasure Hunters</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
