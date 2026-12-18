import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Heart,
  Sparkles,
  Volume2,
  VolumeX,
  RotateCcw,
  CheckCircle2,
  Lock,
  Unlock,
  Key,
  Flame,
  ArrowRight,
  HelpCircle,
  Clock,
  PartyPopper,
  Gamepad2,
  Smile,
} from 'lucide-react';
import {
  HalloweenEscapeRoomConfig,
  HalloweenEscapeState,
  InventoryItem,
} from '../../types';
import {
  isAudioMuted,
  setAudioMuted,
  playLockClick,
  playCorrectChime,
  playErrorBuzz,
  playDoorCreak,
  playItemFound,
  playVictoryBell,
  playCandyCoin,
  playLevelUp,
  playHeartLost,
} from '../../utils/halloweenAudio';
import { triggerCelebrationConfetti } from '../../utils/confetti';

interface HalloweenEscapeRoomTabProps {
  config: HalloweenEscapeRoomConfig;
  state: HalloweenEscapeState;
  onUpdateState: (partial: Partial<HalloweenEscapeState>) => void;
  onCompleteEscape: (score: number, total: number, timeSpent: number) => void;
  onNextTab: () => void;
}

export const HalloweenEscapeRoomTab: React.FC<HalloweenEscapeRoomTabProps> = ({
  config,
  state,
  onUpdateState,
  onCompleteEscape,
  onNextTab,
}) => {
  const [muted, setMuted] = useState(isAudioMuted());
  const [selectedWordMatchId, setSelectedWordMatchId] = useState<string | null>(null);
  const [levelUpMessage, setLevelUpMessage] = useState<string | null>(null);

  // Initial game values
  const currentLevel = state.currentChamber || 1;
  const lives = state.lives !== undefined ? state.lives : 3;

  // Calculate candies earned from progress
  const calculateTotalCandies = () => {
    let count = 0;
    // Level 1: 10 Candies
    if (state.completedChambers.includes(1)) count += 10;
    // Level 2: 15 Candies
    if (state.completedChambers.includes(2)) count += 15;
    // Level 3: 15 Candies
    if (state.completedChambers.includes(3)) count += 15;
    // Level 4: 10 Candies
    if (state.completedChambers.includes(4)) count += 10;
    return count;
  };

  const candies = state.candies !== undefined ? state.candies : calculateTotalCandies();

  // Timer loop for countdown mode
  useEffect(() => {
    if (state.isEscaped) return;
    if (state.timerMode !== 'countdown') return;

    const interval = setInterval(() => {
      onUpdateState({
        timerSeconds: Math.max(0, state.timerSeconds - 1),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.timerMode, state.timerSeconds, state.isEscaped]);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setAudioMuted(next);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Heart lose handler
  const handleMistake = () => {
    playErrorBuzz();
    playHeartLost();
    if (lives > 1) {
      onUpdateState({ lives: lives - 1 });
    } else {
      // Refresh hearts on zero so students are never blocked
      onUpdateState({ lives: 3 });
    }
  };

  // ==========================================
  // LEVEL 1: PUMPKIN PATCH MATCH-UP HANDLERS
  // ==========================================
  const handleSelectWord = (id: string) => {
    playLockClick();
    setSelectedWordMatchId(id);
  };

  const handleSelectMeaning = (matchId: string) => {
    if (!selectedWordMatchId) return;

    if (selectedWordMatchId === matchId) {
      // Correct match!
      playCandyCoin();
      const updatedMatches = { ...state.idiomMatches, [selectedWordMatchId]: matchId };
      const isLevel1Complete = config.idiomsPuzzle.items.every(
        (item) => updatedMatches[item.id] === item.id
      );

      if (isLevel1Complete) {
        playLevelUp();
        triggerCelebrationConfetti();
        const nextCompleted = Array.from(new Set([...state.completedChambers, 1]));
        const nextUnlocked = Array.from(new Set([...state.unlockedChambers, 2]));
        const rewardItem = config.chambers[0].rewardItem;
        const nextInventory = state.inventory.some((i) => i.id === rewardItem.id)
          ? state.inventory
          : [...state.inventory, rewardItem];

        onUpdateState({
          idiomMatches: updatedMatches,
          idiomsChecked: true,
          completedChambers: nextCompleted,
          unlockedChambers: nextUnlocked,
          inventory: nextInventory,
          candies: Math.max(candies, 10),
        });
        setLevelUpMessage('🎉 LEVEL 1 CLEARED! You collected 10 Candies & unlocked the Silver Key!');
      } else {
        onUpdateState({
          idiomMatches: updatedMatches,
          candies: Math.min(10, candies + 2),
        });
      }
      setSelectedWordMatchId(null);
    } else {
      // Wrong match
      handleMistake();
      setSelectedWordMatchId(null);
    }
  };

  // ==========================================
  // LEVEL 2: WORD SPELL QUEST (LETTER BUBBLES)
  // ==========================================
  const letterClicks = state.level2LetterClicks || {};

  const handleLetterClick = (wordId: string, letter: string, indexInScramble: number) => {
    playLockClick();
    const currentWordClicks = letterClicks[wordId] || [];
    const key = `${letter}_${indexInScramble}`;
    if (currentWordClicks.includes(key)) return; // already clicked

    const newClicks = [...currentWordClicks, key];
    const newLettersMap = { ...letterClicks, [wordId]: newClicks };

    const anagramItem = config.idiomsPuzzle.anagrams.find((a) => a.id === wordId);
    const targetWord = anagramItem?.targetWord || '';
    const currentSpelled = newClicks.map((k) => k.split('_')[0]).join('');

    const newAnswers = { ...state.anagramAnswers, [wordId]: currentSpelled };

    // Check if fully spelled
    if (currentSpelled.length === targetWord.length) {
      if (currentSpelled === targetWord) {
        playCandyCoin();
      } else {
        playErrorBuzz();
      }
    }

    // Check if all 4 words are solved
    const allSolved = config.idiomsPuzzle.anagrams.every(
      (a) => (newAnswers[a.id] || '') === a.targetWord
    );

    if (allSolved) {
      playLevelUp();
      triggerCelebrationConfetti();
      const nextCompleted = Array.from(new Set([...state.completedChambers, 2]));
      const nextUnlocked = Array.from(new Set([...state.unlockedChambers, 3]));
      const rewardItem = config.chambers[1].rewardItem;
      const nextInventory = state.inventory.some((i) => i.id === rewardItem.id)
        ? state.inventory
        : [...state.inventory, rewardItem];

      onUpdateState({
        level2LetterClicks: newLettersMap,
        anagramAnswers: newAnswers,
        anagramsChecked: true,
        completedChambers: nextCompleted,
        unlockedChambers: nextUnlocked,
        inventory: nextInventory,
        candies: Math.max(candies, 25),
      });
      setLevelUpMessage('🌟 LEVEL 2 CLEARED! You collected 15 more Candies & the Magic Potion!');
    } else {
      onUpdateState({
        level2LetterClicks: newLettersMap,
        anagramAnswers: newAnswers,
      });
    }
  };

  const handleResetWordSpelling = (wordId: string) => {
    playLockClick();
    const newLettersMap = { ...letterClicks, [wordId]: [] };
    const newAnswers = { ...state.anagramAnswers, [wordId]: '' };
    onUpdateState({
      level2LetterClicks: newLettersMap,
      anagramAnswers: newAnswers,
    });
  };

  // ==========================================
  // LEVEL 3: MONSTER KITCHEN (FUN SENTENCES)
  // ==========================================
  const handleSelectSentenceOption = (lockId: string, chosenWord: string) => {
    playLockClick();
    const nextAnswers = { ...state.phrasalAnswers, [lockId]: chosenWord };
    const lockItem = config.potionCryptPuzzle.phrasalLocks.find((l) => l.id === lockId);

    if (lockItem && lockItem.phrasalVerb === chosenWord) {
      playCandyCoin();
    } else {
      handleMistake();
    }

    // Check if all 6 are correct
    const allCorrect = config.potionCryptPuzzle.phrasalLocks.every(
      (l) => (nextAnswers[l.id] || '') === l.phrasalVerb
    );

    if (allCorrect) {
      playLevelUp();
      triggerCelebrationConfetti();
      const nextCompleted = Array.from(new Set([...state.completedChambers, 3]));
      const nextUnlocked = Array.from(new Set([...state.unlockedChambers, 4]));
      const rewardItem = config.chambers[2].rewardItem;
      const nextInventory = state.inventory.some((i) => i.id === rewardItem.id)
        ? state.inventory
        : [...state.inventory, rewardItem];

      onUpdateState({
        phrasalAnswers: nextAnswers,
        phrasalChecked: true,
        completedChambers: nextCompleted,
        unlockedChambers: nextUnlocked,
        inventory: nextInventory,
        candies: Math.max(candies, 40),
      });
      setLevelUpMessage('⚡ LEVEL 3 CLEARED! You collected 15 Candies & the Clockwork Gear!');
    } else {
      onUpdateState({
        phrasalAnswers: nextAnswers,
      });
    }
  };

  // ==========================================
  // LEVEL 4: CLOCK TOWER BOSS QUIZ & VICTORY
  // ==========================================
  const bossAnswers = state.bossAnswers || {};

  const handleBossQuizAnswer = (qId: string, answer: string) => {
    playLockClick();
    const nextBoss = { ...bossAnswers, [qId]: answer };
    const question = config.galleryPuzzle.portraits.find((p) => p.id === qId);

    if (question && question.correctAnswer === answer) {
      playCandyCoin();
    } else {
      handleMistake();
    }

    onUpdateState({ bossAnswers: nextBoss });
  };

  const currentIncantationOrder = state.masterIncantationOrder && state.masterIncantationOrder.length === 3
    ? state.masterIncantationOrder
    : [];

  const handleTapVictoryWord = (word: string) => {
    playLockClick();
    if (currentIncantationOrder.includes(word)) return;
    const nextOrder = [...currentIncantationOrder, word];
    onUpdateState({ masterIncantationOrder: nextOrder });
  };

  const handleResetVictorySpell = () => {
    playLockClick();
    onUpdateState({ masterIncantationOrder: [] });
  };

  const handleCompleteFinalBoss = () => {
    // Check questions
    const allTriviaCorrect = config.galleryPuzzle.portraits.every(
      (p) => (bossAnswers[p.id] || '') === p.correctAnswer
    );

    const isBannerCorrect =
      currentIncantationOrder.length === 3 &&
      currentIncantationOrder[0] === 'HAPPY' &&
      currentIncantationOrder[1] === 'HALLOWEEN' &&
      currentIncantationOrder[2] === 'CHAMPIONS!';

    if (allTriviaCorrect && isBannerCorrect) {
      playVictoryBell();
      triggerCelebrationConfetti();
      const nextCompleted = Array.from(new Set([...state.completedChambers, 4]));
      const rewardAmulet = config.chambers[3].rewardItem;
      const nextInventory = state.inventory.some((i) => i.id === rewardAmulet.id)
        ? state.inventory
        : [...state.inventory, rewardAmulet];

      const timeSpent = config.timeLimitSeconds - state.timerSeconds;
      onUpdateState({
        completedChambers: nextCompleted,
        inventory: nextInventory,
        isEscaped: true,
        masterIncantationChecked: true,
        escapedAtTimestamp: Date.now(),
        candies: 50,
      });
      onCompleteEscape(50, 50, timeSpent > 0 ? timeSpent : 180);
      setLevelUpMessage('🏆 YOU WIN THE GAME! 50/50 Candies Collected! Claim Your Diploma!');
    } else {
      playErrorBuzz();
      handleMistake();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Arcade Level-Up Celebration Modal Banner */}
      {levelUpMessage && (
        <div className="bg-linear-to-r from-amber-500 via-orange-500 to-amber-400 p-4 rounded-3xl border-3 border-slate-900 shadow-[0_8px_0_0_#0f172a] text-slate-950 font-black flex items-center justify-between gap-4 animate-in bounce-in duration-300">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎉</span>
            <span className="text-sm sm:text-base font-extrabold">{levelUpMessage}</span>
          </div>
          <div className="flex items-center gap-2">
            {currentLevel < 4 ? (
              <button
                type="button"
                onClick={() => {
                  playDoorCreak();
                  onUpdateState({ currentChamber: currentLevel + 1 });
                  setLevelUpMessage(null);
                }}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-300 rounded-2xl text-xs font-black shadow-[0_3px_0_0_#000] cursor-pointer hover:scale-105 active:scale-95 transition-all"
              >
                Go to Level {currentLevel + 1} ➔
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setLevelUpMessage(null);
                  onNextTab();
                }}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-300 rounded-2xl text-xs font-black shadow-[0_3px_0_0_#000] cursor-pointer hover:scale-105 active:scale-95 transition-all"
              >
                Get Diploma ➔
              </button>
            )}
            <button
              type="button"
              onClick={() => setLevelUpMessage(null)}
              className="text-slate-900 hover:text-black font-black text-sm px-2 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* TOP ARCADE GAME HUD */}
      <div className="bg-slate-900 border-3 border-slate-950 rounded-3xl p-4 sm:p-5 text-white shadow-[0_8px_0_0_#0f172a] space-y-4">
        {/* Top Row: Lives, Candies, Timer, Sound */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          {/* Hearts / Lives */}
          <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-2xl border border-slate-700">
            <span className="text-xs font-black text-rose-300 tracking-wider uppercase">Lives:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((heartIdx) => (
                <Heart
                  key={heartIdx}
                  className={`w-5 h-5 transition-transform ${
                    heartIdx <= lives
                      ? 'text-rose-500 fill-rose-500 scale-110 drop-shadow-[0_0_6px_rgba(244,63,94,0.6)]'
                      : 'text-slate-600 fill-slate-800 opacity-40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Candy Score Counter */}
          <div className="flex items-center gap-2 bg-amber-500/20 border-2 border-amber-400/40 px-3.5 py-1.5 rounded-2xl shadow-inner">
            <span className="text-xl">🍬</span>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">Halloween Candies</span>
              <span className="text-sm sm:text-base font-black text-amber-200">
                {candies} <span className="text-xs text-amber-400">/ 50</span>
              </span>
            </div>
          </div>

          {/* Timer or Zen Mode */}
          <div className="flex items-center gap-2">
            {state.timerMode === 'countdown' ? (
              <div className="flex items-center gap-2 bg-slate-800/90 px-3 py-1.5 rounded-2xl border border-slate-700 font-mono text-sm font-black text-amber-300">
                <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>{formatTime(state.timerSeconds)}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 bg-emerald-950/80 px-3 py-1.5 rounded-2xl border border-emerald-700 text-xs font-bold text-emerald-300">
                <span>🧘 Zen Mode</span>
              </div>
            )}

            {/* Audio Mute Toggle */}
            <button
              type="button"
              onClick={handleToggleMute}
              className="p-2 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 cursor-pointer transition-colors"
              title={muted ? 'Unmute Sound' : 'Mute Sound'}
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>

        {/* Level Map Buttons (Level 1 ➔ Level 2 ➔ Level 3 ➔ Level 4) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {config.chambers.map((chamber, idx) => {
            const levelNum = idx + 1;
            const isCompleted = state.completedChambers.includes(levelNum);
            const isUnlocked = state.unlockedChambers.includes(levelNum);
            const isCurrent = currentLevel === levelNum;

            return (
              <button
                key={chamber.id}
                type="button"
                onClick={() => {
                  if (isUnlocked) {
                    playLockClick();
                    onUpdateState({ currentChamber: levelNum });
                  }
                }}
                disabled={!isUnlocked}
                className={`p-2.5 rounded-2xl text-left border-2 transition-all flex items-center justify-between cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${
                  isCurrent
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_4px_0_0_#b45309]'
                    : isCompleted
                    ? 'bg-emerald-950/70 border-emerald-600/70 text-emerald-200 hover:bg-emerald-900/60'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{chamber.emoji || '🎃'}</span>
                  <div>
                    <div className="text-[10px] font-black tracking-wider uppercase opacity-80">
                      Level {levelNum}
                    </div>
                    <div className="text-xs font-black truncate max-w-[90px] sm:max-w-[100px]">
                      {levelNum === 1
                        ? 'Pumpkin Patch'
                        : levelNum === 2
                        ? 'Hallway Spell'
                        : levelNum === 3
                        ? 'Kitchen Fill'
                        : 'Boss Escape'}
                    </div>
                  </div>
                </div>
                <div>
                  {isCompleted ? (
                    <span className="text-xs text-emerald-400">⭐⭐⭐</span>
                  ) : isUnlocked ? (
                    <Unlock className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* LEVEL 1: THE PUMPKIN PATCH (WORD & PICTURE MATCH-UP) */}
      {/* ======================================================== */}
      {currentLevel === 1 && (
        <div className="bg-white rounded-3xl border-3 border-slate-900 p-5 sm:p-7 shadow-[0_6px_0_0_#0f172a] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🎃</span>
              <div>
                <span className="text-xs font-black uppercase text-amber-700 tracking-wider">Level 1 • Matching Game</span>
                <h2 className="text-2xl font-black text-slate-900">The Pumpkin Patch Match-Up</h2>
              </div>
            </div>
            <div className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-black border border-amber-300">
              Reward: 10 Candies 🍬 + Silver Key 🗝️
            </div>
          </div>

          <p className="text-sm font-bold text-slate-600">
            👉 Tap a Halloween word card on the left, then tap its matching description on the right!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left Column: Words */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider pl-1">Halloween Words</h3>
              {config.idiomsPuzzle.items.map((item) => {
                const isMatched = state.idiomMatches[item.id] === item.id;
                const isSelected = selectedWordMatchId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => !isMatched && handleSelectWord(item.id)}
                    disabled={isMatched}
                    className={`w-full p-3.5 rounded-2xl border-2 text-left font-black text-sm flex items-center justify-between transition-all cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-100 border-emerald-500 text-emerald-950 opacity-90'
                        : isSelected
                        ? 'bg-amber-300 border-slate-900 text-slate-950 ring-3 ring-amber-400 scale-[1.02]'
                        : 'bg-slate-50 hover:bg-amber-50 border-slate-300 text-slate-900 hover:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.emoji || '🎃'}</span>
                      <span>{item.idiom}</span>
                    </div>
                    {isMatched ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <span className="text-xs text-slate-400 font-semibold">{item.mk}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Column: Friendly Descriptions */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider pl-1">Matching Pictures & Clues</h3>
              {config.idiomsPuzzle.items.map((item) => {
                const isMatched = Object.values(state.idiomMatches).includes(item.id);

                return (
                  <button
                    key={`desc-${item.id}`}
                    type="button"
                    onClick={() => handleSelectMeaning(item.id)}
                    disabled={isMatched}
                    className={`w-full p-3.5 rounded-2xl border-2 text-left font-semibold text-xs sm:text-sm flex items-center gap-3 transition-all cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900 opacity-80'
                        : selectedWordMatchId
                        ? 'bg-sky-50 hover:bg-amber-100 border-sky-300 text-slate-900 hover:border-amber-500 hover:scale-[1.01]'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{item.emoji || '✨'}</span>
                    <span>{item.meaning}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* LEVEL 2: THE HAUNTED HALLWAY (WORD SPELL QUEST) */}
      {/* ======================================================== */}
      {currentLevel === 2 && (
        <div className="bg-white rounded-3xl border-3 border-slate-900 p-5 sm:p-7 shadow-[0_6px_0_0_#0f172a] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🏰</span>
              <div>
                <span className="text-xs font-black uppercase text-purple-700 tracking-wider">Level 2 • Spelling Game</span>
                <h2 className="text-2xl font-black text-slate-900">The Haunted Hallway Word Spell</h2>
              </div>
            </div>
            <div className="bg-purple-100 text-purple-900 px-3 py-1 rounded-full text-xs font-black border border-purple-300">
              Reward: 15 Candies 🍬 + Magic Potion 🧪
            </div>
          </div>

          <p className="text-sm font-bold text-slate-600">
            👉 Tap the floating letter bubbles in the correct order to spell each Halloween word!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {config.idiomsPuzzle.anagrams.map((wordItem) => {
              const currentClicks = letterClicks[wordItem.id] || [];
              const spelledText = currentClicks.map((k) => k.split('_')[0]).join('');
              const isSolved = (state.anagramAnswers[wordItem.id] || '') === wordItem.targetWord;
              const scrambledLetters = wordItem.letters || wordItem.targetWord.split('');

              return (
                <div
                  key={wordItem.id}
                  className={`p-4 rounded-3xl border-2 transition-all space-y-3 ${
                    isSolved
                      ? 'bg-emerald-50 border-emerald-500 shadow-xs'
                      : 'bg-slate-50 border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{wordItem.emoji || '👻'}</span>
                      <span className="text-xs font-extrabold text-slate-700">{wordItem.definition}</span>
                    </div>
                    {isSolved && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                  </div>

                  {/* Letter Slots */}
                  <div className="flex items-center gap-1.5 justify-center py-2">
                    {wordItem.targetWord.split('').map((_, idx) => {
                      const letter = spelledText[idx];
                      return (
                        <div
                          key={idx}
                          className={`w-9 h-10 rounded-xl border-2 flex items-center justify-center font-mono font-black text-base ${
                            letter
                              ? 'bg-slate-900 text-amber-300 border-slate-950 shadow-xs scale-105'
                              : 'bg-white border-dashed border-slate-300 text-slate-300'
                          }`}
                        >
                          {letter || ''}
                        </div>
                      );
                    })}
                  </div>

                  {/* Scrambled Clickable Letter Bubbles */}
                  {!isSolved && (
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      {scrambledLetters.map((letter, letterIdx) => {
                        const key = `${letter}_${letterIdx}`;
                        const isUsed = currentClicks.includes(key);

                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleLetterClick(wordItem.id, letter, letterIdx)}
                            disabled={isUsed}
                            className={`w-10 h-10 rounded-2xl border-2 font-black text-base shadow-[0_3px_0_0_#0f172a] transition-all cursor-pointer ${
                              isUsed
                                ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-40 cursor-not-allowed shadow-none'
                                : 'bg-amber-300 hover:bg-amber-400 active:bg-amber-500 border-slate-900 text-slate-950 hover:-translate-y-0.5 active:translate-y-0.5'
                            }`}
                          >
                            {letter}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => handleResetWordSpelling(wordItem.id)}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-black flex items-center gap-1 cursor-pointer"
                        title="Reset Word"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Clear</span>
                      </button>
                    </div>
                  )}

                  {isSolved && (
                    <div className="text-center text-xs font-black text-emerald-800 bg-emerald-100 py-1 rounded-xl">
                      ✅ Correct! {wordItem.targetWord}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* LEVEL 3: THE MONSTER KITCHEN (FUN SENTENCES) */}
      {/* ======================================================== */}
      {currentLevel === 3 && (
        <div className="bg-white rounded-3xl border-3 border-slate-900 p-5 sm:p-7 shadow-[0_6px_0_0_#0f172a] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🧪</span>
              <div>
                <span className="text-xs font-black uppercase text-emerald-700 tracking-wider">Level 3 • Sentence Quests</span>
                <h2 className="text-2xl font-black text-slate-900">The Monster Kitchen Sentences</h2>
              </div>
            </div>
            <div className="bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full text-xs font-black border border-emerald-300">
              Reward: 15 Candies 🍬 + Clockwork Gear ⚙️
            </div>
          </div>

          <p className="text-sm font-bold text-slate-600">
            👉 Tap the best word to complete each fun Halloween sentence!
          </p>

          <div className="space-y-3.5">
            {config.potionCryptPuzzle.phrasalLocks.map((sentenceItem, qIdx) => {
              const selectedWord = state.phrasalAnswers[sentenceItem.id] || '';
              const isCorrect = selectedWord === sentenceItem.phrasalVerb;

              return (
                <div
                  key={sentenceItem.id}
                  className={`p-4 rounded-2xl border-2 transition-all space-y-2.5 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400'
                      : selectedWord
                      ? 'bg-rose-50 border-rose-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {qIdx + 1}
                    </span>
                    <p className="text-sm font-bold text-slate-800 leading-relaxed">
                      {sentenceItem.sentenceBefore}{' '}
                      <span className="font-mono font-black text-amber-950 bg-amber-200 px-2.5 py-0.5 rounded-lg border border-amber-400">
                        {selectedWord || '______'}
                      </span>{' '}
                      {sentenceItem.sentenceAfter}
                    </p>
                  </div>

                  {/* Options */}
                  <div className="flex flex-wrap gap-2 pl-8">
                    {sentenceItem.options.map((option) => {
                      const isChosen = selectedWord === option;
                      const isWordCorrect = option === sentenceItem.phrasalVerb;

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleSelectSentenceOption(sentenceItem.id, option)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                            isChosen && isWordCorrect
                              ? 'bg-emerald-500 text-white border-emerald-700 shadow-xs'
                              : isChosen && !isWordCorrect
                              ? 'bg-rose-500 text-white border-rose-700'
                              : 'bg-white hover:bg-amber-100 text-slate-800 border-slate-300 hover:border-slate-800'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* LEVEL 4: THE CLOCK TOWER BOSS (STAR TRIVIA & ESCAPE) */}
      {/* ======================================================== */}
      {currentLevel === 4 && (
        <div className="bg-white rounded-3xl border-3 border-slate-900 p-5 sm:p-7 shadow-[0_6px_0_0_#0f172a] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🕛</span>
              <div>
                <span className="text-xs font-black uppercase text-amber-700 tracking-wider">Level 4 • Boss Challenge</span>
                <h2 className="text-2xl font-black text-slate-900">The Clock Tower Boss Escape</h2>
              </div>
            </div>
            <div className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-black border border-amber-300">
              Reward: 10 Candies 🍬 + Gold Trophy 🏆
            </div>
          </div>

          {/* Friendly Ghost Boss Chat */}
          <div className="bg-linear-to-r from-slate-900 to-indigo-950 text-white p-4 rounded-2xl border-2 border-slate-900 flex items-center gap-3.5 shadow-xs">
            <span className="text-4xl animate-bounce">👻</span>
            <div className="text-xs sm:text-sm font-semibold">
              <span className="font-black text-amber-300 block text-sm">Friendly Ghost Baron:</span>
              &ldquo;Answer my 4 quick Halloween questions, then click the 3 victory words to unlock the gate and escape as champion!&rdquo;
            </div>
          </div>

          {/* 4 Quick Boss Questions */}
          <div className="space-y-4">
            {config.galleryPuzzle.portraits.map((questionItem, qIdx) => {
              const selectedAnswer = bossAnswers[questionItem.id] || '';
              const isCorrect = selectedAnswer === questionItem.correctAnswer;
              const options = questionItem.options || [questionItem.correctAnswer || ''];

              return (
                <div
                  key={questionItem.id}
                  className={`p-4 rounded-2xl border-2 transition-all space-y-2.5 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400'
                      : selectedAnswer
                      ? 'bg-rose-50 border-rose-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{questionItem.emoji || '⭐'}</span>
                    <span className="text-xs font-black uppercase text-slate-500">Question {qIdx + 1}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{questionItem.question || questionItem.portraitDesc}</p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {options.map((opt) => {
                      const isChosen = selectedAnswer === opt;
                      const isOptCorrect = opt === questionItem.correctAnswer;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleBossQuizAnswer(questionItem.id, opt)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                            isChosen && isOptCorrect
                              ? 'bg-emerald-500 text-white border-emerald-700 shadow-xs'
                              : isChosen && !isOptCorrect
                              ? 'bg-rose-500 text-white border-rose-700'
                              : 'bg-white hover:bg-amber-100 text-slate-800 border-slate-300 hover:border-slate-800'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Victory Banner Assembly */}
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-amber-800 tracking-wider">
                🏆 Final Step: Shout the Victory Words!
              </span>
              <button
                type="button"
                onClick={handleResetVictorySpell}
                className="text-xs text-slate-600 hover:text-black font-bold underline cursor-pointer"
              >
                Clear
              </button>
            </div>

            <p className="text-xs font-bold text-slate-700">
              Click the 3 words in order: <span className="font-black text-amber-950">HAPPY</span> ➔ <span className="font-black text-amber-950">HALLOWEEN</span> ➔ <span className="font-black text-amber-950">CHAMPIONS!</span>
            </p>

            {/* Clicked slots */}
            <div className="flex items-center justify-center gap-2 py-2">
              {[0, 1, 2].map((slotIdx) => {
                const word = currentIncantationOrder[slotIdx];
                return (
                  <div
                    key={slotIdx}
                    className={`px-4 py-2 rounded-xl border-2 font-black text-sm tracking-wider ${
                      word
                        ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-xs scale-105'
                        : 'bg-white border-dashed border-amber-300 text-slate-400'
                    }`}
                  >
                    {word || `Word ${slotIdx + 1}`}
                  </div>
                );
              })}
            </div>

            {/* Tap Choices */}
            <div className="flex items-center justify-center gap-2 pt-1">
              {['HALLOWEEN', 'HAPPY', 'CHAMPIONS!'].map((wordChoice) => {
                const isSelected = currentIncantationOrder.includes(wordChoice);
                return (
                  <button
                    key={wordChoice}
                    type="button"
                    onClick={() => handleTapVictoryWord(wordChoice)}
                    disabled={isSelected}
                    className={`px-4 py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-40 cursor-not-allowed'
                        : 'bg-white hover:bg-amber-200 border-slate-900 text-slate-950 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5'
                    }`}
                  >
                    {wordChoice}
                  </button>
                );
              })}
            </div>

            {/* Final Big Escape Button */}
            <div className="pt-3 text-center">
              <button
                type="button"
                onClick={handleCompleteFinalBoss}
                className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-amber-300 border-2 border-amber-400 font-black text-sm shadow-[0_6px_0_0_#000] hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <PartyPopper className="w-4 h-4 text-amber-400" />
                <span>Escape The Manor & Win The Game!</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INVENTORY DRAWER (KEYS & RELICS) */}
      <div className="bg-slate-900 border-2 border-slate-950 rounded-3xl p-4 text-white shadow-[0_6px_0_0_#0f172a] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Key className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-black uppercase tracking-wider text-amber-300">Level Inventory:</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {config.chambers.map((chamber) => {
            const hasItem = state.inventory.some((i) => i.id === chamber.rewardItem.id);
            return (
              <div
                key={chamber.rewardItem.id}
                className={`px-3 py-1 rounded-xl text-xs font-bold border flex items-center gap-1.5 ${
                  hasItem
                    ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                    : 'bg-slate-800 border-slate-700 text-slate-500 opacity-50'
                }`}
              >
                <span>{chamber.rewardItem.icon}</span>
                <span>{chamber.rewardItem.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
