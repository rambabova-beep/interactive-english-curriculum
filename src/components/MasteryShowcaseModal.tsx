import React from 'react';
import {
  X,
  Trophy,
  Award,
  Sparkles,
  CheckCircle2,
  Circle,
  ExternalLink,
  Zap,
  HeartHandshake,
  Compass,
  Hourglass,
  Building2,
  Palette,
  Mail,
  ShieldCheck,
  Star,
  Printer,
} from 'lucide-react';
import { UnitBadgeStatus, OverallMastery, StudentProfile } from '../types';

interface MasteryShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentProfile: StudentProfile;
  unitBadges: UnitBadgeStatus[];
  overallMastery: OverallMastery;
  onSelectUnit: (unitId: string) => void;
}

export const MasteryShowcaseModal: React.FC<MasteryShowcaseModalProps> = ({
  isOpen,
  onClose,
  studentProfile,
  unitBadges,
  overallMastery,
  onSelectUnit,
}) => {
  if (!isOpen) return null;

  const getBadgeIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className={className} />;
      case 'Zap':
        return <Zap className={className} />;
      case 'HeartHandshake':
        return <HeartHandshake className={className} />;
      case 'Compass':
        return <Compass className={className} />;
      case 'Hourglass':
        return <Hourglass className={className} />;
      case 'Building2':
        return <Building2 className={className} />;
      case 'Palette':
        return <Palette className={className} />;
      case 'Mail':
        return <Mail className={className} />;
      default:
        return <Award className={className} />;
    }
  };

  const getTierBadgeStyle = (tier: string) => {
    switch (tier) {
      case 'diamond':
        return {
          bg: 'bg-cyan-50 border-cyan-400 text-cyan-900',
          pill: 'bg-cyan-500 text-white shadow-[0_2px_0_0_#0e7490]',
          label: 'Diamond Mastery 💎',
          glow: 'ring-4 ring-cyan-300/40 shadow-cyan-100',
        };
      case 'gold':
        return {
          bg: 'bg-amber-50 border-amber-400 text-amber-950',
          pill: 'bg-amber-500 text-slate-950 shadow-[0_2px_0_0_#b45309]',
          label: 'Gold Token 🥇',
          glow: 'ring-4 ring-amber-300/40 shadow-amber-100',
        };
      case 'silver':
        return {
          bg: 'bg-slate-50 border-slate-300 text-slate-800',
          pill: 'bg-slate-400 text-slate-950 shadow-[0_2px_0_0_#475569]',
          label: 'Silver Token 🥈',
          glow: 'ring-2 ring-slate-300/50',
        };
      case 'bronze':
        return {
          bg: 'bg-orange-50/60 border-orange-300 text-orange-950',
          pill: 'bg-orange-400 text-slate-950 shadow-[0_2px_0_0_#9a3412]',
          label: 'Bronze Token 🥉',
          glow: 'ring-2 ring-orange-200',
        };
      default:
        return {
          bg: 'bg-slate-50/60 border-slate-200 text-slate-500',
          pill: 'bg-slate-200 text-slate-600',
          label: 'In Progress 🔒',
          glow: '',
        };
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mastery-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-4xl bg-white rounded-[28px] border-3 border-slate-900 shadow-[0_12px_0_0_#0f172a] p-5 sm:p-7 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-100 mb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center justify-center text-slate-950 shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase text-indigo-600 tracking-wider">
                  Curriculum Progress & Badges
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold">
                  {studentProfile.name || 'Student'}&apos;s Profile
                </span>
              </div>
              <h2 id="mastery-modal-title" className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                Unit Mastery Showcase
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-300 transition-colors cursor-pointer"
              title="Print Achievement Card"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Report</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto pr-1 space-y-6 flex-1">
          {/* Top Overall Mastery Banner Card */}
          <div className="relative rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-5 sm:p-6 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-16 -mt-16 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-black tracking-wide">
                  <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                  <span>Student Rank: {overallMastery.rankTitle} {overallMastery.rankEmoji}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white pt-1">
                  {studentProfile.name}&apos;s Mastery Score
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 font-medium max-w-xl">
                  Tokens are awarded by completing each unit&apos;s vocabulary, reading, grammar puzzles, and reflections with accuracy.
                </p>
              </div>

              {/* Quick High-Level Stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
                <div className="bg-white/15 backdrop-blur-xs rounded-xl p-3 text-center border border-white/20">
                  <span className="block text-[10px] uppercase font-bold text-blue-200 tracking-wider">Total Score</span>
                  <span className="text-lg sm:text-xl font-black text-white">{overallMastery.totalPoints}</span>
                  <span className="text-[10px] text-blue-200 block">/ {overallMastery.maxPossiblePoints} pts</span>
                </div>

                <div className="bg-white/15 backdrop-blur-xs rounded-xl p-3 text-center border border-white/20">
                  <span className="block text-[10px] uppercase font-bold text-blue-200 tracking-wider">Unit Tokens</span>
                  <span className="text-lg sm:text-xl font-black text-amber-300">{overallMastery.totalTokens}</span>
                  <span className="text-[10px] text-blue-200 block">/ {overallMastery.maxTokens} Earned</span>
                </div>

                <div className="bg-white/15 backdrop-blur-xs rounded-xl p-3 text-center border border-white/20">
                  <span className="block text-[10px] uppercase font-bold text-blue-200 tracking-wider">Mastery</span>
                  <span className="text-lg sm:text-xl font-black text-emerald-300">{overallMastery.percentage}%</span>
                  <span className="text-[10px] text-blue-200 block">{overallMastery.goldTokens} Gold</span>
                </div>
              </div>
            </div>

            {/* Rank Progress Bar */}
            <div className="mt-4 pt-3 border-t border-white/20">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="text-blue-100">Next Rank Progress</span>
                <span className="text-amber-200">
                  {overallMastery.pointsToNextRank > 0
                    ? `${overallMastery.pointsToNextRank} pts to next rank`
                    : 'Maximum Rank Achieved! 👑'}
                </span>
              </div>
              <div className="w-full h-3 bg-black/20 rounded-full overflow-hidden p-0.5 border border-white/20">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full transition-all duration-500 shadow-xs"
                  style={{ width: `${Math.min(100, overallMastery.percentage)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Unit Badges Grid */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-base sm:text-lg font-black text-slate-900 font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                <span>Unit Badges & Token Collection</span>
              </h4>
              <span className="text-xs text-slate-500 font-bold">
                {overallMastery.totalTokens} of {overallMastery.maxTokens} Unlocked
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {unitBadges.map((badge) => {
                const tierStyle = getTierBadgeStyle(badge.tier);

                return (
                  <div
                    key={badge.unitId}
                    className={`rounded-2xl border-2 p-4 transition-all ${tierStyle.bg} ${tierStyle.glow}`}
                  >
                    {/* Header: Icon, Token Name & Status Pill */}
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-2xl border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] flex items-center justify-center shrink-0 ${
                            badge.tokenAwarded ? 'bg-white text-slate-950' : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          {getBadgeIcon(badge.iconName, 'w-5 h-5')}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-black text-slate-900 font-display">
                              {badge.tokenName}
                            </span>
                            <span className="text-base">{badge.tokenEmoji}</span>
                          </div>
                          <p className="text-xs font-bold text-slate-600">
                            {badge.shortTitle}
                          </p>
                        </div>
                      </div>

                      <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-slate-900/20 shrink-0 ${tierStyle.pill}`}>
                        {tierStyle.label}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 mb-3 font-medium">
                      {badge.tokenDescription}
                    </p>

                    {/* Progress score bar */}
                    <div className="mb-3 bg-white/70 rounded-xl p-2.5 border border-slate-900/10">
                      <div className="flex items-center justify-between text-xs font-black mb-1">
                        <span className="text-slate-700">Mastery Score</span>
                        <span className="text-indigo-700 font-bold">
                          {badge.score} / {badge.maxScore} pts ({badge.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            badge.tier === 'gold' || badge.tier === 'diamond'
                              ? 'bg-amber-500'
                              : badge.tier === 'silver'
                              ? 'bg-blue-500'
                              : badge.tier === 'bronze'
                              ? 'bg-orange-500'
                              : 'bg-slate-400'
                          }`}
                          style={{ width: `${Math.min(100, badge.percentage)}%` }}
                        />
                      </div>
                    </div>

                    {/* Exercises Breakdown */}
                    <div className="space-y-1.5 mb-3.5">
                      <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider block">
                        Exercises & Progress
                      </span>
                      {badge.exercises.map((ex) => (
                        <div
                          key={ex.id}
                          className="flex items-center justify-between text-xs py-1 px-2 rounded-lg bg-white/60 border border-slate-900/5"
                        >
                          <div className="flex items-center gap-2 truncate pr-2">
                            {ex.completed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            )}
                            <span className="font-medium text-slate-700 truncate">{ex.title}</span>
                          </div>
                          <span className="font-mono font-bold text-[11px] text-slate-600 shrink-0">
                            {ex.score} / {ex.total}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Jump to Lesson Button */}
                    <button
                      onClick={() => {
                        onSelectUnit(badge.unitId);
                        onClose();
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-black text-xs border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] flex items-center justify-center gap-1.5 cursor-pointer transition-all active:translate-y-0.5 active:shadow-none"
                    >
                      <span>Open {badge.shortTitle}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t-2 border-slate-100 mt-4 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            Scores and badges are tracked individually per student profile.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-0.5"
          >
            Close Showcase
          </button>
        </div>
      </div>
    </div>
  );
};
