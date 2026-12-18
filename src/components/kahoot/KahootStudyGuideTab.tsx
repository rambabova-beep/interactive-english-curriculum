import React, { useState, useMemo } from 'react';
import { Search, BookOpen, Check, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import { CurriculumUnit, KahootQuestion } from '../../types';
import { KAHOOT_CATEGORIES } from '../../data/kahootQuizData';

interface KahootStudyGuideTabProps {
  currentUnit: CurriculumUnit;
}

export const KahootStudyGuideTab: React.FC<KahootStudyGuideTabProps> = ({ currentUnit }) => {
  const questions: KahootQuestion[] = useMemo(() => {
    return currentUnit.kahootConfig?.questions || [];
  }, [currentUnit]);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchesCategory =
        selectedCategory === 'all' || q.category === selectedCategory;
      const qLower = searchQuery.toLowerCase();
      const matchesSearch =
        searchQuery.trim() === '' ||
        q.question.toLowerCase().includes(qLower) ||
        q.topicBadge.toLowerCase().includes(qLower) ||
        q.options.some((opt) => opt.toLowerCase().includes(qLower)) ||
        q.explanation.toLowerCase().includes(qLower) ||
        q.mkExplanation.toLowerCase().includes(qLower);

      return matchesCategory && matchesSearch;
    });
  }, [questions, selectedCategory, searchQuery]);

  const SHAPE_ICONS = ['▲', '◆', '●', '■'];
  const SHAPE_COLORS = [
    'bg-[#e21b3c] text-white',
    'bg-[#1368ce] text-white',
    'bg-[#ffa602] text-slate-950',
    'bg-[#26890c] text-white',
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-purple-900 via-indigo-900 to-slate-900 border-3 border-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-[0_8px_0_0_#0f172a]">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/30 text-purple-200 text-xs font-black uppercase tracking-wider w-fit mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Complete Curriculum Study Guide • Сите 40 прашања со одговори</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black font-display">
          Kahoot Question Bank & Grammar Keys
        </h2>
        <p className="text-slate-300 text-sm mt-1 max-w-2xl leading-relaxed">
          Прегледајте ги сите прашања по категории пред почетокот на натпреварот. Секое прашање содржи прецизно граматичко правило и македонско објаснување од наставничката Марина.
        </p>

        {/* Search & Filter Bar */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, word, or grammar rule (e.g. Present Perfect, shoulder-length, take after)..."
              className="w-full pl-11 pr-4 py-3 bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-slate-900 rounded-2xl font-bold text-sm placeholder:text-slate-400 border border-white/20 focus:outline-none transition-all"
            />
          </div>

          <div className="sm:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 text-white rounded-2xl font-bold text-xs border border-white/20 focus:outline-none focus:bg-slate-900 cursor-pointer"
            >
              <option value="all" className="bg-slate-900 text-white">
                All Categories ({questions.length} Questions)
              </option>
              {KAHOOT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name} className="bg-slate-900 text-white">
                  {c.emoji} {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Category Quick Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-black shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white shadow-[0_2px_0_0_#0f172a]'
              : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
          }`}
        >
          All ({questions.length})
        </button>
        {KAHOOT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-3 py-1.5 rounded-full text-xs font-black shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedCategory === cat.name
                ? 'bg-purple-700 text-white shadow-[0_2px_0_0_#3b0764]'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
            }`}
          >
            <span>{cat.emoji}</span>
            <span>{cat.name.split(':')[0]}</span>
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border-2 border-slate-200 p-8">
            <span className="text-4xl mb-2 block">🔍</span>
            <h4 className="text-lg font-black text-slate-800">No questions found</h4>
            <p className="text-xs text-slate-500 mt-1">
              Try searching with another keyword or resetting the category filter.
            </p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isExpanded = expandedId === q.id;

            return (
              <div
                key={q.id}
                className="bg-white border-2 border-slate-900 rounded-3xl p-5 shadow-[0_4px_0_0_#0f172a] transition-all"
              >
                {/* Header row */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : q.id)}
                  className="flex items-start sm:items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-purple-100 text-purple-900 font-black text-xs flex items-center justify-center shrink-0 border border-purple-300">
                      #{q.questionNumber}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                          {q.category}
                        </span>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                          {q.topicBadge}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                        {q.question}
                      </h4>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs shrink-0 cursor-pointer"
                  >
                    {isExpanded ? 'Hide' : 'Reveal Answer & Rule'}
                  </button>
                </div>

                {/* Expanded Answer Key & Explanations */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-4 animate-in fade-in duration-200">
                    {/* 4 Choices Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = optIdx === q.correctIndex;

                        return (
                          <div
                            key={optIdx}
                            className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs font-bold ${
                              isCorrect
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-black'
                                : 'bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs shrink-0 ${SHAPE_COLORS[optIdx]}`}
                            >
                              {SHAPE_ICONS[optIdx]}
                            </span>
                            <span className="flex-1">{opt}</span>
                            {isCorrect && (
                              <span className="text-emerald-600 font-black flex items-center gap-1 text-[11px] uppercase tracking-wider">
                                <Check className="w-3.5 h-3.5" /> Correct
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Explanations */}
                    <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs space-y-1.5">
                      <div className="text-indigo-950 font-bold">
                        💡 <strong>Pedagogical Explanation:</strong> {q.explanation}
                      </div>
                      <div className="text-indigo-900 font-semibold italic">
                        🇲🇰 <strong>Македонско објаснување:</strong> {q.mkExplanation}
                      </div>
                      {q.grammarTip && (
                        <div className="text-[11px] font-black text-emerald-800 bg-emerald-100/60 px-2.5 py-1 rounded-lg border border-emerald-300 inline-block">
                          ⚡ Core Rule: {q.grammarTip}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
