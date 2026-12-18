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
  HelpCircle,
  Lightbulb,
  ThumbsUp,
  ThumbsDown,
  Layers,
  Clock,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Filter,
  CheckSquare,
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
  BestPracticeStrategy,
  Lesson17SpeakingCardsConfig
} from '../types';

interface Lesson17SpeakingCardsTabProps {
  config: Lesson17SpeakingCardsConfig;
  stanceAnswers: Record<string, DebateStance>;
  cardNotes: Record<string, string>;
  completedCards: string[];
  onStanceChange: (cardId: string, stance: DebateStance) => void;
  onNotesChange: (cardId: string, notes: string) => void;
  onToggleCardCompleted: (cardId: string) => void;
  onCompleteTask: (score: number, total: number) => void;
  isCompleted?: boolean;
}

export const Lesson17SpeakingCardsTab: React.FC<Lesson17SpeakingCardsTabProps> = ({
  config,
  stanceAnswers,
  cardNotes,
  completedCards,
  onStanceChange,
  onNotesChange,
  onToggleCardCompleted,
  onCompleteTask,
  isCompleted = false
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCardId, setActiveCardId] = useState<string>(config.cards[0]?.id || 'card-1');
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);
  const [showBestPracticesModal, setShowBestPracticesModal] = useState<boolean>(false);
  const [activeStrategyIndex, setActiveStrategyIndex] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [playingPhraseId, setPlayingPhraseId] = useState<string | null>(null);

  // Timer state for speaking practice
  const [timerDuration, setTimerDuration] = useState<number>(60);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const timerIntervalRef = useRef<number | null>(null);

  // Available categories
  const categories = ['All', ...Array.from(new Set(config.cards.map((c) => c.category)))];

  const filteredCards = selectedCategory === 'All'
    ? config.cards
    : config.cards.filter((c) => c.category === selectedCategory);

  const currentCard = config.cards.find((c) => c.id === activeCardId) || config.cards[0];
  const currentCardIndex = config.cards.findIndex((c) => c.id === activeCardId);

  // Timer logic
  useEffect(() => {
    if (isTimerRunning) {
      timerIntervalRef.current = window.setInterval(() => {
        setTimerSecondsLeft((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isTimerRunning]);

  const handleStartTimer = (duration?: number) => {
    const dur = duration || timerDuration;
    setTimerDuration(dur);
    setTimerSecondsLeft(dur);
    setIsTimerRunning(true);
  };

  const handlePauseResumeTimer = () => {
    setIsTimerRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerSecondsLeft(timerDuration);
  };

  // Text-to-speech audio player
  const speakText = (text: string, phraseId?: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (phraseId) setPlayingPhraseId(phraseId);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.95;
    utterance.onend = () => setPlayingPhraseId(null);
    utterance.onerror = () => setPlayingPhraseId(null);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyNotes = (text: string, cardId: string) => {
    if (!text.trim()) return;
    navigator.clipboard.writeText(text);
    setCopiedId(cardId);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleInsertPhrase = (phraseText: string) => {
    const currentNotes = cardNotes[activeCardId] || '';
    const newNotes = currentNotes.trim()
      ? `${currentNotes.trim()} ${phraseText}`
      : phraseText;
    onNotesChange(activeCardId, newNotes);
  };

  // Score calculation: 2 points per completed/practiced card (up to 20 pts max)
  const score = Math.min(20, completedCards.length * 2);
  const total = 20;

  // Sync completion
  useEffect(() => {
    if (completedCards.length >= 5) {
      onCompleteTask(score, total);
    }
  }, [completedCards.length, score, total, onCompleteTask]);

  const getThemeGradient = (color: string) => {
    switch (color) {
      case 'violet':
        return 'from-violet-500 to-indigo-600 text-white';
      case 'rose':
        return 'from-rose-500 to-pink-600 text-white';
      case 'amber':
        return 'from-amber-400 to-orange-500 text-slate-950';
      case 'emerald':
        return 'from-emerald-500 to-teal-600 text-white';
      case 'sky':
        return 'from-sky-400 to-blue-600 text-white';
      case 'indigo':
        return 'from-indigo-500 to-purple-600 text-white';
      case 'teal':
        return 'from-teal-400 to-cyan-600 text-slate-950';
      case 'orange':
        return 'from-orange-500 to-amber-600 text-white';
      case 'fuchsia':
        return 'from-fuchsia-500 to-purple-600 text-white';
      case 'cyan':
        return 'from-cyan-400 to-sky-600 text-slate-950';
      default:
        return 'from-blue-600 to-indigo-700 text-white';
    }
  };

  const getCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Coins':
        return <Coins className="w-5 h-5" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Gamepad2':
        return <Gamepad2 className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5" />;
      default:
        return <MessageSquare className="w-5 h-5" />;
    }
  };

  const stances: { id: DebateStance; label: string; mk: string; color: string; icon: any }[] = [
    { id: 'strongly_agree', label: 'Strongly Agree', mk: 'Силно се согласувам', color: 'bg-emerald-600 text-white border-emerald-700', icon: ThumbsUp },
    { id: 'agree', label: 'Agree', mk: 'Се согласувам', color: 'bg-emerald-100 text-emerald-900 border-emerald-300', icon: ThumbsUp },
    { id: 'neutral', label: 'In the Middle / Both Sides', mk: 'Неутрален / Двете страни', color: 'bg-amber-100 text-amber-900 border-amber-300', icon: HelpCircle },
    { id: 'disagree', label: 'Disagree', mk: 'Не се согласувам', color: 'bg-rose-100 text-rose-900 border-rose-300', icon: ThumbsDown },
    { id: 'strongly_disagree', label: 'Strongly Disagree', mk: 'Силно не се согласувам', color: 'bg-rose-600 text-white border-rose-700', icon: ThumbsDown }
  ];

  const currentNotes = cardNotes[activeCardId] || '';
  const currentStance = stanceAnswers[activeCardId];
  const isCurrentCardCompleted = completedCards.includes(activeCardId);

  // Check how many of current card's key phrases are in the student's notes
  const usedPhrasesCount = currentCard.keyPhrases.filter((kp) => {
    const keySubstring = kp.phrase.replace('...', '').slice(0, 15).toLowerCase();
    return currentNotes.toLowerCase().includes(keySubstring);
  }).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-violet-900 via-indigo-900 to-blue-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-violet-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-violet-400/20 text-violet-200 border border-violet-300/30 text-xs font-black tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Lesson 17 Speaking Practice
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 text-xs font-black">
                10 Visual Cards
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 text-xs font-black">
                B1+ Speaking & Debating
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              {config.title}
            </h2>
            <p className="text-violet-100 text-sm sm:text-base leading-relaxed">
              {config.subtitle}
            </p>
          </div>

          {/* Right: Progress & Best Practices Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setShowBestPracticesModal(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              <Lightbulb className="w-4 h-4 text-slate-950" />
              <span>Best Practices Guide</span>
            </button>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[140px]">
              <div className="text-xs uppercase tracking-wider text-violet-200 font-bold mb-1">
                Cards Practiced
              </div>
              <div className="text-2xl font-black text-white">
                {completedCards.length} <span className="text-sm font-semibold text-violet-300">/ 10</span>
              </div>
              <div className="text-xs font-bold text-amber-300 mt-1">
                Score: {score} / {total} pts
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Pills & Mode Toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl p-3 border-2 border-slate-900/10 shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-500 shrink-0 ml-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => setIsFocusMode(!isFocusMode)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs border-2 border-slate-900/20 transition-all cursor-pointer ${
              isFocusMode ? 'bg-indigo-100 text-indigo-900' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {isFocusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFocusMode ? 'Show Card Grid' : 'Focus Mode'}</span>
          </button>
        </div>
      </div>

      {/* Main Content Layout */}
      {!isFocusMode && (
        /* Card Thumbnails Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {filteredCards.map((card) => {
            const isSelected = card.id === activeCardId;
            const isDone = completedCards.includes(card.id);
            const stance = stanceAnswers[card.id];

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveCardId(card.id)}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between group ${
                  isSelected
                    ? 'border-violet-600 bg-violet-50/70 shadow-md ring-2 ring-violet-400 -translate-y-1'
                    : 'border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                      #{card.number}
                    </span>
                    {isDone ? (
                      <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    ) : stance ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    ) : null}
                  </div>
                  <h4 className="font-extrabold text-xs text-slate-900 line-clamp-2 mb-1 group-hover:text-violet-700 transition-colors">
                    {card.topic}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-medium">
                    {card.category}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-600 font-bold">
                  <span>{card.keyPhrases.length} phrases</span>
                  <ArrowRight className="w-3 h-3 text-violet-500 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Card Interactive Inspection & Speech Stage */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] overflow-hidden">
        {/* Card Header Bar */}
        <div className={`p-6 sm:p-7 bg-linear-to-r ${getThemeGradient(currentCard.themeColor)} relative`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-current shadow-inner">
                {getCardIcon(currentCard.iconName)}
              </span>
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/20 text-current text-[11px] font-black uppercase tracking-wider">
                    Card #{currentCard.number} • {currentCard.category}
                  </span>
                  {isCurrentCardCompleted && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-black flex items-center gap-1 shadow-xs">
                      <CheckCircle2 className="w-3 h-3" /> Practiced
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                  {currentCard.topic}
                </h3>
              </div>
            </div>

            {/* Next / Prev Navigation Controls */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                disabled={currentCardIndex === 0}
                onClick={() => {
                  if (currentCardIndex > 0) {
                    setActiveCardId(config.cards[currentCardIndex - 1].id);
                  }
                }}
                className="p-2 rounded-xl bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:hover:bg-white/20 text-current font-bold transition-all cursor-pointer"
                title="Previous card"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-black px-2 py-1 bg-black/20 rounded-lg">
                {currentCardIndex + 1} of {config.cards.length}
              </span>
              <button
                type="button"
                disabled={currentCardIndex === config.cards.length - 1}
                onClick={() => {
                  if (currentCardIndex < config.cards.length - 1) {
                    setActiveCardId(config.cards[currentCardIndex + 1].id);
                  }
                }}
                className="p-2 rounded-xl bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:hover:bg-white/20 text-current font-bold transition-all cursor-pointer"
                title="Next card"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Core Debate Question */}
          <div className="mt-5 p-4 rounded-2xl bg-black/25 backdrop-blur-sm border border-white/20">
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/80 mb-1 flex items-center justify-between">
              <span>Central Debate Question</span>
              <button
                type="button"
                onClick={() => speakText(currentCard.debateQuestion, 'question')}
                className="text-white hover:text-amber-200 transition-colors inline-flex items-center gap-1 text-[11px] font-black cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen
              </button>
            </div>
            <p className="text-lg sm:text-xl font-black text-white leading-snug">
              &ldquo;{currentCard.debateQuestion}&rdquo;
            </p>
          </div>
        </div>

        {/* Visual Scene & Guided Prompt */}
        <div className="p-5 sm:p-7 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row items-center gap-4">
          <div className="p-3 bg-amber-100 rounded-2xl text-amber-800 shrink-0">
            <Lightbulb className="w-6 h-6" />
          </div>
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed grow">
            <span className="font-extrabold text-slate-900 block mb-0.5">
              Visual Scene & Context:
            </span>
            {currentCard.visualPrompt}
          </div>
          <div className="shrink-0">
            <span className="inline-block px-3 py-1 rounded-xl bg-white text-slate-700 border border-slate-300 text-xs font-semibold">
              Tip: {currentCard.bestPracticeTip.ruleTitle}
            </span>
          </div>
        </div>

        {/* Body Grid: Pro / Con Arguments & Key Phrases */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Two-Column Debate Arguments (Pro vs Con) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pro Column */}
            <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-emerald-200">
                <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-xs">
                  <ThumbsUp className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-black text-emerald-950 text-sm">
                    In Favor / Affirmative (За)
                  </h4>
                  <p className="text-[11px] text-emerald-700 font-medium">
                    Strong reasons supporting this perspective
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {currentCard.proPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-emerald-950 leading-relaxed">
                    <span className="w-4 h-4 rounded-full bg-emerald-200 text-emerald-800 font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Con Column */}
            <div className="bg-rose-50/70 border-2 border-rose-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-rose-200">
                <span className="w-7 h-7 rounded-xl bg-rose-600 text-white flex items-center justify-center font-black text-xs">
                  <ThumbsDown className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-black text-rose-950 text-sm">
                    Against / Counter-Perspective (Против)
                  </h4>
                  <p className="text-[11px] text-rose-700 font-medium">
                    Critical risks and opposing arguments
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {currentCard.conPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-rose-950 leading-relaxed">
                    <span className="w-4 h-4 rounded-full bg-rose-200 text-rose-800 font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Phrases for This Card */}
          <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
              <div>
                <h4 className="font-black text-slate-900 text-base flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-violet-600" />
                  Key Debate & Opinion Phrases for Card #{currentCard.number}
                </h4>
                <p className="text-xs text-slate-600">
                  Click the speaker to listen, or tap &ldquo;+ Insert&rdquo; to add it directly into your speech notes!
                </p>
              </div>
              <span className="text-xs font-bold text-violet-700 bg-violet-100 px-3 py-1 rounded-full">
                {usedPhrasesCount} / {currentCard.keyPhrases.length} used in your notes
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentCard.keyPhrases.map((kp, idx) => {
                const isPlaying = playingPhraseId === `kp-${idx}`;
                return (
                  <div
                    key={idx}
                    className="p-3.5 bg-white rounded-xl border border-slate-200 hover:border-violet-300 hover:shadow-xs transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-black uppercase tracking-wider text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md">
                          {kp.function}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => speakText(kp.phrase, `kp-${idx}`)}
                            className={`p-1 rounded-md text-slate-500 hover:text-violet-700 hover:bg-violet-50 transition-colors cursor-pointer ${
                              isPlaying ? 'text-violet-600 animate-pulse' : ''
                            }`}
                            title="Listen to pronunciation"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleInsertPhrase(kp.phrase)}
                            className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-violet-600 hover:text-white text-slate-700 text-[10px] font-black transition-all cursor-pointer"
                            title="Insert phrase into speech notes"
                          >
                            + Insert
                          </button>
                        </div>
                      </div>
                      <p className="text-xs font-bold text-slate-900 mb-1 leading-snug">
                        &ldquo;{kp.phrase}&rdquo;
                      </p>
                      <p className="text-[11px] text-slate-500 italic">
                        {kp.mk}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Stance Selector */}
          <div>
            <h4 className="font-black text-slate-900 text-sm mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              What is your personal stance on this question?
            </h4>
            <p className="text-xs text-slate-600 mb-3">
              Choose your position to frame your argument before practicing:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {stances.map((st) => {
                const isSelected = currentStance === st.id;
                const Icon = st.icon;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onStanceChange(activeCardId, st.id)}
                    className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      isSelected
                        ? `${st.color} shadow-md scale-102 font-black ring-2 ring-slate-900`
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-slate-50 font-bold'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs">{st.label}</span>
                    <span className="text-[10px] opacity-75">{st.mk}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Speaking Practice Stage & Speech Notes */}
          <div className="bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 border-2 border-slate-900 shadow-lg">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10">
              <div>
                <h4 className="font-black text-lg text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber-400" />
                  Timed Speaking Challenge & Speech Notes
                </h4>
                <p className="text-xs text-slate-300">
                  Set a timer, practice speaking aloud continuously using the P.E.E. formula, and type your notes.
                </p>
              </div>

              {/* Timer Controls */}
              <div className="flex items-center gap-2 bg-white/10 rounded-2xl p-2 border border-white/15">
                {[30, 60, 90, 120].map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => handleStartTimer(dur)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      timerDuration === dur && !isTimerRunning
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {dur}s
                  </button>
                ))}

                <div className="h-5 w-px bg-white/20 mx-1" />

                <div className="font-mono text-sm font-black px-2 text-amber-300 min-w-[45px] text-center">
                  {timerSecondsLeft}s
                </div>

                <button
                  type="button"
                  onClick={handlePauseResumeTimer}
                  className="p-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black cursor-pointer transition-all"
                  title={isTimerRunning ? 'Pause timer' : 'Start timer'}
                >
                  {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer transition-all"
                  title="Reset timer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Notes Textarea */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>
                  Your argument notes for Card #{currentCard.number} ({currentNotes.split(/\s+/).filter(Boolean).length} words):
                </span>
                {copiedId === activeCardId ? (
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <Check className="w-3 h-3" /> Copied!
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleCopyNotes(currentNotes, activeCardId)}
                    disabled={!currentNotes.trim()}
                    className="hover:text-amber-300 disabled:opacity-40 transition-colors flex items-center gap-1 font-bold cursor-pointer"
                  >
                    <Copy className="w-3 h-3" /> Copy notes
                  </button>
                )}
              </div>

              <textarea
                value={currentNotes}
                onChange={(e) => onNotesChange(activeCardId, e.target.value)}
                placeholder={`Example speech opener:\nIn my honest opinion, ${currentCard.topic.toLowerCase()} is a complex dilemma. While it is true that [reason], having said that, we must also consider [example]...`}
                rows={4}
                className="w-full bg-black/40 border border-white/20 rounded-xl p-3.5 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 font-mono leading-relaxed"
              />

              {/* Action: Mark as practiced */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <div className="text-xs text-slate-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>
                    Aim to speak continuously without awkward dead silence!
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleCardCompleted(activeCardId)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs transition-all cursor-pointer ${
                    isCurrentCardCompleted
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm'
                      : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md hover:-translate-y-0.5'
                  }`}
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>
                    {isCurrentCardCompleted ? 'Completed ✓ Tap to Unmark' : 'Mark This Card Practiced (+2 Pts)'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best Practices Modal / Drawer */}
      {showBestPracticesModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-slate-900 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-amber-100 text-amber-800">
                  <Lightbulb className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Master Orator Best Practices & Strategies
                  </h3>
                  <p className="text-xs text-slate-600">
                    5 essential techniques for B1+ speaking, debating, and expressing opinions
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBestPracticesModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Strategy Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {config.bestPracticeStrategies.map((strat, idx) => (
                <button
                  key={strat.id}
                  type="button"
                  onClick={() => setActiveStrategyIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
                    activeStrategyIndex === idx
                      ? 'bg-violet-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {strat.badge}
                </button>
              ))}
            </div>

            {/* Active Strategy Content */}
            {config.bestPracticeStrategies[activeStrategyIndex] && (
              <div className="space-y-4 bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <div>
                  <span className="text-[11px] font-black uppercase text-violet-700 tracking-wider">
                    {config.bestPracticeStrategies[activeStrategyIndex].badge}
                  </span>
                  <h4 className="text-base font-black text-slate-900 mt-0.5">
                    {config.bestPracticeStrategies[activeStrategyIndex].title}
                  </h4>
                  <p className="text-xs font-semibold text-slate-700 mt-1">
                    {config.bestPracticeStrategies[activeStrategyIndex].principle}
                  </p>
                  <p className="text-[11px] text-slate-500 italic mt-0.5">
                    {config.bestPracticeStrategies[activeStrategyIndex].mkPrinciple}
                  </p>
                </div>

                {/* Steps */}
                <div className="space-y-2 pt-2">
                  {config.bestPracticeStrategies[activeStrategyIndex].steps.map((st, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200">
                      <div className="font-extrabold text-xs text-violet-900 mb-0.5">
                        {st.step}: <span className="font-semibold text-slate-700">{st.desc}</span>
                      </div>
                      <div className="text-xs font-mono text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md mt-1">
                        {st.example}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Do and Don't */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs">
                    <span className="font-black text-emerald-800 block mb-1">
                      ✓ DO:
                    </span>
                    <span className="text-emerald-950 font-medium">
                      {config.bestPracticeStrategies[activeStrategyIndex].doAndDont.doText}
                    </span>
                  </div>
                  <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-xs">
                    <span className="font-black text-rose-800 block mb-1">
                      ✗ DON&apos;T:
                    </span>
                    <span className="text-rose-950 font-medium">
                      {config.bestPracticeStrategies[activeStrategyIndex].doAndDont.dontText}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="text-right pt-2">
              <button
                type="button"
                onClick={() => setShowBestPracticesModal(false)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Close & Return to Practice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
