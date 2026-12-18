import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Sparkles,
  Award,
  CheckCircle2,
  Volume2,
  ArrowRight,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  Send,
  HelpCircle,
  Lightbulb,
  ThumbsUp,
  ThumbsDown,
  Clock,
  Play,
  Pause,
  Mic,
  FileCheck,
  Cpu,
  Smartphone,
  Coins,
  ShieldAlert,
  Rocket,
  Gamepad2,
  GraduationCap,
  Compass
} from 'lucide-react';
import {
  VisualSpeakingCard,
  DebateStance,
  Lesson17SpeakingCardsConfig,
  Lesson17SpeakingStudioConfig
} from '../types';

interface Lesson17SpeakingStudioTabProps {
  cardsConfig: Lesson17SpeakingCardsConfig;
  studioConfig: Lesson17SpeakingStudioConfig;
  activeCardId?: string;
  stanceAnswers: Record<string, DebateStance>;
  cardNotes: Record<string, string>;
  checklistSelected: string[];
  speakingTimeSeconds: number;
  onSelectCard: (cardId: string) => void;
  onStanceChange: (cardId: string, stance: DebateStance) => void;
  onNotesChange: (cardId: string, notes: string) => void;
  onToggleChecklistItem: (itemId: string) => void;
  onSpeakingTimeChange: (seconds: number) => void;
  onCompleteTask: (score: number, total: number) => void;
  isCompleted?: boolean;
}

export const Lesson17SpeakingStudioTab: React.FC<Lesson17SpeakingStudioTabProps> = ({
  cardsConfig,
  studioConfig,
  activeCardId = 'card-1',
  stanceAnswers,
  cardNotes,
  checklistSelected,
  speakingTimeSeconds,
  onSelectCard,
  onStanceChange,
  onNotesChange,
  onToggleChecklistItem,
  onSpeakingTimeChange,
  onCompleteTask,
  isCompleted = false
}) => {
  const currentCard = cardsConfig.cards.find((c) => c.id === activeCardId) || cardsConfig.cards[0];
  const [selectedTopicId, setSelectedTopicId] = useState<string>(activeCardId);
  const [timerDuration, setTimerDuration] = useState<number>(60);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isSpeakingPreview, setIsSpeakingPreview] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Structured P.E.E. text fields
  const activeNotes = cardNotes[selectedTopicId] || '';
  const currentStance = stanceAnswers[selectedTopicId] || 'agree';

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setSelectedTopicId(activeCardId);
  }, [activeCardId]);

  // Audio Timer countdown
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = window.setInterval(() => {
        setTimerSecondsLeft((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            if (timerRef.current) clearInterval(timerRef.current);
            onSpeakingTimeChange(speakingTimeSeconds + timerDuration);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, onSpeakingTimeChange, speakingTimeSeconds, timerDuration]);

  const handleStartTimer = (dur: number) => {
    setTimerDuration(dur);
    setTimerSecondsLeft(dur);
    setIsTimerRunning(true);
  };

  const handlePauseResume = () => {
    setIsTimerRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerSecondsLeft(timerDuration);
  };

  // Listen to full monologue via Web Speech API
  const handlePlayMonologue = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (isSpeakingPreview) {
      setIsSpeakingPreview(false);
      return;
    }
    const textToSpeak = activeNotes.trim()
      ? activeNotes
      : `In my view, ${currentCard.debateQuestion}. To begin with, there is no denying that both sides have valid perspectives.`;
    setIsSpeakingPreview(true);
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'en-GB';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeakingPreview(false);
    utterance.onerror = () => setIsSpeakingPreview(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyMonologue = () => {
    if (!activeNotes.trim()) return;
    navigator.clipboard.writeText(activeNotes);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  // Detect key debate phrases in the student's text
  const targetPhrases = [
    'in my honest opinion',
    'from my perspective',
    'as far as i am concerned',
    'i firmly believe',
    'i could not agree more',
    'valid point',
    'hit the nail on the head',
    'i see what you mean',
    'afraid i have to disagree',
    'not so sure',
    'with all due respect',
    'while it is true',
    'on the flip side',
    'having said that',
    'looking at the bigger picture',
    'thought-provoking',
    'let me put it this way',
    'what i am trying to say',
    'to be completely frank',
    'all things considered'
  ];

  const detectedPhrases = targetPhrases.filter((p) =>
    activeNotes.toLowerCase().includes(p)
  );

  const wordCount = activeNotes.split(/\s+/).filter(Boolean).length;

  // Formative checklist criteria
  const checklistItems = [
    { id: 'chk-1', text: 'Clear Thesis / Stance stated in the opening sentence', mk: 'Јасно искажан став и теза на самиот почеток' },
    { id: 'chk-2', text: 'Used at least 3 authentic debate phrases or connectors', mk: 'Искористени најмалку 3 дебатни фрази или конектори' },
    { id: 'chk-3', text: 'Applied P.E.E. formula (Point + Explanation + Example)', mk: 'Применета P.E.E. формула (Поента + Објаснување + Пример)' },
    { id: 'chk-4', text: 'Spoke continuously for the chosen timer interval', mk: 'Континуиран говор во времетраење на тајмерот' },
    { id: 'chk-5', text: 'Maintained a polite, respectful, diplomatic tone', mk: 'Задржан дипломатски и учтив тон без агресивност' }
  ];

  // Scoring:
  // Base 5 pts for having written a monologue of at least 30 words
  // 1 pt per detected phrase (up to 5 pts)
  // 1 pt per checked formative criterion (up to 5 pts)
  // Total = 15 pts max
  const wordsScore = wordCount >= 30 ? 5 : wordCount >= 15 ? 3 : wordCount > 0 ? 1 : 0;
  const phrasesScore = Math.min(5, detectedPhrases.length);
  const checklistScore = checklistSelected.length;
  const currentTotalScore = Math.min(15, wordsScore + phrasesScore + checklistScore);
  const maxScore = 15;

  const handleSaveSpeech = () => {
    onCompleteTask(currentTotalScore, maxScore);
  };

  const stances: { id: DebateStance; label: string; mk: string; color: string }[] = [
    { id: 'strongly_agree', label: 'Strongly Agree', mk: 'Силно се согласувам', color: 'bg-emerald-600 text-white' },
    { id: 'agree', label: 'Agree', mk: 'Се согласувам', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
    { id: 'neutral', label: 'Balanced / Both Sides', mk: 'Балансирано', color: 'bg-amber-100 text-amber-900 border-amber-300' },
    { id: 'disagree', label: 'Disagree', mk: 'Не се согласувам', color: 'bg-rose-100 text-rose-900 border-rose-300' },
    { id: 'strongly_disagree', label: 'Strongly Disagree', mk: 'Силно не се согласувам', color: 'bg-rose-600 text-white' }
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-linear-to-r from-indigo-950 via-purple-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-purple-400/20 text-purple-200 border border-purple-300/30 text-xs font-black tracking-wider uppercase flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5 text-amber-300" />
                Lesson 17 Speaking Studio
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 text-xs font-black">
                Timed Argument Monologue
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              {studioConfig.title}
            </h2>
            <p className="text-purple-100 text-sm sm:text-base leading-relaxed">
              {studioConfig.subtitle}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[140px] shrink-0">
            <div className="text-xs uppercase tracking-wider text-purple-200 font-bold mb-1">
              Studio Score
            </div>
            <div className="text-3xl font-black text-amber-300">
              {currentTotalScore} <span className="text-sm font-semibold text-purple-200">/ {maxScore} pts</span>
            </div>
            <div className="text-[11px] text-purple-200 mt-1">
              Words ({wordsScore}) + Phrases ({phrasesScore}) + Checklist ({checklistScore})
            </div>
          </div>
        </div>
      </div>

      {/* Step 1: Select Topic & Stance */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
          <span className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black text-xs">
            1
          </span>
          <div>
            <h3 className="text-lg font-black text-slate-900">
              Select Your Debate Topic & Position
            </h3>
            <p className="text-xs text-slate-600">
              Choose one of the 10 visual cards to construct your official spoken monologue.
            </p>
          </div>
        </div>

        {/* Card Picker Dropdown / Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5">
          {cardsConfig.cards.map((c) => {
            const isSelected = c.id === selectedTopicId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedTopicId(c.id);
                  onSelectCard(c.id);
                }}
                className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-purple-600 bg-purple-50 shadow-sm ring-2 ring-purple-400'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black uppercase text-slate-500">
                    Card #{c.number}
                  </span>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-purple-600" />}
                </div>
                <h5 className="font-extrabold text-xs text-slate-900 line-clamp-2">
                  {c.topic}
                </h5>
              </button>
            );
          })}
        </div>

        {/* Chosen Question Banner */}
        <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-purple-300 block mb-1">
              Active Question for Card #{currentCard.number}
            </span>
            <p className="text-base sm:text-lg font-black text-white leading-snug">
              &ldquo;{currentCard.debateQuestion}&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {stances.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => onStanceChange(selectedTopicId, st.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  currentStance === st.id
                    ? `${st.color} shadow-xs ring-2 ring-white`
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step 2: Timed Spoken Challenge */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xs">
              2
            </span>
            <div>
              <h3 className="text-lg font-black text-slate-900">
                Spoken Delivery Challenge Timer
              </h3>
              <p className="text-xs text-slate-600">
                Select your target duration and practice speaking aloud with energy and clear pacing.
              </p>
            </div>
          </div>

          {/* Timer Display */}
          <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-2xl border-2 border-slate-900 shadow-sm">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-lg font-black text-amber-300 min-w-[50px] text-center">
              {timerSecondsLeft}s
            </span>
            <button
              type="button"
              onClick={handlePauseResume}
              className="p-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black cursor-pointer transition-all ml-1"
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={handleResetTimer}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Timer Presets */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-600">Preset Challenge:</span>
          {[30, 60, 90, 120].map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => handleStartTimer(sec)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                timerDuration === sec && !isTimerRunning
                  ? 'bg-amber-400 text-slate-950 border border-slate-900 shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {sec} seconds ({sec >= 60 ? `${sec / 60}m` : 'Rapid'})
            </button>
          ))}
        </div>
      </div>

      {/* Step 3: P.E.E. Argument Composer & Speech Notes */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-xs">
              3
            </span>
            <div>
              <h3 className="text-lg font-black text-slate-900">
                P.E.E. Monologue Composer & Text Portfolio
              </h3>
              <p className="text-xs text-slate-600">
                Write your complete spoken speech notes using Point, Explanation, and Example.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePlayMonologue}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-purple-100 text-purple-900 text-xs font-black transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>{isSpeakingPreview ? 'Stop Speech' : 'Listen via Audio'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyMonologue}
              disabled={!activeNotes.trim()}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs font-black transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
            </button>
          </div>
        </div>

        {/* Real-time Analysis Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-[10px] font-black uppercase text-slate-500 block mb-0.5">
              Word Count
            </span>
            <div className="text-xl font-black text-slate-900">
              {wordCount} <span className="text-xs font-semibold text-slate-500">(Target: 30+ words)</span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-[10px] font-black uppercase text-slate-500 block mb-0.5">
              Target Phrases Used
            </span>
            <div className="text-xl font-black text-purple-700">
              {detectedPhrases.length} <span className="text-xs font-semibold text-slate-500">(Target: 3+ phrases)</span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-[10px] font-black uppercase text-slate-500 block mb-0.5">
              Rubric Checklist
            </span>
            <div className="text-xl font-black text-emerald-700">
              {checklistSelected.length} / 5 <span className="text-xs font-semibold text-slate-500">completed</span>
            </div>
          </div>
        </div>

        {/* Text Area */}
        <div>
          <textarea
            value={activeNotes}
            onChange={(e) => onNotesChange(selectedTopicId, e.target.value)}
            rows={7}
            placeholder={`Model B1+ Monologue Format:
[POINT]: In my honest opinion, ${currentCard.topic.toLowerCase()} is a vital issue. I firmly believe that...
[EXPLANATION]: This is because, while it is true that [opposing reason], having said that, [strong primary reason]...
[EXAMPLE]: For instance, looking at the bigger picture, in countries where this was implemented...
[CONCLUSION]: All things considered, we must adopt a balanced approach that...`}
            className="w-full bg-slate-50 border-2 border-slate-300 focus:border-purple-600 rounded-2xl p-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-purple-400/20"
          />
        </div>

        {/* Detected Phrases Pills */}
        {detectedPhrases.length > 0 && (
          <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center gap-2 flex-wrap">
            <span className="text-xs font-black text-emerald-900 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Detected Debate Connectors:
            </span>
            {detectedPhrases.map((phrase, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-[11px] shadow-xs"
              >
                &ldquo;{phrase}&rdquo;
              </span>
            ))}
          </div>
        )}

        {/* Formative Self-Assessment Checklist */}
        <div className="pt-3 border-t border-slate-200">
          <h4 className="font-black text-sm text-slate-900 mb-3 flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-emerald-600" />
            Formative Orator Self-Assessment Checklist (1 Pt Each)
          </h4>
          <div className="space-y-2.5">
            {checklistItems.map((item) => {
              const isChecked = checklistSelected.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleChecklistItem(item.id)}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-3 cursor-pointer ${
                    isChecked
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                      isChecked
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                  <div>
                    <span className="block leading-snug">{item.text}</span>
                    <span className="text-[10px] text-slate-500 font-normal italic">
                      🇲🇰 {item.mk}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Complete Task 3 Button */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            Make sure you have drafted at least 30 words and checked off your self-assessment items!
          </div>

          <button
            type="button"
            onClick={handleSaveSpeech}
            className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            Save Argument Monologue & Claim Score ({currentTotalScore}/15 Pts)
          </button>
        </div>
      </div>
    </div>
  );
};
