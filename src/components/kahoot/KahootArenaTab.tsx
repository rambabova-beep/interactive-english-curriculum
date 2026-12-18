import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Trophy,
  Flame,
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  Clock,
  Sparkles,
  ArrowRight,
  Printer,
  Send,
  Loader2,
  CheckCircle2,
  Award,
  Zap,
  Target,
  Users,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  CurriculumUnit,
  StudentProfile,
  KahootQuestion,
  KahootSimulatedPlayer,
  KahootResultRecord,
} from '../../types';
import {
  KAHOOT_SIMULATED_CLASSMATES,
  KAHOOT_CATEGORIES,
} from '../../data/kahootQuizData';
import {
  playKahootTick,
  playKahootSelect,
  playKahootCorrect,
  playKahootWrong,
  playKahootStreak,
  playKahootPodium,
  setKahootAudioMuted,
  isKahootAudioMuted,
} from '../../utils/kahootAudio';
import { recordFormSubmission } from '../../utils/formSubmissionsLog';

interface KahootArenaTabProps {
  currentUnit: CurriculumUnit;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
  onQuizComplete?: (score: number, total: number, percentage: number) => void;
}

type GameStage = 'lobby' | 'countdown' | 'question' | 'answered' | 'leaderboard' | 'podium';
type GameMode = 'marathon' | 'blitz' | 'category';

const AVATAR_OPTIONS = ['🦁', '⚡', '🚀', '👑', '🌟', '🦊', '🦄', '🦉', '🎯', '🔥'];

export const KahootArenaTab: React.FC<KahootArenaTabProps> = ({
  currentUnit,
  profile,
  onUpdateProfile,
  onQuizComplete,
}) => {
  const allQuestions: KahootQuestion[] = useMemo(() => {
    return currentUnit.kahootConfig?.questions || [];
  }, [currentUnit]);

  // Settings & player profile
  const [nickname, setNickname] = useState<string>(() => profile.name || 'Player');
  const [avatar, setAvatar] = useState<string>('⚡');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => !isKahootAudioMuted());
  const [gameMode, setGameMode] = useState<GameMode>('marathon');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Game execution state
  const [stage, setStage] = useState<GameStage>('lobby');
  const [activeQuestions, setActiveQuestions] = useState<KahootQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [timeRemaining, setTimeRemaining] = useState<number>(20);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [pointsEarned, setPointsEarned] = useState<number>(0);
  const [timeTaken, setTimeTaken] = useState<number>(0);

  // Score & streak
  const [userScore, setUserScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [highestStreak, setHighestStreak] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [totalTimeSpent, setTotalTimeSpent] = useState<number>(0);

  // Simulated classmates leaderboard
  const [leaderboard, setLeaderboard] = useState<KahootSimulatedPlayer[]>([]);
  const [prevRank, setPrevRank] = useState<number>(1);
  const [currentRank, setCurrentRank] = useState<number>(1);

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  // Timers
  const questionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Sound sync
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setKahootAudioMuted(!next);
  };

  // Launch game
  const startGame = () => {
    let questionPool = [...allQuestions];

    if (gameMode === 'category' && selectedCategory !== 'all') {
      questionPool = questionPool.filter((q) => q.category === selectedCategory);
    } else if (gameMode === 'blitz') {
      // Pick 15 random questions
      questionPool = [...questionPool].sort(() => 0.5 - Math.random()).slice(0, 15);
    }

    if (questionPool.length === 0) {
      questionPool = [...allQuestions];
    }

    setActiveQuestions(questionPool);
    setCurrentIndex(0);
    setUserScore(0);
    setStreak(0);
    setHighestStreak(0);
    setCorrectCount(0);
    setTotalTimeSpent(0);

    // Initialize classmates with randomized base scores
    const initialBots: KahootSimulatedPlayer[] = KAHOOT_SIMULATED_CLASSMATES.map((bot) => ({
      ...bot,
      score: 0,
      streak: 0,
    }));
    setLeaderboard(initialBots);
    setPrevRank(1);
    setCurrentRank(1);

    // Move to countdown
    setStage('countdown');
  };

  // Countdown timer (3... 2... 1... GO!)
  const [countdownNum, setCountdownNum] = useState<number>(3);
  useEffect(() => {
    if (stage === 'countdown') {
      setCountdownNum(3);
      playKahootTick(true);

      let step = 3;
      countdownTimerRef.current = setInterval(() => {
        step -= 1;
        if (step > 0) {
          setCountdownNum(step);
          playKahootTick(true);
        } else {
          if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
          setStage('question');
        }
      }, 900);
    }
    return () => {
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, [stage]);

  // Current Question Timer
  const currentQuestion = activeQuestions[currentIndex];
  const maxTime = currentQuestion?.timeLimitSeconds || 20;

  useEffect(() => {
    if (stage === 'question' && currentQuestion) {
      setTimeRemaining(maxTime);
      setSelectedAnswer(null);
      setIsCorrect(false);
      setPointsEarned(0);
      startTimeRef.current = Date.now();

      questionTimerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            // Time expired
            if (questionTimerRef.current) clearInterval(questionTimerRef.current);
            handleTimeExpired();
            return 0;
          }
          if (prev <= 5) {
            playKahootTick(true);
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (questionTimerRef.current) clearInterval(questionTimerRef.current);
    };
  }, [stage, currentIndex, currentQuestion]);

  // Handle Answer Selection
  const handleSelectOption = (optionIndex: number) => {
    if (selectedAnswer !== null || stage !== 'question') return;

    if (questionTimerRef.current) {
      clearInterval(questionTimerRef.current);
    }

    playKahootSelect();
    const elapsedMs = Date.now() - startTimeRef.current;
    const elapsedSec = Math.min(maxTime, Math.max(0.5, elapsedMs / 1000));
    setTimeTaken(elapsedSec);
    setTotalTimeSpent((prev) => prev + elapsedSec);
    setSelectedAnswer(optionIndex);

    const isAnsCorrect = optionIndex === currentQuestion.correctIndex;
    setIsCorrect(isAnsCorrect);

    let roundPoints = 0;
    if (isAnsCorrect) {
      // Kahoot speed calculation: 1000 max base points reduced by response time
      // points = round(1000 * (1 - (time / maxTime) / 2))
      const speedScore = Math.max(500, Math.round(1000 * (1 - (elapsedSec / maxTime) / 2)));
      const newStreak = streak + 1;
      const streakBonus = newStreak >= 4 ? 500 : newStreak >= 3 ? 200 : newStreak >= 2 ? 100 : 0;
      roundPoints = speedScore + streakBonus;

      setPointsEarned(roundPoints);
      setUserScore((prev) => prev + roundPoints);
      setStreak(newStreak);
      if (newStreak > highestStreak) setHighestStreak(newStreak);
      setCorrectCount((prev) => prev + 1);

      playKahootCorrect();
      if (newStreak >= 2) {
        setTimeout(() => playKahootStreak(), 250);
      }
    } else {
      setStreak(0);
      playKahootWrong();
    }

    // Update simulated bots
    updateClassmatesScores(isAnsCorrect, elapsedSec);

    setStage('answered');
  };

  // Handle Timeout
  const handleTimeExpired = () => {
    setSelectedAnswer(-1); // -1 indicates timeout
    setIsCorrect(false);
    setPointsEarned(0);
    setStreak(0);
    setTimeTaken(maxTime);
    setTotalTimeSpent((prev) => prev + maxTime);
    playKahootWrong();

    updateClassmatesScores(false, maxTime);
    setStage('answered');
  };

  // Simulate classmates' scoring
  const updateClassmatesScores = (_userCorrect: boolean, userElapsedSec: number) => {
    setLeaderboard((prevBots) => {
      return prevBots.map((bot) => {
        const botAnswersCorrect = Math.random() < bot.accuracyRate;
        if (!botAnswersCorrect) {
          return { ...bot, streak: 0 };
        }
        // Simulated speed
        const botTime = Math.max(1.2, maxTime * (1 - bot.speedFactor) + Math.random() * 2);
        const botSpeedScore = Math.max(450, Math.round(1000 * (1 - (botTime / maxTime) / 2)));
        const nextStreak = bot.streak + 1;
        const botStreakBonus = nextStreak >= 3 ? 200 : nextStreak >= 2 ? 100 : 0;
        const earned = botSpeedScore + botStreakBonus;

        return {
          ...bot,
          score: bot.score + earned,
          streak: nextStreak,
        };
      });
    });
  };

  // Go to Leaderboard
  const handleShowLeaderboard = () => {
    // Determine ranks
    const currentScore = userScore;
    const allPlayers = [
      { id: 'user', name: nickname, avatar, score: currentScore, streak, accuracyRate: 1, speedFactor: 1 },
      ...leaderboard,
    ].sort((a, b) => b.score - a.score);

    const userRankIndex = allPlayers.findIndex((p) => p.id === 'user') + 1;
    setPrevRank(currentRank);
    setCurrentRank(userRankIndex);

    setStage('leaderboard');
  };

  // Next Question or Finish
  const handleNextQuestion = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setStage('question');
    } else {
      handleFinishGame();
    }
  };

  // Finish Game & Trigger Celebration
  const handleFinishGame = () => {
    setStage('podium');
    playKahootPodium();

    // Trigger colorful confetti
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch {}

    const totalPossible = activeQuestions.length * 1500;
    const percentage = Math.round((correctCount / (activeQuestions.length || 1)) * 100);
    const avgTime = Math.round((totalTimeSpent / (activeQuestions.length || 1)) * 10) / 10;

    const resultRecord: KahootResultRecord = {
      score: userScore,
      totalPossible,
      correctCount,
      questionsCount: activeQuestions.length,
      highestStreak,
      percentage,
      averageTimeSeconds: avgTime,
      completedAt: Date.now(),
    };

    onUpdateProfile({
      name: nickname,
      kahootResult: resultRecord,
    });

    if (onQuizComplete) {
      onQuizComplete(userScore, totalPossible, percentage);
    }
  };

  // Google Form Submission (Lesson 27 / Kahoot)
  const formId =
    currentUnit.googleFormConfig?.formId ||
    '1FAIpQLSfuIIjKfZL_Nh8gQVjgyZAvGUbzOBiznahTybK0pOKg4LMeIw';
  const entryTask1 = currentUnit.googleFormConfig?.entries?.task1Score || 'entry.1388541002';
  const entryTask2 = currentUnit.googleFormConfig?.entries?.task2Score || 'entry.1388541002';
  const entryTask3 = currentUnit.googleFormConfig?.entries?.task3Score || 'entry.1388541002';
  const entryQuiz = currentUnit.googleFormConfig?.entries?.quizScore || 'entry.1388541002';

  const accuracyPct = Math.round((correctCount / (activeQuestions.length || 1)) * 100);
  const avgTimeSec = Math.round((totalTimeSpent / (activeQuestions.length || 1)) * 10) / 10;

  const isSingleEntry = entryTask1 === entryTask2;
  const fullSummaryValue = `${nickname} — Score: ${userScore} pts | Accuracy: ${accuracyPct}% (${correctCount}/${activeQuestions.length}) | Streak: ${highestStreak}x | Avg Speed: ${avgTimeSec}s | Class Rank: #${currentRank}`;

  const task1Value = `${nickname} — Kahoot Sorter/Grammar: ${correctCount}/${activeQuestions.length} correct (${accuracyPct}%)`;
  const task2Value = `${nickname} — Kahoot Game Score: ${userScore} points | Speed Avg: ${avgTimeSec}s`;
  const task3Value = `Student: ${nickname} | Best Streak: ${highestStreak} in a row | Mode: ${gameMode}`;
  const quizValue = `Kahoot Championship: ${accuracyPct}% Accuracy (${correctCount}/${activeQuestions.length}) | Final Score: ${userScore} pts`;

  const prefillUrl = isSingleEntry
    ? `https://docs.google.com/forms/d/e/${formId}/viewform?usp=pp_url&${entryTask1}=${encodeURIComponent(
        fullSummaryValue
      )}`
    : `https://docs.google.com/forms/d/e/${formId}/viewform?usp=pp_url&${entryTask1}=${encodeURIComponent(
        task1Value
      )}&${entryTask2}=${encodeURIComponent(
        task2Value
      )}&${entryTask3}=${encodeURIComponent(
        task3Value
      )}&${entryQuiz}=${encodeURIComponent(
        quizValue
      )}`;

  const handleSubmitGoogleForm = async () => {
    setIsSubmitting(true);
    try {
      const formData = new URLSearchParams();
      if (isSingleEntry) {
        formData.append(entryTask1, fullSummaryValue);
      } else {
        formData.append(entryTask1, task1Value);
        formData.append(entryTask2, task2Value);
        formData.append(entryTask3, task3Value);
        formData.append(entryQuiz, quizValue);
      }

      await fetch(`https://docs.google.com/forms/d/e/${formId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      recordFormSubmission({
        studentName: nickname,
        unitId: 'unitKahoot',
        unitTitle: currentUnit.title,
        formId,
        scoresSummary: `Kahoot Arena: ${correctCount}/${activeQuestions.length} correct (${accuracyPct}%), Score: ${userScore} pts, Streak: ${highestStreak}`,
        totalPoints: userScore,
        maxPoints: activeQuestions.length * 1500,
        percentage: accuracyPct,
        productionText: `Kahoot Champion: ${nickname} finished in rank #${currentRank} with ${highestStreak} streak!`,
      });

      setSubmitSuccess(true);
      window.open(prefillUrl, '_blank');
    } catch {
      window.open(prefillUrl, '_blank');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Color & Shape Configuration for the 4 Kahoot Buttons
  const SHAPE_CONFIGS = [
    {
      shape: '▲',
      colorName: 'red',
      bgClass: 'bg-[#e21b3c] hover:bg-[#c41632] active:bg-[#a5122a]',
      borderClass: 'border-[#990f23]',
      shadowClass: 'shadow-[0_8px_0_0_#990f23]',
      textShadow: 'drop-shadow-md',
      lightBg: 'bg-red-500/20',
      label: 'Red Triangle',
    },
    {
      shape: '◆',
      colorName: 'blue',
      bgClass: 'bg-[#1368ce] hover:bg-[#0f54a8] active:bg-[#0c4387]',
      borderClass: 'border-[#0a366c]',
      shadowClass: 'shadow-[0_8px_0_0_#0a366c]',
      textShadow: 'drop-shadow-md',
      lightBg: 'bg-blue-500/20',
      label: 'Blue Diamond',
    },
    {
      shape: '●',
      colorName: 'yellow',
      bgClass: 'bg-[#ffa602] hover:bg-[#d98d00] active:bg-[#b87700]',
      borderClass: 'border-[#8f5d00]',
      shadowClass: 'shadow-[0_8px_0_0_#8f5d00]',
      textShadow: 'drop-shadow-md',
      lightBg: 'bg-amber-500/20',
      label: 'Yellow Circle',
    },
    {
      shape: '■',
      colorName: 'green',
      bgClass: 'bg-[#26890c] hover:bg-[#1e6e09] active:bg-[#185807]',
      borderClass: 'border-[#124205]',
      shadowClass: 'shadow-[0_8px_0_0_#124205]',
      textShadow: 'drop-shadow-md',
      lightBg: 'bg-emerald-500/20',
      label: 'Green Square',
    },
  ];

  // =========================================================================
  // RENDER: LOBBY
  // =========================================================================
  if (stage === 'lobby') {
    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in fade-in duration-300">
        {/* Kahoot Brand Hero Header */}
        <div className="relative bg-linear-to-br from-indigo-950 via-purple-950 to-slate-950 border-4 border-amber-400 rounded-3xl p-6 sm:p-10 text-white shadow-2xl overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          {/* Animated 4 Shapes Ribbon */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#e21b3c] flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-lg transform -rotate-6">
              ▲
            </span>
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#1368ce] flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-lg transform rotate-3">
              ◆
            </span>
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#ffa602] flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-lg transform -rotate-3">
              ●
            </span>
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#26890c] flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-lg transform rotate-6">
              ■
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete B1+ Curriculum • All Topics • Lessons 1–26</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight">
            Mega Kahoot Quiz Arena
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mt-2 leading-relaxed">
            Систематизација на целото градиво: Прашања за подмет и прирок, Present времиња, поими за пријателство, идиоми, сложени придавки, покани, зборообразување, здрав живот и 18-те фразални глаголи!
          </p>

          {/* Sound Toggle */}
          <div className="mt-4 flex items-center justify-center">
            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all cursor-pointer"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span>Kahoot Sound FX: On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-rose-400" />
                  <span>Kahoot Sound FX: Muted</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Player Setup & Mode Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Player Profile */}
          <div className="bg-white border-3 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a] space-y-4">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <span className="text-2xl">👤</span> Player Profile & Avatar
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Choose your nickname and lucky avatar for the live classroom leaderboard:
            </p>

            {/* Nickname input */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1">
                Your Nickname
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                maxLength={24}
                className="w-full px-4 py-2.5 bg-slate-50 border-2 border-slate-900 rounded-2xl font-black text-base text-slate-900 focus:outline-none focus:bg-white shadow-[0_2px_0_0_#0f172a]"
                placeholder="Enter your name"
              />
            </div>

            {/* Avatar selector */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1">
                Select Your Emoji Avatar
              </label>
              <div className="flex flex-wrap gap-2">
                {AVATAR_OPTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAvatar(item)}
                    className={`w-11 h-11 text-2xl rounded-2xl border-2 flex items-center justify-center transition-all cursor-pointer ${
                      avatar === item
                        ? 'bg-amber-300 border-slate-900 shadow-[0_3px_0_0_#0f172a] -translate-y-0.5'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-300'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Classmates Preview */}
            <div className="pt-2 border-t border-slate-200">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> Competing against classmates:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {KAHOOT_SIMULATED_CLASSMATES.map((bot) => (
                  <span
                    key={bot.id}
                    className="text-xs font-bold px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 border border-slate-300 flex items-center gap-1"
                  >
                    <span>{bot.avatar}</span>
                    <span>{bot.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Game Mode Selection */}
          <div className="bg-white border-3 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a] space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <span className="text-2xl">🎮</span> Choose Game Mode
              </h3>

              <div className="space-y-2.5">
                {/* Mode 1: Full Marathon */}
                <button
                  type="button"
                  onClick={() => setGameMode('marathon')}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    gameMode === 'marathon'
                      ? 'bg-purple-50 border-purple-900 shadow-[0_4px_0_0_#581c87]'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-purple-700 text-white font-black text-xl flex items-center justify-center">
                      🏆
                    </span>
                    <div>
                      <div className="text-sm font-black text-slate-900">
                        Full Curriculum Marathon
                      </div>
                      <div className="text-xs text-slate-500">
                        All 40 questions across all 10 syllabus categories
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-black px-2 py-0.5 rounded-full bg-purple-200 text-purple-900">
                    40 Qs
                  </span>
                </button>

                {/* Mode 2: Speed Blitz */}
                <button
                  type="button"
                  onClick={() => setGameMode('blitz')}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    gameMode === 'blitz'
                      ? 'bg-amber-50 border-amber-900 shadow-[0_4px_0_0_#78350f]'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-black text-xl flex items-center justify-center">
                      ⚡
                    </span>
                    <div>
                      <div className="text-sm font-black text-slate-900">
                        Quick-Fire Blitz Championship
                      </div>
                      <div className="text-xs text-slate-500">
                        15 fast randomized questions for rapid review
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-black px-2 py-0.5 rounded-full bg-amber-200 text-amber-900">
                    15 Qs
                  </span>
                </button>

                {/* Mode 3: Category Focus */}
                <button
                  type="button"
                  onClick={() => setGameMode('category')}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    gameMode === 'category'
                      ? 'bg-blue-50 border-blue-900 shadow-[0_4px_0_0_#1e3a8a]'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black text-xl flex items-center justify-center">
                      🎯
                    </span>
                    <div>
                      <div className="text-sm font-black text-slate-900">
                        Topic Category Practice
                      </div>
                      <div className="text-xs text-slate-500">
                        Filter by specific grammar, idiom or phrasal verb category
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-black px-2 py-0.5 rounded-full bg-blue-200 text-blue-900">
                    Topic
                  </span>
                </button>

                {gameMode === 'category' && (
                  <div className="pt-2 pl-2 animate-in fade-in">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border-2 border-slate-900 rounded-xl font-bold text-xs text-slate-900 focus:outline-none"
                    >
                      <option value="all">All Categories Combined</option>
                      {KAHOOT_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.emoji} {c.name} ({c.questionCount} Qs)
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Launch Big Button */}
            <button
              type="button"
              onClick={startGame}
              className="w-full py-4 rounded-2xl bg-linear-to-r from-emerald-400 via-teal-400 to-emerald-300 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-black text-lg border-3 border-slate-900 shadow-[0_6px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-1 flex items-center justify-center gap-2 select-none mt-4"
            >
              <Play className="w-6 h-6 fill-slate-950" />
              <span>START KAHOOT ARENA NOW!</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER: COUNTDOWN (3... 2... 1...)
  // =========================================================================
  if (stage === 'countdown') {
    return (
      <div className="min-h-[500px] flex flex-col items-center justify-center text-center p-8 bg-linear-to-br from-indigo-950 via-purple-950 to-slate-950 border-4 border-amber-400 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-radial from-purple-500/20 to-transparent pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="text-xl font-black text-amber-300 uppercase tracking-widest animate-bounce">
            Get Ready, {nickname}!
          </div>

          <div className="w-36 h-36 mx-auto rounded-full bg-linear-to-br from-amber-300 via-amber-400 to-amber-500 border-4 border-white flex items-center justify-center shadow-2xl animate-pulse">
            <span className="text-7xl font-black text-slate-950 font-display">
              {countdownNum}
            </span>
          </div>

          <p className="text-slate-300 text-sm font-bold">
            Answer fast for maximum speed points! 🔥
          </p>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER: QUESTION VIEW & ANSWERED REVEAL VIEW
  // =========================================================================
  if (stage === 'question' || stage === 'answered') {
    const isAnswered = stage === 'answered';
    const timerPercent = (timeRemaining / maxTime) * 100;
    const isUrgent = timeRemaining <= 5;

    return (
      <div className="max-w-4xl mx-auto space-y-5 pb-12 animate-in fade-in duration-200">
        {/* Top Kahoot Status Bar: Question Number, Category Badge, User Score, Streak */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-3 border-slate-900 rounded-2xl px-5 py-3 shadow-[0_4px_0_0_#0f172a]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white">
              Q {currentIndex + 1} / {activeQuestions.length}
            </span>
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-300 hidden sm:inline-block">
              {currentQuestion.topicBadge}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {streak >= 2 && (
              <span className="flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 animate-pulse">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                <span>Streak {streak}x</span>
              </span>
            )}

            <div className="flex items-center gap-1.5 text-sm font-black text-slate-900">
              <span className="text-lg">{avatar}</span>
              <span>{userScore} pts</span>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer"
              title="Toggle audio"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Central Question Card */}
        <div className="bg-white border-3 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_#0f172a] text-center relative overflow-hidden">
          {/* Animated Circular / Linear Timer */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-full border-3 border-slate-900 flex items-center justify-center font-black text-base shadow-[0_2px_0_0_#0f172a] transition-colors"
                 style={{
                   backgroundColor: isUrgent ? '#fee2e2' : '#f0fdf4',
                   color: isUrgent ? '#dc2626' : '#15803d',
                 }}>
              {timeRemaining}
            </div>
            <div className="flex-1 bg-slate-100 h-3 rounded-full border-2 border-slate-900 overflow-hidden">
              <div
                className={`h-full transition-all duration-1000 ${
                  isUrgent ? 'bg-red-500' : timeRemaining <= 10 ? 'bg-amber-400' : 'bg-emerald-500'
                }`}
                style={{ width: `${timerPercent}%` }}
              />
            </div>
          </div>

          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
            {currentQuestion.category}
          </div>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 font-display leading-snug max-w-3xl mx-auto">
            {currentQuestion.question}
          </h3>
        </div>

        {/* The Iconic 4 Kahoot Geometric Shape Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuestion.options.map((optionText, optIdx) => {
            const config = SHAPE_CONFIGS[optIdx];
            const isThisSelected = selectedAnswer === optIdx;
            const isThisCorrect = optIdx === currentQuestion.correctIndex;

            let buttonClass = `${config.bgClass} ${config.borderClass} ${config.shadowClass}`;
            if (isAnswered) {
              if (isThisCorrect) {
                buttonClass = 'bg-emerald-500 border-emerald-900 shadow-[0_8px_0_0_#064e3b] ring-4 ring-emerald-300';
              } else if (isThisSelected) {
                buttonClass = 'bg-rose-500 border-rose-950 opacity-80';
              } else {
                buttonClass = 'bg-slate-400 border-slate-600 opacity-40';
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(optIdx)}
                className={`w-full min-h-[96px] sm:min-h-[120px] p-5 rounded-2xl border-3 text-white transition-all text-left flex items-center gap-4 cursor-pointer select-none active:translate-y-1 ${buttonClass}`}
              >
                {/* Shape Icon Tag */}
                <span className="w-12 h-12 rounded-xl bg-black/20 flex items-center justify-center font-black text-2xl sm:text-3xl shrink-0 shadow-inner">
                  {config.shape}
                </span>

                {/* Option Text */}
                <div className="flex-1">
                  <span className="text-base sm:text-lg font-black leading-snug drop-shadow-sm block">
                    {optionText}
                  </span>
                </div>

                {/* State Indicator Icon */}
                {isAnswered && (
                  <span className="text-2xl shrink-0">
                    {isThisCorrect ? '✅' : isThisSelected ? '❌' : ''}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ANSWER REVEAL BANNER (Shows when answered) */}
        {isAnswered && (
          <div className="bg-white border-3 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a] space-y-4 animate-in slide-in-from-bottom duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl font-black ${
                    isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {isCorrect ? '🎉' : '❌'}
                </span>
                <div>
                  <h4 className="text-lg sm:text-xl font-black text-slate-900">
                    {isCorrect ? 'Correct Answer!' : selectedAnswer === -1 ? 'Time Expired!' : 'Incorrect!'}
                  </h4>
                  <div className="text-xs font-bold text-slate-600">
                    {isCorrect ? (
                      <span className="text-emerald-700 font-black">
                        +{pointsEarned} pts (Speed: {timeTaken.toFixed(1)}s)
                        {streak >= 2 ? ` • 🔥 Streak ${streak}x!` : ''}
                      </span>
                    ) : (
                      <span className="text-rose-700 font-black">Streak reset to 0</span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleShowLeaderboard}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>View Leaderboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pedagogical Explanation Card */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1.5">
              <div className="font-bold text-slate-900">
                💡 <strong>Explanation:</strong> {currentQuestion.explanation}
              </div>
              <div className="text-indigo-900 font-semibold italic">
                🇲🇰 <strong>Наставничка Марина совет:</strong> {currentQuestion.mkExplanation}
              </div>
              {currentQuestion.grammarTip && (
                <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 inline-block">
                  ⚡ Rule: {currentQuestion.grammarTip}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // RENDER: LEADERBOARD VIEW
  // =========================================================================
  if (stage === 'leaderboard') {
    const allPlayers = [
      { id: 'user', name: nickname, avatar, score: userScore, streak, accuracyRate: 1, speedFactor: 1 },
      ...leaderboard,
    ].sort((a, b) => b.score - a.score);

    const userRank = allPlayers.findIndex((p) => p.id === 'user') + 1;
    const isLastQuestion = currentIndex + 1 >= activeQuestions.length;

    return (
      <div className="max-w-2xl mx-auto space-y-6 pb-12 animate-in zoom-in-95 duration-200">
        <div className="bg-white border-3 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_#0f172a] space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-2xl bg-purple-700 text-white font-black text-2xl flex items-center justify-center shadow-md">
                📊
              </span>
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-purple-700">
                  Live Classroom Standings
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  Leaderboard after Q{currentIndex + 1}
                </h3>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-black text-slate-500 uppercase block">Your Rank</span>
              <span className="text-2xl font-black text-purple-900">#{userRank}</span>
            </div>
          </div>

          {/* Standings List */}
          <div className="space-y-2.5">
            {allPlayers.map((player, idx) => {
              const isUser = player.id === 'user';
              const rankNum = idx + 1;

              return (
                <div
                  key={player.id}
                  className={`p-3.5 rounded-2xl border-2 flex items-center justify-between transition-all ${
                    isUser
                      ? 'bg-amber-100 border-amber-500 shadow-[0_3px_0_0_#b45309] -translate-y-0.5'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-black text-xs ${
                        rankNum === 1
                          ? 'bg-amber-400 text-slate-950'
                          : rankNum === 2
                          ? 'bg-slate-300 text-slate-900'
                          : rankNum === 3
                          ? 'bg-amber-700 text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {rankNum}
                    </span>

                    <span className="text-2xl">{player.avatar}</span>

                    <div>
                      <div className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                        <span>{player.name}</span>
                        {isUser && (
                          <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-slate-900 text-white">
                            YOU
                          </span>
                        )}
                        {player.streak >= 2 && (
                          <span className="text-xs" title={`Streak: ${player.streak}`}>
                            🔥 {player.streak}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-base font-black text-slate-900">{player.score}</span>
                    <span className="text-[10px] font-bold text-slate-500 block uppercase">pts</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNextQuestion}
            className="w-full py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base border-3 border-slate-900 shadow-[0_6px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-1 flex items-center justify-center gap-2 select-none"
          >
            <span>{isLastQuestion ? 'Proceed to Grand Podium 🏆' : 'Next Question ➡️'}</span>
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER: PODIUM & FINAL CERTIFICATE
  // =========================================================================
  const allFinalPlayers = [
    { id: 'user', name: nickname, avatar, score: userScore, streak: highestStreak },
    ...leaderboard,
  ].sort((a, b) => b.score - a.score);

  const finalUserRank = allFinalPlayers.findIndex((p) => p.id === 'user') + 1;
  const first = allFinalPlayers[0];
  const second = allFinalPlayers[1];
  const third = allFinalPlayers[2];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Grand Olympic-style Podium Card */}
      <div className="bg-linear-to-b from-indigo-950 via-purple-950 to-slate-950 border-4 border-amber-400 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden text-center space-y-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider">
          <Trophy className="w-4 h-4" />
          <span>Kahoot Championship Complete</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
          Grand Champions Podium
        </h2>
        <p className="text-slate-300 text-sm max-w-lg mx-auto">
          Congratulations, <strong>{nickname}</strong>! You scored <strong>{userScore} points</strong> and finished in <strong>#{finalUserRank} place</strong>!
        </p>

        {/* 3-Column Podium Graphic */}
        <div className="flex items-end justify-center gap-3 sm:gap-6 pt-6 pb-2 max-w-lg mx-auto">
          {/* 2nd Place */}
          <div className="flex-1 flex flex-col items-center">
            <span className="text-3xl sm:text-4xl mb-1">{second.avatar}</span>
            <span className="text-xs sm:text-sm font-black text-slate-200 truncate max-w-[100px]">
              {second.name}
            </span>
            <span className="text-[11px] text-amber-300 font-bold mb-2">{second.score} pts</span>
            <div className="w-full h-24 sm:h-32 bg-slate-400/30 border-2 border-slate-300 rounded-t-2xl flex flex-col items-center justify-center shadow-lg">
              <span className="text-3xl font-black text-slate-300">2</span>
              <span className="text-[10px] font-bold uppercase text-slate-300">Silver</span>
            </div>
          </div>

          {/* 1st Place */}
          <div className="flex-1 flex flex-col items-center -mt-6">
            <span className="text-4xl sm:text-5xl mb-1 animate-bounce">{first.avatar}</span>
            <span className="text-xs sm:text-sm font-black text-amber-300 truncate max-w-[110px]">
              {first.name}
            </span>
            <span className="text-xs text-amber-400 font-black mb-2">{first.score} pts</span>
            <div className="w-full h-32 sm:h-44 bg-linear-to-b from-amber-400 to-amber-600 border-2 border-amber-300 rounded-t-2xl flex flex-col items-center justify-center shadow-2xl">
              <span className="text-4xl font-black text-slate-950">1</span>
              <span className="text-xs font-black uppercase text-slate-950">Champion</span>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="flex-1 flex flex-col items-center">
            <span className="text-3xl sm:text-4xl mb-1">{third.avatar}</span>
            <span className="text-xs sm:text-sm font-black text-slate-200 truncate max-w-[100px]">
              {third.name}
            </span>
            <span className="text-[11px] text-amber-300 font-bold mb-2">{third.score} pts</span>
            <div className="w-full h-16 sm:h-24 bg-amber-800/40 border-2 border-amber-700 rounded-t-2xl flex flex-col items-center justify-center shadow-lg">
              <span className="text-2xl font-black text-amber-600">3</span>
              <span className="text-[10px] font-bold uppercase text-amber-400">Bronze</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 max-w-2xl mx-auto">
          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 text-center">
            <span className="block text-2xl font-black text-amber-400">{userScore}</span>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Total Score</span>
          </div>
          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 text-center">
            <span className="block text-2xl font-black text-emerald-400">{accuracyPct}%</span>
            <span className="text-[11px] font-bold text-slate-400 uppercase">
              {correctCount} / {activeQuestions.length} Correct
            </span>
          </div>
          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 text-center">
            <span className="block text-2xl font-black text-orange-400">{highestStreak}x</span>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Best Streak</span>
          </div>
          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 text-center">
            <span className="block text-2xl font-black text-blue-400">{avgTimeSec}s</span>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Avg Response</span>
          </div>
        </div>
      </div>

      {/* Printable Master Diploma Card */}
      <div
        id="kahoot-certificate"
        className="bg-linear-to-b from-amber-50 via-white to-amber-50 border-4 border-amber-500 rounded-3xl p-6 sm:p-8 text-center shadow-[0_8px_0_0_#b45309] space-y-4 relative overflow-hidden"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider">
          <Award className="w-4 h-4" />
          <span>Curriculum Mastery Certificate</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
          Kahoot Arena English B1+ Master Diploma
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
          This certifies that <strong>{nickname}</strong> has successfully completed the comprehensive Kahoot Curriculum Championship across all lessons (Units 1–26), demonstrating superior competence in English Grammar, Tenses, Friendship Idioms, Wellness Collocations, and Phrasal Verbs.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 py-2">
          <div className="text-center">
            <span className="block text-2xl font-black text-indigo-700">{userScore} pts</span>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Grand Score</span>
          </div>
          <div className="w-px h-10 bg-slate-300 hidden sm:block" />
          <div className="text-center">
            <span className="block text-2xl font-black text-emerald-600">{accuracyPct}%</span>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Accuracy</span>
          </div>
          <div className="w-px h-10 bg-slate-300 hidden sm:block" />
          <div className="text-center">
            <span className="block text-2xl font-black text-amber-600">Rank #{finalUserRank}</span>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Class Standing</span>
          </div>
        </div>

        <div className="pt-2 text-xs text-slate-500 italic">
          Teacher: <strong>Marina Rambabova</strong> • English Language Curriculum • November 2026
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-black border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save PDF Diploma
          </button>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Play Again!
          </button>
        </div>
      </div>

      {/* Google Form Submission Card */}
      <div className="bg-white border-3 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_#0f172a] space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center shadow-[0_3px_0_0_#1e3a8a]">
              📮
            </span>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                Official Submission • Поднесување на часот
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                Submit Kahoot Results to Teacher Marina
              </h3>
            </div>
          </div>

          <a
            href={currentUnit.googleFormConfig?.formUrl || prefillUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl border border-slate-300 text-slate-700 font-bold transition-colors inline-flex items-center gap-1"
          >
            Target Form: <strong>{formId.substring(0, 16)}...</strong>
          </a>
        </div>

        <p className="text-sm font-medium text-slate-600 leading-relaxed">
          Поднесете ги вашите бодови од Kahoot арената ({userScore} бодови, {accuracyPct}% точност, најдобра низа од {highestStreak} точни одговори) во Google Forms на наставничката Марина:
        </p>

        <button
          type="button"
          onClick={handleSubmitGoogleForm}
          disabled={isSubmitting}
          className="w-full py-4 rounded-2xl bg-linear-to-r from-emerald-400 via-teal-400 to-emerald-300 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-black text-base sm:text-lg border-3 border-slate-900 shadow-[0_6px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-1 flex items-center justify-center gap-2 select-none"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Opening Google Form...</span>
            </>
          ) : submitSuccess ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>Submitted to Teacher Marina! (Click to open again)</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Submit Kahoot Score to Teacher Marina ({userScore} pts)</span>
            </>
          )}
        </button>

        {submitSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-center text-xs sm:text-sm font-bold text-emerald-950 animate-in fade-in">
            🎉 Браво! Резултатите од Kahoot натпреварот се евидентирани. Кликнете "Submit" во отворениот формулар за потврда!
          </div>
        )}
      </div>
    </div>
  );
};
