import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Utensils,
  Activity,
  Droplet,
  Sparkles,
  Trophy,
  Award,
  Flame,
  CheckCircle2,
  Clock,
  Heart,
  Plus,
  RefreshCw,
  Printer,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Info,
  Layers,
  Zap,
  Smile,
  X,
  Share2,
} from 'lucide-react';
import {
  Lesson20Config,
  MealItem,
  PhysicalActivityItem,
  DayHealthyPlan,
  Lesson20HealthyWeekPlan,
} from '../types';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { LESSON_20_DEFAULT_WEEK_PLAN } from '../data/lesson20Data';

interface Lesson20HealthyPlannerTabProps {
  config: Lesson20Config;
  savedPlan?: Lesson20HealthyWeekPlan;
  onSavePlan: (plan: Lesson20HealthyWeekPlan) => void;
  onCompletePlanner: (score: number, total: number) => void;
  onNextTab: () => void;
}

const DAYS_ORDER: ('mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun')[] = [
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',
  'sun',
];

const TARGET_COLLOCATIONS_LIST = [
  'lead a balanced life',
  'keep fit',
  'take up a hobby / sport',
  'cut down on junk food',
  'give up bad habits',
  'work out regularly',
  'eat a balanced diet',
  'stay hydrated',
  'get enough sleep',
  'warm up and cool down',
  'burn off calories',
  'boost your energy',
  'nutritious meals',
  'unwind and recharge',
  'portion control',
];

export const Lesson20HealthyPlannerTab: React.FC<Lesson20HealthyPlannerTabProps> = ({
  config,
  savedPlan,
  onSavePlan,
  onCompletePlanner,
  onNextTab,
}) => {
  // Current active day of the week
  const [activeDayKey, setActiveDayKey] = useState<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'>('mon');

  // Weekly plan state
  const [weekDays, setWeekDays] = useState<Record<string, DayHealthyPlan>>(() => {
    if (savedPlan?.weekDays && Object.keys(savedPlan.weekDays).length === 7) {
      return savedPlan.weekDays;
    }
    return LESSON_20_DEFAULT_WEEK_PLAN;
  });

  const [weeklyGoal, setWeeklyGoal] = useState<string>(() => {
    return savedPlan?.weeklyGoal || 'Lead a balanced life with 8 glasses of water daily, colorful meals, and regular sports!';
  });

  const [reflectionPledge, setReflectionPledge] = useState<string>(() => {
    return (
      savedPlan?.reflectionPledge ||
      'This week, I plan to lead a balanced life by eating a balanced diet, cutting down on late-night snacks, and staying hydrated every day.'
    );
  });

  // Modal states for picking meals or activities
  const [isMealModalOpen, setIsMealModalOpen] = useState<boolean>(false);
  const [selectingMealSlot, setSelectingMealSlot] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [mealModalFilter, setMealModalFilter] = useState<string>('all');
  const [customMealText, setCustomMealText] = useState<string>('');

  const [isActivityModalOpen, setIsActivityModalOpen] = useState<boolean>(false);
  const [customActivityText, setCustomActivityText] = useState<string>('');

  // Inspiration template picker modal
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState<boolean>(false);

  // Print / Export modal
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  // Helper maps
  const mealsMap = useMemo(() => {
    const map = new Map<string, MealItem>();
    config.mealCatalog.forEach((m) => map.set(m.id, m));
    return map;
  }, [config.mealCatalog]);

  const activitiesMap = useMemo(() => {
    const map = new Map<string, PhysicalActivityItem>();
    config.activityCatalog.forEach((a) => map.set(a.id, a));
    return map;
  }, [config.activityCatalog]);

  const currentDayPlan = weekDays[activeDayKey] || weekDays.mon;

  // Real-time Weekly Calculations
  const weeklyStats = useMemo(() => {
    let totalWater = 0;
    let totalActiveMinutes = 0;
    const foodVarietySet = new Set<string>();
    let totalEstimatedCaloriesBurned = 0;

    Object.values(weekDays).forEach((day) => {
      totalWater += day.waterGlasses || 0;
      totalActiveMinutes += day.activityDuration || 0;

      if (day.breakfast) foodVarietySet.add(day.breakfast);
      if (day.lunch) foodVarietySet.add(day.lunch);
      if (day.dinner) foodVarietySet.add(day.dinner);
      if (day.snack) foodVarietySet.add(day.snack);

      const act = activitiesMap.get(day.activityId);
      if (act) {
        totalEstimatedCaloriesBurned += Math.round(((act.caloriesPerHour || 400) / 60) * (day.activityDuration || 30));
      }
    });

    // Hydration score (out of 56 = 8 glasses * 7 days)
    const hydrationScore = Math.min(100, Math.round((totalWater / 56) * 100));

    // WHO Guideline goal is 150 minutes of physical activity
    const activityScore = Math.min(100, Math.round((totalActiveMinutes / 150) * 100));

    // Variety score (aiming for 12+ distinct nutritious choices across the week)
    const varietyScore = Math.min(100, Math.round((foodVarietySet.size / 14) * 100));

    // Combined Weekly Balance Score
    const balanceScore = Math.round((hydrationScore * 0.35) + (activityScore * 0.4) + (varietyScore * 0.25));

    return {
      totalWater,
      totalActiveMinutes,
      distinctFoodsCount: foodVarietySet.size,
      totalEstimatedCaloriesBurned,
      hydrationScore,
      activityScore,
      varietyScore,
      balanceScore,
    };
  }, [weekDays, activitiesMap]);

  // Unlockable Badges
  const unlockedBadges = useMemo(() => {
    return [
      {
        id: 'badge-water',
        title: 'Hydration Hero',
        emoji: '💧',
        desc: 'Log 45+ glasses of fresh water in your weekly plan',
        achieved: weeklyStats.totalWater >= 45,
      },
      {
        id: 'badge-cardio',
        title: 'Cardio Crusader',
        emoji: '⚡',
        desc: 'Exceed WHO goal with 150+ minutes of weekly active sports',
        achieved: weeklyStats.totalActiveMinutes >= 150,
      },
      {
        id: 'badge-rainbow',
        title: 'Rainbow Plate Champion',
        emoji: '🥗',
        desc: 'Include 10+ distinct nutritious food & vegetable choices',
        achieved: weeklyStats.distinctFoodsCount >= 10,
      },
      {
        id: 'badge-rest',
        title: 'Recovery Master',
        emoji: '🧘',
        desc: 'Schedule light stretching or active recovery to unwind',
        achieved: Object.values(weekDays).some((d) => d.activityIntensity === 'Light' || d.activityId === 'act-12'),
      },
      {
        id: 'badge-balance',
        title: 'Grand Balance Master',
        emoji: '🌟',
        desc: 'Reach an overall Weekly Health Balance score above 85%',
        achieved: weeklyStats.balanceScore >= 85,
      },
    ];
  }, [weeklyStats, weekDays]);

  // Save changes to parent state
  const persistPlan = (newDays: Record<string, DayHealthyPlan>, newGoal = weeklyGoal, newPledge = reflectionPledge) => {
    const collocationsInPledge = TARGET_COLLOCATIONS_LIST.filter((c) =>
      newPledge.toLowerCase().includes(c.toLowerCase().split('/')[0].trim())
    );

    const planData: Lesson20HealthyWeekPlan = {
      weekDays: newDays,
      weeklyGoal: newGoal,
      reflectionPledge: newPledge,
      collocationsUsed: collocationsInPledge,
      completedDaysCount: 7,
    };

    onSavePlan(planData);
    onCompletePlanner(15, 15);
  };

  // Water glass toggle
  const handleToggleWater = (glasses: number) => {
    const nextDays = {
      ...weekDays,
      [activeDayKey]: {
        ...currentDayPlan,
        waterGlasses: glasses,
      },
    };
    setWeekDays(nextDays);
    persistPlan(nextDays);
  };

  // Open modal to assign meal
  const handleOpenMealModal = (slot: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    setSelectingMealSlot(slot);
    setMealModalFilter(slot);
    setCustomMealText('');
    setIsMealModalOpen(true);
  };

  const handleSelectMeal = (mealId: string) => {
    const nextDays = {
      ...weekDays,
      [activeDayKey]: {
        ...currentDayPlan,
        [selectingMealSlot]: mealId,
      },
    };
    setWeekDays(nextDays);
    persistPlan(nextDays);
    setIsMealModalOpen(false);
  };

  const handleAddCustomMeal = () => {
    if (!customMealText.trim()) return;
    const nextDays = {
      ...weekDays,
      [activeDayKey]: {
        ...currentDayPlan,
        [selectingMealSlot]: customMealText.trim(),
      },
    };
    setWeekDays(nextDays);
    persistPlan(nextDays);
    setIsMealModalOpen(false);
    setCustomMealText('');
  };

  // Open modal to assign activity
  const handleSelectActivity = (actId: string) => {
    const act = activitiesMap.get(actId);
    const nextDays = {
      ...weekDays,
      [activeDayKey]: {
        ...currentDayPlan,
        activityId: actId,
        activityIntensity: act?.intensity || 'Moderate',
      },
    };
    setWeekDays(nextDays);
    persistPlan(nextDays);
    setIsActivityModalOpen(false);
  };

  const handleUpdateDuration = (mins: number) => {
    const nextDays = {
      ...weekDays,
      [activeDayKey]: {
        ...currentDayPlan,
        activityDuration: mins,
      },
    };
    setWeekDays(nextDays);
    persistPlan(nextDays);
  };

  const handleUpdateIntensity = (intensity: 'Light' | 'Moderate' | 'High') => {
    const nextDays = {
      ...weekDays,
      [activeDayKey]: {
        ...currentDayPlan,
        activityIntensity: intensity,
      },
    };
    setWeekDays(nextDays);
    persistPlan(nextDays);
  };

  const handleUpdateNotes = (notes: string) => {
    const nextDays = {
      ...weekDays,
      [activeDayKey]: {
        ...currentDayPlan,
        customNotes: notes,
      },
    };
    setWeekDays(nextDays);
    persistPlan(nextDays);
  };

  // Load a pre-made inspiration template
  const handleApplyTemplate = (templateId: string) => {
    const tmpl = config.inspirationTemplates.find((t) => t.id === templateId);
    if (!tmpl) return;

    const newDays: Record<string, DayHealthyPlan> = { ...weekDays };
    Object.entries(tmpl.days).forEach(([dKey, partial]) => {
      if (newDays[dKey]) {
        newDays[dKey] = {
          ...newDays[dKey],
          ...partial,
        };
      }
    });

    setWeekDays(newDays);
    if (tmpl.weeklyGoal) setWeeklyGoal(tmpl.weeklyGoal);
    if (tmpl.reflectionPledge) setReflectionPledge(tmpl.reflectionPledge);
    persistPlan(newDays, tmpl.weeklyGoal, tmpl.reflectionPledge);
    setIsTemplateModalOpen(false);
    triggerCelebrationConfetti();
  };

  // Helper to render a meal slot item
  const renderMealSlot = (
    title: string,
    slot: 'breakfast' | 'lunch' | 'dinner' | 'snack',
    mealIdOrText: string,
    timeIcon: string
  ) => {
    const meal = mealsMap.get(mealIdOrText);
    const isCustom = !meal && !!mealIdOrText;

    return (
      <div className="bg-slate-50/90 rounded-2xl border-2 border-slate-900 p-4 flex flex-col justify-between hover:bg-slate-50 transition-all shadow-xs">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <span>{timeIcon}</span> {title}
            </span>
            <button
              type="button"
              onClick={() => handleOpenMealModal(slot)}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 hover:underline cursor-pointer flex items-center gap-1"
            >
              <RefreshCw className="h-3 w-3" /> Change
            </button>
          </div>

          {meal ? (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{meal.emoji}</span>
                <span className="font-extrabold text-sm sm:text-base text-slate-900">
                  {meal.name}
                </span>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {meal.description}
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                  ~{meal.caloriesEst} kcal
                </span>
                {meal.tags.slice(0, 2).map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ) : isCustom ? (
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🍲</span>
                <span className="font-extrabold text-sm sm:text-base text-slate-900">
                  {mealIdOrText}
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 text-purple-900 border border-purple-300 inline-block">
                Custom Student Dish
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleOpenMealModal(slot)}
              className="w-full py-4 rounded-xl border-2 border-dashed border-slate-300 text-slate-500 hover:border-slate-400 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="h-4 w-4" /> Add {title}
            </button>
          )}
        </div>
      </div>
    );
  };

  const currentActivity = activitiesMap.get(currentDayPlan.activityId) || config.activityCatalog[0];

  return (
    <div className="space-y-8">
      {/* Playful Hero Header */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-slate-900 bg-linear-to-r from-emerald-500 via-teal-500 to-sky-500 p-6 sm:p-8 text-white shadow-[0_6px_0_0_#0f172a]">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1 text-xs font-black uppercase tracking-wider backdrop-blur-xs text-white">
              <Calendar className="h-4 w-4" /> Lesson 20 Project Studio
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-xs">
              Plan Your Healthy Week! 🥑🚴‍♂️💧
            </h1>
            <p className="text-sm sm:text-base text-emerald-50 font-medium leading-relaxed">
              Build your customized 7-day healthy lifestyle plan! Choose delicious, colorful meals, plan energizing physical activities, track hydration glasses, and earn health badges.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsTemplateModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 border-2 border-slate-900 text-slate-950 font-black text-xs sm:text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4" /> Load Template
            </button>
            <button
              type="button"
              onClick={() => setIsExportModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-900 text-slate-900 font-black text-xs sm:text-sm shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
            >
              <Printer className="h-4 w-4" /> View / Print Card
            </button>
          </div>
        </div>
      </div>

      {/* Gamified Weekly Health Vibe Meter & Stats */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 shadow-[0_5px_0_0_#0f172a] space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            <h3 className="font-black text-slate-900 text-base sm:text-lg">
              Weekly Health Vibe Meter & WHO Goal Tracker
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600">Balance Score:</span>
            <span className="text-lg font-black text-emerald-600 px-2.5 py-0.5 bg-emerald-100 rounded-lg border border-emerald-300">
              {weeklyStats.balanceScore}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Hydration */}
          <div className="bg-sky-50 p-3.5 rounded-2xl border-2 border-sky-200 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-black uppercase text-sky-800">
              <span>Hydration</span>
              <Droplet className="h-4 w-4 text-sky-500 fill-sky-500" />
            </div>
            <div className="my-2">
              <span className="text-2xl font-black text-slate-900">{weeklyStats.totalWater}</span>
              <span className="text-xs font-bold text-slate-500"> / 56 glasses</span>
            </div>
            <div className="w-full bg-sky-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-sky-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${weeklyStats.hydrationScore}%` }}
              />
            </div>
          </div>

          {/* Active Minutes */}
          <div className="bg-orange-50 p-3.5 rounded-2xl border-2 border-orange-200 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-black uppercase text-orange-800">
              <span>Active Time</span>
              <Activity className="h-4 w-4 text-orange-500" />
            </div>
            <div className="my-2">
              <span className="text-2xl font-black text-slate-900">{weeklyStats.totalActiveMinutes}</span>
              <span className="text-xs font-bold text-slate-500"> / 150 mins</span>
            </div>
            <div className="w-full bg-orange-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${weeklyStats.activityScore}%` }}
              />
            </div>
          </div>

          {/* Food Variety */}
          <div className="bg-emerald-50 p-3.5 rounded-2xl border-2 border-emerald-200 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-black uppercase text-emerald-800">
              <span>Rainbow Plate</span>
              <Utensils className="h-4 w-4 text-emerald-500" />
            </div>
            <div className="my-2">
              <span className="text-2xl font-black text-slate-900">{weeklyStats.distinctFoodsCount}</span>
              <span className="text-xs font-bold text-slate-500"> variety items</span>
            </div>
            <div className="w-full bg-emerald-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${weeklyStats.varietyScore}%` }}
              />
            </div>
          </div>

          {/* Calorie Burn Est */}
          <div className="bg-purple-50 p-3.5 rounded-2xl border-2 border-purple-200 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-black uppercase text-purple-800">
              <span>Est. Activity Burn</span>
              <Flame className="h-4 w-4 text-purple-500" />
            </div>
            <div className="my-2">
              <span className="text-2xl font-black text-slate-900">~{weeklyStats.totalEstimatedCaloriesBurned}</span>
              <span className="text-xs font-bold text-slate-500"> kcal</span>
            </div>
            <span className="text-[10px] font-bold text-purple-700">7 Active Workouts</span>
          </div>
        </div>

        {/* Badges Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-black uppercase text-slate-500 tracking-wider mr-1">
            Badges Earned:
          </span>
          {unlockedBadges.map((b) => (
            <div
              key={b.id}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border-2 transition-all ${
                b.achieved
                  ? 'bg-amber-100 border-slate-900 text-slate-900 shadow-xs'
                  : 'bg-slate-100 border-slate-300 text-slate-400 opacity-60'
              }`}
              title={b.desc}
            >
              <span>{b.emoji}</span>
              <span>{b.title}</span>
              {b.achieved && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
            </div>
          ))}
        </div>
      </div>

      {/* 7-Day Day Selector Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-slate-900 text-lg flex items-center gap-2">
            <Calendar className="h-5 w-5 text-teal-600" /> Select Day to Customize:
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const idx = DAYS_ORDER.indexOf(activeDayKey);
                if (idx > 0) setActiveDayKey(DAYS_ORDER[idx - 1]);
              }}
              disabled={activeDayKey === 'mon'}
              className="p-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 text-slate-700" />
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = DAYS_ORDER.indexOf(activeDayKey);
                if (idx < DAYS_ORDER.length - 1) setActiveDayKey(DAYS_ORDER[idx + 1]);
              }}
              disabled={activeDayKey === 'sun'}
              className="p-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 text-slate-700" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {DAYS_ORDER.map((dKey, idx) => {
            const plan = weekDays[dKey];
            const isSelected = activeDayKey === dKey;
            const act = activitiesMap.get(plan.activityId);

            return (
              <button
                key={dKey}
                type="button"
                onClick={() => setActiveDayKey(dKey)}
                className={`p-2 sm:p-3 rounded-2xl border-2 transition-all font-bold text-center cursor-pointer flex flex-col items-center justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-amber-300 text-slate-950 border-slate-900 shadow-[0_4px_0_0_#0f172a] -translate-y-1 scale-102'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-900/60 shadow-xs'
                }`}
              >
                <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider">
                  {plan.dayShort}
                </span>
                <span className="text-xl sm:text-2xl">{act?.emoji || '🏃'}</span>
                <div className="flex items-center gap-1 text-[10px] text-sky-700 font-extrabold">
                  <Droplet className="h-3 w-3 fill-sky-500 text-sky-500" />
                  <span>{plan.waterGlasses}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio for Active Day */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Meal Planner for Current Day (2 Cols Span on large) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                  {currentDayPlan.dayLabel} Nutrition Studio
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">
                  Daily Meals & Whole Foods
                </h3>
              </div>

              {/* Water Hydration Glass Bar */}
              <div className="bg-sky-50 px-4 py-2 rounded-2xl border-2 border-sky-300 flex items-center gap-3">
                <div className="text-left">
                  <div className="text-[11px] font-black uppercase text-sky-900">
                    Daily Water ({currentDayPlan.waterGlasses}/8 Glasses)
                  </div>
                  <div className="text-[10px] text-sky-700 font-semibold">
                    Tap a droplet to fill:
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleToggleWater(g)}
                      className={`cursor-pointer transition-transform hover:scale-120 ${
                        g <= currentDayPlan.waterGlasses
                          ? 'text-sky-500 fill-sky-500'
                          : 'text-slate-300 fill-slate-100'
                      }`}
                      title={`${g} glasses of water`}
                    >
                      <Droplet className="h-5 w-5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4 Meal Slots Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {renderMealSlot('Breakfast', 'breakfast', currentDayPlan.breakfast, '🌅')}
              {renderMealSlot('Lunch', 'lunch', currentDayPlan.lunch, '🥗')}
              {renderMealSlot('Dinner', 'dinner', currentDayPlan.dinner, '🍲')}
              {renderMealSlot('Healthy Snack', 'snack', currentDayPlan.snack, '🍇')}
            </div>
          </div>

          {/* Daily Motivational Notes */}
          <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 shadow-[0_5px_0_0_#0f172a] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <Smile className="h-4 w-4 text-amber-500" /> {currentDayPlan.dayLabel} Motivation & Health Note:
              </span>
              <span className="text-[11px] text-slate-500">Auto-saves to portfolio</span>
            </div>
            <input
              type="text"
              value={currentDayPlan.customNotes || ''}
              onChange={(e) => handleUpdateNotes(e.target.value)}
              placeholder="e.g., Eat plenty of raw veggies and remember to stretch for 10 minutes before bed..."
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-900 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-emerald-50/30"
            />
          </div>
        </div>

        {/* Right Column: Physical Activity & Exercise Studio for Current Day */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-orange-800 bg-orange-100 px-3 py-1 rounded-full border border-orange-300">
                  Physical Activity
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  Movement & Sports
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsActivityModalOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-orange-400 hover:bg-orange-300 border-2 border-slate-900 text-slate-950 font-black text-xs cursor-pointer flex items-center gap-1 shadow-xs"
              >
                <RefreshCw className="h-3 w-3" /> Pick Sport
              </button>
            </div>

            {/* Current Activity Card */}
            <div className="bg-linear-to-br from-orange-50 to-amber-50 rounded-2xl border-2 border-slate-900 p-4 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-4xl p-2.5 bg-white rounded-2xl border-2 border-slate-900 shadow-xs">
                  {currentActivity.emoji}
                </span>
                <div>
                  <h4 className="font-black text-base sm:text-lg text-slate-900">
                    {currentActivity.name}
                  </h4>
                  <span className="text-xs font-semibold text-slate-600 block">
                    {currentActivity.funBenefit}
                  </span>
                </div>
              </div>

              {/* Collocation Badge */}
              <div className="bg-white/90 p-2.5 rounded-xl border border-slate-300 text-xs font-bold text-emerald-800">
                🎯 Collocation: <strong>{currentActivity.targetCollocation}</strong>
              </div>

              {/* Duration Selector */}
              <div className="space-y-1.5 pt-2 border-t border-orange-200">
                <span className="text-xs font-black uppercase text-slate-700 block">
                  Workout Duration:
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[15, 30, 45, 60].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => handleUpdateDuration(mins)}
                      className={`py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                        currentDayPlan.activityDuration === mins
                          ? 'bg-orange-400 border-slate-900 text-slate-950 shadow-xs'
                          : 'bg-white hover:bg-orange-100 border-slate-300 text-slate-700'
                      }`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>

              {/* Intensity Selector */}
              <div className="space-y-1.5 pt-2 border-t border-orange-200">
                <span className="text-xs font-black uppercase text-slate-700 block">
                  Intensity Level:
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['Light', 'Moderate', 'High'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => handleUpdateIntensity(lvl)}
                      className={`py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                        currentDayPlan.activityIntensity === lvl
                          ? lvl === 'Light'
                            ? 'bg-emerald-300 border-slate-900 text-slate-950 shadow-xs'
                            : lvl === 'Moderate'
                            ? 'bg-amber-300 border-slate-900 text-slate-950 shadow-xs'
                            : 'bg-rose-400 border-slate-900 text-slate-950 shadow-xs'
                          : 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700'
                      }`}
                    >
                      {lvl === 'Light' ? '🟢 Light' : lvl === 'Moderate' ? '🟡 Moderate' : '🔥 High'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Estimated Burn */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 bg-white/70 p-2 rounded-xl">
                <span>Estimated Calorie Burn:</span>
                <span className="font-black text-orange-600">
                  ~{Math.round(((currentActivity.caloriesPerHour || 400) / 60) * (currentDayPlan.activityDuration || 30))} kcal
                </span>
              </div>
            </div>
          </div>

          {/* Quick Collocation Reminder */}
          <div className="bg-linear-to-br from-purple-50 to-indigo-50 rounded-3xl border-2 border-slate-900 p-5 shadow-[0_5px_0_0_#0f172a] space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" /> Lesson 20 Phrasal Tip:
            </span>
            <p className="text-xs font-medium text-purple-950 leading-relaxed">
              Always <strong>warm up</strong> for 5 minutes before intense sports and remember to <strong>cool down</strong> and stretch afterwards to prevent sore muscles!
            </p>
          </div>
        </div>
      </div>

      {/* Student English Pledge & Target Collocation Reflection */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-300 border-2 border-slate-900 flex items-center justify-center font-black text-slate-950 text-xl shadow-xs">
            ✍️
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">
              My Personal Healthy Week Pledge & Target Collocations
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Write your weekly commitment in English using at least three target collocations (click any phrase below to insert).
            </p>
          </div>
        </div>

        {/* Clickable Collocations Bank */}
        <div className="space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-500 block">
            Click to add target collocation into your pledge:
          </span>
          <div className="flex flex-wrap gap-2">
            {TARGET_COLLOCATIONS_LIST.map((colloc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setReflectionPledge((prev) => `${prev.trim()} ${colloc}, `);
                  persistPlan(weekDays, weeklyGoal, `${reflectionPledge.trim()} ${colloc}, `);
                }}
                className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-emerald-100 border border-slate-300 text-slate-800 text-xs font-bold transition-all cursor-pointer hover:border-emerald-500"
              >
                + {colloc}
              </button>
            ))}
          </div>
        </div>

        {/* Textarea for Pledge */}
        <div className="space-y-2">
          <label className="text-xs font-black uppercase text-slate-700 block">
            My Healthy Week Pledge:
          </label>
          <textarea
            rows={3}
            value={reflectionPledge}
            onChange={(e) => {
              setReflectionPledge(e.target.value);
              persistPlan(weekDays, weeklyGoal, e.target.value);
            }}
            placeholder="This week, I plan to lead a balanced life by eating a balanced diet, cutting down on late-night snacks, and staying hydrated every day..."
            className="w-full p-4 rounded-2xl border-2 border-slate-900 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-amber-50/20"
          />
        </div>

        {/* Save & Complete Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>Plan automatically saved to your portfolio account! (15 / 15 pts)</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                triggerCelebrationConfetti();
                persistPlan(weekDays, weeklyGoal, reflectionPledge);
              }}
              className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-slate-900 font-black text-xs sm:text-sm cursor-pointer"
            >
              🎉 Celebrate Plan
            </button>
            <button
              type="button"
              onClick={onNextTab}
              className="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-2 border-slate-900 text-white font-black text-sm sm:text-base shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
            >
              Summary & Submit Lesson 20 <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MODAL 1: Visual Meal Catalog Picker                      */}
      {/* ======================================================== */}
      {isMealModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border-3 border-slate-900 p-6 sm:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs font-black uppercase text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                  Select {selectingMealSlot.toUpperCase()} for {currentDayPlan.dayLabel}
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">
                  Healthy Visual Meal Catalog
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMealModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {(['all', 'breakfast', 'lunch', 'dinner', 'snack'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMealModalFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer uppercase ${
                    mealModalFilter === cat
                      ? 'bg-amber-300 border-slate-900 text-slate-950 shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Meal Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto pr-1">
              {config.mealCatalog
                .filter((m) => mealModalFilter === 'all' || m.category === mealModalFilter)
                .map((meal) => (
                  <div
                    key={meal.id}
                    onClick={() => handleSelectMeal(meal.id)}
                    className="p-4 rounded-2xl border-2 border-slate-900 hover:border-emerald-600 hover:bg-emerald-50/50 transition-all cursor-pointer flex flex-col justify-between gap-2 shadow-xs group"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl p-2 bg-slate-100 rounded-2xl border border-slate-300 group-hover:scale-110 transition-transform">
                        {meal.emoji}
                      </span>
                      <div className="flex-1">
                        <div className="font-black text-sm text-slate-900 leading-tight">
                          {meal.name}
                        </div>
                        <p className="text-[11px] text-slate-600 line-clamp-2 mt-1">
                          {meal.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-1 pt-2 border-t border-slate-200">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                        ~{meal.caloriesEst} kcal
                      </span>
                      <span className="text-xs font-black text-emerald-700 group-hover:translate-x-1 transition-transform">
                        Select →
                      </span>
                    </div>
                  </div>
                ))}
            </div>

            {/* Custom Entry Option */}
            <div className="p-4 rounded-2xl bg-purple-50 border-2 border-dashed border-purple-300 space-y-2">
              <span className="text-xs font-black uppercase text-purple-900 block">
                Or type your own custom healthy dish:
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customMealText}
                  onChange={(e) => setCustomMealText(e.target.value)}
                  placeholder="e.g., Macedonian Shopska Salad with Fresh Trout..."
                  className="flex-1 px-3 py-2 rounded-xl border-2 border-slate-900 text-xs font-semibold bg-white"
                />
                <button
                  type="button"
                  onClick={handleAddCustomMeal}
                  disabled={!customMealText.trim()}
                  className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 border-2 border-slate-900 text-white font-black text-xs cursor-pointer disabled:opacity-50"
                >
                  Add Custom Dish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: Physical Activity Picker                        */}
      {/* ======================================================== */}
      {isActivityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border-3 border-slate-900 p-6 sm:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs font-black uppercase text-orange-800 bg-orange-100 px-3 py-1 rounded-full border border-orange-300">
                  Select Activity for {currentDayPlan.dayLabel}
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">
                  Physical Activities & Sports Catalog
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsActivityModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[55vh] overflow-y-auto pr-1">
              {config.activityCatalog.map((act) => (
                <div
                  key={act.id}
                  onClick={() => handleSelectActivity(act.id)}
                  className="p-4 rounded-2xl border-2 border-slate-900 hover:border-orange-600 hover:bg-orange-50/60 transition-all cursor-pointer flex flex-col justify-between gap-2 shadow-xs group"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl p-2 bg-slate-100 rounded-2xl border border-slate-300 group-hover:scale-110 transition-transform">
                      {act.emoji}
                    </span>
                    <div className="flex-1">
                      <div className="font-black text-sm text-slate-900 leading-tight">
                        {act.name}
                      </div>
                      <p className="text-[11px] text-slate-600 line-clamp-2 mt-1">
                        {act.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-1 pt-2 border-t border-slate-200">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-100 text-orange-900 border border-orange-300">
                      {act.intensity} Intensity
                    </span>
                    <span className="text-xs font-black text-orange-700 group-hover:translate-x-1 transition-transform">
                      Select →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: Pre-made Inspiration Templates                 */}
      {/* ======================================================== */}
      {isTemplateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border-3 border-slate-900 p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs font-black uppercase text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                  1-Click Inspiration
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">
                  Choose a Pre-Made Healthy Plan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsTemplateModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {config.inspirationTemplates.map((tmpl) => (
                <div
                  key={tmpl.id}
                  className="p-5 rounded-2xl border-2 border-slate-900 bg-slate-50/80 hover:bg-amber-50/60 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl p-2 bg-white rounded-2xl border border-slate-300 shadow-xs">
                      {tmpl.emoji}
                    </span>
                    <div>
                      <h4 className="font-black text-base text-slate-900">{tmpl.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">{tmpl.description}</p>
                      <div className="text-[11px] font-bold text-amber-800 mt-1">
                        🎯 Goal: {tmpl.weeklyGoal}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleApplyTemplate(tmpl.id)}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 border-2 border-slate-900 text-slate-950 font-black text-xs cursor-pointer shadow-xs shrink-0"
                  >
                    Apply Template
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: Printable Weekly Plan Export Card              */}
      {/* ======================================================== */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border-3 border-slate-900 p-6 sm:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs font-black uppercase text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                  Weekly Plan Certificate & Timetable
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">
                  My 7-Day Healthy Living Schedule
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" /> Print
                </button>
                <button
                  type="button"
                  onClick={() => setIsExportModalOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Printable Schedule Table */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900">
                <div className="text-xs font-black uppercase text-amber-900">Weekly Student Pledge:</div>
                <p className="text-sm font-semibold text-slate-900 italic mt-1">
                  "{reflectionPledge}"
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse border border-slate-300 rounded-xl">
                  <thead>
                    <tr className="bg-slate-900 text-white font-black">
                      <th className="p-2.5 border border-slate-400">Day</th>
                      <th className="p-2.5 border border-slate-400">💧 Water</th>
                      <th className="p-2.5 border border-slate-400">🌅 Breakfast</th>
                      <th className="p-2.5 border border-slate-400">🥗 Lunch</th>
                      <th className="p-2.5 border border-slate-400">🍲 Dinner</th>
                      <th className="p-2.5 border border-slate-400">🍇 Snack</th>
                      <th className="p-2.5 border border-slate-400">🚴 Physical Activity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DAYS_ORDER.map((dKey) => {
                      const day = weekDays[dKey];
                      const b = mealsMap.get(day.breakfast)?.name || day.breakfast;
                      const l = mealsMap.get(day.lunch)?.name || day.lunch;
                      const d = mealsMap.get(day.dinner)?.name || day.dinner;
                      const s = mealsMap.get(day.snack)?.name || day.snack;
                      const act = activitiesMap.get(day.activityId);

                      return (
                        <tr key={dKey} className="even:bg-slate-50 hover:bg-amber-50/50">
                          <td className="p-2.5 font-black border border-slate-300">{day.dayLabel}</td>
                          <td className="p-2.5 font-bold text-sky-700 border border-slate-300">{day.waterGlasses} glasses</td>
                          <td className="p-2.5 border border-slate-300">{b}</td>
                          <td className="p-2.5 border border-slate-300">{l}</td>
                          <td className="p-2.5 border border-slate-300">{d}</td>
                          <td className="p-2.5 border border-slate-300">{s}</td>
                          <td className="p-2.5 font-bold text-orange-800 border border-slate-300">
                            {act?.name} ({day.activityDuration}m • {day.activityIntensity})
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
