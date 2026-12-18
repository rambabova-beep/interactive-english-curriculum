import React from 'react';
import {
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  Flame,
  CheckCircle2,
  Lock,
  Unlock,
  Gamepad2,
  Heart,
  Trophy,
  Smile,
} from 'lucide-react';
import { HalloweenEscapeRoomConfig, HalloweenEscapeState } from '../../types';
import { isAudioMuted, setAudioMuted, playLockClick, playDoorCreak } from '../../utils/halloweenAudio';

interface HalloweenEscapePrologueTabProps {
  config: HalloweenEscapeRoomConfig;
  state: HalloweenEscapeState;
  onUpdateState: (partial: Partial<HalloweenEscapeState>) => void;
  onStartEscape: () => void;
}

export const HalloweenEscapePrologueTab: React.FC<HalloweenEscapePrologueTabProps> = ({
  config,
  state,
  onUpdateState,
  onStartEscape,
}) => {
  const [muted, setMuted] = React.useState(isAudioMuted());

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setAudioMuted(next);
  };

  const handleSelectMode = (mode: 'countdown' | 'detective') => {
    playLockClick();
    onUpdateState({ timerMode: mode });
  };

  const handleBegin = () => {
    playDoorCreak();
    onStartEscape();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero Arcade Game Banner */}
      <div className="relative overflow-hidden rounded-3xl border-3 border-slate-900 bg-linear-to-b from-slate-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-10 shadow-[0_8px_0_0_#0f172a]">
        <div className="absolute top-3 right-4 flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleMute}
            className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-amber-300 flex items-center gap-1.5 cursor-pointer transition-colors"
            title={muted ? 'Unmute Sound FX' : 'Mute Sound FX'}
          >
            {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-emerald-400 animate-pulse" />}
            <span>{muted ? 'Audio Off' : 'Audio On'}</span>
          </button>
        </div>

        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-black tracking-wide text-amber-300 border border-amber-400/30">
            <Gamepad2 className="h-3.5 w-3.5 text-amber-400" /> Halloween Special Event • 4 Fun Levels
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-amber-100">
            Halloween Game Quest:{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 via-orange-400 to-amber-200">
              Spooky Manor
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {config.storyPrologue}
          </p>

          <div className="pt-2 flex flex-wrap gap-3 text-xs text-slate-200">
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span className="text-base">🎮</span> 4 Game Levels
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span className="text-base">🍬</span> 50 Total Candies
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span className="text-base">❤️</span> 3 Hearts / Lives
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span className="text-base">🏆</span> Winner Trophy & Diploma
            </span>
          </div>
        </div>
      </div>

      {/* Levels Map: 4 Fun Level Preview */}
      <div className="bg-white rounded-3xl border-3 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 border-2 border-slate-900 flex items-center justify-center text-xl shadow-xs">
              🗺️
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">Level Quest Roadmap</h3>
              <p className="text-xs text-slate-600">Complete each game level to earn candies and unlock the next stage</p>
            </div>
          </div>
          <span className="text-xs font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            Levels 1 to 4
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {config.chambers.map((chamber, idx) => {
            const levelNum = idx + 1;
            const isCompleted = state.completedChambers.includes(levelNum);
            const isUnlocked = state.unlockedChambers.includes(levelNum);
            const isCurrent = state.currentChamber === levelNum;

            return (
              <div
                key={chamber.id}
                className={`rounded-2xl border-2 p-4 transition-all ${
                  isCompleted
                    ? 'border-emerald-600 bg-emerald-50/80 shadow-xs'
                    : isCurrent
                    ? 'border-amber-500 bg-amber-50/70 shadow-md ring-2 ring-amber-300'
                    : isUnlocked
                    ? 'border-slate-800 bg-white shadow-xs'
                    : 'border-slate-300 bg-slate-50 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-black uppercase text-slate-500">
                    Level {levelNum}
                  </span>
                  {isCompleted ? (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="h-3 w-3" /> Cleared
                    </span>
                  ) : isUnlocked ? (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                      <Unlock className="h-3 w-3" /> Ready
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
                      <Lock className="h-3 w-3" /> Locked
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">{chamber.emoji || '🎃'}</span>
                  <h4 className="font-extrabold text-sm text-slate-900">{chamber.name}</h4>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 mb-3">{chamber.subtitle}</p>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-700 flex items-center gap-1">
                    <span>{chamber.rewardItem.icon}</span> {chamber.rewardItem.name}
                  </span>
                  <span className="font-black text-amber-700">{chamber.points} 🍬</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Game Mode Selection */}
      <div className="bg-white rounded-3xl border-3 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <h3 className="text-lg font-black text-slate-900">Choose Your Play Style</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleSelectMode('countdown')}
            className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
              state.timerMode === 'countdown'
                ? 'bg-amber-100 border-slate-900 ring-3 ring-amber-400 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-300'
            }`}
          >
            <div className="flex items-center gap-2 text-amber-800 font-black text-sm mb-1">
              <span>⏱️</span>
              <span>15-Minute Arcade Challenge</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Race the friendly clock for extra excitement and bonus speed stars!
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleSelectMode('detective')}
            className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
              state.timerMode === 'detective'
                ? 'bg-emerald-100 border-slate-900 ring-3 ring-emerald-400 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-300'
            }`}
          >
            <div className="flex items-center gap-2 text-emerald-800 font-black text-sm mb-1">
              <span>🧘</span>
              <span>Relaxed Zen Mode</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              No timer pressure! Play and learn Halloween words at your own comfortable pace.
            </p>
          </button>
        </div>

        {/* Start Game Action Button */}
        <div className="pt-4 text-center">
          <button
            type="button"
            onClick={handleBegin}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 border-3 border-slate-900 text-slate-950 font-black text-base sm:text-lg shadow-[0_6px_0_0_#0f172a] hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>START GAME (LEVEL 1)</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
