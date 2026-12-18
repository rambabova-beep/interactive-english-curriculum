import React, { useState } from 'react';
import { BookOpen, Sparkles, Layers, Wand2, Bot, Grid3X3, FileText, UserCheck, ChevronRight, MessageSquareQuote, CheckSquare, Award, Camera, GraduationCap, Languages, Mail, Trophy, Landmark, Compass, GitCompare, Puzzle, Anchor, Zap, Heart, CheckCircle2, MessageSquare, PenTool, Mic, Calendar, Utensils, Key, Flame, Gamepad2 } from 'lucide-react';
import { CurriculumUnit, UserProfileAccount, UnitBadgeStatus, OverallMastery } from '../types';
import { TeacherMarinaBadge } from './TeacherMarinaBadge';
import { PWAInstallButton } from './PWAInstallButton';
import { NavbarBadgeRibbon } from './NavbarBadgeRibbon';
import { MasteryShowcaseModal } from './MasteryShowcaseModal';
import { UserProfileModal } from './UserProfileModal';
import { TeacherAdminDashboardModal } from './TeacherAdminDashboardModal';
import { ErrorBoundary } from './ErrorBoundary';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  units: Record<string, CurriculumUnit>;
  activeUnitId: string;
  onSelectUnit: (unitId: string) => void;
  activeProfile?: UserProfileAccount;
  unitBadges?: UnitBadgeStatus[];
  overallMastery?: OverallMastery;
  profiles?: UserProfileAccount[];
  onSwitchProfile?: (userId: string) => void;
  onCreateProfile?: (name: string) => void;
  onUpdateProfileName?: (newName: string) => void;
  onDeleteProfile?: (userId: string) => void;
  onResetProfile?: (userId: string) => void;
  onRefreshProfiles?: () => void;
  scores: {
    sortingScore: number;
    sortingTotal: number;
    sortingCompleted: boolean;
    readingScore: number;
    readingTotal: number;
    readingCompleted: boolean;
    flashcardsMastered: number;
    flashcardsTotal: number;
    listeningScore?: number;
    listeningTotal?: number;
    listeningCompleted?: boolean;
    lesson4ClozeScore?: number;
    lesson4ClozeTotal?: number;
    lesson4ClozeCompleted?: boolean;
    lesson4QuizScore?: number;
    lesson4QuizTotal?: number;
    lesson4QuizCompleted?: boolean;
    lesson5TimeScore?: number;
    lesson5TimeTotal?: number;
    lesson5TimeCompleted?: boolean;
    lesson5TenseScore?: number;
    lesson5TenseTotal?: number;
    lesson5TenseCompleted?: boolean;
    lesson5QuickFireScore?: number;
    lesson5QuickFireTotal?: number;
    lesson5QuickFireCompleted?: boolean;
    lesson6CitySkiesScore?: number;
    lesson6CitySkiesTotal?: number;
    lesson6CitySkiesCompleted?: boolean;
    lesson6DialogueScore?: number;
    lesson6DialogueTotal?: number;
    lesson6DialogueCompleted?: boolean;
    lesson6SpeakingScore?: number;
    lesson6SpeakingTotal?: number;
    lesson6SpeakingCompleted?: boolean;
    lesson7CompoundSortScore?: number;
    lesson7CompoundSortTotal?: number;
    lesson7CompoundSortCompleted?: boolean;
    lesson7NuancesScore?: number;
    lesson7NuancesTotal?: number;
    lesson7NuancesCompleted?: boolean;
    lesson7PortraitScore?: number;
    lesson7PortraitTotal?: number;
    lesson7PortraitCompleted?: boolean;
    lesson9RegisterSortScore?: number;
    lesson9RegisterSortTotal?: number;
    lesson9RegisterSortCompleted?: boolean;
    lesson9NuancesScore?: number;
    lesson9NuancesTotal?: number;
    lesson9NuancesCompleted?: boolean;
    lesson9InvitationScore?: number;
    lesson9InvitationTotal?: number;
    lesson9InvitationCompleted?: boolean;
    lesson11AdjectiveSortScore?: number;
    lesson11AdjectiveSortTotal?: number;
    lesson11AdjectiveSortCompleted?: boolean;
    lesson11NuancesScore?: number;
    lesson11NuancesTotal?: number;
    lesson11NuancesCompleted?: boolean;
    lesson11WorkshopScore?: number;
    lesson11WorkshopTotal?: number;
    lesson11WorkshopCompleted?: boolean;
    lesson13SymbolsScore?: number;
    lesson13SymbolsTotal?: number;
    lesson13SymbolsCompleted?: boolean;
    lesson13ReadingScore?: number;
    lesson13ReadingTotal?: number;
    lesson13ReadingCompleted?: boolean;
    lesson13VennStudioScore?: number;
    lesson13VennStudioTotal?: number;
    lesson13VennStudioCompleted?: boolean;
    lesson15SuffixScore?: number;
    lesson15SuffixTotal?: number;
    lesson15SuffixCompleted?: boolean;
    lesson15TreasureScore?: number;
    lesson15TreasureTotal?: number;
    lesson15TreasureCompleted?: boolean;
    lesson15CreativeScore?: number;
    lesson15CreativeTotal?: number;
    lesson15CreativeCompleted?: boolean;
    lesson16PreferenceScore?: number;
    lesson16PreferenceTotal?: number;
    lesson16PreferenceCompleted?: boolean;
    lesson16GerundScore?: number;
    lesson16GerundTotal?: number;
    lesson16GerundCompleted?: boolean;
    lesson16InterviewScore?: number;
    lesson16InterviewTotal?: number;
    lesson16InterviewCompleted?: boolean;
    lesson17CardsScore?: number;
    lesson17CardsTotal?: number;
    lesson17CardsCompleted?: boolean;
    lesson17PhrasesScore?: number;
    lesson17PhrasesTotal?: number;
    lesson17PhrasesCompleted?: boolean;
    lesson17StudioScore?: number;
    lesson17StudioTotal?: number;
    lesson17StudioCompleted?: boolean;
    revisionBreakScore?: number;
    revisionBreakTotal?: number;
    revisionBreakCompleted?: boolean;
    revisionExercisesScore?: number;
    revisionExercisesTotal?: number;
    revisionExercisesCompleted?: boolean;
    lesson20CollocationsScore?: number;
    lesson20CollocationsTotal?: number;
    lesson20CollocationsCompleted?: boolean;
    lesson20HabitDilemmasScore?: number;
    lesson20HabitDilemmasTotal?: number;
    lesson20HabitDilemmasCompleted?: boolean;
    lesson20PlannerScore?: number;
    lesson20PlannerTotal?: number;
    lesson20PlannerCompleted?: boolean;
    halloweenScore?: number;
    halloweenTotal?: number;
    halloweenCompleted?: boolean;
    halloweenTimeSpent?: number;
    lesson26CategoriesScore?: number;
    lesson26CategoriesTotal?: number;
    lesson26CategoriesCompleted?: boolean;
    lesson26DialoguesScore?: number;
    lesson26DialoguesTotal?: number;
    lesson26DialoguesCompleted?: boolean;
    lesson26SpeakingScore?: number;
    lesson26SpeakingTotal?: number;
    lesson26SpeakingCompleted?: boolean;
    lesson26QuizScore?: number;
    lesson26QuizTotal?: number;
    lesson26QuizCompleted?: boolean;
    kahootScore?: number;
    kahootTotal?: number;
    kahootCompleted?: boolean;
    kahootStreak?: number;
  };
  isTranslateBarOpen?: boolean;
  onToggleTranslateBar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  units,
  activeUnitId,
  onSelectUnit,
  activeProfile,
  unitBadges,
  overallMastery,
  profiles,
  onSwitchProfile,
  onCreateProfile,
  onUpdateProfileName,
  onDeleteProfile,
  onResetProfile,
  onRefreshProfiles,
  scores,
  isTranslateBarOpen,
  onToggleTranslateBar,
}) => {
  const [isMasteryModalOpen, setIsMasteryModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);

  const currentUnit = units[activeUnitId];
  const isUnit2 = activeUnitId === 'unit2';
  const isUnit3 = activeUnitId === 'unit3';
  const isUnit4 = activeUnitId === 'unit4';
  const isUnit5 = activeUnitId === 'unit5';
  const isUnit6 = activeUnitId === 'unit6';
  const isUnit7 = activeUnitId === 'unit7';
  const isUnit9 = activeUnitId === 'unit9';
  const isUnit11 = activeUnitId === 'unit11';
  const isUnit13 = activeUnitId === 'unit13';
  const isUnit15 = activeUnitId === 'unit15';
  const isUnit16 = activeUnitId === 'unit16';
  const isUnit17 = activeUnitId === 'unit17';
  const isUnit20 = activeUnitId === 'unit20';
  const isUnit26 = activeUnitId === 'unit26';
  const isUnitHalloween = activeUnitId === 'unitHalloween';
  const isUnitKahoot = activeUnitId === 'unitKahoot';
  const isUnitRevision = activeUnitId === 'unitRevision';

  const tabs = isUnitKahoot
    ? [
        {
          id: 'tab-kahoot-arena',
          tabNumber: 1,
          label: '1 Kahoot Live Arena',
          icon: Zap,
          theme: 'tab-purple',
          badge: scores.kahootCompleted
            ? `${scores.kahootScore || 0} pts`
            : (scores.kahootScore || 0) > 0
            ? `${scores.kahootScore} pts`
            : '40 Qs',
        },
        {
          id: 'tab-kahoot-flashcards',
          tabNumber: 2,
          label: '2 Key Terms Cards',
          icon: Sparkles,
          theme: 'tab1',
          badge: 'Cards',
        },
        {
          id: 'tab-kahoot-study',
          tabNumber: 3,
          label: '3 Study Bank & Rules',
          icon: BookOpen,
          theme: 'tab2',
          badge: '40 Keys',
        },
      ]
    : isUnitRevision
    ? [
        {
          id: 'tab-revision-flashcards',
          tabNumber: 1,
          label: '40 Revision Cards',
          icon: Sparkles,
          theme: 'tab1',
          badge: '40 Cards',
        },
        {
          id: 'tab-study-guide',
          tabNumber: 2,
          label: 'Review Material',
          icon: BookOpen,
          theme: 'tab2',
          badge: '17 Lessons',
        },
        {
          id: 'tab-revision-exercises',
          tabNumber: 3,
          label: 'Revision Exercises',
          icon: Layers,
          theme: 'tab3',
          badge: scores.revisionExercisesCompleted
            ? `${scores.revisionExercisesScore}/${scores.revisionExercisesTotal ?? 40}`
            : scores.revisionExercisesScore !== undefined && scores.revisionExercisesScore > 0
            ? `${scores.revisionExercisesScore}/${scores.revisionExercisesTotal ?? 40}`
            : '40 pts',
        },
        {
          id: 'tab-revision-break',
          tabNumber: 4,
          label: 'Milestone Exam (40 Qs)',
          icon: Award,
          theme: 'tab-purple',
          badge: scores.revisionBreakCompleted
            ? `${scores.revisionBreakScore}/${scores.revisionBreakTotal ?? 100}`
            : scores.revisionBreakScore !== undefined && scores.revisionBreakScore > 0
            ? `${scores.revisionBreakScore}/${scores.revisionBreakTotal ?? 100}`
            : '100 pts',
        },
        {
          id: 'tab-revision-summary',
          tabNumber: 5,
          label: 'Portfolio & Results',
          icon: Trophy,
          theme: 'tab4',
          badge: 'Final',
        },
      ]
    : isUnitHalloween
    ? [
        {
          id: 'tab-escape-story',
          tabNumber: 1,
          label: '1 Game Quest Map',
          icon: Compass,
          theme: 'tab1',
          badge: 'Start',
        },
        {
          id: 'tab-escape-flashcards',
          tabNumber: 2,
          label: '2 Halloween Flashcards',
          icon: BookOpen,
          theme: 'tab2',
          badge: '16 Cards',
        },
        {
          id: 'tab-escape-chambers',
          tabNumber: 3,
          label: '3 Play Game (4 Levels)',
          icon: Gamepad2,
          theme: 'tab3',
          badge: scores.halloweenCompleted
            ? `${scores.halloweenScore || 50}/50 🍬`
            : scores.halloweenScore !== undefined && scores.halloweenScore > 0
            ? `${scores.halloweenScore}/50 🍬`
            : '50 🍬',
        },
        {
          id: 'tab-escape-summary',
          tabNumber: 4,
          label: '4 Winner Trophy & Diploma',
          icon: Trophy,
          theme: 'tab4',
          badge: scores.halloweenCompleted ? 'Winner!' : 'Trophy',
        },
      ]
    : isUnit26
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: '1 Warm-Up & 18 Verbs',
          icon: BookOpen,
          theme: 'tab1',
          badge: '18 Verbs',
        },
        {
          id: 'tab-categories',
          tabNumber: 2,
          label: '2 Sorter Matrix (4 Groups)',
          icon: Layers,
          theme: 'tab2',
          badge:
            scores.lesson26CategoriesCompleted
              ? `${scores.lesson26CategoriesScore || 18}/${scores.lesson26CategoriesTotal || 18}`
              : (scores.lesson26CategoriesScore || 0) > 0
              ? `${scores.lesson26CategoriesScore}/${scores.lesson26CategoriesTotal || 18}`
              : '18 Verbs',
        },
        {
          id: 'tab-dialogues',
          tabNumber: 3,
          label: '3 Dialogues (pp. 87 & 106)',
          icon: MessageSquare,
          theme: 'tab3',
          badge:
            scores.lesson26DialoguesCompleted
              ? `${scores.lesson26DialoguesScore || 18}/${scores.lesson26DialoguesTotal || 18}`
              : (scores.lesson26DialoguesScore || 0) > 0
              ? `${scores.lesson26DialoguesScore}/${scores.lesson26DialoguesTotal || 18}`
              : 'Gateway B1+',
        },
        {
          id: 'tab-speaking',
          tabNumber: 4,
          label: '4 Pair Speaking & Reflection',
          icon: Mic,
          theme: 'tab-purple',
          badge: scores.lesson26SpeakingCompleted ? 'Completed' : 'Speaking',
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: '5 Self-Eval & Certificate',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit20
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: '1 Flashcards & Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: '20 Cards',
        },
        {
          id: 'tab-exercises',
          tabNumber: 2,
          label: '2 Exercises (Collocations & Habits)',
          icon: Layers,
          theme: 'tab2',
          badge:
            scores.lesson20CollocationsCompleted || scores.lesson20HabitDilemmasCompleted
              ? `${(scores.lesson20CollocationsScore || 0) + (scores.lesson20HabitDilemmasScore || 0)}/35`
              : (scores.lesson20CollocationsScore || 0) + (scores.lesson20HabitDilemmasScore || 0) > 0
              ? `${(scores.lesson20CollocationsScore || 0) + (scores.lesson20HabitDilemmasScore || 0)}/35`
              : '35 pts',
        },
        {
          id: 'tab-healthy-week',
          tabNumber: 3,
          label: '3 Plan Your Healthy Week',
          icon: Calendar,
          theme: 'tab3',
          badge: scores.lesson20PlannerCompleted
            ? `${scores.lesson20PlannerScore || 15}/15`
            : 'Playful Studio',
        },
        {
          id: 'tab-summary',
          tabNumber: 4,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit17
    ? [
        {
          id: 'tab-speaking-cards',
          tabNumber: 1,
          label: '10 Speaking Cards',
          icon: BookOpen,
          theme: 'tab1',
          badge: scores.lesson17CardsCompleted
            ? `${scores.lesson17CardsScore}/${scores.lesson17CardsTotal}`
            : scores.lesson17CardsScore !== undefined && scores.lesson17CardsScore > 0
            ? `${scores.lesson17CardsScore}/${scores.lesson17CardsTotal}`
            : undefined,
        },
        {
          id: 'tab-debate-phrases',
          tabNumber: 2,
          label: 'Phrases & Quiz',
          icon: Sparkles,
          theme: 'tab2',
          badge: scores.lesson17PhrasesCompleted
            ? `${scores.lesson17PhrasesScore}/${scores.lesson17PhrasesTotal}`
            : scores.lesson17PhrasesScore !== undefined && scores.lesson17PhrasesScore > 0
            ? `${scores.lesson17PhrasesScore}/${scores.lesson17PhrasesTotal}`
            : undefined,
        },
        {
          id: 'tab-speaking-studio',
          tabNumber: 3,
          label: 'Speaking Studio',
          icon: Mic,
          theme: 'tab3',
          badge: scores.lesson17StudioCompleted
            ? `${scores.lesson17StudioScore}/${scores.lesson17StudioTotal}`
            : scores.lesson17StudioScore !== undefined && scores.lesson17StudioScore > 0
            ? `${scores.lesson17StudioScore}/${scores.lesson17StudioTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 4,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit16
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards & Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-preference-scale',
          tabNumber: 2,
          label: 'Preference Scale & Lab',
          icon: Heart,
          theme: 'tab2',
          badge: scores.lesson16PreferenceCompleted
            ? `${scores.lesson16PreferenceScore}/${scores.lesson16PreferenceTotal}`
            : scores.lesson16PreferenceScore !== undefined && scores.lesson16PreferenceScore > 0
            ? `${scores.lesson16PreferenceScore}/${scores.lesson16PreferenceTotal}`
            : undefined,
        },
        {
          id: 'tab-gerund-practice',
          tabNumber: 3,
          label: 'Gerund Workshop',
          icon: PenTool,
          theme: 'tab-purple',
          badge: scores.lesson16GerundCompleted
            ? `${scores.lesson16GerundScore}/${scores.lesson16GerundTotal}`
            : scores.lesson16GerundScore !== undefined && scores.lesson16GerundScore > 0
            ? `${scores.lesson16GerundScore}/${scores.lesson16GerundTotal}`
            : undefined,
        },
        {
          id: 'tab-interview-studio',
          tabNumber: 4,
          label: 'Interview Studio',
          icon: MessageSquare,
          theme: 'tab3',
          badge: scores.lesson16InterviewCompleted
            ? `${scores.lesson16InterviewScore}/${scores.lesson16InterviewTotal}`
            : scores.lesson16InterviewScore !== undefined && scores.lesson16InterviewScore > 0
            ? `${scores.lesson16InterviewScore}/${scores.lesson16InterviewTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit15
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards & Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-suffix-matrix',
          tabNumber: 2,
          label: 'Suffix Matrix & Lab',
          icon: Puzzle,
          theme: 'tab2',
          badge: scores.lesson15SuffixCompleted
            ? `${scores.lesson15SuffixScore}/${scores.lesson15SuffixTotal}`
            : scores.lesson15SuffixScore !== undefined && scores.lesson15SuffixScore > 0
            ? `${scores.lesson15SuffixScore}/${scores.lesson15SuffixTotal}`
            : undefined,
        },
        {
          id: 'tab-treasure-hunt',
          tabNumber: 3,
          label: 'Treasure Hunters',
          icon: Anchor,
          theme: 'tab-purple',
          badge: scores.lesson15TreasureCompleted
            ? `${scores.lesson15TreasureScore}/${scores.lesson15TreasureTotal}`
            : scores.lesson15TreasureScore !== undefined && scores.lesson15TreasureScore > 0
            ? `${scores.lesson15TreasureScore}/${scores.lesson15TreasureTotal}`
            : undefined,
        },
        {
          id: 'tab-creative-studio',
          tabNumber: 4,
          label: 'Creative Studio',
          icon: Zap,
          theme: 'tab3',
          badge: scores.lesson15CreativeCompleted
            ? `${scores.lesson15CreativeScore}/${scores.lesson15CreativeTotal}`
            : scores.lesson15CreativeScore !== undefined && scores.lesson15CreativeScore > 0
            ? `${scores.lesson15CreativeScore}/${scores.lesson15CreativeTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit13
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards & Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-symbols',
          tabNumber: 2,
          label: 'Symbols & Governments',
          icon: Landmark,
          theme: 'tab2',
          badge: scores.lesson13SymbolsCompleted
            ? `${scores.lesson13SymbolsScore}/${scores.lesson13SymbolsTotal}`
            : scores.lesson13SymbolsScore !== undefined && scores.lesson13SymbolsScore > 0
            ? `${scores.lesson13SymbolsScore}/${scores.lesson13SymbolsTotal}`
            : undefined,
        },
        {
          id: 'tab-reading',
          tabNumber: 3,
          label: 'Flying the Flag',
          icon: Compass,
          theme: 'tab-purple',
          badge: scores.lesson13ReadingCompleted
            ? `${scores.lesson13ReadingScore}/${scores.lesson13ReadingTotal}`
            : scores.lesson13ReadingScore !== undefined && scores.lesson13ReadingScore > 0
            ? `${scores.lesson13ReadingScore}/${scores.lesson13ReadingTotal}`
            : undefined,
        },
        {
          id: 'tab-venn',
          tabNumber: 4,
          label: 'Intercultural Venn Studio',
          icon: GitCompare,
          theme: 'tab3',
          badge: scores.lesson13VennStudioCompleted
            ? `${scores.lesson13VennStudioScore}/${scores.lesson13VennStudioTotal}`
            : scores.lesson13VennStudioScore !== undefined && scores.lesson13VennStudioScore > 0
            ? `${scores.lesson13VennStudioScore}/${scores.lesson13VennStudioTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit11
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards & Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-adjectives-sort',
          tabNumber: 2,
          label: 'Adjective & Intensifier Matrix',
          icon: Layers,
          theme: 'tab2',
          badge: scores.lesson11AdjectiveSortCompleted
            ? `${scores.lesson11AdjectiveSortScore}/${scores.lesson11AdjectiveSortTotal}`
            : scores.lesson11AdjectiveSortScore !== undefined && scores.lesson11AdjectiveSortScore > 0
            ? `${scores.lesson11AdjectiveSortScore}/${scores.lesson11AdjectiveSortTotal}`
            : undefined,
        },
        {
          id: 'tab-nuances',
          tabNumber: 3,
          label: 'Nuances & Dialogues',
          icon: CheckSquare,
          theme: 'tab-purple',
          badge: scores.lesson11NuancesCompleted
            ? `${scores.lesson11NuancesScore}/${scores.lesson11NuancesTotal}`
            : scores.lesson11NuancesScore !== undefined && scores.lesson11NuancesScore > 0
            ? `${scores.lesson11NuancesScore}/${scores.lesson11NuancesTotal}`
            : undefined,
        },
        {
          id: 'tab-workshop',
          tabNumber: 4,
          label: 'Experience Studio',
          icon: Wand2,
          theme: 'tab3',
          badge: scores.lesson11WorkshopCompleted
            ? `${scores.lesson11WorkshopScore}/${scores.lesson11WorkshopTotal}`
            : scores.lesson11WorkshopScore !== undefined && scores.lesson11WorkshopScore > 0
            ? `${scores.lesson11WorkshopScore}/${scores.lesson11WorkshopTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit9
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards & Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-register-sort',
          tabNumber: 2,
          label: 'Register & Event Sorter',
          icon: Layers,
          theme: 'tab2',
          badge: scores.lesson9RegisterSortCompleted
            ? `${scores.lesson9RegisterSortScore}/${scores.lesson9RegisterSortTotal}`
            : scores.lesson9RegisterSortScore !== undefined && scores.lesson9RegisterSortScore > 0
            ? `${scores.lesson9RegisterSortScore}/${scores.lesson9RegisterSortTotal}`
            : undefined,
        },
        {
          id: 'tab-nuances',
          tabNumber: 3,
          label: 'Nuances & Dialogues',
          icon: CheckSquare,
          theme: 'tab-purple',
          badge: scores.lesson9NuancesCompleted
            ? `${scores.lesson9NuancesScore}/${scores.lesson9NuancesTotal}`
            : scores.lesson9NuancesScore !== undefined && scores.lesson9NuancesScore > 0
            ? `${scores.lesson9NuancesScore}/${scores.lesson9NuancesTotal}`
            : undefined,
        },
        {
          id: 'tab-invitations',
          tabNumber: 4,
          label: 'Invitation Writing Studio',
          icon: Mail,
          theme: 'tab3',
          badge: scores.lesson9InvitationCompleted
            ? `${scores.lesson9InvitationScore}/${scores.lesson9InvitationTotal}`
            : scores.lesson9InvitationScore !== undefined && scores.lesson9InvitationScore > 0
            ? `${scores.lesson9InvitationScore}/${scores.lesson9InvitationTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
        {
          id: 'tab-revision-break',
          tabNumber: 6,
          label: 'Revision Break',
          icon: Trophy,
          theme: 'tab2',
          badge: scores.revisionBreakCompleted
            ? `${scores.revisionBreakScore}/${scores.revisionBreakTotal}`
            : scores.revisionBreakScore !== undefined && scores.revisionBreakScore > 0
            ? `${scores.revisionBreakScore}/${scores.revisionBreakTotal}`
            : 'Quiz (60 pts)',
        },
      ]
    : isUnit7
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards & Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-compounds',
          tabNumber: 2,
          label: 'Compounds & Traits',
          icon: Layers,
          theme: 'tab2',
          badge: scores.lesson7CompoundSortCompleted
            ? `${scores.lesson7CompoundSortScore}/${scores.lesson7CompoundSortTotal}`
            : scores.lesson7CompoundSortScore !== undefined && scores.lesson7CompoundSortScore > 0
            ? `${scores.lesson7CompoundSortScore}/${scores.lesson7CompoundSortTotal}`
            : undefined,
        },
        {
          id: 'tab-nuances',
          tabNumber: 3,
          label: 'Nuances & Dilemmas',
          icon: CheckSquare,
          theme: 'tab-purple',
          badge: scores.lesson7NuancesCompleted
            ? `${scores.lesson7NuancesScore}/${scores.lesson7NuancesTotal}`
            : scores.lesson7NuancesScore !== undefined && scores.lesson7NuancesScore > 0
            ? `${scores.lesson7NuancesScore}/${scores.lesson7NuancesTotal}`
            : undefined,
        },
        {
          id: 'tab-portrait',
          tabNumber: 4,
          label: 'Personality Portrait & Photo',
          icon: Camera,
          theme: 'tab3',
          badge: scores.lesson7PortraitCompleted
            ? `${scores.lesson7PortraitScore}/${scores.lesson7PortraitTotal}`
            : scores.lesson7PortraitScore !== undefined && scores.lesson7PortraitScore > 0
            ? `${scores.lesson7PortraitScore}/${scores.lesson7PortraitTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit6
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards & Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-city-skies',
          tabNumber: 2,
          label: 'City Skies (Ex. 4)',
          icon: FileText,
          theme: 'tab2',
          badge: scores.lesson6CitySkiesCompleted
            ? `${scores.lesson6CitySkiesScore}/${scores.lesson6CitySkiesTotal}`
            : scores.lesson6CitySkiesScore !== undefined && scores.lesson6CitySkiesScore > 0
            ? `${scores.lesson6CitySkiesScore}/${scores.lesson6CitySkiesTotal}`
            : undefined,
        },
        {
          id: 'tab-dialogue',
          tabNumber: 3,
          label: 'Chester Dialogue (Ex. 5)',
          icon: MessageSquareQuote,
          theme: 'tab-purple',
          badge: scores.lesson6DialogueCompleted
            ? `${scores.lesson6DialogueScore}/${scores.lesson6DialogueTotal}`
            : scores.lesson6DialogueScore !== undefined && scores.lesson6DialogueScore > 0
            ? `${scores.lesson6DialogueScore}/${scores.lesson6DialogueTotal}`
            : undefined,
        },
        {
          id: 'tab-speaking',
          tabNumber: 4,
          label: 'Speaking & Creativity (Ex. 6)',
          icon: Wand2,
          theme: 'tab3',
          badge: scores.lesson6SpeakingCompleted
            ? `${scores.lesson6SpeakingScore}/${scores.lesson6SpeakingTotal}`
            : scores.lesson6SpeakingScore !== undefined && scores.lesson6SpeakingScore > 0
            ? `${scores.lesson6SpeakingScore}/${scores.lesson6SpeakingTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit5
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards & Video',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-time-indicators',
          tabNumber: 2,
          label: 'Time Indicators',
          icon: Layers,
          theme: 'tab2',
          badge: scores.lesson5TimeCompleted
            ? `${scores.lesson5TimeScore}/${scores.lesson5TimeTotal}`
            : scores.lesson5TimeScore !== undefined && scores.lesson5TimeScore > 0
            ? `${scores.lesson5TimeScore}/${scores.lesson5TimeTotal}`
            : undefined,
        },
        {
          id: 'tab-tense-choice',
          tabNumber: 3,
          label: 'Tense Choice (p. 38)',
          icon: CheckSquare,
          theme: 'tab-purple',
          badge: scores.lesson5TenseCompleted
            ? `${scores.lesson5TenseScore}/${scores.lesson5TenseTotal}`
            : scores.lesson5TenseScore !== undefined && scores.lesson5TenseScore > 0
            ? `${scores.lesson5TenseScore}/${scores.lesson5TenseTotal}`
            : undefined,
        },
        {
          id: 'tab-quick-fire',
          tabNumber: 4,
          label: 'Quick-Fire Dialogues',
          icon: Wand2,
          theme: 'tab3',
          badge: scores.lesson5QuickFireCompleted
            ? `${scores.lesson5QuickFireScore}/${scores.lesson5QuickFireTotal}`
            : scores.lesson5QuickFireScore !== undefined && scores.lesson5QuickFireScore > 0
            ? `${scores.lesson5QuickFireScore}/${scores.lesson5QuickFireTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 5,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit4
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-cloze',
          tabNumber: 2,
          label: 'Text Fill in Blanks',
          icon: FileText,
          theme: 'tab3',
          badge: scores.lesson4ClozeCompleted
            ? `${scores.lesson4ClozeScore}/${scores.lesson4ClozeTotal}`
            : scores.lesson4ClozeScore !== undefined && scores.lesson4ClozeScore > 0
            ? `${scores.lesson4ClozeScore}/${scores.lesson4ClozeTotal}`
            : undefined,
        },
        {
          id: 'tab-quiz',
          tabNumber: 3,
          label: 'Quiz',
          icon: CheckSquare,
          theme: 'tab-purple',
          badge: scores.lesson4QuizCompleted
            ? `${scores.lesson4QuizScore}/${scores.lesson4QuizTotal}`
            : scores.lesson4QuizScore !== undefined && scores.lesson4QuizScore > 0
            ? `${scores.lesson4QuizScore}/${scores.lesson4QuizTotal}`
            : undefined,
        },
        {
          id: 'tab-summary',
          tabNumber: 4,
          label: 'Summary & Submit',
          icon: Award,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit3
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Bilingual Flashcards',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-sorting',
          tabNumber: 2,
          label: 'Relationship Sorter',
          icon: Layers,
          theme: 'tab2',
          badge: scores.sortingCompleted
            ? `${scores.sortingScore}/${scores.sortingTotal}`
            : undefined,
        },
        {
          id: 'tab-collocations',
          tabNumber: 3,
          label: 'Collocation Builder',
          icon: FileText,
          theme: 'tab3',
          badge: scores.readingCompleted
            ? `${scores.readingScore}/${scores.readingTotal}`
            : undefined,
        },
        {
          id: 'tab-listening',
          tabNumber: 4,
          label: 'Dialogue & Quiz',
          icon: MessageSquareQuote,
          theme: 'tab-purple',
          badge: scores.listeningCompleted
            ? `${scores.listeningScore}/${scores.listeningTotal}`
            : scores.listeningScore !== undefined && scores.listeningScore > 0
            ? `${scores.listeningScore}/${scores.listeningTotal}`
            : 'Quiz',
        },
        {
          id: 'tab-reflection',
          tabNumber: 5,
          label: 'Reflection & Submit',
          icon: Bot,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : isUnit2
    ? [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Grammar Guide',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-sorting',
          tabNumber: 2,
          label: 'Rule & Signal Sorter',
          icon: Layers,
          theme: 'tab2',
          badge: scores.sortingCompleted
            ? `${scores.sortingScore}/${scores.sortingTotal}`
            : undefined,
        },
        {
          id: 'tab-unscramble',
          tabNumber: 3,
          label: 'Sentence Unscrambler',
          icon: Wand2,
          theme: 'tab3',
          badge: scores.readingCompleted
            ? `${scores.readingScore}/${scores.readingTotal}`
            : undefined,
        },
        {
          id: 'tab-reflection',
          tabNumber: 4,
          label: 'AI Habit Reflection & Submit',
          icon: Bot,
          theme: 'tab4',
          badge: 'Submit',
        },
      ]
    : [
        {
          id: 'tab-flashcards',
          tabNumber: 1,
          label: 'Flashcards',
          icon: BookOpen,
          theme: 'tab1',
          badge: undefined,
        },
        {
          id: 'tab-sorting',
          tabNumber: 2,
          label: 'Categorization',
          icon: Grid3X3,
          theme: 'tab2',
          badge: scores.sortingCompleted
            ? `${scores.sortingScore}/${scores.sortingTotal}`
            : undefined,
        },
        {
          id: 'tab-gaps',
          tabNumber: 3,
          label: 'Reading Gap-Fill',
          icon: FileText,
          theme: 'tab3',
          badge: scores.readingCompleted
            ? `${scores.readingScore}/${scores.readingTotal}`
            : undefined,
        },
        {
          id: 'tab-profile',
          tabNumber: 4,
          label: 'Profile & Submit',
          icon: UserCheck,
          theme: 'tab4',
          badge: 'Final',
        },
      ];

  const getTabStyles = (theme: string, isActive: boolean) => {
    switch (theme) {
      case 'tab1':
        // Royal Blue Tab
        return isActive
          ? 'bg-blue-600 text-white border-2 border-blue-950 shadow-[0_5px_0_0_#1e3a8a] translate-y-0.5'
          : 'bg-white hover:bg-blue-50 text-blue-700 border-2 border-blue-900/30 shadow-[0_4px_0_0_rgba(30,58,138,0.2)] hover:-translate-y-0.5';

      case 'tab2':
        // Sunshine Yellow Pill with Dark Outline
        return isActive
          ? 'bg-amber-300 text-slate-950 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a] translate-y-0.5'
          : 'bg-amber-100/90 hover:bg-amber-200 text-slate-800 border-2 border-slate-900/40 shadow-[0_4px_0_0_rgba(15,23,42,0.2)] hover:-translate-y-0.5';

      case 'tab3':
        // Mint / Teal Pill
        return isActive
          ? 'bg-teal-300 text-slate-950 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a] translate-y-0.5'
          : 'bg-teal-100/90 hover:bg-teal-200 text-slate-800 border-2 border-slate-900/40 shadow-[0_4px_0_0_rgba(15,23,42,0.2)] hover:-translate-y-0.5';

      case 'tab-purple':
        // Purple / Lavender Pill
        return isActive
          ? 'bg-purple-300 text-slate-950 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a] translate-y-0.5'
          : 'bg-purple-100/90 hover:bg-purple-200 text-slate-800 border-2 border-slate-900/40 shadow-[0_4px_0_0_rgba(15,23,42,0.2)] hover:-translate-y-0.5';

      case 'tab4':
      default:
        // Soft Pink / Coral Pill
        return isActive
          ? 'bg-rose-300 text-slate-950 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a] translate-y-0.5'
          : 'bg-rose-100/90 hover:bg-rose-200 text-slate-800 border-2 border-slate-900/40 shadow-[0_4px_0_0_rgba(15,23,42,0.2)] hover:-translate-y-0.5';
    }
  };

  return (
    <header className="mb-8">
      {/* Top Header Row: Unit Selector, Profile Badge Ribbon, PWA Install & Teacher Marina Badge */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-3 mb-4">
        {/* Left: Unit Selector & Kahoot Arena Launcher */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-full border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a]">
            <span className="text-[11px] font-black text-slate-700 uppercase tracking-wider pl-1">
              Lesson:
            </span>
            <select
              id="unit-selector"
              value={activeUnitId}
              onChange={(e) => onSelectUnit(e.target.value)}
              className="bg-sky-50 hover:bg-sky-100 text-slate-900 font-extrabold text-xs sm:text-sm border-2 border-slate-900 rounded-full px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"
            >
              {(Object.values(units) as CurriculumUnit[]).map((u) => (
                <option key={u.id} value={u.id} className="font-semibold text-slate-900">
                  {u.title}
                </option>
              ))}
            </select>
          </div>

          {/* Quick Launcher: Kahoot Arena */}
          <button
            type="button"
            onClick={() => onSelectUnit('unitKahoot')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 font-black text-xs transition-all cursor-pointer shadow-[0_3px_0_0_#0f172a] active:translate-y-0.5 ${
              isUnitKahoot
                ? 'bg-amber-300 border-slate-900 text-slate-950 scale-105'
                : 'bg-linear-to-r from-purple-700 via-indigo-700 to-purple-800 hover:from-purple-600 hover:to-indigo-600 border-slate-900 text-white'
            }`}
          >
            <span className="text-sm">🎮</span>
            <span>Kahoot Quiz</span>
            <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase">
              All Topics
            </span>
          </button>
        </div>

        {/* Center / Right Header Items: Student Profile & Badge Ribbon, Teacher Portal, PWA Install & Teacher Marina Badge */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center lg:justify-end">
          {activeProfile && unitBadges && overallMastery && (
            <NavbarBadgeRibbon
              activeProfile={activeProfile}
              unitBadges={unitBadges}
              overallMastery={overallMastery}
              onOpenProfileModal={() => setIsProfileModalOpen(true)}
              onOpenMasteryModal={() => setIsMasteryModalOpen(true)}
            />
          )}

          {/* AI Translate Bar Toggle Button */}
          {onToggleTranslateBar && (
            <button
              type="button"
              id="ai-translate-bar-toggle-btn"
              onClick={onToggleTranslateBar}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all ${
                isTranslateBarOpen
                  ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300'
                  : 'bg-white hover:bg-amber-50 text-slate-900'
              }`}
              title="Toggle AI Translation & Nuance Bar (Ctrl+T)"
            >
              <Languages className="w-3.5 h-3.5 text-indigo-700" />
              <span>AI Translate</span>
              <span className="hidden sm:inline text-[9px] bg-slate-900/10 px-1 rounded font-mono font-bold">
                Ctrl+T
              </span>
            </button>
          )}

          {/* Teacher & Admin Portal Access Button */}
          <button
            type="button"
            id="teacher-portal-btn"
            onClick={() => setIsTeacherModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-linear-to-r from-slate-900 via-indigo-950 to-blue-950 hover:from-indigo-900 hover:to-blue-900 text-white font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
            title="Teacher & Admin Mode • Access all student profiles, scores, and knowledge tracking"
          >
            <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
            <span>Teacher Portal</span>
            {profiles && profiles.length > 0 && (
              <span className="text-[10px] bg-white/20 text-amber-300 px-1.5 py-0.2 rounded-full font-mono font-bold">
                {profiles.length}
              </span>
            )}
          </button>

          <PWAInstallButton />
          <TeacherMarinaBadge
            onClick={() => setIsTeacherModalOpen(true)}
            studentCount={profiles?.length}
          />
        </div>
      </div>

      {/* Main Banner Card: 24px radius, soft cartoonish box-shadows, clean borders */}
      <div className="relative bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_rgba(15,23,42,0.06),0_15px_30px_-5px_rgba(15,23,42,0.04)] mb-6 overflow-hidden">
        {/* Playful background decorative geometry */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/50 rounded-full -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 right-28 w-16 h-16 bg-sky-100/60 rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-left">
            {/* Header tag: styled as a playful speech bubble with a small arrow pointing toward the title */}
            <div className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-indigo-600 text-white text-xs font-black shadow-[0_3px_0_0_#312e81] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Interactive English Curriculum • {currentUnit?.level || 'Intermediate (B1+) • Gymnasium'}</span>
              {/* Playful Speech Bubble Arrow pointing toward the title below */}
              <div
                className="absolute -bottom-1.5 left-5 w-3 h-3 bg-indigo-600 rotate-45 border-r border-b border-indigo-900/40"
                aria-hidden="true"
              />
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 font-display">
              {currentUnit?.title || 'Interactive English Lesson'}
            </h1>
            <p className="text-sm sm:text-base font-medium text-slate-600 mt-1 max-w-2xl leading-relaxed">
              {currentUnit?.subtitle}
            </p>
          </div>

          {/* Quick status pill */}
          <div className="hidden lg:flex flex-col items-end shrink-0 bg-sky-50/80 border-2 border-slate-900/10 p-3 rounded-2xl">
            <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
              Target Level
            </span>
            <span className="text-sm font-black text-blue-700 font-display">
              {currentUnit?.level || 'Intermediate (B1+) • Gymnasium'}
            </span>
          </div>
        </div>
      </div>

      {/* Activity Tab Navigation: Physical Notebook Tabs */}
      <nav
        className="flex flex-wrap gap-2.5 sm:gap-3 justify-center items-center"
        aria-label="Curriculum Activity Tabs"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const themeStyle = getTabStyles(tab.theme, isActive);

          return (
            <button
              key={tab.id}
              id={`nav-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              style={{ borderBottom: isActive ? '4px solid rgba(0,0,0,0.3)' : '3px solid rgba(0,0,0,0.2)' }}
              className={`relative px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl text-xs sm:text-sm font-extrabold cursor-pointer transition-all duration-150 flex items-center gap-2 select-none active:translate-y-1 ${themeStyle}`}
            >
              {/* Distinct Badge / Number Indicator */}
              {tab.tabNumber === 1 ? (
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-white/20 text-white' : 'bg-blue-600 text-white'
                  }`}
                >
                  <BookOpen className="w-3 h-3" />
                </div>
              ) : (
                <span
                  className={`w-5 h-5 rounded-full border border-slate-900 flex items-center justify-center font-black text-[11px] shrink-0 ${
                    tab.tabNumber === 2
                      ? 'bg-slate-900 text-amber-300'
                      : tab.tabNumber === 3
                      ? 'bg-slate-900 text-teal-300'
                      : tab.tabNumber === 4 && isUnit3
                      ? 'bg-slate-900 text-purple-300'
                      : 'bg-slate-900 text-rose-300'
                  }`}
                >
                  {tab.tabNumber}
                </span>
              )}

              {/* Tab Title */}
              <span className="tracking-tight">{tab.label}</span>

              {/* Optional Progress Badge */}
              {tab.badge && (
                <span
                  className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-black uppercase tracking-wider border border-slate-900/20 shadow-2xs ${
                    isActive
                      ? 'bg-white/30 text-slate-950'
                      : 'bg-white text-slate-800'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Mastery Badges Showcase Modal */}
      {activeProfile && unitBadges && overallMastery && (
        <MasteryShowcaseModal
          isOpen={isMasteryModalOpen}
          onClose={() => setIsMasteryModalOpen(false)}
          studentProfile={activeProfile.profile}
          unitBadges={unitBadges}
          overallMastery={overallMastery}
          onSelectUnit={onSelectUnit}
        />
      )}

      {/* User Profiles Modal */}
      {(activeProfile || (profiles && profiles.length > 0)) && (
        <UserProfileModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          profiles={profiles && profiles.length > 0 ? profiles : (activeProfile ? [activeProfile] : [])}
          activeProfile={activeProfile || profiles[0]}
          onSwitchProfile={onSwitchProfile || (() => {})}
          onCreateProfile={onCreateProfile || (() => {})}
          onUpdateName={onUpdateProfileName || (() => {})}
          onDeleteProfile={onDeleteProfile || (() => {})}
          onResetProfile={onResetProfile || (() => {})}
          onOpenMasteryShowcase={() => setIsMasteryModalOpen(true)}
          onOpenTeacherDashboard={() => setIsTeacherModalOpen(true)}
        />
      )}

      {/* Teacher & Admin Portal Modal */}
      <ErrorBoundary fallbackTitle="Teacher Portal Recovery" onReset={() => setIsTeacherModalOpen(false)}>
        <TeacherAdminDashboardModal
          isOpen={isTeacherModalOpen}
          onClose={() => setIsTeacherModalOpen(false)}
          profiles={profiles && profiles.length > 0 ? profiles : (activeProfile ? [activeProfile] : [])}
          activeProfile={activeProfile || profiles?.[0] || {
            id: 'temp-admin',
            name: 'Teacher Marina',
            scores: {} as any,
            profile: {
              name: 'Teacher Marina',
              dominantTrait: 'cheerful',
              justification: 'Classroom Instructor',
              avatar: {
                skinTone: '#ffd1b3',
                hairStyle: 'straight',
                hairColor: '#1c1917',
                trait: 'cheerful',
                clothingColor: '#0284c7',
                hasGlasses: false,
              },
            },
            createdAt: Date.now(),
            lastActiveAt: Date.now(),
            unitScores: {},
            exerciseStates: {} as any,
          }}
          onSwitchProfile={onSwitchProfile || (() => {})}
          onCreateProfile={onCreateProfile || (() => {})}
          onDeleteProfile={onDeleteProfile || (() => {})}
          onResetProfile={onResetProfile || (() => {})}
          onRefreshProfiles={onRefreshProfiles || (() => {})}
        />
      </ErrorBoundary>
    </header>
  );
};
