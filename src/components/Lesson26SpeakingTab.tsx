import React, { useState, useEffect } from 'react';
import {
  Mic,
  Users,
  Sparkles,
  Volume2,
  Clock,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Heart,
  HelpCircle,
  ArrowRight,
  BookOpen,
  Send,
  Award,
} from 'lucide-react';
import { Lesson26Config, StudentProfile } from '../types';
import { playCorrectChime } from '../utils/halloweenAudio';

interface Lesson26SpeakingTabProps {
  config: Lesson26Config;
  studentProfile: StudentProfile;
  savedNotes?: Record<string, string>;
  savedActiveId?: string;
  savedPersonalSentence?: string;
  onSaveState: (
    notes: Record<string, string>,
    activeId: string,
    personalSentence: string
  ) => void;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson26SpeakingTab: React.FC<Lesson26SpeakingTabProps> = ({
  config,
  studentProfile,
  savedNotes = {},
  savedActiveId,
  savedPersonalSentence = '',
  onSaveState,
  onUpdateProfile,
  onComplete,
  onNextTab,
}) => {
  const [activePromptId, setActivePromptId] = useState<string>(
    savedActiveId || config.speakingPrompts[0]?.id || 'sp-1'
  );
  const [partnerNotes, setPartnerNotes] = useState<Record<string, string>>(savedNotes);
  const [personalSentence, setPersonalSentence] = useState<string>(
    savedPersonalSentence ||
      studentProfile.unit26Reflection?.personalRelationshipSentence ||
      ''
  );
  const [selectedVerb, setSelectedVerb] = useState<string>(
    studentProfile.unit26Reflection?.targetVerbUsed || 'look up to'
  );
  const [isSaved, setIsSaved] = useState<boolean>(
    Boolean(studentProfile.unit26Reflection?.personalRelationshipSentence)
  );

  // Speaking timer
  const [timerSeconds, setTimerSeconds] = useState<number>(60);
  const [remainingTime, setRemainingTime] = useState<number>(60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && remainingTime > 0) {
      interval = setInterval(() => {
        setRemainingTime((prev) => prev - 1);
      }, 1000);
    } else if (remainingTime === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      playCorrectChime();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, remainingTime]);

  const handleStartTimer = (duration: number) => {
    setTimerSeconds(duration);
    setRemainingTime(duration);
    setIsTimerRunning(true);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setRemainingTime(timerSeconds);
  };

  const handleNoteChange = (promptId: string, text: string) => {
    const updated = { ...partnerNotes, [promptId]: text };
    setPartnerNotes(updated);
    onSaveState(updated, activePromptId, personalSentence);
  };

  const handleSaveReflection = () => {
    if (!personalSentence.trim()) return;
    setIsSaved(true);
    playCorrectChime();

    const reflection = {
      personalRelationshipSentence: personalSentence.trim(),
      targetVerbUsed: selectedVerb,
      speakingNotes: partnerNotes,
      selectedSpeakingPromptId: activePromptId,
      checklistCompleted: ['chk-4', 'chk-5'],
    };

    onUpdateProfile({ unit26Reflection: reflection });
    onSaveState(partnerNotes, activePromptId, personalSentence);
    onComplete(10, 10);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const currentPrompt =
    config.speakingPrompts.find((p) => p.id === activePromptId) ||
    config.speakingPrompts[0];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Top Banner */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-rose-500 text-white font-black text-2xl flex items-center justify-center shadow-[0_3px_0_0_#9f1239]">
              🎙️
            </span>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                Главна активност 3 & Завршна активност • Activities 3 & 4
              </span>
              <h1 className="text-2xl font-black text-slate-900 mt-0.5">
                Говорна симулација во парови & Рефлексија
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-black px-3 py-1.5 rounded-xl bg-slate-100 border-2 border-slate-900 text-slate-800">
              👥 Pair Interaction Studio
            </span>
          </div>
        </div>

        <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-3xl">
          Вежбајте усен говор во парови! Одберете картичка, вклучете го тајмерот за говор (30s, 60s или 90s), 
          и разговарајте користејќи ги целните фразални глаголи. На крајот, запишете ја вашата лична реченица за пријателска или семејна врска.
        </p>

        {/* Prompt Card Selector Pills */}
        <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-slate-200">
          {config.speakingPrompts.map((p, idx) => {
            const isActive = p.id === activePromptId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActivePromptId(p.id);
                  onSaveState(partnerNotes, p.id, personalSentence);
                }}
                className={`px-3.5 py-2 rounded-2xl font-black text-xs border-2 transition-all cursor-pointer flex items-center gap-2 select-none shadow-[0_3px_0_0_#0f172a] active:translate-y-0.5 ${
                  isActive
                    ? 'bg-rose-500 text-white border-slate-900 -translate-y-0.5 ring-2 ring-rose-300'
                    : 'bg-white hover:bg-rose-50 text-slate-800 border-slate-900'
                }`}
              >
                <span>Card {idx + 1}</span>
                <span className="text-[11px] opacity-80">({p.targetVerbs[0]})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Speaking Card Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Prompt & Model Answer */}
        <div className="lg:col-span-2 bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-7 shadow-[0_6px_0_0_#0f172a] space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                {currentPrompt.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {currentPrompt.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => speakText(currentPrompt.question + ' ' + currentPrompt.followUp)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-300 transition-colors cursor-pointer"
              title="Listen to questions"
            >
              <Volume2 className="w-5 h-5 text-rose-600" />
            </button>
          </div>

          {/* Question Box */}
          <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 space-y-2">
            <div className="text-xs font-black uppercase text-amber-800 flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              <span>Discussion Question for Pair Simulation</span>
            </div>
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              "{currentPrompt.question}"
            </p>
            <p className="text-xs sm:text-sm text-slate-600 font-medium italic">
              {currentPrompt.followUp}
            </p>
            <div className="text-xs text-amber-900 font-semibold pt-1 border-t border-amber-200">
              🇲🇰 Македонски превод: {currentPrompt.mkTranslation}
            </div>
          </div>

          {/* Target Phrasal Verbs to use */}
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 block mb-2">
              Target Phrasal Verbs for this prompt:
            </span>
            <div className="flex flex-wrap gap-2">
              {currentPrompt.targetVerbs.map((v) => (
                <span
                  key={v}
                  className="px-3 py-1 rounded-xl text-xs font-black bg-indigo-50 text-indigo-900 border-2 border-indigo-200 flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-indigo-600" />
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* Guided Starter Sentence */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 block mb-1">
              💬 Sentence Starter / Scaffolding:
            </span>
            <p className="text-sm font-semibold text-slate-700 italic">
              "{currentPrompt.starterPhrase}"
            </p>
          </div>

          {/* Model Student Answer */}
          <div className="p-4 rounded-2xl bg-emerald-50/80 border-2 border-emerald-300">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Model High-Scoring Response (B1+ Standard)</span>
              </span>
              <button
                type="button"
                onClick={() => speakText(currentPrompt.modelAnswer)}
                className="text-emerald-700 hover:text-emerald-900 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen
              </button>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
              "{currentPrompt.modelAnswer}"
            </p>
          </div>
        </div>

        {/* Right Col: Speaking Timer & Partner Notes */}
        <div className="space-y-6">
          {/* Speaking Stopwatch */}
          <div className="bg-white border-2 border-slate-900 rounded-3xl p-5 shadow-[0_6px_0_0_#0f172a] text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-rose-500" />
              <h3 className="font-black text-sm text-slate-900 uppercase tracking-wider">
                Pair Speaking Timer
              </h3>
            </div>

            {/* Countdown Display */}
            <div className="my-4">
              <span
                className={`text-4xl sm:text-5xl font-black font-mono tracking-tight ${
                  remainingTime <= 10 && remainingTime > 0
                    ? 'text-rose-600 animate-pulse'
                    : 'text-slate-900'
                }`}
              >
                {Math.floor(remainingTime / 60)}:
                {remainingTime % 60 < 10 ? `0${remainingTime % 60}` : remainingTime % 60}
              </span>
              <span className="block text-[11px] font-bold text-slate-500 uppercase mt-1">
                {isTimerRunning ? 'Partner Speaking Now 🎙️' : 'Ready to Speak'}
              </span>
            </div>

            {/* Timer Presets */}
            <div className="grid grid-cols-3 gap-1.5 mb-3">
              {[30, 60, 90].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleStartTimer(sec)}
                  className={`py-1.5 rounded-xl font-black text-xs border border-slate-900/30 transition-all cursor-pointer ${
                    timerSeconds === sec && isTimerRunning
                      ? 'bg-rose-500 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-2">
              {isTimerRunning ? (
                <button
                  type="button"
                  onClick={() => setIsTimerRunning(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs border border-slate-900 cursor-pointer"
                >
                  <Pause className="w-3.5 h-3.5" /> Pause
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsTimerRunning(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs border border-slate-900 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Start
                </button>
              )}
              <button
                type="button"
                onClick={handleResetTimer}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 cursor-pointer"
                title="Reset timer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Partner Scratchpad */}
          <div className="bg-white border-2 border-slate-900 rounded-3xl p-5 shadow-[0_6px_0_0_#0f172a] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                📝 Partner Response Notes
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Auto-saved</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Запишете клучни зборови или интересни одговори од вашиот партнер:
            </p>
            <textarea
              rows={4}
              value={partnerNotes[currentPrompt.id] || ''}
              onChange={(e) => handleNoteChange(currentPrompt.id, e.target.value)}
              placeholder="e.g., My partner Marko takes after his dad in sports. He looks up to his uncle because..."
              className="w-full text-xs p-3 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-rose-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Closing Personal Reflection Activity (Завршна активност) */}
      <div className="bg-linear-to-r from-indigo-50 via-purple-50 to-pink-50 border-3 border-indigo-500 rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_#312e81] space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-black text-2xl flex items-center justify-center shadow-[0_3px_0_0_#312e81]">
            ⭐
          </span>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">
              Завршна активност • Lesson 26 Closing Production
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
              Мојата реченица за пријателска или семејна врска
            </h2>
          </div>
        </div>

        <p className="text-sm font-medium text-slate-700 leading-relaxed max-w-3xl">
          Од сценариото за часот: <em>"Секој ученик кажува реченица со фразален глагол за својата најдобра пријателска или семејна врска."</em> 
          Одберете фразален глагол и напишете искрена реченица за важна личност во вашиот живот:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Target Verb Picker */}
          <div>
            <label className="block text-xs font-black uppercase text-slate-700 mb-1.5">
              1. Одберете фразален глагол:
            </label>
            <select
              value={selectedVerb}
              onChange={(e) => {
                setSelectedVerb(e.target.value);
                setIsSaved(false);
              }}
              className="w-full bg-white border-2 border-slate-900 rounded-2xl px-3 py-2.5 font-bold text-sm text-slate-900 shadow-[0_2px_0_0_#0f172a] focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {config.phrasalVerbs.map((pv) => (
                <option key={pv.id} value={pv.verb}>
                  {pv.emoji} {pv.verb} ({pv.categoryLabel.split('&')[0]})
                </option>
              ))}
            </select>
          </div>

          {/* Sentence Input */}
          <div className="md:col-span-2">
            <label className="block text-xs font-black uppercase text-slate-700 mb-1.5">
              2. Напишете ја вашата оригинална реченица на англиски:
            </label>
            <input
              type="text"
              value={personalSentence}
              onChange={(e) => {
                setPersonalSentence(e.target.value);
                setIsSaved(false);
              }}
              placeholder={`e.g., I really look up to my older sister because she always encourages me when I am down.`}
              className="w-full bg-white border-2 border-slate-900 rounded-2xl px-4 py-2.5 font-medium text-sm text-slate-900 shadow-[0_2px_0_0_#0f172a] focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Verification & Submission Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-600 font-semibold flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>
              Оваа реченица директно се пренесува во Google Form за наставничката Марина.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSaveReflection}
              disabled={!personalSentence.trim()}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] transition-all cursor-pointer ${
                personalSentence.trim()
                  ? isSaved
                    ? 'bg-emerald-400 text-slate-950 active:translate-y-0.5'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white active:translate-y-0.5'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-70'
              }`}
            >
              {isSaved ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Зачувано во профил!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Зачувај реченица
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onNextTab}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] transition-all cursor-pointer active:translate-y-0.5"
            >
              <span>Next: Self-Evaluation & Certificate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
