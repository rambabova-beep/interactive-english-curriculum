import React, { useState, useEffect, useRef } from 'react';
import {
  Languages,
  Sparkles,
  ArrowLeftRight,
  Volume2,
  Copy,
  Check,
  X,
  History,
  Trash2,
  Lightbulb,
  BookOpen,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  GraduationCap,
  Download,
  Search,
} from 'lucide-react';
import { AITranslationResult, TranslationHistoryItem } from '../types';

interface AITranslateBarProps {
  activeUnitId?: string;
  isOpen: boolean;
  onToggleOpen: () => void;
  onClose?: () => void;
}

const SUPPORTED_LANGUAGES = [
  { code: 'mk', label: 'Macedonian (Македонски)', flag: '🇲🇰', ttsLang: 'mk-MK' },
  { code: 'en', label: 'English', flag: '🇬🇧', ttsLang: 'en-GB' },
  { code: 'de', label: 'German (Deutsch)', flag: '🇩🇪', ttsLang: 'de-DE' },
  { code: 'es', label: 'Spanish (Español)', flag: '🇪🇸', ttsLang: 'es-ES' },
  { code: 'fr', label: 'French (Français)', flag: '🇫🇷', ttsLang: 'fr-FR' },
  { code: 'it', label: 'Italian (Italiano)', flag: '🇮🇹', ttsLang: 'it-IT' },
  { code: 'tr', label: 'Turkish (Türkçe)', flag: '🇹🇷', ttsLang: 'tr-TR' },
  { code: 'sq', label: 'Albanian (Shqip)', flag: '🇦🇱', ttsLang: 'sq-AL' },
  { code: 'sr', label: 'Serbian (Српски)', flag: '🇷🇸', ttsLang: 'sr-RS' },
];

const UNIT_KEY_TERMS: Record<string, string[]> = {
  unit1: ['affectionate', 'arrogant', 'bossy', 'cheerful', 'reliable', 'sensitive', 'stocky', 'medium-height'],
  unit2: ['usually', 'currently', 'at the moment', 'listen!', 'always', 'rarely', 'every week'],
  unit3: ['acquaintance', 'soulmate', 'quarrel', 'loyalty', 'betrayal', 'misunderstanding', 'closeness'],
  unit4: ['see eye to eye', 'turn a blind eye', 'cold shoulder', 'take for granted', 'break the ice', 'get along'],
  unit5: ['have lived', 'since 2018', 'for five years', 'already finished', 'yet', 'just arrived', 'so far'],
  unit6: ['skyline', 'bustling', 'skyscrapers', 'contemporary', 'urban sprawl', 'pedestrian precinct'],
  unit7: ['down-to-earth', 'open-minded', 'well-dressed', 'self-disciplined', 'broad-minded', 'kind-hearted'],
  unit9: ['request the pleasure of your company', 'cordially invited', 'RSVP by', 'fancy coming along?', 'bring a plus-one', 'dress code: black tie'],
};

export const AITranslateBar: React.FC<AITranslateBarProps> = ({
  activeUnitId = 'unit1',
  isOpen,
  onToggleOpen,
  onClose,
}) => {
  const [inputText, setInputText] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('mk');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AITranslationResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<TranslationHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_translation_history');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const inputRef = useRef<HTMLInputElement>(null);

  // Save history on changes
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_translation_history', JSON.stringify(history.slice(0, 30)));
    } catch {}
  }, [history]);

  // Global keyboard shortcut: Ctrl+T or Alt+T to focus and open translate bar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.altKey) && (e.key === 't' || e.key === 'T')) {
        e.preventDefault();
        if (!isOpen) {
          onToggleOpen();
        }
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggleOpen]);

  // Text selection handler: enable quick translate if user selects text on screen
  const [floatingSelection, setFloatingSelection] = useState<{ text: string; x: number; y: number } | null>(null);

  useEffect(() => {
    const handleMouseUp = (e: MouseEvent) => {
      // Don't trigger if clicking inside the translate bar itself
      const target = e.target as HTMLElement;
      if (target.closest('#ai-translate-bar-container')) return;

      const selection = window.getSelection()?.toString().trim();
      if (selection && selection.length >= 2 && selection.length <= 120) {
        setFloatingSelection({
          text: selection,
          x: Math.min(window.innerWidth - 180, Math.max(20, e.clientX - 60)),
          y: Math.max(10, e.clientY - 45),
        });
      } else {
        setFloatingSelection(null);
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const handleTranslate = async (textToTranslate?: string) => {
    const query = (textToTranslate || inputText).trim();
    if (!query) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: query,
          sourceLang,
          targetLang,
          context: `Unit: ${activeUnitId}, CEFR B1+ Gymnasium English Curriculum with Teacher Marina`,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server translation responded with status ${response.status}`);
      }

      const data: AITranslationResult = await response.json();
      setResult(data);

      // Add to history
      const historyItem: TranslationHistoryItem = {
        id: `trans-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        originalText: query,
        translatedText: data.translatedText,
        sourceLang: data.detectedSourceLang || sourceLang,
        targetLang: data.targetLang || targetLang,
        timestamp: Date.now(),
        cefrLevel: data.cefrLevel,
        partOfSpeech: data.partOfSpeech,
      };

      setHistory((prev) => [
        historyItem,
        ...prev.filter((h) => h.originalText.toLowerCase() !== query.toLowerCase()),
      ].slice(0, 30));

      if (textToTranslate) {
        setInputText(textToTranslate);
      }
    } catch (err: any) {
      console.error('Translation error:', err);
      setErrorMessage(err?.message || 'Could not complete translation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickSwap = () => {
    const prevSource = sourceLang === 'auto' ? 'en' : sourceLang;
    const prevTarget = targetLang;
    setSourceLang(prevTarget);
    setTargetLang(prevSource);

    if (result) {
      setInputText(result.translatedText);
      handleTranslate(result.translatedText);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const speakText = (text: string, langCode: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);
    if (langObj?.ttsLang) {
      utterance.lang = langObj.ttsLang;
    } else if (langCode === 'en') {
      utterance.lang = 'en-US';
    } else if (langCode === 'mk') {
      utterance.lang = 'mk-MK';
    }
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('gateway_b1_translation_history');
    } catch {}
  };

  const exportHistoryCsv = () => {
    if (history.length === 0) return;
    const rows = [
      ['Original Expression', 'Translation', 'Source Language', 'Target Language', 'CEFR Level', 'Part of Speech', 'Date & Time'],
      ...history.map((h) => [
        `"${h.originalText.replace(/"/g, '""')}"`,
        `"${h.translatedText.replace(/"/g, '""')}"`,
        `"${h.sourceLang}"`,
        `"${h.targetLang}"`,
        `"${h.cefrLevel || ''}"`,
        `"${h.partOfSpeech || ''}"`,
        `"${new Date(h.timestamp).toLocaleString()}"`,
      ]),
    ];
    const csvContent = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `curriculum_translations_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const currentUnitTerms = UNIT_KEY_TERMS[activeUnitId] || UNIT_KEY_TERMS.unit1;

  return (
    <>
      {/* Floating quick translate pill when text is selected on page */}
      {floatingSelection && !isOpen && (
        <div
          style={{ top: `${floatingSelection.y}px`, left: `${floatingSelection.x}px` }}
          className="fixed z-50 animate-in fade-in zoom-in-95 duration-150"
        >
          <button
            onClick={() => {
              setInputText(floatingSelection.text);
              onToggleOpen();
              setFloatingSelection(null);
              setTimeout(() => handleTranslate(floatingSelection.text), 150);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 text-amber-300 hover:bg-slate-800 text-xs font-black shadow-[0_4px_12px_rgba(0,0,0,0.3)] border-2 border-amber-300/80 cursor-pointer transition-transform hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Translate selection</span>
          </button>
        </div>
      )}

      {/* Main Bar Container */}
      <div
        id="ai-translate-bar-container"
        className={`w-full transition-all duration-300 ease-in-out ${
          isOpen ? 'mb-6 max-h-[1400px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden mb-0'
        }`}
      >
        <div className="bg-white border-2 border-slate-900 rounded-3xl shadow-[0_8px_0_0_#0f172a] p-4 sm:p-5 overflow-hidden">
          {/* Header Row: Title, Mode Badges & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-indigo-600 border-2 border-slate-900 flex items-center justify-center text-white shadow-2xs">
                <Languages className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-black text-slate-900 font-display flex items-center gap-1.5">
                    <span>AI Translation & Nuance Bar</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-black border border-amber-300">
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      Gemini 3.8 Flash
                    </span>
                  </h3>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  Instant contextual translation, CEFR B1 breakdown, phonetic guide & Teacher Marina notes.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border-2 cursor-pointer transition-all ${
                  showHistory
                    ? 'bg-amber-300 text-slate-950 border-slate-900 shadow-[0_2px_0_0_#000]'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                }`}
                title="View translation history"
              >
                <History className="w-3.5 h-3.5" />
                <span>History ({history.length})</span>
              </button>

              <button
                onClick={onClose || onToggleOpen}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 border border-transparent hover:border-slate-300 cursor-pointer transition-all"
                title="Minimize translate bar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* History Drawer */}
          {showHistory && (
            <div className="my-3 p-3.5 bg-slate-50 rounded-2xl border-2 border-slate-200 animate-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Recent Vocabulary Lookups ({history.length})
                </span>
                <div className="flex items-center gap-2">
                  {history.length > 0 && (
                    <>
                      <button
                        onClick={exportHistoryCsv}
                        className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                      >
                        <Download className="w-3 h-3" />
                        <span>Export CSV</span>
                      </button>
                      <button
                        onClick={clearHistory}
                        className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-800 cursor-pointer ml-2"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Clear</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {history.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2">
                  No previous translations yet. Look up words below to build your study history!
                </p>
              ) : (
                <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1">
                  {history.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setInputText(item.originalText);
                        handleTranslate(item.originalText);
                      }}
                      className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white hover:bg-indigo-50 border border-slate-300 hover:border-indigo-400 text-xs text-slate-800 cursor-pointer transition-all shadow-2xs text-left"
                    >
                      <span className="font-bold text-slate-900 group-hover:text-indigo-700">
                        {item.originalText}
                      </span>
                      <span className="text-slate-400">→</span>
                      <span className="font-medium text-slate-600">
                        {item.translatedText}
                      </span>
                      {item.cefrLevel && (
                        <span className="text-[9px] font-bold px-1 rounded bg-slate-100 text-slate-500">
                          {item.cefrLevel}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Controls Bar: Source Lang, Swap, Target Lang, Input & Translate Action */}
          <div className="mt-3 flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
            {/* Language Selection Group */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-900/20 shrink-0">
              {/* Source Lang Dropdown */}
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                aria-label="Source Language"
                className="bg-white border-2 border-slate-900 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="auto">Auto Detect</option>
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={`src-${l.code}`} value={l.code}>
                    {l.flag} {l.label}
                  </option>
                ))}
              </select>

              {/* Swap Button */}
              <button
                type="button"
                onClick={handleQuickSwap}
                className="p-1.5 rounded-xl bg-white hover:bg-slate-200 border-2 border-slate-900 text-slate-700 cursor-pointer transition-transform active:rotate-180"
                title="Swap source and target languages"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
              </button>

              {/* Target Lang Dropdown */}
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                aria-label="Target Language"
                className="bg-white border-2 border-slate-900 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={`tgt-${l.code}`} value={l.code}>
                    {l.flag} {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Input Field with Quick Clear & Audio Input */}
            <div className="relative flex-1">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleTranslate();
                  }
                }}
                placeholder="Type or paste any word, idiom, collocation, or sentence..."
                className="w-full bg-slate-50 focus:bg-white border-2 border-slate-900 rounded-2xl pl-3.5 pr-20 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
              />

              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {inputText && (
                  <>
                    <button
                      onClick={() => speakText(inputText, sourceLang === 'auto' ? 'en' : sourceLang)}
                      className="p-1 text-slate-400 hover:text-indigo-600 cursor-pointer transition-colors"
                      title="Listen to input pronunciation"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setInputText('');
                        setResult(null);
                        inputRef.current?.focus();
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer transition-colors"
                      title="Clear text"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Translate Button */}
            <button
              onClick={() => handleTranslate()}
              disabled={isLoading || !inputText.trim()}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] transition-all cursor-pointer shrink-0 ${
                isLoading || !inputText.trim()
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-slate-300 shadow-none'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950 active:translate-y-0.5'
              }`}
            >
              <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin text-indigo-700' : 'text-slate-900'}`} />
              <span>{isLoading ? 'Analyzing...' : 'Translate'}</span>
            </button>
          </div>

          {/* Quick-Pills for Active Lesson Vocabulary */}
          <div className="mt-3 flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-100">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-indigo-600" />
              Lesson {activeUnitId.replace('unit', '')} Quick Lookups:
            </span>
            {currentUnitTerms.map((term) => (
              <button
                key={term}
                onClick={() => {
                  setInputText(term);
                  handleTranslate(term);
                }}
                className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-900 text-xs font-bold border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mt-3 p-3 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-800 text-xs font-medium">
              {errorMessage}
            </div>
          )}

          {/* Translation Result Card */}
          {result && (
            <div className="mt-4 pt-4 border-t-2 border-slate-900/10 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
              {/* Main Translation Banner */}
              <div className="bg-indigo-50/70 border-2 border-slate-900 rounded-2xl p-4 sm:p-5 shadow-[0_4px_0_0_#0f172a]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-xs font-bold text-slate-500 uppercase">
                        {result.detectedSourceLang || 'Source'} → {result.targetLang || 'Target'}
                      </span>
                      {result.partOfSpeech && (
                        <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 border border-indigo-200">
                          {result.partOfSpeech}
                        </span>
                      )}
                      {result.cefrLevel && (
                        <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200">
                          CEFR {result.cefrLevel}
                        </span>
                      )}
                      {result.pronunciation && (
                        <span className="font-mono text-xs font-bold text-indigo-700 bg-white/70 px-2 py-0.5 rounded-md border border-indigo-200">
                          {result.pronunciation}
                        </span>
                      )}
                    </div>

                    <h4 className="text-xl sm:text-2xl font-black text-slate-950 font-display">
                      {result.translatedText}
                    </h4>

                    {result.definitionInEnglish && (
                      <p className="text-xs sm:text-sm font-medium text-slate-700 mt-1">
                        <strong className="text-slate-900">Definition:</strong> {result.definitionInEnglish}
                      </p>
                    )}

                    {result.definitionInTarget && (
                      <p className="text-xs sm:text-sm font-medium text-slate-600 italic mt-0.5">
                        <strong className="text-slate-800 not-italic">Објаснување:</strong> {result.definitionInTarget}
                      </p>
                    )}
                  </div>

                  {/* Actions: Speak & Copy */}
                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <button
                      onClick={() => speakText(result.translatedText, targetLang)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-900 text-slate-800 font-bold text-xs shadow-[0_2px_0_0_#000] cursor-pointer"
                      title="Listen to translation"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Listen</span>
                    </button>

                    <button
                      onClick={() => handleCopy(result.translatedText)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-900 text-slate-800 font-bold text-xs shadow-[0_2px_0_0_#000] cursor-pointer"
                      title="Copy translated text"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-600" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Breakdown Grid: Examples, Teacher Marina Notes, Synonyms */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                {/* Authentic Context Examples */}
                {result.examples && result.examples.length > 0 && (
                  <div className="bg-white rounded-2xl border-2 border-slate-900 p-3.5 shadow-[0_3px_0_0_#0f172a] space-y-2">
                    <span className="font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                      Contextual Example Sentences
                    </span>
                    <div className="space-y-2 pt-1">
                      {result.examples.map((ex, idx) => (
                        <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-bold text-slate-900 leading-snug">"{ex.en}"</p>
                            <button
                              onClick={() => speakText(ex.en, 'en')}
                              className="text-slate-400 hover:text-indigo-600 cursor-pointer p-0.5"
                              title="Listen to English example"
                            >
                              <Volume2 className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="text-slate-600 mt-1 italic leading-snug">→ "{ex.target}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Teacher Marina's Pedagogical Note & Nuances */}
                {result.teacherNotes && (
                  <div className="bg-amber-50/80 rounded-2xl border-2 border-slate-900 p-3.5 shadow-[0_3px_0_0_#0f172a] flex flex-col justify-between">
                    <div>
                      <span className="font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-amber-700" />
                        Teacher Marina's Pedagogical Nuance Note
                      </span>
                      <p className="text-slate-800 font-medium leading-relaxed mt-2 text-xs sm:text-sm">
                        {result.teacherNotes}
                      </p>
                    </div>

                    {/* Synonyms & Antonyms Chips */}
                    {((result.synonyms && result.synonyms.length > 0) || (result.antonyms && result.antonyms.length > 0)) && (
                      <div className="mt-3 pt-2.5 border-t border-amber-200/80 space-y-1.5">
                        {result.synonyms && result.synonyms.length > 0 && (
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <strong className="text-slate-900 text-[11px]">Synonyms:</strong>
                            {result.synonyms.map((syn) => (
                              <button
                                key={syn}
                                onClick={() => {
                                  setInputText(syn);
                                  handleTranslate(syn);
                                }}
                                className="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-[11px] font-bold text-slate-700 hover:bg-amber-100 cursor-pointer transition-colors"
                              >
                                {syn}
                              </button>
                            ))}
                          </div>
                        )}

                        {result.antonyms && result.antonyms.length > 0 && (
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <strong className="text-slate-900 text-[11px]">Antonyms:</strong>
                            {result.antonyms.map((ant) => (
                              <button
                                key={ant}
                                onClick={() => {
                                  setInputText(ant);
                                  handleTranslate(ant);
                                }}
                                className="px-2 py-0.5 rounded-md bg-white border border-rose-200 text-[11px] font-bold text-rose-700 hover:bg-rose-50 cursor-pointer transition-colors"
                              >
                                {ant}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
