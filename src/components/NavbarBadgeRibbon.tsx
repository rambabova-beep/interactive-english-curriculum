import React from 'react';
import {
  Trophy,
  Sparkles,
  Zap,
  HeartHandshake,
  Compass,
  Hourglass,
  Building2,
  Palette,
  Mail,
  ChevronDown,
  Users,
} from 'lucide-react';
import { UnitBadgeStatus, OverallMastery, UserProfileAccount } from '../types';

interface NavbarBadgeRibbonProps {
  activeProfile: UserProfileAccount;
  unitBadges: UnitBadgeStatus[];
  overallMastery: OverallMastery;
  onOpenProfileModal: () => void;
  onOpenMasteryModal: () => void;
}

export const NavbarBadgeRibbon: React.FC<NavbarBadgeRibbonProps> = ({
  activeProfile,
  unitBadges,
  overallMastery,
  onOpenProfileModal,
  onOpenMasteryModal,
}) => {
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
        return <Trophy className={className} />;
    }
  };

  const getTokenCircleClass = (tier: string) => {
    switch (tier) {
      case 'diamond':
        return 'bg-gradient-to-br from-cyan-300 to-blue-500 text-slate-950 border-2 border-cyan-800 shadow-[0_2px_0_0_#0891b2]';
      case 'gold':
        return 'bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 border-2 border-amber-900 shadow-[0_2px_0_0_#b45309]';
      case 'silver':
        return 'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900 border-2 border-slate-700 shadow-[0_2px_0_0_#334155]';
      case 'bronze':
        return 'bg-gradient-to-br from-orange-300 to-amber-600 text-slate-950 border-2 border-amber-950 shadow-[0_2px_0_0_#78350f]';
      default:
        return 'bg-slate-100 text-slate-400 border-2 border-slate-300 border-dashed opacity-60';
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
      {/* Student Profile Quick Switcher Button */}
      <button
        type="button"
        onClick={onOpenProfileModal}
        className="group inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-3 py-1 rounded-full border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all cursor-pointer select-none"
        title="Switch student profile or edit name"
      >
        <div
          className="w-5 h-5 rounded-full border border-slate-900 flex items-center justify-center text-white text-[10px] font-black shrink-0"
          style={{ backgroundColor: activeProfile.profile?.avatar?.clothingColor || '#4f46e5' }}
        >
          {activeProfile.name.charAt(0).toUpperCase()}
        </div>

        <div className="flex items-center gap-1">
          <span className="text-xs font-black tracking-tight text-slate-900">
            {activeProfile.name}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-900 transition-colors" />
        </div>
      </button>

      {/* Progress & Badge Mastery Ribbon */}
      <button
        type="button"
        onClick={onOpenMasteryModal}
        className="group inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-amber-100/90 hover:from-amber-100 hover:to-amber-200/90 text-slate-900 px-3 py-1 rounded-full border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all cursor-pointer select-none"
        title="View all unit progress tokens & mastery badges"
      >
        {/* Token Count Pill */}
        <div className="flex items-center gap-1">
          <span className="text-sm leading-none" role="img" aria-label="token">🪙</span>
          <span className="text-xs font-black text-amber-950">
            {overallMastery.totalTokens}/{overallMastery.maxTokens}
          </span>
          <span className="hidden sm:inline text-[10px] font-extrabold uppercase text-amber-900 tracking-wider">
            Tokens
          </span>
        </div>

        <span className="w-px h-3.5 bg-slate-400/50" />

        {/* Total Points Pill */}
        <div className="flex items-center gap-1">
          <span className="text-xs font-black text-slate-900">
            ⭐ {overallMastery.totalPoints}
          </span>
          <span className="hidden md:inline text-[10px] font-bold text-slate-600">
            pts
          </span>
        </div>

        {/* Mini 7 Unit Token Icons Ribbon (hidden on very small mobile screens, shown on md+) */}
        <div className="hidden lg:flex items-center gap-1 pl-1">
          {unitBadges.map((badge) => {
            const circleClass = getTokenCircleClass(badge.tier);
            return (
              <div
                key={badge.unitId}
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-transform hover:scale-125 ${circleClass}`}
                title={`${badge.shortTitle}: ${badge.tokenName} (${badge.tier.toUpperCase()} • ${badge.score}/${badge.maxScore} pts)`}
              >
                {getBadgeIcon(badge.iconName, 'w-2.5 h-2.5')}
              </div>
            );
          })}
        </div>
      </button>
    </div>
  );
};
