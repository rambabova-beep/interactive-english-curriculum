import React, { useState } from 'react';
import {
  PenTool,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  Award,
  BookOpen,
  Check,
  X,
  ChevronRight,
  Send,
  User,
  Heart,
  Gamepad2,
  Camera,
  Mountain,
  Utensils,
  Lightbulb,
  CheckSquare,
  ShieldCheck,
  Zap
} from 'lucide-react';
import {
  Lesson15CreativeStudioConfig,
  StudentProfile
} from '../types';

interface Lesson15CreativeStudioTabProps {
  config: Lesson15CreativeStudioConfig;
  studentProfile?: StudentProfile;
  savedMultiAnswers?: Record<string, string>;
  savedMultiChecked?: boolean;
  savedHobbiesText?: string;
  savedHobbyChosen?: string;
  savedChecklist?: string[];
  onSaveState?: (
    multiAns: Record<string, string>,
    multiChk: boolean,
    hobbiesText: string,
    hobbyChosen: string,
    checklist: string[]
  ) => void;
  onUpdateProfile?: (updatedProfile: Partial<StudentProfile>) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson15CreativeStudioTab: React.FC<Lesson15CreativeStudioTabProps> = ({
  config,
  studentProfile,
  savedMultiAnswers = {},
  savedMultiChecked = false,
  savedHobbiesText = '',
  savedHobbyChosen = 'hobby-gaming',
  savedChecklist = [],
  onSaveState,
  onUpdateProfile,
  onComplete,
  onNextTab
}) => {
  const [multiAnswers, setMultiAnswers] = useState<Record<string, string>>(savedMultiAnswers);
  const [isMultiChecked, setIsMultiChecked] = useState(savedMultiChecked);

  const [selectedHobbyId, setSelectedHobbyId] = useState<string>(savedHobbyChosen);
  const [hobbiesText, setHobbiesText] = useState<string>(
    savedHobbiesText || config.hobbiesPrompts[0]?.starterTemplate || ''
  );

  const [checklist, setChecklist] = useState<string[]>(savedChecklist);

  const [showMkHints, setShowMkHints] = useState(true);

  // Multi-Derivation score (6 items * 2 slots = 12 total, scaled to 9 points)
  const getMultiScore = () => {
    let rawCorrect = 0;
    config.multiDerivationItems.forEach((item) => {
      if (multiAnswers[`${item.id}-slot1`]?.toLowerCase().trim() === item.slot1.correctAnswer.toLowerCase()) {
        rawCorrect += 1;
      }
      if (multiAnswers[`${item.id}-slot2`]?.toLowerCase().trim() === item.slot2.correctAnswer.toLowerCase()) {
        rawCorrect += 1;
      }
    });
    // Scale 12 raw correct items into 9 score points (0.75 pts each)
    return Math.round((rawCorrect / 12) * 9);
  };
  const multiTotal = 9;

  // Hobbies text score (6 points)
  const getHobbiesScore = () => {
    const text = hobbiesText.toLowerCase();
    const targetWords = [
      'careful', 'careless', 'famous', 'ambitious', 'dangerous', 'starving',
      'shocking', 'sensible', 'comfortable', 'national', 'celebration', 'happiness',
      'wellness', 'excitement', 'creative', 'enjoyable', 'challenging', 'improvement'
    ];
    let usedCount = 0;
    targetWords.forEach((w) => {
      if (text.includes(w)) usedCount += 1;
    });

    if (hobbiesText.trim().length > 60 && usedCount >= 3) return 6;
    if (hobbiesText.trim().length > 40 && usedCount >= 2) return 5;
    if (hobbiesText.trim().length > 20 && usedCount >= 1) return 4;
    if (hobbiesText.trim().length > 10) return 2;
    return 0;
  };
  const hobbiesTotal = 6;

  const totalScore = getMultiScore() + getHobbiesScore();
  const maxScore = multiTotal + hobbiesTotal; // 9 + 6 = 15 points

  // Identify detected target words
  const detectedWords = config.wordBank.filter((item) =>
    hobbiesText.toLowerCase().includes(item.word.toLowerCase())
  );

  const handleCheckAll = () => {
    setIsMultiChecked(true);
    const score = getMultiScore() + getHobbiesScore();
    onComplete(score, maxScore);

    // Save reflection to profile
    onUpdateProfile?.({
      unit15Reflection: {
        hobbyChosen: selectedHobbyId,
        reflectionText: hobbiesText,
        derivedWordsUsed: detectedWords.map((w) => w.word),
        checklistCompleted: checklist,
        feedback: {
          overallScore: score,
          cefrLevel: 'B1+',
          morphologicalAccuracy: `${detectedWords.length} target derived words integrated accurately.`,
          teacherComment: 'Excellent command of adjective and noun suffixes in your hobbies description!'
        }
      }
    });

    onSaveState?.(multiAnswers, true, hobbiesText, selectedHobbyId, checklist);
  };

  const handleSelectHobby = (hobbyId: string) => {
    setSelectedHobbyId(hobbyId);
    const promptObj = config.hobbiesPrompts.find((p) => p.id === hobbyId);
    if (promptObj && (!hobbiesText || hobbiesText.length < 15)) {
      setHobbiesText(promptObj.starterTemplate);
    }
  };

  const handleToggleChecklist = (id: string) => {
    setChecklist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getHobbyIcon = (id: string) => {
    switch (id) {
      case 'hobby-gaming':
        return <Gamepad2 className="w-4 h-4 text-purple-600" />;
      case 'hobby-photography':
        return <Camera className="w-4 h-4 text-blue-600" />;
      case 'hobby-hiking':
        return <Mountain className="w-4 h-4 text-emerald-600" />;
      case 'hobby-cooking':
        return <Utensils className="w-4 h-4 text-amber-600" />;
      default:
        return <Heart className="w-4 h-4 text-rose-600" />;
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-400 text-purple-900 text-xs font-black uppercase tracking-wider mb-2">
              <Zap className="w-3.5 h-3.5 text-purple-700" />
              <span>Gateway B1+ p. 113 • Use It ... Don&apos;t Lose It! (Exercise 3)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {config.title}
            </h1>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
              {config.instructions}
            </p>
          </div>

          <div className="bg-purple-50 border-2 border-purple-600 px-4 py-2 rounded-2xl flex items-center gap-3 self-end md:self-center">
            <Award className="w-6 h-6 text-purple-600 shrink-0" />
            <div>
              <div className="text-[11px] font-black uppercase text-purple-800 tracking-wider">
                Studio Score
              </div>
              <div className="text-lg font-black text-purple-700">
                {totalScore} / {maxScore} pts
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: CONCLUDING WORD FORMATION QUIZ (MULTI-DERIVATION) */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-7 shadow-[0_4px_0_0_#0f172a] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <div>
              <h2 className="text-lg font-black text-slate-900">
                Завршна активност: Word Formation Квиз (9 pts)
              </h2>
              <p className="text-xs text-slate-600 font-medium">
                Наставникот задава збор, а ученикот кажува 2 изведени збора (пр. <strong>act -&gt; actor, action, active</strong>).
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 font-black text-xs border border-indigo-300">
            {getMultiScore()} / {multiTotal} pts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {config.multiDerivationItems.map((item) => {
            const val1 = multiAnswers[`${item.id}-slot1`] || '';
            const isRight1 = isMultiChecked && val1.toLowerCase().trim() === item.slot1.correctAnswer.toLowerCase();
            const isWrong1 = isMultiChecked && !isRight1;

            const val2 = multiAnswers[`${item.id}-slot2`] || '';
            const isRight2 = isMultiChecked && val2.toLowerCase().trim() === item.slot2.correctAnswer.toLowerCase();
            const isWrong2 = isMultiChecked && !isRight2;

            return (
              <div
                key={item.id}
                className="bg-slate-50/70 border-2 border-slate-800 rounded-2xl p-4 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="font-mono text-xs font-black uppercase bg-slate-900 text-white px-2 py-0.5 rounded">
                    Root: {item.rootWord.toUpperCase()} ({item.rootPartOfSpeech})
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    2 Derivations Required
                  </span>
                </div>

                {/* Slot 1 */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">
                    {item.slot1.prompt}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={val1}
                      onChange={(e) => {
                        setMultiAnswers((prev) => ({
                          ...prev,
                          [`${item.id}-slot1`]: e.target.value
                        }));
                      }}
                      placeholder={`e.g. ${item.slot1.options[0]} / ${item.slot1.partOfSpeech}...`}
                      className={`w-full px-3 py-1.5 rounded-xl border-2 font-bold text-xs sm:text-sm focus:outline-none transition-all ${
                        isRight1
                          ? 'border-emerald-600 bg-emerald-100 text-emerald-950'
                          : isWrong1
                          ? 'border-rose-500 bg-rose-100 text-rose-950'
                          : 'border-slate-800 bg-white focus:ring-2 focus:ring-purple-400'
                      }`}
                    />
                    {isRight1 && <Check className="absolute right-2.5 top-2 w-4 h-4 text-emerald-600" />}
                    {isWrong1 && <X className="absolute right-2.5 top-2 w-4 h-4 text-rose-600" />}
                  </div>
                  {isWrong1 && (
                    <div className="text-[11px] font-bold text-emerald-700">
                      Answer: {item.slot1.correctAnswer} ({item.slot1.explanation})
                    </div>
                  )}
                </div>

                {/* Slot 2 */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">
                    {item.slot2.prompt}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={val2}
                      onChange={(e) => {
                        setMultiAnswers((prev) => ({
                          ...prev,
                          [`${item.id}-slot2`]: e.target.value
                        }));
                      }}
                      placeholder={`e.g. ${item.slot2.options[0]} / ${item.slot2.partOfSpeech}...`}
                      className={`w-full px-3 py-1.5 rounded-xl border-2 font-bold text-xs sm:text-sm focus:outline-none transition-all ${
                        isRight2
                          ? 'border-emerald-600 bg-emerald-100 text-emerald-950'
                          : isWrong2
                          ? 'border-rose-500 bg-rose-100 text-rose-950'
                          : 'border-slate-800 bg-white focus:ring-2 focus:ring-purple-400'
                      }`}
                    />
                    {isRight2 && <Check className="absolute right-2.5 top-2 w-4 h-4 text-emerald-600" />}
                    {isWrong2 && <X className="absolute right-2.5 top-2 w-4 h-4 text-rose-600" />}
                  </div>
                  {isWrong2 && (
                    <div className="text-[11px] font-bold text-emerald-700">
                      Answer: {item.slot2.correctAnswer} ({item.slot2.explanation})
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: USE IT ... DON'T LOSE IT! HOBBIES WRITING STUDIO */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-7 shadow-[0_4px_0_0_#0f172a] space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎨</span>
            <div>
              <h2 className="text-lg font-black text-slate-900">
                3. Use It ... Don&apos;t Lose It! (стр. 113, вежба 3 • 6 pts)
              </h2>
              <p className="text-xs text-slate-600 font-medium">
                Учениците користат нови придавки и именки за опис на свои омилени хобија. Use at least 3 target derived words.
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-black text-xs border border-purple-300">
            Detected: {detectedWords.length} Target Words ({getHobbiesScore()}/{hobbiesTotal} pts)
          </span>
        </div>

        {/* Hobby Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {config.hobbiesPrompts.map((h) => {
            const isSelected = selectedHobbyId === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => handleSelectHobby(h.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 font-black text-xs transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'border-slate-900 bg-purple-300 text-slate-950 shadow-[0_2px_0_0_#0f172a] -translate-y-0.5'
                    : 'border-slate-300 hover:border-slate-800 bg-slate-50 text-slate-700'
                }`}
              >
                {getHobbyIcon(h.id)}
                <span>{h.hobby}</span>
              </button>
            );
          })}
        </div>

        {/* Word Bank Chips */}
        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
          <div className="text-[11px] font-black uppercase text-slate-600 mb-2 flex items-center justify-between">
            <span>Vocabulary Palette (Click to insert into text):</span>
            <span className="text-purple-700">{detectedWords.length} used</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {config.wordBank.map((item) => {
              const isUsed = hobbiesText.toLowerCase().includes(item.word.toLowerCase());

              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => {
                    setHobbiesText((prev) => `${prev.trim()} ${item.word} `);
                  }}
                  className={`px-2 py-0.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                    isUsed
                      ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-black'
                      : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800'
                  }`}
                  title={`${item.pos}: ${item.mk}`}
                >
                  <span>{item.word}</span>
                  <span className="text-[10px] text-slate-400 font-normal ml-1">({item.suffix})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Text Area */}
        <div className="space-y-2">
          <textarea
            rows={5}
            value={hobbiesText}
            onChange={(e) => setHobbiesText(e.target.value)}
            placeholder="Describe your favorite hobby using derived adjectives and nouns (-ful, -less, -ous, -ing, -able, -ness, -ment)..."
            className="w-full p-4 rounded-2xl border-2 border-slate-900 bg-white font-medium text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-[0_2px_0_0_#0f172a]"
          />

          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>Word count: {hobbiesText.trim().split(/\s+/).filter(Boolean).length} words</span>
            <span>Target: minimum 3 derived adjectives or nouns</span>
          </div>
        </div>
      </div>

      {/* SECTION 3: FORMATIVE ASSESSMENT CHECKLIST */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-7 shadow-[0_4px_0_0_#0f172a] space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <CheckSquare className="w-5 h-5 text-emerald-700" />
          <h2 className="text-lg font-black text-slate-900">
            Вреднување преку формативно следење: Чек-листа за зборообразување
          </h2>
        </div>
        <p className="text-xs text-slate-600 font-medium">
          Техника: Дијагностички краток тест и самопроверка според стандардите за оценување на часот.
        </p>

        <div className="space-y-2.5 mt-3">
          {config.formativeChecklist.map((crit) => {
            const isCheckedCriterion = checklist.includes(crit.id);

            return (
              <label
                key={crit.id}
                onClick={() => handleToggleChecklist(crit.id)}
                className={`p-3.5 rounded-2xl border-2 font-medium text-xs sm:text-sm flex items-start gap-3 transition-all cursor-pointer ${
                  isCheckedCriterion
                    ? 'border-emerald-600 bg-emerald-50/70 text-slate-900'
                    : 'border-slate-300 hover:border-slate-500 bg-white text-slate-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isCheckedCriterion}
                  onChange={() => {}} // handled by parent onClick
                  className="mt-0.5 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-400 cursor-pointer"
                />
                <div className="flex-1 space-y-0.5">
                  <div className="font-extrabold text-slate-900">{crit.criterionMk}</div>
                  <div className="text-xs text-slate-500 italic">{crit.criterionEn}</div>
                  <div className="text-[11px] text-emerald-800 font-mono font-bold">
                    Пример: {crit.example}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Check & Submit Action Bar */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => {
            setMultiAnswers({});
            setIsMultiChecked(false);
            setHobbiesText('');
            setChecklist([]);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold shadow-[0_2px_0_0_#0f172a]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Studio</span>
        </button>

        <button
          onClick={handleCheckAll}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-slate-900 bg-purple-400 hover:bg-purple-300 text-slate-950 font-black text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all"
        >
          <CheckCircle2 className="w-4 h-4 text-slate-950" />
          <span>Check Studio & Save Portfolio (15 pts)</span>
        </button>
      </div>

      {/* Continue to Summary Tab */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_5px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xs font-black uppercase text-slate-500 tracking-wider">
            Tab Progress
          </div>
          <div className="text-lg font-black text-slate-900">
            Creative Studio Score: {totalScore} / {maxScore} points
          </div>
          <div className="text-xs text-slate-600">
            Proceed to the final summary tab to view your official grade, download your transcript, and submit to Teacher Marina!
          </div>
        </div>

        <button
          onClick={onNextTab}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border-2 border-slate-900 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
        >
          <span>Summary & Submit</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
