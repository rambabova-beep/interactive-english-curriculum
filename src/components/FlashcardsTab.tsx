import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Megaphone,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Volume2,
  Video,
  CheckCircle2,
  Play,
  ExternalLink,
  Maximize2,
  Minimize2,
  X
} from 'lucide-react';
import { Flashcard } from '../types';

interface FlashcardsTabProps {
  flashcards: Flashcard[];
  onMasterCountChange?: (count: number) => void;
  isStudyOnly?: boolean;
}

export const FlashcardsTab: React.FC<FlashcardsTabProps> = ({
  flashcards,
  isStudyOnly,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cards, setCards] = useState<Flashcard[]>(flashcards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [accent, setAccent] = useState<'en-GB' | 'en-US'>('en-GB');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [activeVideoVersion, setActiveVideoVersion] = useState<'primary' | 'alternative'>('primary');
  const [isReversedMode, setIsReversedMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Check if current cards include word formation morphology (bare words)
  const hasBareWords = React.useMemo(() => {
    return flashcards.some((f) => !!f.bareWord);
  }, [flashcards]);

  // Available categories if any flashcard has category defined
  const availableCategories = React.useMemo(() => {
    const cats = new Set<string>();
    flashcards.forEach((f) => {
      if (f.category) cats.add(f.category);
    });
    if (cats.size === 0) return [];
    return ['All', ...Array.from(cats)];
  }, [flashcards]);

  // Sync and filter when unit or category changes
  useEffect(() => {
    if (selectedCategory === 'All') {
      setCards(flashcards);
    } else {
      setCards(flashcards.filter((f) => f.category === selectedCategory));
    }
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [flashcards, selectedCategory]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setCards(flashcards);
    } else {
      setCards(flashcards.filter((f) => f.category === cat));
    }
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && !('speechSynthesis' in window)) {
      setSpeechSupported(false);
    }
  }, []);

  const currentCard = cards[currentIndex] || cards[0];

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleNext = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  }, [cards.length]);

  const handlePrev = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  }, [cards.length]);

  const handleShuffle = () => {
    setIsFlipped(false);
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (containerRef.current && !document.fullscreenElement) {
          containerRef.current.requestFullscreen().catch(() => {
            // Graceful fallback: React state handles viewport overlay
          });
        }
      } catch {}
    } else {
      exitFullscreen();
    }
  };

  const exitFullscreen = () => {
    setIsFullscreen(false);
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {}
  };

  // Sync native browser fullscreen exit (e.g. user pressed Esc)
  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Lock body scroll when fullscreen is active
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const playVoice = (e?: React.MouseEvent, overrideText?: string) => {
    if (e) e.stopPropagation();
    if (!currentCard || typeof window === 'undefined') return;

    let textToSpeak = overrideText;
    if (!textToSpeak) {
      if (currentCard.bareWord) {
        if (!isReversedMode) {
          // Normal mode: front is bare word, back is suffixed word
          textToSpeak = isFlipped ? currentCard.word : currentCard.bareWord;
        } else {
          // Reversed mode: front is suffixed word, back is bare word
          textToSpeak = isFlipped ? currentCard.bareWord : currentCard.word;
        }
      } else {
        textToSpeak = currentCard.word;
      }
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = accent;
      utterance.rate = 0.88;
      utterance.pitch = 1.05;

      const voices = window.speechSynthesis.getVoices();
      const targetVoice = voices.find(
        (v) =>
          v.lang.startsWith(accent) &&
          (v.name.includes('Female') ||
            v.name.includes('Natural') ||
            v.name.includes('Google') ||
            v.name.includes('Samantha') ||
            v.name.includes('Victoria'))
      ) || voices.find((v) => v.lang.startsWith(accent));

      if (targetVoice) {
        utterance.voice = targetVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } else {
      setSpeechSupported(false);
    }
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        playVoice();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape' && isFullscreen) {
        e.preventDefault();
        exitFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, currentCard, isFlipped, isReversedMode, isFullscreen]);

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md overflow-y-auto p-4 sm:p-6 sm:py-8 flex flex-col justify-between text-slate-900 animate-in fade-in duration-200'
          : 'max-w-3xl mx-auto space-y-6'
      }
    >
      {/* Dedicated Fullscreen Top Bar */}
      {isFullscreen && (
        <div className="w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 border-2 border-slate-700/80 p-3 sm:p-4 rounded-2xl shadow-xl text-white mb-2">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-400 text-slate-950 shadow-xs">
              Fullscreen Study Mode
            </span>
            <span className="text-xs sm:text-sm font-bold text-slate-200">
              Card {currentIndex + 1} of {cards.length}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {hasBareWords && (
              <button
                onClick={() => {
                  setIsReversedMode((prev) => !prev);
                  setIsFlipped(false);
                }}
                className="flex items-center gap-1.5 text-xs font-black text-slate-900 bg-emerald-300 hover:bg-emerald-400 border border-slate-900 px-3 py-1.5 rounded-full cursor-pointer shadow-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isReversedMode ? 'Suffix ➔ Bare' : 'Bare ➔ Suffix'}</span>
              </button>
            )}

            <button
              onClick={handleShuffle}
              title="Shuffle cards"
              className="flex items-center gap-1 text-xs font-bold text-slate-900 bg-amber-200 hover:bg-amber-300 px-3 py-1.5 rounded-full cursor-pointer shadow-xs"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle</span>
            </button>

            <button
              onClick={exitFullscreen}
              title="Exit Fullscreen (Esc)"
              className="flex items-center gap-1.5 text-xs font-black text-white bg-red-600 hover:bg-red-700 border-2 border-slate-900 px-3.5 py-1.5 rounded-full shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Exit Fullscreen (Esc)</span>
            </button>
          </div>
        </div>
      )}

      {/* Study-Only Notice Banner (only in regular mode) */}
      {!isFullscreen && isStudyOnly && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-gradient-to-r from-sky-50 to-blue-50 border-2 border-sky-200 text-sky-950 px-4 py-3 rounded-2xl shadow-xs">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-sky-600 text-white shadow-2xs">
              Exercise 1 • Study Only
            </span>
            <span className="font-bold text-xs sm:text-sm text-slate-900">
              Vocabulary & Idioms Flashcards (Ungraded — No Points)
            </span>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Review words & pronunciation at your own pace.
          </span>
        </div>
      )}

      {/* Word Formation Notice Banner (only in regular mode) */}
      {!isFullscreen && hasBareWords && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-gradient-to-r from-amber-50 via-yellow-50 to-emerald-50 border-2 border-slate-900 text-slate-900 px-4 py-3 rounded-2xl shadow-[0_3px_0_0_#0f172a]">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 border border-slate-900 shadow-2xs">
              🌱 Suffix Morphology Flashcards
            </span>
            <span className="font-black text-xs sm:text-sm text-slate-900">
              {isReversedMode
                ? 'Front: Word with Suffix ➔ Back: Bare Root Word'
                : 'Front: Bare Root Word ➔ Back: Word with Suffix'}
            </span>
          </div>
          <span className="text-xs text-slate-700 font-bold">
            One side bare root word • Other side word with suffix &amp; spelling rules
          </span>
        </div>
      )}

      {/* Category Filter Chips Bar (only in regular mode) */}
      {!isFullscreen && availableCategories.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[11px] font-black text-slate-600 uppercase tracking-wider shrink-0 pl-1">
            Filter:
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            {availableCategories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer border-2 border-slate-900 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                      : 'bg-white hover:bg-sky-100 text-slate-800 shadow-[0_2px_0_0_#0f172a] active:translate-y-0.5'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Top Controls & Voice Config Bar (only in regular mode) */}
      {!isFullscreen && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white/90 backdrop-blur-xs p-3.5 sm:p-4 rounded-[20px] border-2 border-slate-900/10 shadow-[0_6px_0_0_rgba(15,23,42,0.05)]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-600 uppercase tracking-wider pl-1">
              Voice Accent:
            </span>
            <select
              value={accent}
              onChange={(e) => setAccent(e.target.value as 'en-GB' | 'en-US')}
              className="text-xs font-extrabold bg-sky-50 hover:bg-sky-100 border-2 border-slate-900 rounded-full px-3 py-1.5 text-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
            >
              <option value="en-GB">British English (en-GB)</option>
              <option value="en-US">American English (en-US)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {hasBareWords && (
              <button
                onClick={() => {
                  setIsReversedMode((prev) => !prev);
                  setIsFlipped(false);
                }}
                title="Toggle Flashcard Study Direction"
                className="flex items-center gap-1.5 text-xs font-black text-slate-800 bg-emerald-100 hover:bg-emerald-200 border-2 border-slate-900 px-3.5 py-1.5 rounded-full shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-emerald-800" />
                <span>
                  {isReversedMode
                    ? 'Mode: Suffix ➔ Bare'
                    : 'Mode: Bare ➔ Suffix'}
                </span>
              </button>
            )}

            <button
              onClick={handleShuffle}
              title="Shuffle cards"
              className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 bg-amber-100 hover:bg-amber-200 border-2 border-slate-900 px-3.5 py-1.5 rounded-full shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle Cards</span>
            </button>

            <button
              onClick={toggleFullscreen}
              title="Open Fullscreen Study Mode (F)"
              className="flex items-center gap-1.5 text-xs font-black text-slate-900 bg-sky-100 hover:bg-sky-200 border-2 border-slate-900 px-3.5 py-1.5 rounded-full shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-blue-700" />
              <span>Fullscreen (F)</span>
            </button>
          </div>
        </div>
      )}

      {/* 3D Interactive Practice Card */}
      <div className={`flex items-center justify-center gap-3 sm:gap-6 w-full ${isFullscreen ? 'my-auto py-2' : ''}`}>
        {isFullscreen && (
          <button
            type="button"
            onClick={handlePrev}
            title="Previous Card (Left Arrow)"
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white/95 hover:bg-white text-slate-900 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-x-0.5 active:translate-x-0.5 transition-all cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div
          id="flashcard-interactive"
          onClick={currentCard?.isVideoCard ? undefined : handleFlip}
          className={`w-full select-none perspective-1000 group ${
            isFullscreen ? 'max-w-2xl' : 'max-w-xl'
          } ${
            currentCard?.isVideoCard
              ? 'min-h-[560px] cursor-default'
              : isFullscreen
              ? 'min-h-[460px] sm:min-h-[500px] cursor-pointer'
              : 'min-h-[440px] sm:min-h-[460px] cursor-pointer'
          }`}
          role="button"
          tabIndex={0}
          aria-label={`Interactive Practice Card: ${currentCard?.bareWord || currentCard?.word}. Click or press space to flip.`}
        >
          <div
            className={`relative w-full h-full text-center transition-transform duration-500 transform-style-3d ${
              isFullscreen ? 'min-h-[460px] sm:min-h-[500px]' : 'min-h-[440px] sm:min-h-[460px]'
            } ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* FRONT SIDE: Vibrant School-Bus Yellow Card */}
            <div className="absolute inset-0 w-full h-full backface-hidden rounded-[24px] p-5 sm:p-7 flex flex-col justify-between items-center bg-amber-300 border-3 border-slate-900 shadow-[0_10px_0_0_#0f172a] transition-all group-hover:-translate-y-1 group-hover:shadow-[0_12px_0_0_#0f172a] overflow-y-auto">
              {/* Card Header: White Inner Pill Badge */}
              <div className="w-full flex justify-between items-center">
                <span className="bg-white text-slate-950 font-black text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
                  {currentCard?.isVideoCard
                    ? 'VIDEO MASTERCLASS'
                    : currentCard?.bareWord
                    ? !isReversedMode
                      ? '🌱 BARE ROOT WORD'
                      : `✨ WORD WITH SUFFIX (${currentCard.suffix || currentCard.type})`
                    : currentCard?.category || (currentCard?.type?.toLowerCase().includes('tense') ? 'GRAMMAR USAGE' : currentCard?.type || 'VOCABULARY')}
                </span>
                <span className="bg-white/90 text-slate-900 text-xs font-black px-3 py-1 rounded-full border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
                  {cards.length > 0 ? `${currentIndex + 1} / ${cards.length}` : '0 / 0'}
                </span>
              </div>

              {/* VIDEO CARD FRONT */}
              {currentCard?.isVideoCard ? (
                <div
                  className="w-full my-auto px-1 flex flex-col items-center gap-2.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="flex items-center gap-2">
                      <Video className="w-5 h-5 text-red-600 animate-pulse" />
                      <h2 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight">
                        {currentCard.word}
                      </h2>
                    </div>
                    <p className="text-xs text-slate-800 font-bold mt-0.5">
                      {currentCard.def}
                    </p>
                  </div>

                  {/* Video switcher & External link bar */}
                  <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-white/80 p-2 rounded-xl border-2 border-slate-900">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setActiveVideoVersion('primary')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                          activeVideoVersion === 'primary'
                            ? 'bg-blue-600 text-white shadow-[0_2px_0_0_#0f172a]'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                        }`}
                      >
                        {currentCard.primaryVideoLabel || 'Quick Lesson (1:11)'}
                      </button>
                      {currentCard.alternativeVideoUrl && (
                        <button
                          type="button"
                          onClick={() => setActiveVideoVersion('alternative')}
                          className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                            activeVideoVersion === 'alternative'
                              ? 'bg-blue-600 text-white shadow-[0_2px_0_0_#0f172a]'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                          }`}
                        >
                          {currentCard.alternativeVideoLabel || '40-Sec Quick Rule'}
                        </button>
                      )}
                    </div>

                    <a
                      href={
                        activeVideoVersion === 'alternative' && currentCard.alternativeVideoExternalUrl
                          ? currentCard.alternativeVideoExternalUrl
                          : currentCard.videoExternalUrl || 'https://www.youtube.com/watch?v=6aiXzsyEvAA'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs px-3 py-1 rounded-lg border border-slate-900 shadow-[0_2px_0_0_#0f172a] transition-all cursor-pointer"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Embed Iframe Container */}
                  <div className="w-full aspect-video rounded-xl overflow-hidden border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] bg-black">
                    <iframe
                      src={
                        activeVideoVersion === 'alternative' && currentCard.alternativeVideoUrl
                          ? currentCard.alternativeVideoUrl
                          : currentCard.videoUrl || 'https://www.youtube-nocookie.com/embed/6aiXzsyEvAA'
                      }
                      title={currentCard.videoTitle || 'Present Perfect Simple vs Continuous (Under 2 min)'}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="w-full h-full border-0"
                    />
                  </div>

                  {/* Key Takeaways */}
                  {currentCard.videoTakeaways && currentCard.videoTakeaways.length > 0 && (
                    <div className="w-full bg-white/95 rounded-xl border-2 border-slate-900 p-3 text-left text-xs font-semibold text-slate-900 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black uppercase text-blue-900 tracking-wider">
                          Key Rules from Video:
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (!window.speechSynthesis) return;
                            window.speechSynthesis.cancel();
                            const summaryText = currentCard.videoTakeaways?.join('. ') || '';
                            const u = new SpeechSynthesisUtterance(summaryText);
                            u.lang = accent;
                            window.speechSynthesis.speak(u);
                          }}
                          className="flex items-center gap-1 text-[11px] font-bold text-slate-700 hover:text-blue-700 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Listen Rules</span>
                        </button>
                      </div>
                      {currentCard.videoTakeaways.map((t, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-slate-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{t}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Flip button specifically for video card */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFlip();
                    }}
                    className="mt-1 inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-950 font-black text-xs px-4 py-1.5 rounded-full border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>View Macedonian Grammar Summary</span>
                  </button>
                </div>
              ) : currentCard?.bareWord ? (
                /* BARE WORD OR SUFFIX WORD (WORD FORMATION MORPHOLOGY) */
                <div className="my-auto flex flex-col items-center px-2 py-2 w-full animate-in fade-in duration-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-black uppercase tracking-wider bg-white/95 text-slate-900 px-3.5 py-1 rounded-full border-2 border-slate-900 shadow-xs">
                      {!isReversedMode
                        ? `Base Form • ${currentCard.rootType || 'Root'}`
                        : `Derived • ${currentCard.type.toUpperCase()}`}
                    </span>
                  </div>

                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight font-display mb-3 drop-shadow-xs">
                    {!isReversedMode ? currentCard.bareWord : currentCard.word}
                  </h2>

                  {/* Suffix Challenge Box */}
                  <div className="w-full max-w-md bg-white/95 p-3 sm:p-4 rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] my-2 text-center space-y-1.5">
                    <div className="text-[11px] font-black uppercase text-amber-900 tracking-wider flex items-center justify-center gap-1.5 flex-wrap">
                      <span>🧩 Morphological Challenge:</span>
                      <span className="bg-amber-100 text-amber-950 px-2 py-0.5 rounded-md border border-amber-300 font-black">
                        {!isReversedMode
                          ? `Form a ${currentCard.type.toUpperCase()}`
                          : `Identify Bare Root Word`}
                      </span>
                    </div>
                    {!isReversedMode ? (
                      <p className="text-xs sm:text-sm font-black text-slate-900">
                        Target Suffix:{' '}
                        <span className="text-blue-800 font-mono bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-300">
                          {currentCard.suffix || '???'}
                        </span>
                      </p>
                    ) : (
                      <p className="text-xs sm:text-sm font-bold text-slate-800">
                        What is the base root before adding suffix{' '}
                        <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                          {currentCard.suffix}
                        </span>
                        ?
                      </p>
                    )}
                    <p className="text-[11px] text-slate-600 font-bold italic">
                      Click the card or press Space to reveal the other side!
                    </p>
                  </div>

                  {/* Megaphone Audio Button */}
                  <button
                    type="button"
                    onClick={(e) =>
                      playVoice(
                        e,
                        !isReversedMode ? currentCard.bareWord : currentCard.word
                      )
                    }
                    title="Listen pronunciation"
                    className={`mt-2 flex items-center gap-2 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-900 border-2 border-slate-900 rounded-full px-4 py-2 font-black text-xs sm:text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer ${
                      isSpeaking ? 'ring-2 ring-blue-600 scale-105' : ''
                    }`}
                  >
                    <Megaphone className="w-4 h-4 text-slate-900 fill-amber-300" />
                    <span>
                      Listen{' '}
                      {!isReversedMode
                        ? `Bare Word (${currentCard.bareWord})`
                        : `Word (${currentCard.word})`}
                    </span>
                  </button>
                </div>
              ) : (
                /* Card Center: High-contrast Bold Sans-Serif Typography (Standard) */
                <div className="my-auto flex flex-col items-center px-2 py-2 w-full">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight font-display mb-2 leading-tight">
                    {currentCard?.word}
                  </h2>

                  {/* Formula Box (if present) */}
                  {currentCard?.formula && (
                    <div className="bg-slate-950 text-amber-300 font-mono text-xs sm:text-sm font-black px-4 py-1.5 rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] my-2">
                      {currentCard.formula}
                    </div>
                  )}

                  {/* Contrast Pair Box (if present) */}
                  {currentCard?.contrastPair && (
                    <div className="w-full max-w-md bg-white/90 p-2.5 rounded-2xl border-2 border-slate-900 shadow-[0_3px_0_0_rgba(15,23,42,0.2)] my-2 text-left space-y-2">
                      <div className="p-2 rounded-xl bg-sky-50 border border-sky-300">
                        <span className="text-[10px] font-black uppercase text-sky-800 bg-sky-200 px-2 py-0.5 rounded-full inline-block mb-1">
                          {currentCard.contrastPair.labelA}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 italic">
                          &ldquo;{currentCard.contrastPair.sentenceA}&rdquo;
                        </p>
                      </div>
                      <div className="p-2 rounded-xl bg-purple-50 border border-purple-300">
                        <span className="text-[10px] font-black uppercase text-purple-800 bg-purple-200 px-2 py-0.5 rounded-full inline-block mb-1">
                          {currentCard.contrastPair.labelB}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 italic">
                          &ldquo;{currentCard.contrastPair.sentenceB}&rdquo;
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Usage Focus */}
                  {currentCard?.usageFocus && (
                    <div className="text-xs sm:text-sm font-extrabold text-slate-800 bg-white/80 px-3 py-1 rounded-xl border border-slate-900/30 my-1 max-w-md">
                      🎯 {currentCard.usageFocus}
                    </div>
                  )}

                  {currentCard?.type && currentCard.type !== 'GRAMMAR USAGE' && !currentCard?.formula && (
                    <span className="text-xs font-extrabold text-slate-800 bg-amber-200/80 px-2.5 py-1 rounded-lg border border-slate-900/20 mb-2">
                      {currentCard.type}
                    </span>
                  )}

                  {/* Illustrated Megaphone Action Button */}
                  <button
                    type="button"
                    onClick={playVoice}
                    title="Listen Pronunciation"
                    className={`mt-2 flex items-center gap-2 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-900 border-2 border-slate-900 rounded-full px-4 py-2 font-black text-xs sm:text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer ${
                      isSpeaking ? 'ring-2 ring-blue-600 scale-105' : ''
                    }`}
                  >
                    <Megaphone className="w-4 h-4 text-slate-900 fill-amber-300" />
                    <span>Listen Audio</span>
                  </button>
                </div>
              )}

              {/* Bottom Flip Hint */}
              <div className="flex items-center gap-1.5 text-xs text-slate-900 font-black bg-white/80 px-3.5 py-1 rounded-full border border-slate-900/30">
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  {currentCard?.bareWord
                    ? !isReversedMode
                      ? 'Click card or press Space to see word with suffix ➔'
                      : 'Click card or press Space to see bare root word ➔'
                    : 'Click card or press Space to see explanation & Macedonian'}
                </span>
              </div>
            </div>

            {/* BACK SIDE: Playful High-School Mint/Cream Card */}
            <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-[24px] p-5 sm:p-7 flex flex-col justify-between items-center bg-teal-100 border-3 border-slate-900 shadow-[0_10px_0_0_#0f172a] overflow-y-auto">
              <div className="w-full flex justify-between items-center">
                <span className="bg-white text-slate-950 font-black text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
                  {currentCard?.bareWord
                    ? !isReversedMode
                      ? `✨ WORD WITH SUFFIX (${currentCard.suffix || currentCard.type})`
                      : '🌱 BARE ROOT WORD'
                    : 'Macedonian Explanation'}
                </span>
                <span className="bg-white/90 text-teal-900 text-xs font-black px-3 py-1 rounded-full border-2 border-slate-900">
                  {currentCard?.bareWord
                    ? !isReversedMode
                      ? `Root: ${currentCard.bareWord}`
                      : `Derived: ${currentCard.word}`
                    : currentCard?.word}
                </span>
              </div>

              {currentCard?.bareWord ? (
                /* BACK SIDE FOR BARE WORD / SUFFIX CARD */
                <div className="my-auto text-center px-2 py-1 w-full max-w-lg animate-in fade-in duration-200">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <span className="text-[11px] font-black uppercase tracking-wider bg-teal-200/90 text-teal-950 px-3 py-0.5 rounded-full border border-teal-800/30">
                      {!isReversedMode
                        ? `Derived ${currentCard.type.toUpperCase()}`
                        : `Base Form (${currentCard.rootType || 'Root'})`}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight mb-2 font-display">
                    {!isReversedMode ? currentCard.word : currentCard.bareWord}
                  </h3>

                  {/* Morphological equation box */}
                  <div className="bg-white p-2.5 sm:p-3 rounded-2xl border-2 border-slate-900 shadow-[0_3px_0_0_rgba(15,23,42,0.15)] my-2 text-center space-y-1.5">
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap text-xs sm:text-sm font-black font-mono text-slate-900">
                      <span className="bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-lg border border-amber-300">
                        {currentCard.bareWord}
                      </span>
                      <span className="text-teal-700 font-extrabold">+</span>
                      <span className="bg-teal-200 text-teal-900 px-2.5 py-0.5 rounded-lg border border-teal-400">
                        {currentCard.suffix}
                      </span>
                      <span className="text-slate-400">➔</span>
                      <span className="bg-emerald-100 text-emerald-950 px-2.5 py-0.5 rounded-lg border border-emerald-400 font-black">
                        {currentCard.word}
                      </span>
                      <span className="text-[11px] font-sans font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-300">
                        ({currentCard.type})
                      </span>
                    </div>

                    {currentCard.spellingRule && (
                      <div className="text-[11px] sm:text-xs font-bold text-amber-950 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200 text-left sm:text-center">
                        📝 <span className="font-black">Spelling Rule:</span> {currentCard.spellingRule}
                      </div>
                    )}
                  </div>

                  {/* Audio speech button */}
                  <div className="flex justify-center mb-1.5">
                    <button
                      type="button"
                      onClick={(e) =>
                        playVoice(
                          e,
                          !isReversedMode ? currentCard.word : currentCard.bareWord
                        )
                      }
                      title="Listen audio"
                      className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-900 text-xs font-black px-3.5 py-1.5 rounded-full border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-teal-700" />
                      <span>
                        Listen{' '}
                        {!isReversedMode
                          ? `Suffixed Word (${currentCard.word})`
                          : `Bare Word (${currentCard.bareWord})`}
                      </span>
                    </button>
                  </div>

                  {/* Macedonian Translation */}
                  <div className="text-base sm:text-lg font-black text-teal-950 mb-0.5">
                    🇲🇰 {currentCard.mk}
                  </div>

                  {/* English definition */}
                  <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed max-w-md mx-auto">
                    {currentCard.def}
                  </p>

                  {/* Example in context */}
                  {currentCard.example && (
                    <div className="mt-2 bg-white/95 p-2.5 rounded-2xl border-2 border-slate-900 shadow-[0_2px_0_0_rgba(15,23,42,0.1)] text-left">
                      <span className="text-[10px] font-black uppercase text-teal-800 tracking-wider block mb-0.5">
                        Example in Context:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-900 font-semibold italic">
                        &ldquo;{currentCard.example}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                /* Standard Back Side */
                <div className="my-auto text-center px-2 py-2 w-full max-w-lg">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-teal-950 tracking-tight mb-2 font-display">
                    {currentCard?.mk}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-800 font-bold leading-relaxed mt-1">
                    {currentCard?.def}
                  </p>

                  {currentCard?.formula && (
                    <div className="bg-white p-2 rounded-xl border-2 border-slate-900 shadow-[0_2px_0_0_rgba(15,23,42,0.15)] my-2 font-mono text-xs font-black text-teal-950">
                      Формула: {currentCard.formula}
                    </div>
                  )}

                  {currentCard?.example && (
                    <div className="mt-2 bg-white p-3 rounded-2xl border-2 border-slate-900 shadow-[0_3px_0_0_rgba(15,23,42,0.15)] text-left">
                      <span className="text-[10px] font-black uppercase text-teal-800 tracking-wider block mb-0.5">
                        Example in Context:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-900 font-semibold italic">
                        &ldquo;{currentCard.example}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFlip();
                }}
                className="flex items-center gap-1.5 text-xs text-teal-950 font-black bg-white/90 hover:bg-white px-4 py-1.5 rounded-full border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer transition-all hover:-translate-y-0.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  {currentCard?.bareWord
                    ? !isReversedMode
                      ? `Flip back to Bare Word (${currentCard.bareWord})`
                      : `Flip back to Suffixed Word (${currentCard.word})`
                    : currentCard?.isVideoCard
                    ? 'Back to Video Lesson'
                    : 'Click to flip back to English'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {isFullscreen && (
          <button
            type="button"
            onClick={handleNext}
            title="Next Card (Right Arrow)"
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white/95 hover:bg-white text-slate-900 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:translate-x-0.5 active:translate-x-0.5 transition-all cursor-pointer shrink-0"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Card Navigation Controls & Bottom Area */}
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-4 sm:mt-6">
          <button
            id="fc-btn-prev"
            onClick={handlePrev}
            className="flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-900 font-black px-4 sm:px-5 py-2.5 rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="px-4 py-2 bg-amber-300 border-2 border-slate-900 rounded-2xl text-sm font-black text-slate-950 shadow-[0_4px_0_0_#0f172a]">
            {currentIndex + 1} / {cards.length}
          </div>

          <button
            id="fc-btn-next"
            onClick={handleNext}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-black px-4 sm:px-5 py-2.5 rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer text-sm"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Keyboard hints */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-700 mt-4 text-center bg-white/85 px-4 py-2 rounded-full border-2 border-slate-900/20 shadow-xs">
          <span className="font-black text-slate-900">Shortcuts:</span>
          <kbd className="px-2 py-0.5 bg-white rounded-md border border-slate-900 text-slate-900 text-[11px] font-black shadow-2xs">
            Space
          </kbd>{' '}
          Flip &bull;{' '}
          <kbd className="px-2 py-0.5 bg-white rounded-md border border-slate-900 text-slate-900 text-[11px] font-black shadow-2xs">
            &larr; / &rarr;
          </kbd>{' '}
          Prev / Next &bull;{' '}
          <kbd className="px-2 py-0.5 bg-white rounded-md border border-slate-900 text-slate-900 text-[11px] font-black shadow-2xs">
            P
          </kbd>{' '}
          Audio &bull;{' '}
          <kbd className="px-2 py-0.5 bg-white rounded-md border border-slate-900 text-slate-900 text-[11px] font-black shadow-2xs">
            F
          </kbd>{' '}
          {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          {isFullscreen && (
            <>
              {' '}&bull;{' '}
              <kbd className="px-2 py-0.5 bg-white rounded-md border border-slate-900 text-slate-900 text-[11px] font-black shadow-2xs">
                Esc
              </kbd>{' '}
              Exit
            </>
          )}
        </div>
      </div>
    </div>
  );
};
