import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  RotateCcw,
  Shuffle,
  Volume2,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  Filter,
  Search,
  Star,
  Check,
  Award,
  Layers,
  ArrowRight,
  FileText,
  Download,
  Printer,
  Loader2,
  Key,
} from 'lucide-react';
import {
  REVISION_40_FLASHCARDS,
  RevisionFlashcardItem,
  RevisionBlankSentence,
} from '../data/revisionFlashcardsData';
import { triggerCelebrationConfetti } from '../utils/confetti';
import {
  generateFlashcardsDocxBlob,
  generateFlashcardsPdfBlob,
  generateAnswerKeyDocxBlob,
  generateAnswerKeyPdfBlob,
  downloadFileBlob,
} from '../utils/flashcardsDocumentGenerator';

interface RevisionFlashcardsTabProps {
  onNavigateToExercises?: () => void;
  onNavigateToExam?: () => void;
}

export const RevisionFlashcardsTab: React.FC<RevisionFlashcardsTabProps> = ({
  onNavigateToExercises,
  onNavigateToExam,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLessonFilter, setSelectedLessonFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showAllHints, setShowAllHints] = useState<boolean>(false);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const [isSpeakingSentenceId, setIsSpeakingSentenceId] = useState<string | null>(null);
  const [isGeneratingDocx, setIsGeneratingDocx] = useState<boolean>(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [isGeneratingKeyDocx, setIsGeneratingKeyDocx] = useState<boolean>(false);
  const [isGeneratingKeyPdf, setIsGeneratingKeyPdf] = useState<boolean>(false);
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState<string | null>(null);

  const handleDownloadWordDoc = async () => {
    try {
      setIsGeneratingDocx(true);
      const blob = await generateFlashcardsDocxBlob();
      downloadFileBlob(blob, 'Revision_40_Flashcards_Sentences.docx');
      setDownloadSuccessMessage('Word document downloaded! (40 cards, 10 per page, sentences only)');
      setTimeout(() => setDownloadSuccessMessage(null), 4500);
    } catch (err) {
      console.error('Failed to generate Word document:', err);
      // Fallback: trigger static file download
      const link = document.createElement('a');
      link.href = '/Revision_40_Flashcards_Sentences.docx';
      link.download = 'Revision_40_Flashcards_Sentences.docx';
      link.click();
    } finally {
      setIsGeneratingDocx(false);
    }
  };

  const handleDownloadPdfDoc = () => {
    try {
      setIsGeneratingPdf(true);
      const blob = generateFlashcardsPdfBlob();
      downloadFileBlob(blob, 'Revision_40_Flashcards_Sentences.pdf');
      setDownloadSuccessMessage('PDF document downloaded! (40 cards, 10 per page, sentences only)');
      setTimeout(() => setDownloadSuccessMessage(null), 4500);
    } catch (err) {
      console.error('Failed to generate PDF document:', err);
      const link = document.createElement('a');
      link.href = '/Revision_40_Flashcards_Sentences.pdf';
      link.download = 'Revision_40_Flashcards_Sentences.pdf';
      link.click();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadAnswerKeyWordDoc = async () => {
    try {
      setIsGeneratingKeyDocx(true);
      const blob = await generateAnswerKeyDocxBlob();
      downloadFileBlob(blob, 'Revision_40_Flashcards_Answer_Key.docx');
      setDownloadSuccessMessage('Answer Key Word doc downloaded! (Includes Quick Reference Sheet & Master Sentences)');
      setTimeout(() => setDownloadSuccessMessage(null), 5000);
    } catch (err) {
      console.error('Failed to generate Answer Key Word document:', err);
      const link = document.createElement('a');
      link.href = '/Revision_40_Flashcards_Answer_Key.docx';
      link.download = 'Revision_40_Flashcards_Answer_Key.docx';
      link.click();
    } finally {
      setIsGeneratingKeyDocx(false);
    }
  };

  const handleDownloadAnswerKeyPdfDoc = () => {
    try {
      setIsGeneratingKeyPdf(true);
      const blob = generateAnswerKeyPdfBlob();
      downloadFileBlob(blob, 'Revision_40_Flashcards_Answer_Key.pdf');
      setDownloadSuccessMessage('Answer Key PDF downloaded! (Cards 1 to 40 complete solutions)');
      setTimeout(() => setDownloadSuccessMessage(null), 5000);
    } catch (err) {
      console.error('Failed to generate Answer Key PDF:', err);
      const link = document.createElement('a');
      link.href = '/Revision_40_Flashcards_Answer_Key.pdf';
      link.download = 'Revision_40_Flashcards_Answer_Key.pdf';
      link.click();
    } finally {
      setIsGeneratingKeyPdf(false);
    }
  };

  // Mastered cards tracker in localStorage
  const [masteredCardIds, setMasteredCardIds] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem('gateway_b1_rev_mastered_cards');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [];
  });

  const toggleMastered = (cardId: number) => {
    setMasteredCardIds((prev) => {
      const next = prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId];
      try {
        localStorage.setItem('gateway_b1_rev_mastered_cards', JSON.stringify(next));
      } catch {}
      if (next.length === 40) {
        triggerCelebrationConfetti({ particleMultiplier: 1.2 });
      }
      return next;
    });
  };

  // Filtered card list
  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REVISION_40_FLASHCARDS.filter((card) => {
      if (selectedCategory !== 'All' && card.category !== selectedCategory) return false;
      if (selectedLessonFilter !== 'All' && String(card.lessonNumber) !== selectedLessonFilter) return false;
      if (!q) return true;

      const titleMatch = card.title.toLowerCase().includes(q) || card.mkTitle.toLowerCase().includes(q);
      const tagMatch = card.lessonTag.toLowerCase().includes(q);
      const sentenceMatch = card.sentences.some(
        (s) =>
          s.sentenceWithBlank.toLowerCase().includes(q) ||
          s.blankAnswer.toLowerCase().includes(q) ||
          s.mkTranslation.toLowerCase().includes(q)
      );
      return titleMatch || tagMatch || sentenceMatch;
    });
  }, [selectedCategory, selectedLessonFilter, searchQuery]);

  // Adjust currentIndex when filter changes
  useEffect(() => {
    if (currentIndex >= filteredCards.length) {
      setCurrentIndex(0);
    }
    setIsFlipped(false);
  }, [filteredCards.length, currentIndex]);

  const currentCard: RevisionFlashcardItem | undefined = filteredCards[currentIndex] || filteredCards[0];

  const handleNext = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % (filteredCards.length || 1));
  }, [filteredCards.length]);

  const handlePrev = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + (filteredCards.length || 1)) % (filteredCards.length || 1));
  }, [filteredCards.length]);

  const handleShuffle = () => {
    if (filteredCards.length <= 1) return;
    const randomIdx = Math.floor(Math.random() * filteredCards.length);
    setCurrentIndex(randomIdx);
    setIsFlipped(false);
  };

  const toggleRevealSingleAnswer = (sentenceId: string) => {
    setRevealedAnswers((prev) => ({
      ...prev,
      [sentenceId]: !prev[sentenceId],
    }));
  };

  const revealAllForCurrentCard = () => {
    if (!currentCard) return;
    const updates: Record<string, boolean> = {};
    currentCard.sentences.forEach((s) => {
      updates[s.id] = true;
    });
    setRevealedAnswers((prev) => ({ ...prev, ...updates }));
  };

  const hideAllForCurrentCard = () => {
    if (!currentCard) return;
    const updates: Record<string, boolean> = {};
    currentCard.sentences.forEach((s) => {
      updates[s.id] = false;
    });
    setRevealedAnswers((prev) => ({ ...prev, ...updates }));
  };

  // Web Speech Synthesis
  const handleSpeak = (text: string, sentenceId?: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.9;
    if (sentenceId) setIsSpeakingSentenceId(sentenceId);
    utterance.onend = () => setIsSpeakingSentenceId(null);
    utterance.onerror = () => setIsSpeakingSentenceId(null);
    window.speechSynthesis.speak(utterance);
  };

  const handleSpeakEntireCard = () => {
    if (!currentCard) return;
    const fullText = `${currentCard.title}. ${currentCard.sentences.map((s, i) => `Sentence ${i + 1}: ${s.fullSentence}`).join('. ')}`;
    handleSpeak(fullText);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === ' ') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Unique categories for filtering
  const allCategories = useMemo(() => {
    const set = new Set<string>();
    REVISION_40_FLASHCARDS.forEach((c) => set.add(c.category));
    return ['All', ...Array.from(set)];
  }, []);

  const isCurrentMastered = currentCard ? masteredCardIds.includes(currentCard.id) : false;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <section className="bg-linear-to-r from-blue-950 via-indigo-950 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] relative overflow-hidden">
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>Curriculum Milestone Deck</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight font-display text-white">
            40 Revision Flashcards: Lessons 1–17
          </h1>

          <p className="mt-2 text-xs sm:text-sm md:text-base text-slate-200 font-medium leading-relaxed max-w-3xl">
            Each flashcard contains 3 or 4 authentic challenge sentences with blank spaces (<code className="text-amber-300 bg-white/10 px-1.5 py-0.5 rounded font-mono">____</code>). Practice identifying the correct forms and structures from context without tense labels!
          </p>

          {/* Quick Metrics Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/20 text-xs font-bold">
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>
                Card {currentIndex + 1} of {filteredCards.length}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/20 text-xs font-bold">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>
                {masteredCardIds.length} / 40 Mastered ({Math.round((masteredCardIds.length / 40) * 100)}%)
              </span>
            </div>

            {onNavigateToExercises && (
              <button
                type="button"
                onClick={onNavigateToExercises}
                className="px-3.5 py-2 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs border border-slate-900 shadow-xs cursor-pointer transition-all flex items-center gap-1.5"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Revision Exercises</span>
              </button>
            )}

            {onNavigateToExam && (
              <button
                type="button"
                onClick={onNavigateToExam}
                className="px-3.5 py-2 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs border border-slate-900 shadow-xs cursor-pointer transition-all flex items-center gap-1.5"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Take 40 Qs Exam</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Practice Sheets: Word (.docx) */}
            <button
              type="button"
              onClick={handleDownloadWordDoc}
              disabled={isGeneratingDocx}
              className="px-3.5 py-2 rounded-2xl bg-white hover:bg-blue-50 text-blue-900 font-black text-xs border border-slate-900 shadow-xs cursor-pointer transition-all flex items-center gap-1.5 disabled:opacity-50"
              title="Download Word Document (40 flashcards, 10 per page, blank sentences only)"
            >
              {isGeneratingDocx ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
              ) : (
                <FileText className="w-3.5 h-3.5 text-blue-600" />
              )}
              <span>{isGeneratingDocx ? 'Generating Word...' : 'Blank Cards (.docx)'}</span>
              <Download className="w-3 h-3 text-blue-500" />
            </button>

            {/* Practice Sheets: PDF (.pdf) */}
            <button
              type="button"
              onClick={handleDownloadPdfDoc}
              disabled={isGeneratingPdf}
              className="px-3.5 py-2 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-black text-xs border border-slate-900 shadow-xs cursor-pointer transition-all flex items-center gap-1.5 disabled:opacity-50"
              title="Download PDF Document (40 flashcards, 10 per page, blank sentences only)"
            >
              {isGeneratingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
              ) : (
                <Download className="w-3.5 h-3.5 text-white" />
              )}
              <span>{isGeneratingPdf ? 'Generating PDF...' : 'Blank Cards (.pdf)'}</span>
            </button>

            {/* Answer Key: Word (.docx) */}
            <button
              type="button"
              onClick={handleDownloadAnswerKeyWordDoc}
              disabled={isGeneratingKeyDocx}
              className="px-3.5 py-2 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black text-xs border border-slate-900 shadow-xs cursor-pointer transition-all flex items-center gap-1.5 disabled:opacity-50 ring-2 ring-emerald-300/70"
              title="Download Official Answer Key Word Document (.docx) for all 40 flashcards"
            >
              {isGeneratingKeyDocx ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-950" />
              ) : (
                <Key className="w-3.5 h-3.5 text-emerald-950" />
              )}
              <span>{isGeneratingKeyDocx ? 'Generating Key...' : 'Answer Key Word Doc (.docx)'}</span>
              <Download className="w-3 h-3 text-emerald-900" />
            </button>

            {/* Answer Key: PDF (.pdf) */}
            <button
              type="button"
              onClick={handleDownloadAnswerKeyPdfDoc}
              disabled={isGeneratingKeyPdf}
              className="px-3.5 py-2 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-black text-xs border border-slate-900 shadow-xs cursor-pointer transition-all flex items-center gap-1.5 disabled:opacity-50"
              title="Download Official Answer Key PDF (.pdf) for all 40 flashcards"
            >
              {isGeneratingKeyPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
              ) : (
                <Key className="w-3.5 h-3.5 text-emerald-200" />
              )}
              <span>{isGeneratingKeyPdf ? 'Generating Key...' : 'Answer Key (.pdf)'}</span>
            </button>
          </div>

          {/* Download Success Alert */}
          {downloadSuccessMessage && (
            <div className="mt-4 inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-md border border-emerald-400/50 text-emerald-100 text-xs font-bold px-3.5 py-2 rounded-2xl animate-in fade-in slide-in-from-top-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>{downloadSuccessMessage}</span>
            </div>
          )}
        </div>

        {/* Decorative Circles */}
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-blue-500/10 pointer-events-none blur-3xl" />
        <div className="absolute -right-8 -bottom-16 w-60 h-60 rounded-full bg-amber-500/10 pointer-events-none blur-3xl" />
      </section>

      {/* Control Bar: Filters, Search & View Controls */}
      <section className="bg-white rounded-3xl p-5 border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cards by topic, grammar word, or sentence content..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 text-slate-900 rounded-2xl font-bold text-xs sm:text-sm border-2 border-slate-200 focus:border-slate-950 focus:bg-white outline-hidden transition-all"
            />
          </div>

          {/* Quick Action Toggles */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowAllHints(!showAllHints)}
              className={`px-3 py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                showAllHints
                  ? 'bg-amber-300 text-slate-950 border-slate-950'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showAllHints ? 'Hints Visible' : 'Show Hints'}</span>
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="px-3 py-2 rounded-xl text-xs font-black bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-300 transition-all cursor-pointer flex items-center gap-1.5"
              title="Pick a random card"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle</span>
            </button>
          </div>
        </div>

        {/* Category & Lesson Filter Ribbons */}
        <div className="space-y-2">
          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 text-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 shrink-0 mr-1">
              Category:
            </span>
            {allCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold border shrink-0 cursor-pointer transition-all ${
                  selectedCategory === cat
                    ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Lessons Filter (1 to 17) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 shrink-0 mr-1">
              Lesson:
            </span>
            <button
              type="button"
              onClick={() => setSelectedLessonFilter('All')}
              className={`px-2.5 py-0.5 rounded-md text-xs font-bold border shrink-0 cursor-pointer ${
                selectedLessonFilter === 'All'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              All (1–17)
            </button>
            {Array.from({ length: 17 }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setSelectedLessonFilter(String(num))}
                className={`px-2.5 py-0.5 rounded-md text-xs font-bold border shrink-0 cursor-pointer ${
                  selectedLessonFilter === String(num)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                L{num}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Flashcard Container */}
      {currentCard ? (
        <section className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] space-y-6">
          {/* Card Meta Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-blue-100 text-blue-900 border border-blue-300">
                Card #{currentCard.id} of 40
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-indigo-50 text-indigo-800 border border-indigo-200">
                {currentCard.lessonTag}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-slate-100 text-slate-700 border border-slate-200">
                {currentCard.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Audio Listen */}
              <button
                type="button"
                onClick={handleSpeakEntireCard}
                className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300 cursor-pointer transition-colors"
                title="Listen to full card with audio"
              >
                <Volume2 className="w-4 h-4" />
              </button>

              {/* Mastered Star Toggle */}
              <button
                type="button"
                onClick={() => toggleMastered(currentCard.id)}
                className={`px-3 py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  isCurrentMastered
                    ? 'bg-amber-100 text-amber-900 border-amber-400'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
                title="Mark this flashcard as mastered"
              >
                <Star className={`w-4 h-4 ${isCurrentMastered ? 'fill-amber-400 text-amber-500' : 'text-slate-400'}`} />
                <span>{isCurrentMastered ? 'Mastered' : 'Mark Mastered'}</span>
              </button>
            </div>
          </div>

          {/* Card Title & Concept Summary */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-display">
              {currentCard.title}
            </h2>
            <div className="text-xs sm:text-sm font-bold text-indigo-700 mt-0.5">
              🇲🇰 {currentCard.mkTitle}
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              {currentCard.ruleOrConceptSummary}
            </p>
          </div>

          {/* Sentences with Blank Space */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                {currentCard.sentences.length} Challenge Sentences (Fill in the blanks):
              </span>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={revealAllForCurrentCard}
                  className="text-blue-700 hover:text-blue-900 font-bold cursor-pointer"
                >
                  Reveal All
                </button>
                <span className="text-slate-300">•</span>
                <button
                  type="button"
                  onClick={hideAllForCurrentCard}
                  className="text-slate-500 hover:text-slate-700 font-bold cursor-pointer"
                >
                  Hide All
                </button>
                <span className="text-slate-300">•</span>
                <button
                  type="button"
                  onClick={handleDownloadAnswerKeyWordDoc}
                  disabled={isGeneratingKeyDocx}
                  className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-black cursor-pointer bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200 transition-colors"
                  title="Download all answers for 40 flashcards in Word (.docx)"
                >
                  <Key className="w-3 h-3 text-emerald-600" />
                  <span>Answer Key (.docx)</span>
                </button>
              </div>
            </div>

            {currentCard.sentences.map((sent, idx) => {
              const isRevealed = revealedAnswers[sent.id] || isFlipped;
              const userVal = userInputs[sent.id] || '';
              const isSpeakingThis = isSpeakingSentenceId === sent.id;

              return (
                <div
                  key={sent.id}
                  className={`p-4 sm:p-5 rounded-2xl border-2 transition-all ${
                    isRevealed
                      ? 'bg-slate-50/80 border-slate-300'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <span className="w-6 h-6 rounded-full bg-slate-950 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>

                      <div className="space-y-2 flex-1">
                        {/* Sentence with blank */}
                        <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                          {isRevealed ? (
                            <span>
                              {sent.sentenceWithBlank.split('____')[0]}
                              <span className="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-950 font-black border border-emerald-300 underline decoration-2 decoration-emerald-500">
                                {sent.blankAnswer}
                              </span>
                              {sent.sentenceWithBlank.split('____')[1]}
                            </span>
                          ) : (
                            sent.sentenceWithBlank
                          )}
                        </div>

                        {/* Interactive Input or Answer Display */}
                        {!isRevealed ? (
                          <div className="flex items-center gap-2 pt-1 max-w-md">
                            <input
                              type="text"
                              value={userVal}
                              onChange={(e) =>
                                setUserInputs((prev) => ({ ...prev, [sent.id]: e.target.value }))
                              }
                              placeholder="Type your answer here..."
                              className="w-full px-3 py-1.5 rounded-xl bg-slate-50 text-slate-900 font-bold text-xs border border-slate-300 focus:border-slate-950 focus:bg-white outline-hidden"
                            />
                            <button
                              type="button"
                              onClick={() => toggleRevealSingleAnswer(sent.id)}
                              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shrink-0 cursor-pointer transition-colors"
                            >
                              Check
                            </button>
                          </div>
                        ) : (
                          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-950 flex items-center justify-between gap-2">
                            <div>
                              <span className="text-[10px] uppercase font-black text-emerald-800 mr-2">
                                Answer:
                              </span>
                              <span>{sent.blankAnswer}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleRevealSingleAnswer(sent.id)}
                              className="text-emerald-700 hover:text-emerald-900 text-xs cursor-pointer font-semibold"
                            >
                              Hide
                            </button>
                          </div>
                        )}

                        {/* Contextual Hint & Macedonian Translation */}
                        {(showAllHints || isRevealed) && (
                          <div className="space-y-1 pt-1 text-xs">
                            <div className="text-slate-600 font-medium">
                              💡 <span className="font-bold text-slate-700">Clue:</span> {sent.hint}
                            </div>
                            <div className="text-indigo-900 font-bold bg-indigo-50/70 p-2 rounded-lg border border-indigo-100">
                              🇲🇰 {sent.mkTranslation}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Sentence Audio */}
                    <button
                      type="button"
                      onClick={() => handleSpeak(sent.fullSentence, sent.id)}
                      className={`p-2 rounded-xl border border-slate-300 cursor-pointer transition-colors ${
                        isSpeakingThis
                          ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                      }`}
                      title="Listen to this sentence"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Exam Caution Alert if available */}
          {currentCard.examCaution && (
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-1">
              <div className="flex items-center gap-2 font-black text-xs text-amber-900">
                <Sparkles className="w-4 h-4 text-amber-700" />
                <span>EXAM MASTERY ADVICE</span>
              </div>
              <p className="text-xs leading-relaxed font-semibold text-amber-900">
                {currentCard.examCaution}
              </p>
            </div>
          )}

          {/* Bottom Card Navigation Bar */}
          <div className="pt-4 border-t-2 border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Card</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center gap-1.5"
              >
                <span>Next Card</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Card Jump Input */}
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
              <span>Go to card:</span>
              <select
                value={currentIndex}
                onChange={(e) => {
                  setCurrentIndex(Number(e.target.value));
                  setIsFlipped(false);
                }}
                className="px-2.5 py-1.5 rounded-xl bg-slate-50 text-slate-900 font-bold border-2 border-slate-300 cursor-pointer outline-hidden"
              >
                {filteredCards.map((c, i) => (
                  <option key={c.id} value={i}>
                    Card #{c.id}: {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-white rounded-3xl p-12 text-center border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] space-y-3">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-black text-slate-900">No flashcards match your current search/filters</h3>
          <p className="text-xs text-slate-500">Try clearing the search query or selecting "All" categories.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedLessonFilter('All');
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs cursor-pointer"
          >
            Reset Filters
          </button>
        </section>
      )}
    </div>
  );
};
