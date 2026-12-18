import React, { useState, useEffect } from 'react';
import { Layers, Sparkles, CheckCircle2, RotateCcw, Volume2, HelpCircle, ArrowRight, Award, Mail, Building2, PartyPopper, CheckSquare } from 'lucide-react';
import { Lesson9RegisterSortConfig, InvitationRegisterType, EventClassificationType } from '../types';

interface Lesson9RegisterSortTabProps {
  config: Lesson9RegisterSortConfig;
  savedExpressionAnswers?: Record<string, string>;
  savedExpressionChecked?: boolean;
  savedEventAnswers?: Record<string, string>;
  savedEventChecked?: boolean;
  onSaveState?: (expressionAnswers: Record<string, string>, expressionChecked: boolean, eventAnswers: Record<string, string>, eventChecked: boolean) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson9RegisterSortTab: React.FC<Lesson9RegisterSortTabProps> = ({
  config,
  savedExpressionAnswers = {},
  savedExpressionChecked = false,
  savedEventAnswers = {},
  savedEventChecked = false,
  onSaveState,
  onComplete,
  onNextTab,
}) => {
  // Part 1: Expressions
  const [selectedExpId, setSelectedExpId] = useState<string | null>(null);
  const [expressionPlacements, setExpressionPlacements] = useState<Record<string, InvitationRegisterType>>(
    savedExpressionAnswers as Record<string, InvitationRegisterType>
  );
  const [isExpressionsChecked, setIsExpressionsChecked] = useState(savedExpressionChecked);

  // Part 2: Events
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [eventPlacements, setEventPlacements] = useState<Record<string, EventClassificationType>>(
    savedEventAnswers as Record<string, EventClassificationType>
  );
  const [isEventsChecked, setIsEventsChecked] = useState(savedEventChecked);

  // Active section view
  const [activeSubTab, setActiveSubTab] = useState<'warmup' | 'expressions' | 'events'>('warmup');

  // Audio helper
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  const activeExp = config.expressions.find((e) => e.id === selectedExpId);
  const activeEvt = config.events.find((e) => e.id === selectedEventId);

  // Handle expression assignment
  const handlePlaceExpression = (register: InvitationRegisterType) => {
    if (!selectedExpId) return;
    const updated = { ...expressionPlacements, [selectedExpId]: register };
    setExpressionPlacements(updated);
    setSelectedExpId(null);
    setIsExpressionsChecked(false);
    onSaveState?.(updated, false, eventPlacements, isEventsChecked);
  };

  const handleRemoveExpression = (id: string) => {
    const updated = { ...expressionPlacements };
    delete updated[id];
    setExpressionPlacements(updated);
    setIsExpressionsChecked(false);
    onSaveState?.(updated, false, eventPlacements, isEventsChecked);
  };

  // Handle event assignment
  const handlePlaceEvent = (category: EventClassificationType) => {
    if (!selectedEventId) return;
    const updated = { ...eventPlacements, [selectedEventId]: category };
    setEventPlacements(updated);
    setSelectedEventId(null);
    setIsEventsChecked(false);
    onSaveState?.(expressionPlacements, isExpressionsChecked, updated, false);
  };

  const handleRemoveEvent = (id: string) => {
    const updated = { ...eventPlacements };
    delete updated[id];
    setEventPlacements(updated);
    setIsEventsChecked(false);
    onSaveState?.(expressionPlacements, isExpressionsChecked, updated, false);
  };

  // Scores
  const calculateExpScore = () => {
    let correct = 0;
    config.expressions.forEach((exp) => {
      if (expressionPlacements[exp.id] === exp.register) {
        correct++;
      }
    });
    return correct;
  };

  const calculateEventScore = () => {
    let correct = 0;
    config.events.forEach((evt) => {
      if (eventPlacements[evt.id] === evt.category) {
        correct++;
      }
    });
    return correct;
  };

  const expScore = calculateExpScore();
  const eventScore = calculateEventScore();
  const totalScore = expScore + eventScore;
  const grandTotal = config.expressions.length + config.events.length;

  const handleCheckAll = () => {
    setIsExpressionsChecked(true);
    setIsEventsChecked(true);
    onSaveState?.(expressionPlacements, true, eventPlacements, true);
    onComplete(totalScore, grandTotal);
  };

  // Sync points when mounted if already checked
  useEffect(() => {
    if (savedExpressionChecked || savedEventChecked) {
      onComplete(totalScore, grandTotal);
    }
  }, []);

  const handleReset = () => {
    setExpressionPlacements({});
    setEventPlacements({});
    setIsExpressionsChecked(false);
    setIsEventsChecked(false);
    setSelectedExpId(null);
    setSelectedEventId(null);
    onSaveState?.({}, false, {}, false);
    onComplete(0, grandTotal);
  };

  const unplacedExpressions = config.expressions.filter((e) => !expressionPlacements[e.id]);
  const unplacedEvents = config.events.filter((e) => !eventPlacements[e.id]);

  return (
    <div className="space-y-8 animate-fadeIn" id="lesson9-register-sort-tab">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-700 font-extrabold text-xs tracking-wider uppercase mb-1">
              <Layers className="w-4 h-4" />
              <span>Gateway to the World B1+ • Page 53</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {config.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl leading-relaxed">
              {config.instructions}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-amber-50 border-2 border-amber-300 rounded-xl px-4 py-2.5 shadow-xs shrink-0">
            <Award className="w-6 h-6 text-amber-600" />
            <div>
              <div className="text-[11px] font-extrabold text-amber-800 uppercase tracking-wider">
                Total Score
              </div>
              <div className="text-xl font-black text-slate-900">
                {totalScore} <span className="text-xs text-slate-500 font-bold">/ {grandTotal} pts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Navigation Buttons */}
        <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-slate-100">
          <button
            type="button"
            id="subtab-warmup-btn"
            onClick={() => setActiveSubTab('warmup')}
            className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm border-2 transition-all flex items-center gap-2 ${
              activeSubTab === 'warmup'
                ? 'bg-blue-600 text-white border-slate-900 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>1. Teacher Marina's Board Comparison</span>
          </button>

          <button
            type="button"
            id="subtab-expressions-btn"
            onClick={() => setActiveSubTab('expressions')}
            className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm border-2 transition-all flex items-center gap-2 ${
              activeSubTab === 'expressions'
                ? 'bg-amber-400 text-slate-950 border-slate-900 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>2. Expression Sorter ({config.expressions.length - unplacedExpressions.length}/{config.expressions.length})</span>
          </button>

          <button
            type="button"
            id="subtab-events-btn"
            onClick={() => setActiveSubTab('events')}
            className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm border-2 transition-all flex items-center gap-2 ${
              activeSubTab === 'events'
                ? 'bg-teal-400 text-slate-950 border-slate-900 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>3. Event Classification ({config.events.length - unplacedEvents.length}/{config.events.length})</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: WARM-UP BOARD COMPARISON */}
      {activeSubTab === 'warmup' && (
        <div className="space-y-6">
          <div className="bg-linear-to-r from-blue-900 to-indigo-900 text-white rounded-2xl p-6 sm:p-8 border-2 border-slate-950 shadow-[0_6px_0_0_#0f172a]">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black tracking-wide uppercase">
                Warm-up Classroom Activity
              </span>
              <span className="text-blue-200 text-xs font-semibold">
                Наставникот прикажува две покани на табла
              </span>
            </div>
            <h3 className="text-2xl font-black mb-2">
              Comparing Social Registers: Informal vs. Formal
            </h3>
            <p className="text-blue-100 text-sm max-w-3xl leading-relaxed">
              Before we invite someone, we must identify the relationship with the guest and the nature of the celebration. Read Teacher Marina’s two board examples below and observe how greetings, verbs, contractions, and RSVP instructions change.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Informal Board Example */}
            <div className="bg-amber-50 rounded-2xl p-6 border-2 border-amber-400 shadow-[0_4px_0_0_#d97706] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-amber-300 text-amber-950 text-xs font-black px-3 py-1 rounded-full uppercase border border-amber-500">
                    Informal Register
                  </span>
                  <span className="text-xs font-bold text-amber-800">
                    Sender: {config.warmupInvitations.informal.sender}
                  </span>
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-3">
                  {config.warmupInvitations.informal.title}
                </h4>

                <div className="bg-white p-5 rounded-xl border-2 border-dashed border-amber-300 shadow-xs mb-5 font-mono text-sm text-slate-800 leading-relaxed">
                  "{config.warmupInvitations.informal.text}"
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-black uppercase tracking-wider text-amber-900 mb-1">
                    Key Informal Linguistic Features:
                  </div>
                  {config.warmupInvitations.informal.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                      <span className="text-amber-600 font-black">•</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-amber-200 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => speakText(config.warmupInvitations.informal.text)}
                  className="px-3 py-1.5 bg-amber-200 hover:bg-amber-300 text-amber-900 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-colors"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen to Model</span>
                </button>
                <span className="text-xs font-bold text-amber-700">Gateway B1+ p. 53</span>
              </div>
            </div>

            {/* Formal Board Example */}
            <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-400 shadow-[0_4px_0_0_#2563eb] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase border border-blue-800">
                    High Formal Register
                  </span>
                  <span className="text-xs font-bold text-blue-900">
                    Sender: {config.warmupInvitations.formal.sender}
                  </span>
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-3">
                  {config.warmupInvitations.formal.title}
                </h4>

                <div className="bg-white p-5 rounded-xl border-2 border-dashed border-blue-300 shadow-xs mb-5 font-serif text-sm text-slate-900 leading-relaxed">
                  "{config.warmupInvitations.formal.text}"
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-black uppercase tracking-wider text-blue-950 mb-1">
                    Key Formal Linguistic Features:
                  </div>
                  {config.warmupInvitations.formal.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                      <span className="text-blue-600 font-black">•</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-blue-200 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => speakText(config.warmupInvitations.formal.text)}
                  className="px-3 py-1.5 bg-blue-200 hover:bg-blue-300 text-blue-950 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-colors"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen to Model</span>
                </button>
                <span className="text-xs font-bold text-blue-700">Official Ceremony</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => setActiveSubTab('expressions')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              <span>Continue to Expression Sorter</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: EXPRESSION SORTER */}
      {activeSubTab === 'expressions' && (
        <div className="space-y-6">
          {/* Target Word Bank */}
          <div className="bg-slate-50 rounded-2xl p-5 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="text-xs font-black text-slate-700 uppercase tracking-wider">
                Step 1: Click or Tap an Expression from Gateway B1+ (Remaining: {unplacedExpressions.length})
              </div>
              {selectedExpId && (
                <span className="text-xs font-black text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                  Target selected – now tap a category column below!
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {unplacedExpressions.length === 0 ? (
                <div className="text-sm font-bold text-emerald-700 py-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>All 14 expressions have been placed in the register columns! Check your answers below.</span>
                </div>
              ) : (
                unplacedExpressions.map((exp) => {
                  const isSelected = selectedExpId === exp.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => setSelectedExpId(isSelected ? null : exp.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all flex items-center gap-2 text-left ${
                        isSelected
                          ? 'bg-blue-600 text-white border-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                          : 'bg-white hover:bg-slate-100 text-slate-900 border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                      }`}
                    >
                      <span>"{exp.phrase}"</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(exp.phrase);
                        }}
                        className="p-1 hover:bg-black/10 rounded-md transition-colors"
                        title="Pronounce"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </button>
                  );
                })
              )}
            </div>

            {/* Selected expression detail card */}
            {activeExp && (
              <div className="mt-4 p-4 bg-white rounded-xl border-2 border-blue-400 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-blue-700 font-bold uppercase tracking-wider">
                    Macedonian Translation & Nuance Hint:
                  </div>
                  <div className="text-sm font-black text-slate-900">
                    {activeExp.mkTranslation}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {activeExp.contextNote}
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handlePlaceExpression('formal')}
                    className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-black hover:bg-blue-700 border border-slate-900"
                  >
                    + Formal
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePlaceExpression('informal')}
                    className="px-3 py-1.5 bg-amber-400 text-slate-950 rounded-lg text-xs font-black hover:bg-amber-500 border border-slate-900"
                  >
                    + Informal
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePlaceExpression('rsvp_logistics')}
                    className="px-3 py-1.5 bg-purple-500 text-white rounded-lg text-xs font-black hover:bg-purple-600 border border-slate-900"
                  >
                    + RSVP/Logistics
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3 Sorting Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Column 1: Formal */}
            <div className="bg-blue-50/70 rounded-2xl p-4 sm:p-5 border-2 border-blue-900/30 flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-blue-200">
                  <div>
                    <h4 className="text-sm font-black text-blue-950 uppercase tracking-wider">
                      Formal Register
                    </h4>
                    <p className="text-[11px] text-blue-700 font-medium">
                      Ceremonies, banquets, official hosts
                    </p>
                  </div>
                  <span className="bg-blue-600 text-white font-black text-xs px-2.5 py-0.5 rounded-full">
                    {Object.values(expressionPlacements).filter((v) => v === 'formal').length}
                  </span>
                </div>

                <div className="space-y-2">
                  {Object.entries(expressionPlacements)
                    .filter(([_, cat]) => cat === 'formal')
                    .map(([id]) => {
                      const item = config.expressions.find((e) => e.id === id);
                      if (!item) return null;
                      const isCorrect = item.register === 'formal';
                      return (
                        <div
                          key={id}
                          className={`p-3 rounded-xl border-2 text-xs transition-all flex items-center justify-between gap-2 ${
                            isExpressionsChecked
                              ? isCorrect
                                ? 'bg-emerald-100 text-emerald-950 border-emerald-500 font-bold'
                                : 'bg-rose-100 text-rose-950 border-rose-500 font-bold'
                              : 'bg-white text-slate-900 border-blue-300 font-bold shadow-2xs'
                          }`}
                        >
                          <div className="flex-1">
                            <div>"{item.phrase}"</div>
                            <div className="text-[10px] text-slate-500 font-medium">{item.mkTranslation}</div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => speakText(item.phrase)}
                              className="p-1 hover:bg-black/10 rounded-sm"
                            >
                              <Volume2 className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveExpression(id)}
                              className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                              title="Remove"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {selectedExpId && (
                <button
                  type="button"
                  onClick={() => handlePlaceExpression('formal')}
                  className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl border border-blue-900 shadow-xs"
                >
                  Place Selected Here
                </button>
              )}
            </div>

            {/* Column 2: Informal */}
            <div className="bg-amber-50/70 rounded-2xl p-4 sm:p-5 border-2 border-amber-900/30 flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-amber-200">
                  <div>
                    <h4 className="text-sm font-black text-amber-950 uppercase tracking-wider">
                      Informal Register
                    </h4>
                    <p className="text-[11px] text-amber-800 font-medium">
                      Friends, classmates, parties, chillouts
                    </p>
                  </div>
                  <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded-full">
                    {Object.values(expressionPlacements).filter((v) => v === 'informal').length}
                  </span>
                </div>

                <div className="space-y-2">
                  {Object.entries(expressionPlacements)
                    .filter(([_, cat]) => cat === 'informal')
                    .map(([id]) => {
                      const item = config.expressions.find((e) => e.id === id);
                      if (!item) return null;
                      const isCorrect = item.register === 'informal';
                      return (
                        <div
                          key={id}
                          className={`p-3 rounded-xl border-2 text-xs transition-all flex items-center justify-between gap-2 ${
                            isExpressionsChecked
                              ? isCorrect
                                ? 'bg-emerald-100 text-emerald-950 border-emerald-500 font-bold'
                                : 'bg-rose-100 text-rose-950 border-rose-500 font-bold'
                              : 'bg-white text-slate-900 border-amber-300 font-bold shadow-2xs'
                          }`}
                        >
                          <div className="flex-1">
                            <div>"{item.phrase}"</div>
                            <div className="text-[10px] text-slate-500 font-medium">{item.mkTranslation}</div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => speakText(item.phrase)}
                              className="p-1 hover:bg-black/10 rounded-sm"
                            >
                              <Volume2 className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveExpression(id)}
                              className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                              title="Remove"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {selectedExpId && (
                <button
                  type="button"
                  onClick={() => handlePlaceExpression('informal')}
                  className="mt-4 w-full py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black rounded-xl border border-amber-800 shadow-xs"
                >
                  Place Selected Here
                </button>
              )}
            </div>

            {/* Column 3: RSVP / Logistics */}
            <div className="bg-purple-50/70 rounded-2xl p-4 sm:p-5 border-2 border-purple-900/30 flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-purple-200">
                  <div>
                    <h4 className="text-sm font-black text-purple-950 uppercase tracking-wider">
                      RSVP & Logistics
                    </h4>
                    <p className="text-[11px] text-purple-800 font-medium">
                      Deadlines, dress codes, confirmation
                    </p>
                  </div>
                  <span className="bg-purple-500 text-white font-black text-xs px-2.5 py-0.5 rounded-full">
                    {Object.values(expressionPlacements).filter((v) => v === 'rsvp_logistics').length}
                  </span>
                </div>

                <div className="space-y-2">
                  {Object.entries(expressionPlacements)
                    .filter(([_, cat]) => cat === 'rsvp_logistics')
                    .map(([id]) => {
                      const item = config.expressions.find((e) => e.id === id);
                      if (!item) return null;
                      const isCorrect = item.register === 'rsvp_logistics';
                      return (
                        <div
                          key={id}
                          className={`p-3 rounded-xl border-2 text-xs transition-all flex items-center justify-between gap-2 ${
                            isExpressionsChecked
                              ? isCorrect
                                ? 'bg-emerald-100 text-emerald-950 border-emerald-500 font-bold'
                                : 'bg-rose-100 text-rose-950 border-rose-500 font-bold'
                              : 'bg-white text-slate-900 border-purple-300 font-bold shadow-2xs'
                          }`}
                        >
                          <div className="flex-1">
                            <div>"{item.phrase}"</div>
                            <div className="text-[10px] text-slate-500 font-medium">{item.mkTranslation}</div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => speakText(item.phrase)}
                              className="p-1 hover:bg-black/10 rounded-sm"
                            >
                              <Volume2 className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveExpression(id)}
                              className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                              title="Remove"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {selectedExpId && (
                <button
                  type="button"
                  onClick={() => handlePlaceExpression('rsvp_logistics')}
                  className="mt-4 w-full py-2 bg-purple-500 hover:bg-purple-600 text-white text-xs font-black rounded-xl border border-purple-800 shadow-xs"
                >
                  Place Selected Here
                </button>
              )}
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCheckAll}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Check Expressions ({expScore}/{config.expressions.length})</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-300 flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActiveSubTab('events')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center gap-2"
            >
              <span>Next: Event Classification</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: EVENT CLASSIFICATION */}
      {activeSubTab === 'events' && (
        <div className="space-y-6">
          <div className="bg-slate-50 rounded-2xl p-5 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="text-xs font-black text-slate-700 uppercase tracking-wider">
                Step 2: Classify Celebrations into Official Formal vs. Informal Social Gatherings
              </div>
              <span className="text-xs font-bold text-slate-500">
                Remaining: {unplacedEvents.length} events
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {unplacedEvents.length === 0 ? (
                <div className="text-sm font-bold text-emerald-700 py-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>All 10 events placed! Review and check below.</span>
                </div>
              ) : (
                unplacedEvents.map((evt) => {
                  const isSelected = selectedEventId === evt.id;
                  return (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() => setSelectedEventId(isSelected ? null : evt.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all text-left ${
                        isSelected
                          ? 'bg-teal-500 text-slate-950 border-slate-950 shadow-[0_4px_0_0_#0f172a] -translate-y-0.5'
                          : 'bg-white hover:bg-slate-100 text-slate-900 border-slate-900 shadow-[0_2px_0_0_#0f172a]'
                      }`}
                    >
                      {evt.eventName}
                    </button>
                  );
                })
              )}
            </div>

            {activeEvt && (
              <div className="mt-4 p-4 bg-white rounded-xl border-2 border-teal-400 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-teal-800 font-bold uppercase tracking-wider">
                    Event Details:
                  </div>
                  <div className="text-sm font-black text-slate-900">
                    {activeEvt.mkTranslation}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Typical Inviter: <span className="font-semibold">{activeEvt.typicalInviter}</span>
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handlePlaceEvent('formal_event')}
                    className="px-3.5 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-black hover:bg-blue-700 border border-slate-900"
                  >
                    + Official Formal Event
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePlaceEvent('informal_event')}
                    className="px-3.5 py-1.5 bg-amber-400 text-slate-950 rounded-lg text-xs font-black hover:bg-amber-500 border border-slate-900"
                  >
                    + Informal Social Event
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Column 1: Formal Events */}
            <div className="bg-blue-50/70 rounded-2xl p-5 border-2 border-blue-900/30 flex flex-col justify-between min-h-[360px]">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-blue-200">
                  <div>
                    <h4 className="text-sm font-black text-blue-950 uppercase tracking-wider">
                      🏛️ Official Formal Events
                    </h4>
                    <p className="text-[11px] text-blue-700 font-medium">
                      Weddings, graduations, diplomatic banquets, awards
                    </p>
                  </div>
                  <span className="bg-blue-600 text-white font-black text-xs px-2.5 py-0.5 rounded-full">
                    {Object.values(eventPlacements).filter((v) => v === 'formal_event').length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {Object.entries(eventPlacements)
                    .filter(([_, cat]) => cat === 'formal_event')
                    .map(([id]) => {
                      const item = config.events.find((e) => e.id === id);
                      if (!item) return null;
                      const isCorrect = item.category === 'formal_event';
                      return (
                        <div
                          key={id}
                          className={`p-3 rounded-xl border-2 text-xs transition-all flex items-start justify-between gap-2 ${
                            isEventsChecked
                              ? isCorrect
                                ? 'bg-emerald-100 text-emerald-950 border-emerald-500 font-bold'
                                : 'bg-rose-100 text-rose-950 border-rose-500 font-bold'
                              : 'bg-white text-slate-900 border-blue-300 font-bold shadow-2xs'
                          }`}
                        >
                          <div className="flex-1">
                            <div className="font-extrabold">{item.eventName}</div>
                            <div className="text-[11px] text-slate-600 font-medium">{item.mkTranslation}</div>
                            <div className="text-[10px] text-blue-800 mt-1 font-mono">
                              Phrases: {item.typicalPhrases.join(' • ')}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemoveEvent(id)}
                            className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                            title="Remove"
                          >
                            ✕
                          </button>
                        </div>
                      );
                    })}
                </div>
              </div>

              {selectedEventId && (
                <button
                  type="button"
                  onClick={() => handlePlaceEvent('formal_event')}
                  className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl border border-blue-900 shadow-xs"
                >
                  Place Selected in Formal Events
                </button>
              )}
            </div>

            {/* Column 2: Informal Events */}
            <div className="bg-amber-50/70 rounded-2xl p-5 border-2 border-amber-900/30 flex flex-col justify-between min-h-[360px]">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-amber-200">
                  <div>
                    <h4 className="text-sm font-black text-amber-950 uppercase tracking-wider">
                      🎉 Informal Social Gatherings
                    </h4>
                    <p className="text-[11px] text-amber-800 font-medium">
                      Birthdays, picnics, movie nights, gaming, BBQs
                    </p>
                  </div>
                  <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded-full">
                    {Object.values(eventPlacements).filter((v) => v === 'informal_event').length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {Object.entries(eventPlacements)
                    .filter(([_, cat]) => cat === 'informal_event')
                    .map(([id]) => {
                      const item = config.events.find((e) => e.id === id);
                      if (!item) return null;
                      const isCorrect = item.category === 'informal_event';
                      return (
                        <div
                          key={id}
                          className={`p-3 rounded-xl border-2 text-xs transition-all flex items-start justify-between gap-2 ${
                            isEventsChecked
                              ? isCorrect
                                ? 'bg-emerald-100 text-emerald-950 border-emerald-500 font-bold'
                                : 'bg-rose-100 text-rose-950 border-rose-500 font-bold'
                              : 'bg-white text-slate-900 border-amber-300 font-bold shadow-2xs'
                          }`}
                        >
                          <div className="flex-1">
                            <div className="font-extrabold">{item.eventName}</div>
                            <div className="text-[11px] text-slate-600 font-medium">{item.mkTranslation}</div>
                            <div className="text-[10px] text-amber-900 mt-1 font-mono">
                              Phrases: {item.typicalPhrases.join(' • ')}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemoveEvent(id)}
                            className="text-slate-400 hover:text-rose-600 font-black p-1 text-xs"
                            title="Remove"
                          >
                            ✕
                          </button>
                        </div>
                      );
                    })}
                </div>
              </div>

              {selectedEventId && (
                <button
                  type="button"
                  onClick={() => handlePlaceEvent('informal_event')}
                  className="mt-4 w-full py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black rounded-xl border border-amber-800 shadow-xs"
                >
                  Place Selected in Informal Events
                </button>
              )}
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <button
                type="button"
                id="check-all-sorter-btn"
                onClick={handleCheckAll}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Check All Answers ({totalScore}/{grandTotal} pts)</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-300 flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <button
              type="button"
              id="goto-nuances-btn"
              onClick={() => {
                onComplete(totalScore, grandTotal);
                onNextTab();
              }}
              className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-black rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              <span>Continue to Nuances & Dialogues</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
