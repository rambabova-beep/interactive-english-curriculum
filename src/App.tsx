import React, { useState, useEffect } from 'react';
import { Languages, Sparkles } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { AITranslateBar } from './components/AITranslateBar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { FlashcardsTab } from './components/FlashcardsTab';
import { CategorizationTab } from './components/CategorizationTab';
import { ReadingGapFillTab } from './components/ReadingGapFillTab';
import { ProfileAvatarTab } from './components/ProfileAvatarTab';
import { RuleSignalSorterTab } from './components/RuleSignalSorterTab';
import { SentenceUnscramblerTab } from './components/SentenceUnscramblerTab';
import { HabitReflectionTab } from './components/HabitReflectionTab';
import { RelationshipSorterTab } from './components/RelationshipSorterTab';
import { CollocationClozeTab } from './components/CollocationClozeTab';
import { FriendshipReflectionTab } from './components/FriendshipReflectionTab';
import { ListeningComprehensionTab } from './components/ListeningComprehensionTab';
import { Lesson4FillInBlanksTab } from './components/Lesson4FillInBlanksTab';
import { Lesson4QuizTab } from './components/Lesson4QuizTab';
import { Lesson4SummaryTab } from './components/Lesson4SummaryTab';
import { Lesson5TimeIndicatorsTab } from './components/Lesson5TimeIndicatorsTab';
import { Lesson5TenseChoiceTab } from './components/Lesson5TenseChoiceTab';
import { Lesson5QuickFireTab } from './components/Lesson5QuickFireTab';
import { Lesson5SummaryTab } from './components/Lesson5SummaryTab';
import { Lesson6CitySkiesTab } from './components/Lesson6CitySkiesTab';
import { Lesson6DialogueTab } from './components/Lesson6DialogueTab';
import { Lesson6SpeakingTab } from './components/Lesson6SpeakingTab';
import { Lesson6SummaryTab } from './components/Lesson6SummaryTab';
import { Lesson7CompoundSortTab } from './components/Lesson7CompoundSortTab';
import { Lesson7NuancesTab } from './components/Lesson7NuancesTab';
import { Lesson7PortraitTab } from './components/Lesson7PortraitTab';
import { Lesson7SummaryTab } from './components/Lesson7SummaryTab';
import { Lesson9RegisterSortTab } from './components/Lesson9RegisterSortTab';
import { Lesson9NuancesTab } from './components/Lesson9NuancesTab';
import { Lesson9InvitationWorkshopTab } from './components/Lesson9InvitationWorkshopTab';
import { Lesson9SummaryTab } from './components/Lesson9SummaryTab';
import { Lesson11AdjectiveSortTab } from './components/Lesson11AdjectiveSortTab';
import { Lesson11NuancesTab } from './components/Lesson11NuancesTab';
import { Lesson11ExperienceWorkshopTab } from './components/Lesson11ExperienceWorkshopTab';
import { Lesson11SummaryTab } from './components/Lesson11SummaryTab';
import { Lesson13SymbolsTab } from './components/Lesson13SymbolsTab';
import { Lesson13ReadingTab } from './components/Lesson13ReadingTab';
import { Lesson13VennStudioTab } from './components/Lesson13VennStudioTab';
import { Lesson13SummaryTab } from './components/Lesson13SummaryTab';
import { Lesson15SuffixMatrixTab } from './components/Lesson15SuffixMatrixTab';
import { Lesson15TreasureHuntTab } from './components/Lesson15TreasureHuntTab';
import { Lesson15CreativeStudioTab } from './components/Lesson15CreativeStudioTab';
import { Lesson15SummaryTab } from './components/Lesson15SummaryTab';
import { Lesson16PreferenceScaleTab } from './components/Lesson16PreferenceScaleTab';
import { Lesson16GerundPracticeTab } from './components/Lesson16GerundPracticeTab';
import { Lesson16InterviewStudioTab } from './components/Lesson16InterviewStudioTab';
import { Lesson16SummaryTab } from './components/Lesson16SummaryTab';
import { Lesson17SpeakingCardsTab } from './components/Lesson17SpeakingCardsTab';
import { Lesson17DebatePhrasesTab } from './components/Lesson17DebatePhrasesTab';
import { Lesson17SpeakingStudioTab } from './components/Lesson17SpeakingStudioTab';
import { Lesson17SummaryTab } from './components/Lesson17SummaryTab';
import { Lesson20ExercisesTab } from './components/Lesson20ExercisesTab';
import { Lesson20HealthyPlannerTab } from './components/Lesson20HealthyPlannerTab';
import { Lesson20SummaryTab } from './components/Lesson20SummaryTab';
import { Lesson26CategoriesTab } from './components/Lesson26CategoriesTab';
import { Lesson26DialoguesTab } from './components/Lesson26DialoguesTab';
import { Lesson26SpeakingTab } from './components/Lesson26SpeakingTab';
import { Lesson26SummaryTab } from './components/Lesson26SummaryTab';
import { RevisionBreakQuizTab } from './components/RevisionBreakQuizTab';
import { RevisionFlashcardsTab } from './components/RevisionFlashcardsTab';
import { RevisionStudyGuideTab } from './components/RevisionStudyGuideTab';
import { RevisionExercisesTab } from './components/RevisionExercisesTab';
import { RevisionSummaryTab } from './components/RevisionSummaryTab';
import { HalloweenEscapePrologueTab } from './components/halloween/HalloweenEscapePrologueTab';
import { HalloweenEscapeRoomTab } from './components/halloween/HalloweenEscapeRoomTab';
import { HalloweenEscapeSummaryTab } from './components/halloween/HalloweenEscapeSummaryTab';
import { KahootArenaTab } from './components/kahoot/KahootArenaTab';
import { KahootStudyGuideTab } from './components/kahoot/KahootStudyGuideTab';
import { CURRICULUM_UNITS } from './data/curriculumData';
import { StudentProfile, ActivityScores, CurriculumUnit, UserProfileAccount, UnitScoreRecord, PreferenceTier, DebateStance, HalloweenEscapeState, Lesson26SemanticCategory } from './types';
import {
  loadAllProfiles,
  getActiveProfile,
  saveUserProfile,
  createNewUserProfile,
  updateProfileName,
  deleteUserProfile,
  resetProfileScores,
  setActiveProfileId,
} from './utils/userProfilesStorage';
import { calculateUnitBadges, calculateOverallMastery } from './utils/progressBadges';
import { calculateLesson9InvitationScore } from './utils/lesson9Scores';

export default function App() {
  const [profiles, setProfiles] = useState<UserProfileAccount[]>(() => loadAllProfiles());
  const [activeProfile, setActiveProfile] = useState<UserProfileAccount>(() => getActiveProfile());

  const [activeUnitId, setActiveUnitId] = useState<string>(() => {
    if (activeProfile?.activeUnitId && CURRICULUM_UNITS[activeProfile.activeUnitId]) {
      return activeProfile.activeUnitId;
    }
    try {
      const saved = localStorage.getItem('gateway_b1_active_unit');
      if (saved && CURRICULUM_UNITS[saved]) return saved;
    } catch {}
    return 'unit6';
  });
  const [activeTab, setActiveTab] = useState<string>(() => {
    try {
      const savedUnit = localStorage.getItem('gateway_b1_active_unit');
      if (savedUnit === 'unitKahoot') return 'tab-kahoot-arena';
      if (savedUnit === 'unitRevision') return 'tab-revision-flashcards';
      if (savedUnit === 'unitHalloween') return 'tab-escape-story';
    } catch {}
    return 'tab-flashcards';
  });
  const [isTranslateBarOpen, setIsTranslateBarOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_translate_open') === 'true';
    } catch {
      return false;
    }
  });

  const toggleTranslateBar = () => {
    setIsTranslateBarOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('gateway_b1_translate_open', String(next));
      } catch {}
      return next;
    });
  };

  const currentUnit = CURRICULUM_UNITS[activeUnitId] || CURRICULUM_UNITS.unit5;

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_active_unit', activeUnitId);
    } catch {}
    if (activeUnitId === 'unitKahoot') {
      if (
        activeTab !== 'tab-kahoot-arena' &&
        activeTab !== 'tab-kahoot-flashcards' &&
        activeTab !== 'tab-kahoot-study'
      ) {
        setActiveTab('tab-kahoot-arena');
      }
    } else if (activeUnitId === 'unitHalloween') {
      if (
        activeTab !== 'tab-escape-story' &&
        activeTab !== 'tab-escape-flashcards' &&
        activeTab !== 'tab-escape-chambers' &&
        activeTab !== 'tab-escape-summary'
      ) {
        setActiveTab('tab-escape-story');
      }
    } else if (activeUnitId === 'unit26') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-categories' &&
        activeTab !== 'tab-dialogues' &&
        activeTab !== 'tab-speaking' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (activeUnitId === 'unit20') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-exercises' &&
        activeTab !== 'tab-healthy-week' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (activeUnitId === 'unitRevision') {
      if (
        activeTab !== 'tab-revision-flashcards' &&
        activeTab !== 'tab-study-guide' &&
        activeTab !== 'tab-revision-exercises' &&
        activeTab !== 'tab-revision-break' &&
        activeTab !== 'tab-revision-summary'
      ) {
        setActiveTab('tab-revision-flashcards');
      }
    } else if (activeUnitId === 'unit17') {
      if (
        activeTab !== 'tab-speaking-cards' &&
        activeTab !== 'tab-debate-phrases' &&
        activeTab !== 'tab-speaking-studio' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-speaking-cards');
      }
    }
  }, [activeUnitId, activeTab]);

  // Student profile state
  const [profile, setProfile] = useState<StudentProfile>(() => {
    if (activeProfile?.profile) return activeProfile.profile;
    try {
      const saved = localStorage.getItem('gateway_b1_profile');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      name: 'Alex',
      dominantTrait: 'cheerful',
      justification: 'I am hard-working and optimistic because I consistently strive to achieve positive outcomes.',
      avatar: {
        skinTone: '#e0ac69',
        hairStyle: 'curly',
        hairColor: '#1c1917',
        trait: 'cheerful',
        clothingColor: '#4f46e5',
        hasGlasses: false,
      },
      unit2Reflection: {
        habits: ['', '', ''],
        rightNow: ['', '', ''],
      },
      unit3Reflection: {
        completion1: '',
        completion2: '',
        extensionText: '',
      },
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_profile', JSON.stringify(profile));
    } catch {}
  }, [profile]);

  const getReadingGapsCount = (unit: CurriculumUnit) => {
    if (!unit?.reading?.paragraphs) return 0;
    return unit.reading.paragraphs.flatMap((p) => [
      p.gapKey,
      ...(p.secondGapKey ? [p.secondGapKey] : []),
    ]).length;
  };

  const getInitialSortingTotal = (unit: CurriculumUnit) => {
    if (!unit) return 0;
    if (unit.id === 'unit3' && unit.relationshipSorter?.items) {
      return unit.relationshipSorter.items.length;
    }
    if (unit.id === 'unit2' && unit.ruleSorting?.items) {
      return unit.ruleSorting.items.length;
    }
    return unit.sorting?.words?.length || 0;
  };

  const getInitialReadingTotal = (unit: CurriculumUnit) => {
    if (!unit) return 0;
    if (unit.id === 'unit3' && unit.collocationSentences) {
      return 7; // 7 target collocation gaps
    }
    if (unit.id === 'unit2' && unit.sentenceUnscrambler?.sentences) {
      return unit.sentenceUnscrambler.sentences.length;
    }
    return getReadingGapsCount(unit);
  };

  const getInitialListeningTotal = (unit: CurriculumUnit) => {
    return unit?.listening?.questions?.length || 0;
  };

  const getInitialClozeTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit4' && unit.lesson4Cloze) {
      let count = 0;
      unit.lesson4Cloze.paragraphs.forEach((p) => {
        p.segments.forEach((s) => {
          if (s.type === 'gap') count++;
        });
      });
      return count || 16;
    }
    return 0;
  };

  const getInitialQuizTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit4' && unit.lesson4Quiz) {
      return unit.lesson4Quiz.length;
    }
    return 0;
  };

  const getInitialTimeTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit5' && unit.lesson5TimeIndicators) {
      return (
        unit.lesson5TimeIndicators.forSinceItems.length +
        unit.lesson5TimeIndicators.gapItems.length
      );
    }
    return 20;
  };

  const getInitialTenseTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit5' && unit.lesson5TenseChoices) {
      return unit.lesson5TenseChoices.length;
    }
    return 10;
  };

  const getInitialQuickFireTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit5' && unit.lesson5QuickFire) {
      return unit.lesson5QuickFire.length;
    }
    return 6;
  };

  const getInitialCitySkiesTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit6' && unit.lesson6CitySkies) {
      return unit.lesson6CitySkies.gaps.length;
    }
    return 8;
  };

  const getInitialDialogueTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit6' && unit.lesson6Dialogue) {
      return 9;
    }
    return 9;
  };

  const getInitialSpeakingTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit6' && unit.lesson6Speaking) {
      return unit.lesson6Speaking.prompts.length;
    }
    return 7;
  };

  const getInitialCompoundSortTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit7' && unit.lesson7CompoundSort) {
      return 10;
    }
    return 10;
  };

  const getInitialNuancesTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit7' && unit.lesson7Nuances) {
      return 10;
    }
    return 10;
  };

  const getInitialPortraitTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit7' && unit.lesson7Portrait) {
      return 10;
    }
    return 10;
  };

  const getInitialLesson9RegisterSortTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit9' && unit.lesson9RegisterSort) {
      return unit.lesson9RegisterSort.expressions.length + unit.lesson9RegisterSort.events.length;
    }
    return 24;
  };

  const getInitialLesson9NuancesTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit9' && unit.lesson9Nuances) {
      return unit.lesson9Nuances.dilemmas.length + unit.lesson9Nuances.dialogues.reduce((acc, d) => acc + d.dialogueLines.length, 0);
    }
    return 14;
  };

  const getInitialLesson9InvitationTotal = (unit: CurriculumUnit) => {
    if (unit.id === 'unit9' && unit.lesson9Invitation) {
      return 12;
    }
    return 12;
  };

  const getInitialLesson11AdjectiveSortTotal = (_unit: CurriculumUnit) => 24;
  const getInitialLesson11NuancesTotal = (_unit: CurriculumUnit) => 14;
  const getInitialLesson11WorkshopTotal = (_unit: CurriculumUnit) => 12;

  const getInitialLesson13SymbolsTotal = (_unit: CurriculumUnit) => 20;
  const getInitialLesson13ReadingTotal = (_unit: CurriculumUnit) => 15;
  const getInitialLesson13VennStudioTotal = (_unit: CurriculumUnit) => 15;

  const getInitialLesson15SuffixTotal = (_unit: CurriculumUnit) => 20;
  const getInitialLesson15TreasureTotal = (_unit: CurriculumUnit) => 15;
  const getInitialLesson15CreativeTotal = (_unit: CurriculumUnit) => 15;

  const getInitialLesson16PreferenceTotal = (_unit: CurriculumUnit) => 20;
  const getInitialLesson16GerundTotal = (_unit: CurriculumUnit) => 15;
  const getInitialLesson16InterviewTotal = (_unit: CurriculumUnit) => 15;

  const getInitialLesson17CardsTotal = (_unit: CurriculumUnit) => 20;
  const getInitialLesson17PhrasesTotal = (_unit: CurriculumUnit) => 15;
  const getInitialLesson17StudioTotal = (_unit: CurriculumUnit) => 15;

  const getInitialLesson20CollocationsTotal = (_unit: CurriculumUnit) => 20;
  const getInitialLesson20HabitDilemmasTotal = (_unit: CurriculumUnit) => 15;
  const getInitialLesson20PlannerTotal = (_unit: CurriculumUnit) => 15;
  const getInitialLesson26CategoriesTotal = (_unit: CurriculumUnit) => 18;
  const getInitialLesson26DialoguesTotal = (_unit: CurriculumUnit) => 18;
  const getInitialLesson26SpeakingTotal = (_unit: CurriculumUnit) => 10;
  const getInitialLesson26QuizTotal = (_unit: CurriculumUnit) => 10;
  const getInitialHalloweenTotal = (_unit: CurriculumUnit) => 50;
  const getInitialKahootTotal = (_unit: CurriculumUnit) => 40000;

  // Persistent Unit 4 Exercise Answers
  const [lesson4ClozeAnswers, setLesson4ClozeAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit4_cloze_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson4ClozeChecked, setLesson4ClozeChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit4_cloze_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson4QuizAnswers, setLesson4QuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit4_quiz_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit4_cloze_answers', JSON.stringify(lesson4ClozeAnswers));
    } catch {}
  }, [lesson4ClozeAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit4_cloze_checked', JSON.stringify(lesson4ClozeChecked));
    } catch {}
  }, [lesson4ClozeChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit4_quiz_answers', JSON.stringify(lesson4QuizAnswers));
    } catch {}
  }, [lesson4QuizAnswers]);

  // Persistent Unit 5 Exercise Answers
  const [lesson5TimeAnswers, setLesson5TimeAnswers] = useState<{
    forSince: Record<string, 'for' | 'since'>;
    gapAnswers: Record<string, string>;
  }>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit5_time_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return { forSince: {}, gapAnswers: {} };
  });

  const [lesson5TimeChecked, setLesson5TimeChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit5_time_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson5TenseAnswers, setLesson5TenseAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit5_tense_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson5TenseChecked, setLesson5TenseChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit5_tense_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson5QuickFireAnswers, setLesson5QuickFireAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit5_quickfire_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson5QuickFireChecked, setLesson5QuickFireChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit5_quickfire_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit5_time_answers', JSON.stringify(lesson5TimeAnswers));
    } catch {}
  }, [lesson5TimeAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit5_time_checked', JSON.stringify(lesson5TimeChecked));
    } catch {}
  }, [lesson5TimeChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit5_tense_answers', JSON.stringify(lesson5TenseAnswers));
    } catch {}
  }, [lesson5TenseAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit5_tense_checked', JSON.stringify(lesson5TenseChecked));
    } catch {}
  }, [lesson5TenseChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit5_quickfire_answers', JSON.stringify(lesson5QuickFireAnswers));
    } catch {}
  }, [lesson5QuickFireAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit5_quickfire_checked', JSON.stringify(lesson5QuickFireChecked));
    } catch {}
  }, [lesson5QuickFireChecked]);

  // Persistent Unit 6 Exercise Answers
  const [lesson6CitySkiesAnswers, setLesson6CitySkiesAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit6_cityskies_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson6CitySkiesChecked, setLesson6CitySkiesChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit6_cityskies_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson6DialogueAnswers, setLesson6DialogueAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit6_dialogue_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson6DialogueChecked, setLesson6DialogueChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit6_dialogue_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson6SpeakingResponses, setLesson6SpeakingResponses] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit6_speaking_responses');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson6SpeakingFavorite, setLesson6SpeakingFavorite] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit6_speaking_favorite');
      if (saved) return saved;
    } catch {}
    return 'sp-1';
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit6_cityskies_answers', JSON.stringify(lesson6CitySkiesAnswers));
    } catch {}
  }, [lesson6CitySkiesAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit6_cityskies_checked', JSON.stringify(lesson6CitySkiesChecked));
    } catch {}
  }, [lesson6CitySkiesChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit6_dialogue_answers', JSON.stringify(lesson6DialogueAnswers));
    } catch {}
  }, [lesson6DialogueAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit6_dialogue_checked', JSON.stringify(lesson6DialogueChecked));
    } catch {}
  }, [lesson6DialogueChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit6_speaking_responses', JSON.stringify(lesson6SpeakingResponses));
    } catch {}
  }, [lesson6SpeakingResponses]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit6_speaking_favorite', lesson6SpeakingFavorite);
    } catch {}
  }, [lesson6SpeakingFavorite]);

  // Persistent Unit 9 Exercise Answers
  const [lesson9RegisterSortAnswers, setLesson9RegisterSortAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit9_regsort_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson9RegisterSortChecked, setLesson9RegisterSortChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit9_regsort_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson9EventAnswers, setLesson9EventAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit9_event_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson9EventChecked, setLesson9EventChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit9_event_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson9NuanceAnswers, setLesson9NuanceAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit9_nuance_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson9NuanceChecked, setLesson9NuanceChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit9_nuance_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson9DialogueAnswers, setLesson9DialogueAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit9_dialogue_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson9DialogueChecked, setLesson9DialogueChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit9_dialogue_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit9_regsort_answers', JSON.stringify(lesson9RegisterSortAnswers));
    } catch {}
  }, [lesson9RegisterSortAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit9_regsort_checked', JSON.stringify(lesson9RegisterSortChecked));
    } catch {}
  }, [lesson9RegisterSortChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit9_event_answers', JSON.stringify(lesson9EventAnswers));
    } catch {}
  }, [lesson9EventAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit9_event_checked', JSON.stringify(lesson9EventChecked));
    } catch {}
  }, [lesson9EventChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit9_nuance_answers', JSON.stringify(lesson9NuanceAnswers));
    } catch {}
  }, [lesson9NuanceAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit9_nuance_checked', JSON.stringify(lesson9NuanceChecked));
    } catch {}
  }, [lesson9NuanceChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit9_dialogue_answers', JSON.stringify(lesson9DialogueAnswers));
    } catch {}
  }, [lesson9DialogueAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit9_dialogue_checked', JSON.stringify(lesson9DialogueChecked));
    } catch {}
  }, [lesson9DialogueChecked]);

  // Persistent Unit 11 Exercise Answers
  const [lesson11AdjectiveAnswers, setLesson11AdjectiveAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_adj_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11AdjectiveAnswers || {};
  });

  const [lesson11AdjectiveChecked, setLesson11AdjectiveChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_adj_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11AdjectiveChecked || false;
  });

  const [lesson11IntensifierAnswers, setLesson11IntensifierAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_int_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11IntensifierAnswers || {};
  });

  const [lesson11IntensifierChecked, setLesson11IntensifierChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_int_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11IntensifierChecked || false;
  });

  const [lesson11NuanceAnswers, setLesson11NuanceAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_nuance_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11NuanceAnswers || {};
  });

  const [lesson11NuanceChecked, setLesson11NuanceChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_nuance_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11NuanceChecked || false;
  });

  const [lesson11DialogueAnswers, setLesson11DialogueAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_dialogue_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11DialogueAnswers || {};
  });

  const [lesson11DialogueChecked, setLesson11DialogueChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_dialogue_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11DialogueChecked || false;
  });

  const [lesson11TransformIntensifiers, setLesson11TransformIntensifiers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_trans_ints');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11TransformIntensifiers || {};
  });

  const [lesson11TransformAdjectives, setLesson11TransformAdjectives] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_trans_adjs');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11TransformAdjectives || {};
  });

  const [lesson11TransformChecked, setLesson11TransformChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_trans_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11TransformChecked || false;
  });

  const [lesson11ComparativeAnswers, setLesson11ComparativeAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_comp_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11ComparativeAnswers || {};
  });

  const [lesson11ComparativeChecked, setLesson11ComparativeChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_comp_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson11ComparativeChecked || false;
  });

  const [lesson11ReflectionText, setLesson11ReflectionText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_reflection_text');
      if (saved) return saved;
    } catch {}
    return activeProfile?.exerciseStates?.lesson11ReflectionText || '';
  });

  const [lesson11ReflectionPrompt, setLesson11ReflectionPrompt] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit11_reflection_prompt');
      if (saved) return saved;
    } catch {}
    return activeProfile?.exerciseStates?.lesson11ReflectionSelectedPrompt || 'prompt-1';
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_adj_answers', JSON.stringify(lesson11AdjectiveAnswers));
    } catch {}
  }, [lesson11AdjectiveAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_adj_checked', JSON.stringify(lesson11AdjectiveChecked));
    } catch {}
  }, [lesson11AdjectiveChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_int_answers', JSON.stringify(lesson11IntensifierAnswers));
    } catch {}
  }, [lesson11IntensifierAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_int_checked', JSON.stringify(lesson11IntensifierChecked));
    } catch {}
  }, [lesson11IntensifierChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_nuance_answers', JSON.stringify(lesson11NuanceAnswers));
    } catch {}
  }, [lesson11NuanceAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_nuance_checked', JSON.stringify(lesson11NuanceChecked));
    } catch {}
  }, [lesson11NuanceChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_dialogue_answers', JSON.stringify(lesson11DialogueAnswers));
    } catch {}
  }, [lesson11DialogueAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_dialogue_checked', JSON.stringify(lesson11DialogueChecked));
    } catch {}
  }, [lesson11DialogueChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_trans_ints', JSON.stringify(lesson11TransformIntensifiers));
    } catch {}
  }, [lesson11TransformIntensifiers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_trans_adjs', JSON.stringify(lesson11TransformAdjectives));
    } catch {}
  }, [lesson11TransformAdjectives]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_trans_checked', JSON.stringify(lesson11TransformChecked));
    } catch {}
  }, [lesson11TransformChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_comp_answers', JSON.stringify(lesson11ComparativeAnswers));
    } catch {}
  }, [lesson11ComparativeAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_comp_checked', JSON.stringify(lesson11ComparativeChecked));
    } catch {}
  }, [lesson11ComparativeChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_reflection_text', lesson11ReflectionText);
    } catch {}
  }, [lesson11ReflectionText]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit11_reflection_prompt', lesson11ReflectionPrompt);
    } catch {}
  }, [lesson11ReflectionPrompt]);

  // Persistent Unit 13 Exercise Answers
  const [lesson13WalesAnswers, setLesson13WalesAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_wales_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13SymbolsAnswers || {};
  });

  const [lesson13WalesChecked, setLesson13WalesChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_wales_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13SymbolsChecked || false;
  });

  const [lesson13GovAnswers, setLesson13GovAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_gov_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13GovAnswers || {};
  });

  const [lesson13GovChecked, setLesson13GovChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_gov_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13GovChecked || false;
  });

  const [lesson13ClozeAnswers, setLesson13ClozeAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_cloze_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13ClozeAnswers || {};
  });

  const [lesson13ClozeChecked, setLesson13ClozeChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_cloze_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13ClozeChecked || false;
  });

  const [lesson13ReadingAnswers, setLesson13ReadingAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_reading_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13ReadingAnswers || {};
  });

  const [lesson13ReadingChecked, setLesson13ReadingChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_reading_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13ReadingChecked || false;
  });

  const [lesson13VocabAnswers, setLesson13VocabAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_vocab_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13VocabAnswers || {};
  });

  const [lesson13VocabChecked, setLesson13VocabChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_vocab_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13VocabChecked || false;
  });

  const [lesson13VennPlacements, setLesson13VennPlacements] = useState<Record<string, 'mk_only' | 'shared' | 'uk_only'>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_venn_placements');
      if (saved) return JSON.parse(saved);
    } catch {}
    return (activeProfile?.exerciseStates?.lesson13VennPlacements as Record<string, 'mk_only' | 'shared' | 'uk_only'>) || {};
  });

  const [lesson13VennChecked, setLesson13VennChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_venn_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13VennChecked || false;
  });

  const [lesson13PhraseAnswers, setLesson13PhraseAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_phrase_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13PhraseAnswers || {};
  });

  const [lesson13PhraseChecked, setLesson13PhraseChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_phrase_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.lesson13PhraseChecked || false;
  });

  const [lesson13ReflectionText, setLesson13ReflectionText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_reflection_text');
      if (saved) return saved;
    } catch {}
    return activeProfile?.exerciseStates?.lesson13ReflectionText || '';
  });

  const [lesson13ReflectionCustom, setLesson13ReflectionCustom] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_reflection_custom');
      if (saved) return saved;
    } catch {}
    return activeProfile?.exerciseStates?.lesson13ReflectionCustom || '';
  });

  const [lesson13ReflectionPrompt, setLesson13ReflectionPrompt] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit13_reflection_prompt');
      if (saved) return saved;
    } catch {}
    return activeProfile?.exerciseStates?.lesson13ReflectionSelectedPrompt || 'prompt-1';
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_wales_answers', JSON.stringify(lesson13WalesAnswers));
    } catch {}
  }, [lesson13WalesAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_wales_checked', JSON.stringify(lesson13WalesChecked));
    } catch {}
  }, [lesson13WalesChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_gov_answers', JSON.stringify(lesson13GovAnswers));
    } catch {}
  }, [lesson13GovAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_gov_checked', JSON.stringify(lesson13GovChecked));
    } catch {}
  }, [lesson13GovChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_cloze_answers', JSON.stringify(lesson13ClozeAnswers));
    } catch {}
  }, [lesson13ClozeAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_cloze_checked', JSON.stringify(lesson13ClozeChecked));
    } catch {}
  }, [lesson13ClozeChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_reading_answers', JSON.stringify(lesson13ReadingAnswers));
    } catch {}
  }, [lesson13ReadingAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_reading_checked', JSON.stringify(lesson13ReadingChecked));
    } catch {}
  }, [lesson13ReadingChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_vocab_answers', JSON.stringify(lesson13VocabAnswers));
    } catch {}
  }, [lesson13VocabAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_vocab_checked', JSON.stringify(lesson13VocabChecked));
    } catch {}
  }, [lesson13VocabChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_venn_placements', JSON.stringify(lesson13VennPlacements));
    } catch {}
  }, [lesson13VennPlacements]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_venn_checked', JSON.stringify(lesson13VennChecked));
    } catch {}
  }, [lesson13VennChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_phrase_answers', JSON.stringify(lesson13PhraseAnswers));
    } catch {}
  }, [lesson13PhraseAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_phrase_checked', JSON.stringify(lesson13PhraseChecked));
    } catch {}
  }, [lesson13PhraseChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_reflection_text', lesson13ReflectionText);
    } catch {}
  }, [lesson13ReflectionText]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_reflection_custom', lesson13ReflectionCustom);
    } catch {}
  }, [lesson13ReflectionCustom]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit13_reflection_prompt', lesson13ReflectionPrompt);
    } catch {}
  }, [lesson13ReflectionPrompt]);

  // Persistent Unit 15 Exercise Answers
  const [lesson15WarmupAnswers, setLesson15WarmupAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_warmup_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson15WarmupChecked, setLesson15WarmupChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_warmup_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson15MatrixAnswers, setLesson15MatrixAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_matrix_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson15MatrixChecked, setLesson15MatrixChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_matrix_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson15NuanceAnswers, setLesson15NuanceAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_nuance_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson15NuanceChecked, setLesson15NuanceChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_nuance_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson15TreasureAnswers, setLesson15TreasureAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_treasure_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson15TreasureChecked, setLesson15TreasureChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_treasure_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson15QuizAnswers, setLesson15QuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_quiz_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson15QuizChecked, setLesson15QuizChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_quiz_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson15MultiAnswers, setLesson15MultiAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_multi_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson15MultiChecked, setLesson15MultiChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_multi_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson15HobbiesText, setLesson15HobbiesText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_hobbies_text');
      if (saved) return saved;
    } catch {}
    return '';
  });
  const [lesson15HobbyChosen, setLesson15HobbyChosen] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_hobby_chosen');
      if (saved) return saved;
    } catch {}
    return 'hobby-gaming';
  });
  const [lesson15Checklist, setLesson15Checklist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit15_checklist');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_warmup_answers', JSON.stringify(lesson15WarmupAnswers));
    } catch {}
  }, [lesson15WarmupAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_warmup_checked', JSON.stringify(lesson15WarmupChecked));
    } catch {}
  }, [lesson15WarmupChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_matrix_answers', JSON.stringify(lesson15MatrixAnswers));
    } catch {}
  }, [lesson15MatrixAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_matrix_checked', JSON.stringify(lesson15MatrixChecked));
    } catch {}
  }, [lesson15MatrixChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_nuance_answers', JSON.stringify(lesson15NuanceAnswers));
    } catch {}
  }, [lesson15NuanceAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_nuance_checked', JSON.stringify(lesson15NuanceChecked));
    } catch {}
  }, [lesson15NuanceChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_treasure_answers', JSON.stringify(lesson15TreasureAnswers));
    } catch {}
  }, [lesson15TreasureAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_treasure_checked', JSON.stringify(lesson15TreasureChecked));
    } catch {}
  }, [lesson15TreasureChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_quiz_answers', JSON.stringify(lesson15QuizAnswers));
    } catch {}
  }, [lesson15QuizAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_quiz_checked', JSON.stringify(lesson15QuizChecked));
    } catch {}
  }, [lesson15QuizChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_multi_answers', JSON.stringify(lesson15MultiAnswers));
    } catch {}
  }, [lesson15MultiAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_multi_checked', JSON.stringify(lesson15MultiChecked));
    } catch {}
  }, [lesson15MultiChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_hobbies_text', lesson15HobbiesText);
    } catch {}
  }, [lesson15HobbiesText]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_hobby_chosen', lesson15HobbyChosen);
    } catch {}
  }, [lesson15HobbyChosen]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit15_checklist', JSON.stringify(lesson15Checklist));
    } catch {}
  }, [lesson15Checklist]);

  // Persistent Unit 16 Exercise Answers
  const [lesson16ScaleAnswers, setLesson16ScaleAnswers] = useState<Record<string, PreferenceTier>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_scale_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson16ScaleChecked, setLesson16ScaleChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_scale_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson16StructureAnswers, setLesson16StructureAnswers] = useState<Record<string, 'noun' | 'gerund'>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_structure_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson16StructureChecked, setLesson16StructureChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_structure_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson16NuanceAnswers, setLesson16NuanceAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_nuance_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson16NuanceChecked, setLesson16NuanceChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_nuance_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson16GerundAnswers, setLesson16GerundAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_gerund_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson16GerundChecked, setLesson16GerundChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_gerund_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson16QuizAnswers, setLesson16QuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_quiz_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson16QuizChecked, setLesson16QuizChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_quiz_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson16InterviewCategory, setLesson16InterviewCategory] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_interview_category');
      if (saved) return saved;
    } catch {}
    return 'sport';
  });
  const [lesson16EnjoyText, setLesson16EnjoyText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_enjoy_text');
      if (saved) return saved;
    } catch {}
    return '';
  });
  const [lesson16CantStandText, setLesson16CantStandText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_cant_stand_text');
      if (saved) return saved;
    } catch {}
    return '';
  });
  const [lesson16ComparativeText, setLesson16ComparativeText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_comparative_text');
      if (saved) return saved;
    } catch {}
    return '';
  });
  const [lesson16Checklist, setLesson16Checklist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit16_checklist');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_scale_answers', JSON.stringify(lesson16ScaleAnswers));
    } catch {}
  }, [lesson16ScaleAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_scale_checked', JSON.stringify(lesson16ScaleChecked));
    } catch {}
  }, [lesson16ScaleChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_structure_answers', JSON.stringify(lesson16StructureAnswers));
    } catch {}
  }, [lesson16StructureAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_structure_checked', JSON.stringify(lesson16StructureChecked));
    } catch {}
  }, [lesson16StructureChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_nuance_answers', JSON.stringify(lesson16NuanceAnswers));
    } catch {}
  }, [lesson16NuanceAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_nuance_checked', JSON.stringify(lesson16NuanceChecked));
    } catch {}
  }, [lesson16NuanceChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_gerund_answers', JSON.stringify(lesson16GerundAnswers));
    } catch {}
  }, [lesson16GerundAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_gerund_checked', JSON.stringify(lesson16GerundChecked));
    } catch {}
  }, [lesson16GerundChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_quiz_answers', JSON.stringify(lesson16QuizAnswers));
    } catch {}
  }, [lesson16QuizAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_quiz_checked', JSON.stringify(lesson16QuizChecked));
    } catch {}
  }, [lesson16QuizChecked]);

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_interview_category', lesson16InterviewCategory);
    } catch {}
  }, [lesson16InterviewCategory]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_enjoy_text', lesson16EnjoyText);
    } catch {}
  }, [lesson16EnjoyText]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_cant_stand_text', lesson16CantStandText);
    } catch {}
  }, [lesson16CantStandText]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_comparative_text', lesson16ComparativeText);
    } catch {}
  }, [lesson16ComparativeText]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit16_checklist', JSON.stringify(lesson16Checklist));
    } catch {}
  }, [lesson16Checklist]);

  // Persistent Unit 17 Exercise Answers
  const [lesson17StanceAnswers, setLesson17StanceAnswers] = useState<Record<string, DebateStance>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_stance_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson17CardNotes, setLesson17CardNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_card_notes');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson17CompletedCards, setLesson17CompletedCards] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_completed_cards');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [lesson17PhrasesQuizAnswers, setLesson17PhrasesQuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_quiz_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson17PhrasesQuizChecked, setLesson17PhrasesQuizChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_quiz_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson17MatchingAnswers, setLesson17MatchingAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_matching_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [lesson17MatchingChecked, setLesson17MatchingChecked] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_matching_checked');
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  const [lesson17ActiveCardId, setLesson17ActiveCardId] = useState<string>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit17_active_card') || 'card-1';
    } catch {}
    return 'card-1';
  });

  const [lesson17SpeakingTime, setLesson17SpeakingTime] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_speaking_time');
      if (saved) return Number(saved);
    } catch {}
    return 0;
  });

  const [lesson17ChecklistSelected, setLesson17ChecklistSelected] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit17_checklist');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  // Sync Unit 17 answers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_stance_answers', JSON.stringify(lesson17StanceAnswers));
    } catch {}
  }, [lesson17StanceAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_card_notes', JSON.stringify(lesson17CardNotes));
    } catch {}
  }, [lesson17CardNotes]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_completed_cards', JSON.stringify(lesson17CompletedCards));
    } catch {}
  }, [lesson17CompletedCards]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_quiz_answers', JSON.stringify(lesson17PhrasesQuizAnswers));
    } catch {}
  }, [lesson17PhrasesQuizAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_quiz_checked', JSON.stringify(lesson17PhrasesQuizChecked));
    } catch {}
  }, [lesson17PhrasesQuizChecked]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_matching_answers', JSON.stringify(lesson17MatchingAnswers));
    } catch {}
  }, [lesson17MatchingAnswers]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_matching_checked', JSON.stringify(lesson17MatchingChecked));
    } catch {}
  }, [lesson17MatchingChecked]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_active_card', lesson17ActiveCardId);
    } catch {}
  }, [lesson17ActiveCardId]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_speaking_time', String(lesson17SpeakingTime));
    } catch {}
  }, [lesson17SpeakingTime]);
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit17_checklist', JSON.stringify(lesson17ChecklistSelected));
    } catch {}
  }, [lesson17ChecklistSelected]);

  // Unit 20: Healthy Habits & Active Living States
  const [lesson20MatchingAnswers, setLesson20MatchingAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit20_matching_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson20MatchingChecked, setLesson20MatchingChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit20_matching_checked') === 'true';
    } catch {}
    return false;
  });
  const [lesson20GapAnswers, setLesson20GapAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit20_gap_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson20GapChecked, setLesson20GapChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit20_gap_checked') === 'true';
    } catch {}
    return false;
  });
  const [lesson20DilemmaAnswers, setLesson20DilemmaAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit20_dilemma_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson20DilemmaChecked, setLesson20DilemmaChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit20_dilemma_checked') === 'true';
    } catch {}
    return false;
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit20_matching_answers', JSON.stringify(lesson20MatchingAnswers));
      localStorage.setItem('gateway_b1_unit20_matching_checked', String(lesson20MatchingChecked));
      localStorage.setItem('gateway_b1_unit20_gap_answers', JSON.stringify(lesson20GapAnswers));
      localStorage.setItem('gateway_b1_unit20_gap_checked', String(lesson20GapChecked));
      localStorage.setItem('gateway_b1_unit20_dilemma_answers', JSON.stringify(lesson20DilemmaAnswers));
      localStorage.setItem('gateway_b1_unit20_dilemma_checked', String(lesson20DilemmaChecked));
    } catch {}
  }, [
    lesson20MatchingAnswers,
    lesson20MatchingChecked,
    lesson20GapAnswers,
    lesson20GapChecked,
    lesson20DilemmaAnswers,
    lesson20DilemmaChecked,
  ]);

  // Unit 26: Phrasal Verbs & Relationships States
  const [lesson26CategoriesAnswers, setLesson26CategoriesAnswers] = useState<Record<string, Lesson26SemanticCategory>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit26_categories_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson26CategoriesChecked, setLesson26CategoriesChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit26_categories_checked') === 'true';
    } catch {}
    return false;
  });
  const [lesson26DialogueAnswers, setLesson26DialogueAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit26_dialogue_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson26DialogueChecked, setLesson26DialogueChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit26_dialogue_checked') === 'true';
    } catch {}
    return false;
  });
  const [lesson26SpeakingNotes, setLesson26SpeakingNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit26_speaking_notes');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson26ActiveSpeakingId, setLesson26ActiveSpeakingId] = useState<string>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit26_active_speaking') || 'sp-1';
    } catch {}
    return 'sp-1';
  });
  const [lesson26PersonalSentence, setLesson26PersonalSentence] = useState<string>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit26_personal_sentence') || '';
    } catch {}
    return '';
  });
  const [lesson26ChecklistSelected, setLesson26ChecklistSelected] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit26_checklist');
      if (saved) return JSON.parse(saved);
    } catch {}
    return ['chk-1', 'chk-2', 'chk-3', 'chk-4'];
  });
  const [lesson26QuizAnswers, setLesson26QuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_unit26_quiz_answers');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [lesson26QuizChecked, setLesson26QuizChecked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_unit26_quiz_checked') === 'true';
    } catch {}
    return false;
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_unit26_categories_answers', JSON.stringify(lesson26CategoriesAnswers));
      localStorage.setItem('gateway_b1_unit26_categories_checked', String(lesson26CategoriesChecked));
      localStorage.setItem('gateway_b1_unit26_dialogue_answers', JSON.stringify(lesson26DialogueAnswers));
      localStorage.setItem('gateway_b1_unit26_dialogue_checked', String(lesson26DialogueChecked));
      localStorage.setItem('gateway_b1_unit26_speaking_notes', JSON.stringify(lesson26SpeakingNotes));
      localStorage.setItem('gateway_b1_unit26_active_speaking', lesson26ActiveSpeakingId);
      localStorage.setItem('gateway_b1_unit26_personal_sentence', lesson26PersonalSentence);
      localStorage.setItem('gateway_b1_unit26_checklist', JSON.stringify(lesson26ChecklistSelected));
      localStorage.setItem('gateway_b1_unit26_quiz_answers', JSON.stringify(lesson26QuizAnswers));
      localStorage.setItem('gateway_b1_unit26_quiz_checked', String(lesson26QuizChecked));
    } catch {}
  }, [
    lesson26CategoriesAnswers,
    lesson26CategoriesChecked,
    lesson26DialogueAnswers,
    lesson26DialogueChecked,
    lesson26SpeakingNotes,
    lesson26ActiveSpeakingId,
    lesson26PersonalSentence,
    lesson26ChecklistSelected,
    lesson26QuizAnswers,
    lesson26QuizChecked,
  ]);

  // Special Halloween Unit: Escape Room State
  const DEFAULT_HALLOWEEN_STATE: HalloweenEscapeState = {
    currentChamber: 1,
    unlockedChambers: [1],
    completedChambers: [],
    inventory: [],
    hintsUsedCount: 0,
    timerSeconds: 1800,
    timerMode: 'countdown',
    isTimerRunning: false,
    isEscaped: false,
    idiomMatches: {},
    idiomsChecked: false,
    anagramAnswers: {},
    anagramsChecked: false,
    potionOrder: [],
    potionChecked: false,
    phrasalAnswers: {},
    phrasalChecked: false,
    modalAnswers: {},
    modalChecked: false,
    selectedPortraitId: null,
    portraitChecked: false,
    masterIncantationOrder: [],
    masterIncantationChecked: false,
    reflectionPledge: '',
  };

  const [halloweenState, setHalloweenState] = useState<HalloweenEscapeState>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_halloween_state');
      if (saved) return JSON.parse(saved);
    } catch {}
    return activeProfile?.exerciseStates?.halloweenEscapeState || DEFAULT_HALLOWEEN_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_halloween_state', JSON.stringify(halloweenState));
    } catch {}
  }, [halloweenState]);

  // Scores state
  const [scores, setScores] = useState<ActivityScores>(() => {
    try {
      const saved = localStorage.getItem('gateway_b1_curriculum_scores');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          sortingTotal: getInitialSortingTotal(currentUnit),
          readingTotal: getInitialReadingTotal(currentUnit),
          listeningTotal: getInitialListeningTotal(currentUnit),
          lesson4ClozeTotal: getInitialClozeTotal(currentUnit),
          lesson4QuizTotal: getInitialQuizTotal(currentUnit),
          lesson5TimeTotal: getInitialTimeTotal(currentUnit),
          lesson5TenseTotal: getInitialTenseTotal(currentUnit),
          lesson5QuickFireTotal: getInitialQuickFireTotal(currentUnit),
          lesson6CitySkiesTotal: getInitialCitySkiesTotal(currentUnit),
          lesson6DialogueTotal: getInitialDialogueTotal(currentUnit),
          lesson6SpeakingTotal: getInitialSpeakingTotal(currentUnit),
          lesson7CompoundSortTotal: getInitialCompoundSortTotal(currentUnit),
          lesson7NuancesTotal: getInitialNuancesTotal(currentUnit),
          lesson7PortraitTotal: getInitialPortraitTotal(currentUnit),
          lesson9RegisterSortTotal: getInitialLesson9RegisterSortTotal(currentUnit),
          lesson9NuancesTotal: getInitialLesson9NuancesTotal(currentUnit),
          lesson9InvitationTotal: getInitialLesson9InvitationTotal(currentUnit),
          lesson11AdjectiveSortTotal: getInitialLesson11AdjectiveSortTotal(currentUnit),
          lesson11NuancesTotal: getInitialLesson11NuancesTotal(currentUnit),
          lesson11WorkshopTotal: getInitialLesson11WorkshopTotal(currentUnit),
          lesson13SymbolsScore: parsed.lesson13SymbolsScore ?? 0,
          lesson13SymbolsTotal: getInitialLesson13SymbolsTotal(currentUnit),
          lesson13SymbolsCompleted: parsed.lesson13SymbolsCompleted ?? false,
          lesson13ReadingScore: parsed.lesson13ReadingScore ?? 0,
          lesson13ReadingTotal: getInitialLesson13ReadingTotal(currentUnit),
          lesson13ReadingCompleted: parsed.lesson13ReadingCompleted ?? false,
          lesson13VennStudioScore: parsed.lesson13VennStudioScore ?? 0,
          lesson13VennStudioTotal: getInitialLesson13VennStudioTotal(currentUnit),
          lesson13VennStudioCompleted: parsed.lesson13VennStudioCompleted ?? false,
          lesson15SuffixScore: parsed.lesson15SuffixScore ?? 0,
          lesson15SuffixTotal: getInitialLesson15SuffixTotal(currentUnit),
          lesson15SuffixCompleted: parsed.lesson15SuffixCompleted ?? false,
          lesson15TreasureScore: parsed.lesson15TreasureScore ?? 0,
          lesson15TreasureTotal: getInitialLesson15TreasureTotal(currentUnit),
          lesson15TreasureCompleted: parsed.lesson15TreasureCompleted ?? false,
          lesson15CreativeScore: parsed.lesson15CreativeScore ?? 0,
          lesson15CreativeTotal: getInitialLesson15CreativeTotal(currentUnit),
          lesson15CreativeCompleted: parsed.lesson15CreativeCompleted ?? false,
          lesson16PreferenceScore: parsed.lesson16PreferenceScore ?? 0,
          lesson16PreferenceTotal: getInitialLesson16PreferenceTotal(currentUnit),
          lesson16PreferenceCompleted: parsed.lesson16PreferenceCompleted ?? false,
          lesson16GerundScore: parsed.lesson16GerundScore ?? 0,
          lesson16GerundTotal: getInitialLesson16GerundTotal(currentUnit),
          lesson16GerundCompleted: parsed.lesson16GerundCompleted ?? false,
          lesson16InterviewScore: parsed.lesson16InterviewScore ?? 0,
          lesson16InterviewTotal: getInitialLesson16InterviewTotal(currentUnit),
          lesson16InterviewCompleted: parsed.lesson16InterviewCompleted ?? false,
          lesson17CardsScore: parsed.lesson17CardsScore ?? 0,
          lesson17CardsTotal: getInitialLesson17CardsTotal(currentUnit),
          lesson17CardsCompleted: parsed.lesson17CardsCompleted ?? false,
          lesson17PhrasesScore: parsed.lesson17PhrasesScore ?? 0,
          lesson17PhrasesTotal: getInitialLesson17PhrasesTotal(currentUnit),
          lesson17PhrasesCompleted: parsed.lesson17PhrasesCompleted ?? false,
          lesson17StudioScore: parsed.lesson17StudioScore ?? 0,
          lesson17StudioTotal: getInitialLesson17StudioTotal(currentUnit),
          lesson17StudioCompleted: parsed.lesson17StudioCompleted ?? false,
          revisionBreakScore: parsed.revisionBreakScore ?? 0,
          revisionBreakTotal: 60,
          revisionBreakCompleted: parsed.revisionBreakCompleted ?? false,
          lesson20CollocationsScore: parsed.lesson20CollocationsScore ?? 0,
          lesson20CollocationsTotal: getInitialLesson20CollocationsTotal(currentUnit),
          lesson20CollocationsCompleted: parsed.lesson20CollocationsCompleted ?? false,
          lesson20HabitDilemmasScore: parsed.lesson20HabitDilemmasScore ?? 0,
          lesson20HabitDilemmasTotal: getInitialLesson20HabitDilemmasTotal(currentUnit),
          lesson20HabitDilemmasCompleted: parsed.lesson20HabitDilemmasCompleted ?? false,
          lesson20PlannerScore: parsed.lesson20PlannerScore ?? 0,
          lesson20PlannerTotal: getInitialLesson20PlannerTotal(currentUnit),
          lesson20PlannerCompleted: parsed.lesson20PlannerCompleted ?? false,
          halloweenScore: parsed.halloweenScore ?? 0,
          halloweenTotal: getInitialHalloweenTotal(currentUnit),
          halloweenCompleted: parsed.halloweenCompleted ?? false,
          halloweenTimeSpent: parsed.halloweenTimeSpent ?? 0,
        };
      }
    } catch {}
    return {
      sortingScore: 0,
      sortingTotal: getInitialSortingTotal(currentUnit),
      sortingCompleted: false,
      readingScore: 0,
      readingTotal: getInitialReadingTotal(currentUnit),
      readingCompleted: false,
      flashcardsMastered: 0,
      listeningScore: 0,
      listeningTotal: getInitialListeningTotal(currentUnit),
      listeningCompleted: false,
      lesson4ClozeScore: 0,
      lesson4ClozeTotal: getInitialClozeTotal(currentUnit),
      lesson4ClozeCompleted: false,
      lesson4QuizScore: 0,
      lesson4QuizTotal: getInitialQuizTotal(currentUnit),
      lesson4QuizCompleted: false,
      lesson5TimeScore: 0,
      lesson5TimeTotal: getInitialTimeTotal(currentUnit),
      lesson5TimeCompleted: false,
      lesson5TenseScore: 0,
      lesson5TenseTotal: getInitialTenseTotal(currentUnit),
      lesson5TenseCompleted: false,
      lesson5QuickFireScore: 0,
      lesson5QuickFireTotal: getInitialQuickFireTotal(currentUnit),
      lesson5QuickFireCompleted: false,
      lesson6CitySkiesScore: 0,
      lesson6CitySkiesTotal: getInitialCitySkiesTotal(currentUnit),
      lesson6CitySkiesCompleted: false,
      lesson6DialogueScore: 0,
      lesson6DialogueTotal: getInitialDialogueTotal(currentUnit),
      lesson6DialogueCompleted: false,
      lesson6SpeakingScore: 0,
      lesson6SpeakingTotal: getInitialSpeakingTotal(currentUnit),
      lesson6SpeakingCompleted: false,
      lesson7CompoundSortScore: 0,
      lesson7CompoundSortTotal: getInitialCompoundSortTotal(currentUnit),
      lesson7CompoundSortCompleted: false,
      lesson7NuancesScore: 0,
      lesson7NuancesTotal: getInitialNuancesTotal(currentUnit),
      lesson7NuancesCompleted: false,
      lesson7PortraitScore: 0,
      lesson7PortraitTotal: getInitialPortraitTotal(currentUnit),
      lesson7PortraitCompleted: false,
      lesson9RegisterSortScore: 0,
      lesson9RegisterSortTotal: getInitialLesson9RegisterSortTotal(currentUnit),
      lesson9RegisterSortCompleted: false,
      lesson9NuancesScore: 0,
      lesson9NuancesTotal: getInitialLesson9NuancesTotal(currentUnit),
      lesson9NuancesCompleted: false,
      lesson9InvitationScore: 0,
      lesson9InvitationTotal: getInitialLesson9InvitationTotal(currentUnit),
      lesson9InvitationCompleted: false,
      lesson11AdjectiveSortScore: 0,
      lesson11AdjectiveSortTotal: getInitialLesson11AdjectiveSortTotal(currentUnit),
      lesson11AdjectiveSortCompleted: false,
      lesson11NuancesScore: 0,
      lesson11NuancesTotal: getInitialLesson11NuancesTotal(currentUnit),
      lesson11NuancesCompleted: false,
      lesson11WorkshopScore: 0,
      lesson11WorkshopTotal: getInitialLesson11WorkshopTotal(currentUnit),
      lesson11WorkshopCompleted: false,
      lesson13SymbolsScore: 0,
      lesson13SymbolsTotal: getInitialLesson13SymbolsTotal(currentUnit),
      lesson13SymbolsCompleted: false,
      lesson13ReadingScore: 0,
      lesson13ReadingTotal: getInitialLesson13ReadingTotal(currentUnit),
      lesson13ReadingCompleted: false,
      lesson13VennStudioScore: 0,
      lesson13VennStudioTotal: getInitialLesson13VennStudioTotal(currentUnit),
      lesson13VennStudioCompleted: false,
      lesson15SuffixScore: 0,
      lesson15SuffixTotal: getInitialLesson15SuffixTotal(currentUnit),
      lesson15SuffixCompleted: false,
      lesson15TreasureScore: 0,
      lesson15TreasureTotal: getInitialLesson15TreasureTotal(currentUnit),
      lesson15TreasureCompleted: false,
      lesson15CreativeScore: 0,
      lesson15CreativeTotal: getInitialLesson15CreativeTotal(currentUnit),
      lesson15CreativeCompleted: false,
      lesson16PreferenceScore: 0,
      lesson16PreferenceTotal: getInitialLesson16PreferenceTotal(currentUnit),
      lesson16PreferenceCompleted: false,
      lesson16GerundScore: 0,
      lesson16GerundTotal: getInitialLesson16GerundTotal(currentUnit),
      lesson16GerundCompleted: false,
      lesson16InterviewScore: 0,
      lesson16InterviewTotal: getInitialLesson16InterviewTotal(currentUnit),
      lesson16InterviewCompleted: false,
      lesson17CardsScore: 0,
      lesson17CardsTotal: getInitialLesson17CardsTotal(currentUnit),
      lesson17CardsCompleted: false,
      lesson17PhrasesScore: 0,
      lesson17PhrasesTotal: getInitialLesson17PhrasesTotal(currentUnit),
      lesson17PhrasesCompleted: false,
      lesson17StudioScore: 0,
      lesson17StudioTotal: getInitialLesson17StudioTotal(currentUnit),
      lesson17StudioCompleted: false,
      revisionBreakScore: 0,
      revisionBreakTotal: 60,
      revisionBreakCompleted: false,
      lesson20CollocationsScore: 0,
      lesson20CollocationsTotal: getInitialLesson20CollocationsTotal(currentUnit),
      lesson20CollocationsCompleted: false,
      lesson20HabitDilemmasScore: 0,
      lesson20HabitDilemmasTotal: getInitialLesson20HabitDilemmasTotal(currentUnit),
      lesson20HabitDilemmasCompleted: false,
      lesson20PlannerScore: 0,
      lesson20PlannerTotal: getInitialLesson20PlannerTotal(currentUnit),
      lesson20PlannerCompleted: false,
      halloweenScore: 0,
      halloweenTotal: getInitialHalloweenTotal(currentUnit),
      halloweenCompleted: false,
      halloweenTimeSpent: 0,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_curriculum_scores', JSON.stringify(scores));
    } catch {}
  }, [scores]);

  // Handlers for score updates
  const handleMasterCountChange = (count: number) => {
    setScores((prev) => ({
      ...prev,
      flashcardsMastered: count,
    }));
    setActiveProfile((prev) => {
      const uRec = prev.unitScores?.[activeUnitId] || {
        sortingScore: 0,
        sortingTotal: 20,
        sortingCompleted: false,
        readingScore: 0,
        readingTotal: 6,
        readingCompleted: false,
        flashcardsMastered: 0,
      };
      const updated = {
        ...prev,
        unitScores: {
          ...(prev.unitScores || {}),
          [activeUnitId]: {
            ...uRec,
            flashcardsMastered: count,
          },
        },
      };
      saveUserProfile(updated);
      return updated;
    });
  };

  const handleSortingScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      sortingScore: score,
      sortingTotal: total,
      sortingCompleted: completed,
    }));
    setActiveProfile((prev) => {
      const uRec = prev.unitScores?.[activeUnitId] || {
        sortingScore: 0,
        sortingTotal: total,
        sortingCompleted: false,
        readingScore: 0,
        readingTotal: 6,
        readingCompleted: false,
        flashcardsMastered: 0,
      };
      const updated = {
        ...prev,
        unitScores: {
          ...(prev.unitScores || {}),
          [activeUnitId]: {
            ...uRec,
            sortingScore: score,
            sortingTotal: total,
            sortingCompleted: completed,
          },
        },
      };
      saveUserProfile(updated);
      return updated;
    });
  };

  const handleReadingScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      readingScore: score,
      readingTotal: total,
      readingCompleted: completed,
    }));
    setActiveProfile((prev) => {
      const uRec = prev.unitScores?.[activeUnitId] || {
        sortingScore: 0,
        sortingTotal: 20,
        sortingCompleted: false,
        readingScore: 0,
        readingTotal: total,
        readingCompleted: false,
        flashcardsMastered: 0,
      };
      const updated = {
        ...prev,
        unitScores: {
          ...(prev.unitScores || {}),
          [activeUnitId]: {
            ...uRec,
            readingScore: score,
            readingTotal: total,
            readingCompleted: completed,
          },
        },
      };
      saveUserProfile(updated);
      return updated;
    });
  };

  const handleListeningScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      listeningScore: score,
      listeningTotal: total,
      listeningCompleted: completed,
    }));
    setActiveProfile((prev) => {
      const uRec = prev.unitScores?.['unit3'] || {
        sortingScore: 0,
        sortingTotal: 15,
        sortingCompleted: false,
        readingScore: 0,
        readingTotal: 7,
        readingCompleted: false,
        flashcardsMastered: 0,
        listeningScore: 0,
        listeningTotal: total,
        listeningCompleted: false,
      };
      const updated = {
        ...prev,
        unitScores: {
          ...(prev.unitScores || {}),
          unit3: {
            ...uRec,
            listeningScore: score,
            listeningTotal: total,
            listeningCompleted: completed,
          },
        },
      };
      saveUserProfile(updated);
      return updated;
    });
  };

  const handleLesson4ClozeScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      lesson4ClozeScore: score,
      lesson4ClozeTotal: total,
      lesson4ClozeCompleted: completed,
    }));
  };

  const handleLesson4QuizScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      lesson4QuizScore: score,
      lesson4QuizTotal: total,
      lesson4QuizCompleted: completed,
    }));
  };

  const handleLesson5TimeScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      lesson5TimeScore: score,
      lesson5TimeTotal: total,
      lesson5TimeCompleted: completed,
    }));
  };

  const handleLesson5TenseScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      lesson5TenseScore: score,
      lesson5TenseTotal: total,
      lesson5TenseCompleted: completed,
    }));
  };

  const handleLesson5QuickFireScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      lesson5QuickFireScore: score,
      lesson5QuickFireTotal: total,
      lesson5QuickFireCompleted: completed,
    }));
  };

  const handleLesson6CitySkiesScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      lesson6CitySkiesScore: score,
      lesson6CitySkiesTotal: total,
      lesson6CitySkiesCompleted: completed,
    }));
  };

  const handleLesson6DialogueScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      lesson6DialogueScore: score,
      lesson6DialogueTotal: total,
      lesson6DialogueCompleted: completed,
    }));
  };

  const handleLesson6SpeakingScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      lesson6SpeakingScore: score,
      lesson6SpeakingTotal: total,
      lesson6SpeakingCompleted: completed,
    }));
  };

  const handleLesson7CompoundSortComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson7CompoundSortScore: score,
      lesson7CompoundSortTotal: total,
      lesson7CompoundSortCompleted: true,
    }));
  };

  const handleLesson7NuancesComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson7NuancesScore: score,
      lesson7NuancesTotal: total,
      lesson7NuancesCompleted: true,
    }));
  };

  const handleLesson7PortraitComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson7PortraitScore: score,
      lesson7PortraitTotal: total,
      lesson7PortraitCompleted: true,
    }));
  };

  const handleLesson9RegisterSortComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson9RegisterSortScore: score,
      lesson9RegisterSortTotal: total,
      lesson9RegisterSortCompleted: true,
    }));
  };

  const handleLesson9NuancesComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson9NuancesScore: score,
      lesson9NuancesTotal: total,
      lesson9NuancesCompleted: true,
    }));
  };

  const handleLesson9InvitationComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson9InvitationScore: score,
      lesson9InvitationTotal: total,
      lesson9InvitationCompleted: true,
    }));
  };

  const handleLesson11AdjectiveSortComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson11AdjectiveSortScore: score,
      lesson11AdjectiveSortTotal: total,
      lesson11AdjectiveSortCompleted: true,
    }));
  };

  const handleLesson11NuancesComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson11NuancesScore: score,
      lesson11NuancesTotal: total,
      lesson11NuancesCompleted: true,
    }));
  };

  const handleLesson11WorkshopComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson11WorkshopScore: score,
      lesson11WorkshopTotal: total,
      lesson11WorkshopCompleted: true,
    }));
  };

  const handleLesson13SymbolsComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson13SymbolsScore: score,
      lesson13SymbolsTotal: total,
      lesson13SymbolsCompleted: true,
    }));
  };

  const handleLesson13ReadingComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson13ReadingScore: score,
      lesson13ReadingTotal: total,
      lesson13ReadingCompleted: true,
    }));
  };

  const handleLesson13VennStudioComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson13VennStudioScore: score,
      lesson13VennStudioTotal: total,
      lesson13VennStudioCompleted: true,
    }));
  };

  const handleLesson15SuffixComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson15SuffixScore: score,
      lesson15SuffixTotal: total,
      lesson15SuffixCompleted: true,
    }));
  };

  const handleLesson15TreasureComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson15TreasureScore: score,
      lesson15TreasureTotal: total,
      lesson15TreasureCompleted: true,
    }));
  };

  const handleLesson15CreativeComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson15CreativeScore: score,
      lesson15CreativeTotal: total,
      lesson15CreativeCompleted: true,
    }));
  };

  const handleLesson16PreferenceComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson16PreferenceScore: score,
      lesson16PreferenceTotal: total,
      lesson16PreferenceCompleted: true,
    }));
  };

  const handleLesson16GerundComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson16GerundScore: score,
      lesson16GerundTotal: total,
      lesson16GerundCompleted: true,
    }));
  };

  const handleLesson16InterviewComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson16InterviewScore: score,
      lesson16InterviewTotal: total,
      lesson16InterviewCompleted: true,
    }));
  };

  const handleLesson17CardsComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson17CardsScore: score,
      lesson17CardsTotal: total,
      lesson17CardsCompleted: true,
    }));
  };

  const handleLesson17PhrasesComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson17PhrasesScore: score,
      lesson17PhrasesTotal: total,
      lesson17PhrasesCompleted: true,
    }));
  };

  const handleLesson17StudioComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson17StudioScore: score,
      lesson17StudioTotal: total,
      lesson17StudioCompleted: true,
    }));
  };

  const handleRevisionBreakScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      revisionBreakScore: score,
      revisionBreakTotal: total,
      revisionBreakCompleted: completed,
    }));
  };

  const handleRevisionExercisesScoreUpdate = (score: number, total: number, completed: boolean) => {
    setScores((prev) => ({
      ...prev,
      revisionExercisesScore: score,
      revisionExercisesTotal: total,
      revisionExercisesCompleted: completed,
    }));
  };

  const handleLesson20CollocationsComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson20CollocationsScore: score,
      lesson20CollocationsTotal: total,
      lesson20CollocationsCompleted: true,
    }));
  };

  const handleLesson20DilemmasComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson20HabitDilemmasScore: score,
      lesson20HabitDilemmasTotal: total,
      lesson20HabitDilemmasCompleted: true,
    }));
  };

  const handleLesson20PlannerComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson20PlannerScore: score,
      lesson20PlannerTotal: total,
      lesson20PlannerCompleted: true,
    }));
  };

  const handleLesson26CategoriesComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson26CategoriesScore: score,
      lesson26CategoriesTotal: total,
      lesson26CategoriesCompleted: true,
    }));
  };

  const handleLesson26DialoguesComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson26DialoguesScore: score,
      lesson26DialoguesTotal: total,
      lesson26DialoguesCompleted: true,
    }));
  };

  const handleLesson26SpeakingComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson26SpeakingScore: score,
      lesson26SpeakingTotal: total,
      lesson26SpeakingCompleted: true,
    }));
  };

  const handleLesson26QuizComplete = (score: number, total: number) => {
    setScores((prev) => ({
      ...prev,
      lesson26QuizScore: score,
      lesson26QuizTotal: total,
      lesson26QuizCompleted: true,
    }));
  };

  const handleHalloweenEscapeComplete = (score: number, total: number, timeSpent: number) => {
    setScores((prev) => ({
      ...prev,
      halloweenScore: score,
      halloweenTotal: total,
      halloweenCompleted: true,
      halloweenTimeSpent: timeSpent,
    }));
  };

  // Ensure Lesson 9 Exercise 4 invitation points are automatically synced from student reflection
  useEffect(() => {
    if (profile.unit9Reflection) {
      const calculatedScore = calculateLesson9InvitationScore(profile.unit9Reflection);
      if (calculatedScore > 0 && (scores.lesson9InvitationScore === undefined || scores.lesson9InvitationScore < calculatedScore)) {
        setScores((prev) => ({
          ...prev,
          lesson9InvitationScore: calculatedScore,
          lesson9InvitationTotal: 12,
          lesson9InvitationCompleted: true,
        }));
      }
    }
  }, [profile.unit9Reflection, scores.lesson9InvitationScore]);

  // Auto-sync active profile whenever profile, scores, unit, or exercise answers update
  useEffect(() => {
    setActiveProfile((prev) => {
      const updated: UserProfileAccount = {
        ...prev,
        name: profile.name,
        profile,
        scores,
        activeUnitId,
        exerciseStates: {
          unit4ClozeAnswers: lesson4ClozeAnswers,
          unit4ClozeChecked: lesson4ClozeChecked,
          unit4QuizAnswers: lesson4QuizAnswers,
          unit5TimeAnswers: lesson5TimeAnswers,
          unit5TimeChecked: lesson5TimeChecked,
          unit5TenseAnswers: lesson5TenseAnswers,
          unit5TenseChecked: lesson5TenseChecked,
          unit5QuickFireAnswers: lesson5QuickFireAnswers,
          unit5QuickFireChecked: lesson5QuickFireChecked,
          lesson6CitySkiesAnswers,
          lesson6CitySkiesChecked,
          lesson6DialogueAnswers,
          lesson6DialogueChecked,
          lesson6SpeakingResponses,
          lesson6SpeakingFavorite,
          lesson9RegisterSortAnswers,
          lesson9RegisterSortChecked,
          lesson9EventAnswers,
          lesson9EventChecked,
          lesson9NuanceAnswers,
          lesson9NuanceChecked,
          lesson9DialogueAnswers,
          lesson9DialogueChecked,
          lesson11AdjectiveAnswers,
          lesson11AdjectiveChecked,
          lesson11IntensifierAnswers,
          lesson11IntensifierChecked,
          lesson11NuanceAnswers,
          lesson11NuanceChecked,
          lesson11DialogueAnswers,
          lesson11DialogueChecked,
          lesson11TransformIntensifiers,
          lesson11TransformAdjectives,
          lesson11TransformChecked,
          lesson11ComparativeAnswers,
          lesson11ComparativeChecked,
          lesson11ReflectionText,
          lesson11ReflectionSelectedPrompt: lesson11ReflectionPrompt,
          lesson13SymbolsAnswers: lesson13WalesAnswers,
          lesson13SymbolsChecked: lesson13WalesChecked,
          lesson13GovAnswers,
          lesson13GovChecked,
          lesson13ClozeAnswers,
          lesson13ClozeChecked,
          lesson13ReadingAnswers,
          lesson13ReadingChecked,
          lesson13VocabAnswers,
          lesson13VocabChecked,
          lesson13VennPlacements,
          lesson13VennChecked,
          lesson13PhraseAnswers,
          lesson13PhraseChecked,
          lesson13ReflectionText,
          lesson13ReflectionCustom,
          lesson13ReflectionSelectedPrompt: lesson13ReflectionPrompt,
          lesson15WarmupAnswers,
          lesson15WarmupChecked,
          lesson15MatrixAnswers,
          lesson15MatrixChecked,
          lesson15NuanceAnswers,
          lesson15NuanceChecked,
          lesson15TreasureAnswers,
          lesson15TreasureChecked,
          lesson15ReadingQuizAnswers: lesson15QuizAnswers,
          lesson15ReadingQuizChecked: lesson15QuizChecked,
          lesson15MultiDerivAnswers: lesson15MultiAnswers,
          lesson15MultiDerivChecked: lesson15MultiChecked,
          lesson15HobbiesText,
          lesson15HobbyChosen,
          lesson15ChecklistSelected: lesson15Checklist,
          lesson16ScaleAnswers,
          lesson16ScaleChecked,
          lesson16StructureAnswers,
          lesson16StructureChecked,
          lesson16NuanceAnswers,
          lesson16NuanceChecked,
          lesson16GerundAnswers,
          lesson16GerundChecked,
          lesson16GerundQuizAnswers: lesson16QuizAnswers,
          lesson16GerundQuizChecked: lesson16QuizChecked,
          lesson16InterviewCategory,
          lesson16EnjoyText,
          lesson16CantStandText,
          lesson16ComparativeText,
          lesson16ChecklistSelected: lesson16Checklist,
          lesson17StanceAnswers,
          lesson17CardNotes,
          lesson17CompletedCards,
          lesson17PhrasesQuizAnswers,
          lesson17PhrasesQuizChecked,
          lesson17MatchingAnswers,
          lesson17MatchingChecked,
          lesson17ActiveCardId,
          lesson17SpeakingTime,
          lesson17ChecklistSelected,
          lesson26CategoriesAnswers,
          lesson26CategoriesChecked,
          lesson26DialogueAnswers,
          lesson26DialogueChecked,
          lesson26SpeakingNotes,
          lesson26ActiveSpeakingId,
          lesson26PersonalSentence,
          lesson26ChecklistSelected,
          lesson26QuizAnswers,
          lesson26QuizChecked,
          halloweenEscapeState: halloweenState,
        },
      };
      saveUserProfile(updated);
      return updated;
    });
    setProfiles(loadAllProfiles());
  }, [
    profile,
    scores,
    activeUnitId,
    lesson26CategoriesAnswers,
    lesson26CategoriesChecked,
    lesson26DialogueAnswers,
    lesson26DialogueChecked,
    lesson26SpeakingNotes,
    lesson26ActiveSpeakingId,
    lesson26PersonalSentence,
    lesson26ChecklistSelected,
    lesson26QuizAnswers,
    lesson26QuizChecked,
    lesson17StanceAnswers,
    lesson17CardNotes,
    lesson17CompletedCards,
    lesson17PhrasesQuizAnswers,
    lesson17PhrasesQuizChecked,
    lesson17MatchingAnswers,
    lesson17MatchingChecked,
    lesson17ActiveCardId,
    lesson17SpeakingTime,
    lesson17ChecklistSelected,
    lesson4ClozeAnswers,
    lesson4ClozeChecked,
    lesson4QuizAnswers,
    lesson5TimeAnswers,
    lesson5TimeChecked,
    lesson5TenseAnswers,
    lesson5TenseChecked,
    lesson5QuickFireAnswers,
    lesson5QuickFireChecked,
    lesson6CitySkiesAnswers,
    lesson6CitySkiesChecked,
    lesson6DialogueAnswers,
    lesson6DialogueChecked,
    lesson6SpeakingResponses,
    lesson6SpeakingFavorite,
    lesson9RegisterSortAnswers,
    lesson9RegisterSortChecked,
    lesson9EventAnswers,
    lesson9EventChecked,
    lesson9NuanceAnswers,
    lesson9NuanceChecked,
    lesson9DialogueAnswers,
    lesson9DialogueChecked,
    lesson11AdjectiveAnswers,
    lesson11AdjectiveChecked,
    lesson11IntensifierAnswers,
    lesson11IntensifierChecked,
    lesson11NuanceAnswers,
    lesson11NuanceChecked,
    lesson11DialogueAnswers,
    lesson11DialogueChecked,
    lesson11TransformIntensifiers,
    lesson11TransformAdjectives,
    lesson11TransformChecked,
    lesson11ComparativeAnswers,
    lesson11ComparativeChecked,
    lesson11ReflectionText,
    lesson11ReflectionPrompt,
    lesson13WalesAnswers,
    lesson13WalesChecked,
    lesson13GovAnswers,
    lesson13GovChecked,
    lesson13ClozeAnswers,
    lesson13ClozeChecked,
    lesson13ReadingAnswers,
    lesson13ReadingChecked,
    lesson13VocabAnswers,
    lesson13VocabChecked,
    lesson13VennPlacements,
    lesson13VennChecked,
    lesson13PhraseAnswers,
    lesson13PhraseChecked,
    lesson13ReflectionText,
    lesson13ReflectionCustom,
    lesson13ReflectionPrompt,
    lesson15WarmupAnswers,
    lesson15WarmupChecked,
    lesson15MatrixAnswers,
    lesson15MatrixChecked,
    lesson15NuanceAnswers,
    lesson15NuanceChecked,
    lesson15TreasureAnswers,
    lesson15TreasureChecked,
    lesson15QuizAnswers,
    lesson15QuizChecked,
    lesson15MultiAnswers,
    lesson15MultiChecked,
    lesson15HobbiesText,
    lesson15HobbyChosen,
    lesson15Checklist,
    lesson16ScaleAnswers,
    lesson16ScaleChecked,
    lesson16StructureAnswers,
    lesson16StructureChecked,
    lesson16NuanceAnswers,
    lesson16NuanceChecked,
    lesson16GerundAnswers,
    lesson16GerundChecked,
    lesson16QuizAnswers,
    lesson16QuizChecked,
    lesson16InterviewCategory,
    lesson16EnjoyText,
    lesson16CantStandText,
    lesson16ComparativeText,
    lesson16Checklist,
    halloweenState,
  ]);

  // Profile Management Handlers
  const handleSwitchProfile = (userId: string) => {
    setActiveProfileId(userId);
    const all = loadAllProfiles();
    setProfiles(all);
    const target = all.find((p) => p.id === userId) || all[0];
    if (!target) return;

    setActiveProfile(target);
    setProfile(target.profile);

    const targetUnit = CURRICULUM_UNITS[target.activeUnitId || activeUnitId] || currentUnit;
    setScores({
      ...target.scores,
      sortingTotal: getInitialSortingTotal(targetUnit),
      readingTotal: getInitialReadingTotal(targetUnit),
      listeningTotal: getInitialListeningTotal(targetUnit),
      lesson4ClozeTotal: getInitialClozeTotal(targetUnit),
      lesson4QuizTotal: getInitialQuizTotal(targetUnit),
      lesson5TimeTotal: getInitialTimeTotal(targetUnit),
      lesson5TenseTotal: getInitialTenseTotal(targetUnit),
      lesson5QuickFireTotal: getInitialQuickFireTotal(targetUnit),
      lesson6CitySkiesTotal: getInitialCitySkiesTotal(targetUnit),
      lesson6DialogueTotal: getInitialDialogueTotal(targetUnit),
      lesson6SpeakingTotal: getInitialSpeakingTotal(targetUnit),
      lesson7CompoundSortTotal: getInitialCompoundSortTotal(targetUnit),
      lesson7NuancesTotal: getInitialNuancesTotal(targetUnit),
      lesson7PortraitTotal: getInitialPortraitTotal(targetUnit),
      lesson9RegisterSortTotal: getInitialLesson9RegisterSortTotal(targetUnit),
      lesson9NuancesTotal: getInitialLesson9NuancesTotal(targetUnit),
      lesson9InvitationTotal: getInitialLesson9InvitationTotal(targetUnit),
      lesson11AdjectiveSortTotal: getInitialLesson11AdjectiveSortTotal(targetUnit),
      lesson11NuancesTotal: getInitialLesson11NuancesTotal(targetUnit),
      lesson11WorkshopTotal: getInitialLesson11WorkshopTotal(targetUnit),
      lesson13SymbolsTotal: getInitialLesson13SymbolsTotal(targetUnit),
      lesson13ReadingTotal: getInitialLesson13ReadingTotal(targetUnit),
      lesson13VennStudioTotal: getInitialLesson13VennStudioTotal(targetUnit),
      lesson15SuffixTotal: getInitialLesson15SuffixTotal(targetUnit),
      lesson15TreasureTotal: getInitialLesson15TreasureTotal(targetUnit),
      lesson15CreativeTotal: getInitialLesson15CreativeTotal(targetUnit),
      lesson16PreferenceTotal: getInitialLesson16PreferenceTotal(targetUnit),
      lesson16GerundTotal: getInitialLesson16GerundTotal(targetUnit),
      lesson16InterviewTotal: getInitialLesson16InterviewTotal(targetUnit),
      lesson17CardsTotal: getInitialLesson17CardsTotal(targetUnit),
      lesson17PhrasesTotal: getInitialLesson17PhrasesTotal(targetUnit),
      lesson17StudioTotal: getInitialLesson17StudioTotal(targetUnit),
      lesson20CollocationsTotal: getInitialLesson20CollocationsTotal(targetUnit),
      lesson20HabitDilemmasTotal: getInitialLesson20HabitDilemmasTotal(targetUnit),
      lesson20PlannerTotal: getInitialLesson20PlannerTotal(targetUnit),
      lesson26CategoriesTotal: getInitialLesson26CategoriesTotal(targetUnit),
      lesson26DialoguesTotal: getInitialLesson26DialoguesTotal(targetUnit),
      lesson26SpeakingTotal: getInitialLesson26SpeakingTotal(targetUnit),
      lesson26QuizTotal: getInitialLesson26QuizTotal(targetUnit),
      halloweenTotal: getInitialHalloweenTotal(targetUnit),
    });

    setLesson4ClozeAnswers(target.exerciseStates?.unit4ClozeAnswers || {});
    setLesson4ClozeChecked(target.exerciseStates?.unit4ClozeChecked || false);
    setLesson4QuizAnswers(target.exerciseStates?.unit4QuizAnswers || {});
    setLesson5TimeAnswers(target.exerciseStates?.unit5TimeAnswers || { forSince: {}, gapAnswers: {} });
    setLesson5TimeChecked(target.exerciseStates?.unit5TimeChecked || false);
    setLesson5TenseAnswers(target.exerciseStates?.unit5TenseAnswers || {});
    setLesson5TenseChecked(target.exerciseStates?.unit5TenseChecked || false);
    setLesson5QuickFireAnswers(target.exerciseStates?.unit5QuickFireAnswers || {});
    setLesson5QuickFireChecked(target.exerciseStates?.unit5QuickFireChecked || false);
    setLesson6CitySkiesAnswers(target.exerciseStates?.lesson6CitySkiesAnswers || {});
    setLesson6CitySkiesChecked(target.exerciseStates?.lesson6CitySkiesChecked || false);
    setLesson6DialogueAnswers(target.exerciseStates?.lesson6DialogueAnswers || {});
    setLesson6DialogueChecked(target.exerciseStates?.lesson6DialogueChecked || false);
    setLesson6SpeakingResponses(target.exerciseStates?.lesson6SpeakingResponses || {});
    setLesson6SpeakingFavorite(target.exerciseStates?.lesson6SpeakingFavorite || 'sp-1');
    setLesson9RegisterSortAnswers(target.exerciseStates?.lesson9RegisterSortAnswers || {});
    setLesson9RegisterSortChecked(target.exerciseStates?.lesson9RegisterSortChecked || false);
    setLesson9EventAnswers(target.exerciseStates?.lesson9EventAnswers || {});
    setLesson9EventChecked(target.exerciseStates?.lesson9EventChecked || false);
    setLesson9NuanceAnswers(target.exerciseStates?.lesson9NuanceAnswers || {});
    setLesson9NuanceChecked(target.exerciseStates?.lesson9NuanceChecked || false);
    setLesson9DialogueAnswers(target.exerciseStates?.lesson9DialogueAnswers || {});
    setLesson9DialogueChecked(target.exerciseStates?.lesson9DialogueChecked || false);
    setLesson11AdjectiveAnswers(target.exerciseStates?.lesson11AdjectiveAnswers || {});
    setLesson11AdjectiveChecked(target.exerciseStates?.lesson11AdjectiveChecked || false);
    setLesson11IntensifierAnswers(target.exerciseStates?.lesson11IntensifierAnswers || {});
    setLesson11IntensifierChecked(target.exerciseStates?.lesson11IntensifierChecked || false);
    setLesson11NuanceAnswers(target.exerciseStates?.lesson11NuanceAnswers || {});
    setLesson11NuanceChecked(target.exerciseStates?.lesson11NuanceChecked || false);
    setLesson11DialogueAnswers(target.exerciseStates?.lesson11DialogueAnswers || {});
    setLesson11DialogueChecked(target.exerciseStates?.lesson11DialogueChecked || false);
    setLesson11TransformIntensifiers(target.exerciseStates?.lesson11TransformIntensifiers || {});
    setLesson11TransformAdjectives(target.exerciseStates?.lesson11TransformAdjectives || {});
    setLesson11TransformChecked(target.exerciseStates?.lesson11TransformChecked || false);
    setLesson11ComparativeAnswers(target.exerciseStates?.lesson11ComparativeAnswers || {});
    setLesson11ComparativeChecked(target.exerciseStates?.lesson11ComparativeChecked || false);
    setLesson11ReflectionText(target.exerciseStates?.lesson11ReflectionText || '');
    setLesson11ReflectionPrompt(target.exerciseStates?.lesson11ReflectionSelectedPrompt || 'prompt-1');
    setLesson13WalesAnswers(target.exerciseStates?.lesson13SymbolsAnswers || {});
    setLesson13WalesChecked(target.exerciseStates?.lesson13SymbolsChecked || false);
    setLesson13GovAnswers(target.exerciseStates?.lesson13GovAnswers || {});
    setLesson13GovChecked(target.exerciseStates?.lesson13GovChecked || false);
    setLesson13ClozeAnswers(target.exerciseStates?.lesson13ClozeAnswers || {});
    setLesson13ClozeChecked(target.exerciseStates?.lesson13ClozeChecked || false);
    setLesson13ReadingAnswers(target.exerciseStates?.lesson13ReadingAnswers || {});
    setLesson13ReadingChecked(target.exerciseStates?.lesson13ReadingChecked || false);
    setLesson13VocabAnswers(target.exerciseStates?.lesson13VocabAnswers || {});
    setLesson13VocabChecked(target.exerciseStates?.lesson13VocabChecked || false);
    setLesson13VennPlacements((target.exerciseStates?.lesson13VennPlacements as Record<string, 'mk_only' | 'shared' | 'uk_only'>) || {});
    setLesson13VennChecked(target.exerciseStates?.lesson13VennChecked || false);
    setLesson13PhraseAnswers(target.exerciseStates?.lesson13PhraseAnswers || {});
    setLesson13PhraseChecked(target.exerciseStates?.lesson13PhraseChecked || false);
    setLesson13ReflectionText(target.exerciseStates?.lesson13ReflectionText || '');
    setLesson13ReflectionCustom(target.exerciseStates?.lesson13ReflectionCustom || '');
    setLesson13ReflectionPrompt(target.exerciseStates?.lesson13ReflectionSelectedPrompt || 'prompt-1');

    setLesson15WarmupAnswers(target.exerciseStates?.lesson15WarmupAnswers || {});
    setLesson15WarmupChecked(target.exerciseStates?.lesson15WarmupChecked || false);
    setLesson15MatrixAnswers(target.exerciseStates?.lesson15MatrixAnswers || {});
    setLesson15MatrixChecked(target.exerciseStates?.lesson15MatrixChecked || false);
    setLesson15NuanceAnswers(target.exerciseStates?.lesson15NuanceAnswers || {});
    setLesson15NuanceChecked(target.exerciseStates?.lesson15NuanceChecked || false);
    setLesson15TreasureAnswers(target.exerciseStates?.lesson15TreasureAnswers || {});
    setLesson15TreasureChecked(target.exerciseStates?.lesson15TreasureChecked || false);
    setLesson15QuizAnswers(target.exerciseStates?.lesson15ReadingQuizAnswers || {});
    setLesson15QuizChecked(target.exerciseStates?.lesson15ReadingQuizChecked || false);
    setLesson15MultiAnswers(target.exerciseStates?.lesson15MultiDerivAnswers || {});
    setLesson15MultiChecked(target.exerciseStates?.lesson15MultiDerivChecked || false);
    setLesson15HobbiesText(target.exerciseStates?.lesson15HobbiesText || '');
    setLesson15HobbyChosen(target.exerciseStates?.lesson15HobbyChosen || 'hobby-gaming');
    setLesson15Checklist(target.exerciseStates?.lesson15ChecklistSelected || []);

    setLesson16ScaleAnswers((target.exerciseStates?.lesson16ScaleAnswers as Record<string, PreferenceTier>) || {});
    setLesson16ScaleChecked(target.exerciseStates?.lesson16ScaleChecked || false);
    setLesson16StructureAnswers(target.exerciseStates?.lesson16StructureAnswers || {});
    setLesson16StructureChecked(target.exerciseStates?.lesson16StructureChecked || false);
    setLesson16NuanceAnswers(target.exerciseStates?.lesson16NuanceAnswers || {});
    setLesson16NuanceChecked(target.exerciseStates?.lesson16NuanceChecked || false);
    setLesson16GerundAnswers(target.exerciseStates?.lesson16GerundAnswers || {});
    setLesson16GerundChecked(target.exerciseStates?.lesson16GerundChecked || false);
    setLesson16QuizAnswers(target.exerciseStates?.lesson16GerundQuizAnswers || {});
    setLesson16QuizChecked(target.exerciseStates?.lesson16GerundQuizChecked || false);
    setLesson16InterviewCategory(target.exerciseStates?.lesson16InterviewCategory || 'sport');
    setLesson16EnjoyText(target.exerciseStates?.lesson16EnjoyText || '');
    setLesson16CantStandText(target.exerciseStates?.lesson16CantStandText || '');
    setLesson16ComparativeText(target.exerciseStates?.lesson16ComparativeText || '');
    setLesson16Checklist(target.exerciseStates?.lesson16ChecklistSelected || []);

    setLesson17StanceAnswers((target.exerciseStates?.lesson17StanceAnswers as Record<string, DebateStance>) || {});
    setLesson17CardNotes(target.exerciseStates?.lesson17CardNotes || {});
    setLesson17CompletedCards(target.exerciseStates?.lesson17CompletedCards || []);
    setLesson17PhrasesQuizAnswers(target.exerciseStates?.lesson17PhrasesQuizAnswers || {});
    setLesson17PhrasesQuizChecked(target.exerciseStates?.lesson17PhrasesQuizChecked || false);
    setLesson17MatchingAnswers(target.exerciseStates?.lesson17MatchingAnswers || {});
    setLesson17MatchingChecked(target.exerciseStates?.lesson17MatchingChecked || false);
    setLesson17ActiveCardId(target.exerciseStates?.lesson17ActiveCardId || 'card-1');
    setLesson17SpeakingTime(target.exerciseStates?.lesson17SpeakingTime || 0);
    setLesson17ChecklistSelected(target.exerciseStates?.lesson17ChecklistSelected || []);

    setLesson20MatchingAnswers(target.exerciseStates?.lesson20CollocationMatchingAnswers || {});
    setLesson20MatchingChecked(target.exerciseStates?.lesson20CollocationMatchingChecked || false);
    setLesson20GapAnswers(target.exerciseStates?.lesson20CollocationGapAnswers || {});
    setLesson20GapChecked(target.exerciseStates?.lesson20CollocationGapChecked || false);
    setLesson20DilemmaAnswers(target.exerciseStates?.lesson20DilemmaAnswers || {});
    setLesson20DilemmaChecked(target.exerciseStates?.lesson20DilemmaChecked || false);
    setLesson26CategoriesAnswers(target.exerciseStates?.lesson26CategoriesAnswers || {});
    setLesson26CategoriesChecked(target.exerciseStates?.lesson26CategoriesChecked || false);
    setLesson26DialogueAnswers(target.exerciseStates?.lesson26DialogueAnswers || {});
    setLesson26DialogueChecked(target.exerciseStates?.lesson26DialogueChecked || false);
    setLesson26SpeakingNotes(target.exerciseStates?.lesson26SpeakingNotes || {});
    setLesson26ActiveSpeakingId(target.exerciseStates?.lesson26ActiveSpeakingId || 'sp-1');
    setLesson26PersonalSentence(target.exerciseStates?.lesson26PersonalSentence || '');
    setLesson26ChecklistSelected(target.exerciseStates?.lesson26ChecklistSelected || ['chk-1', 'chk-2', 'chk-3', 'chk-4']);
    setLesson26QuizAnswers(target.exerciseStates?.lesson26QuizAnswers || {});
    setLesson26QuizChecked(target.exerciseStates?.lesson26QuizChecked || false);
    setHalloweenState(target.exerciseStates?.halloweenEscapeState || DEFAULT_HALLOWEEN_STATE);

    if (target.activeUnitId && CURRICULUM_UNITS[target.activeUnitId]) {
      setActiveUnitId(target.activeUnitId);
    }
  };

  const handleCreateProfile = (name: string) => {
    const newAcc = createNewUserProfile(name);
    setProfiles(loadAllProfiles());
    handleSwitchProfile(newAcc.id);
  };

  const handleUpdateProfileName = (newName: string) => {
    const updated = updateProfileName(activeProfile.id, newName);
    setProfiles(loadAllProfiles());
    setActiveProfile(updated);
    setProfile(updated.profile);
  };

  const handleDeleteProfile = (userId: string) => {
    const { remainingProfiles, newActive } = deleteUserProfile(userId);
    setProfiles(remainingProfiles);
    handleSwitchProfile(newActive.id);
  };

  const handleResetProfile = (userId: string) => {
    const resetAcc = resetProfileScores(userId);
    setProfiles(loadAllProfiles());
    if (userId === activeProfile.id) {
      handleSwitchProfile(resetAcc.id);
    }
  };

  // Badges and Overall Mastery
  const unitBadges = calculateUnitBadges(scores, activeProfile?.unitScores || {}, profile, activeUnitId);
  const overallMastery = calculateOverallMastery(unitBadges);

  const handleSelectUnit = (unitId: string) => {
    if (unitId === activeUnitId) return;
    setActiveUnitId(unitId);
    const targetUnit = CURRICULUM_UNITS[unitId] || CURRICULUM_UNITS.unit7;

    // Check if the user has previously recorded scores for this unit
    const unitScoreRec = activeProfile?.unitScores?.[unitId];
    if (unitScoreRec) {
      setScores((prev) => ({
        ...prev,
        sortingScore: unitScoreRec.sortingScore,
        sortingTotal: unitScoreRec.sortingTotal,
        sortingCompleted: unitScoreRec.sortingCompleted,
        readingScore: unitScoreRec.readingScore,
        readingTotal: unitScoreRec.readingTotal,
        readingCompleted: unitScoreRec.readingCompleted,
        flashcardsMastered: unitScoreRec.flashcardsMastered,
        sortingTotalInitial: getInitialSortingTotal(targetUnit),
        readingTotalInitial: getInitialReadingTotal(targetUnit),
        listeningTotal: getInitialListeningTotal(targetUnit),
        lesson4ClozeTotal: getInitialClozeTotal(targetUnit),
        lesson4QuizTotal: getInitialQuizTotal(targetUnit),
        lesson5TimeTotal: getInitialTimeTotal(targetUnit),
        lesson5TenseTotal: getInitialTenseTotal(targetUnit),
        lesson5QuickFireTotal: getInitialQuickFireTotal(targetUnit),
        lesson6CitySkiesTotal: getInitialCitySkiesTotal(targetUnit),
        lesson6DialogueTotal: getInitialDialogueTotal(targetUnit),
        lesson6SpeakingTotal: getInitialSpeakingTotal(targetUnit),
        lesson7CompoundSortTotal: getInitialCompoundSortTotal(targetUnit),
        lesson7NuancesTotal: getInitialNuancesTotal(targetUnit),
        lesson7PortraitTotal: getInitialPortraitTotal(targetUnit),
        lesson9RegisterSortTotal: getInitialLesson9RegisterSortTotal(targetUnit),
        lesson9NuancesTotal: getInitialLesson9NuancesTotal(targetUnit),
        lesson9InvitationTotal: getInitialLesson9InvitationTotal(targetUnit),
        lesson11AdjectiveSortTotal: getInitialLesson11AdjectiveSortTotal(targetUnit),
        lesson11NuancesTotal: getInitialLesson11NuancesTotal(targetUnit),
        lesson11WorkshopTotal: getInitialLesson11WorkshopTotal(targetUnit),
        lesson13SymbolsTotal: getInitialLesson13SymbolsTotal(targetUnit),
        lesson13ReadingTotal: getInitialLesson13ReadingTotal(targetUnit),
        lesson13VennStudioTotal: getInitialLesson13VennStudioTotal(targetUnit),
        lesson15SuffixTotal: getInitialLesson15SuffixTotal(targetUnit),
        lesson15TreasureTotal: getInitialLesson15TreasureTotal(targetUnit),
        lesson15CreativeTotal: getInitialLesson15CreativeTotal(targetUnit),
        lesson16PreferenceTotal: getInitialLesson16PreferenceTotal(targetUnit),
        lesson16GerundTotal: getInitialLesson16GerundTotal(targetUnit),
        lesson16InterviewTotal: getInitialLesson16InterviewTotal(targetUnit),
        lesson20CollocationsTotal: getInitialLesson20CollocationsTotal(targetUnit),
        lesson20HabitDilemmasTotal: getInitialLesson20HabitDilemmasTotal(targetUnit),
        lesson20PlannerTotal: getInitialLesson20PlannerTotal(targetUnit),
        lesson26CategoriesTotal: getInitialLesson26CategoriesTotal(targetUnit),
        lesson26DialoguesTotal: getInitialLesson26DialoguesTotal(targetUnit),
        lesson26SpeakingTotal: getInitialLesson26SpeakingTotal(targetUnit),
        lesson26QuizTotal: getInitialLesson26QuizTotal(targetUnit),
        halloweenTotal: getInitialHalloweenTotal(targetUnit),
      }));
    } else {
      // Preserve all accumulated scores so points are never lost across units
      setScores((prev) => ({
        ...prev,
        sortingTotal: getInitialSortingTotal(targetUnit),
        readingTotal: getInitialReadingTotal(targetUnit),
        listeningTotal: getInitialListeningTotal(targetUnit),
        lesson4ClozeTotal: getInitialClozeTotal(targetUnit),
        lesson4QuizTotal: getInitialQuizTotal(targetUnit),
        lesson5TimeTotal: getInitialTimeTotal(targetUnit),
        lesson5TenseTotal: getInitialTenseTotal(targetUnit),
        lesson5QuickFireTotal: getInitialQuickFireTotal(targetUnit),
        lesson6CitySkiesTotal: getInitialCitySkiesTotal(targetUnit),
        lesson6DialogueTotal: getInitialDialogueTotal(targetUnit),
        lesson6SpeakingTotal: getInitialSpeakingTotal(targetUnit),
        lesson7CompoundSortTotal: getInitialCompoundSortTotal(targetUnit),
        lesson7NuancesTotal: getInitialNuancesTotal(targetUnit),
        lesson7PortraitTotal: getInitialPortraitTotal(targetUnit),
        lesson9RegisterSortTotal: getInitialLesson9RegisterSortTotal(targetUnit),
        lesson9NuancesTotal: getInitialLesson9NuancesTotal(targetUnit),
        lesson9InvitationTotal: getInitialLesson9InvitationTotal(targetUnit),
        lesson11AdjectiveSortTotal: getInitialLesson11AdjectiveSortTotal(targetUnit),
        lesson11NuancesTotal: getInitialLesson11NuancesTotal(targetUnit),
        lesson11WorkshopTotal: getInitialLesson11WorkshopTotal(targetUnit),
        lesson13SymbolsTotal: getInitialLesson13SymbolsTotal(targetUnit),
        lesson13ReadingTotal: getInitialLesson13ReadingTotal(targetUnit),
        lesson13VennStudioTotal: getInitialLesson13VennStudioTotal(targetUnit),
        lesson15SuffixTotal: getInitialLesson15SuffixTotal(targetUnit),
        lesson15TreasureTotal: getInitialLesson15TreasureTotal(targetUnit),
        lesson15CreativeTotal: getInitialLesson15CreativeTotal(targetUnit),
        lesson16PreferenceTotal: getInitialLesson16PreferenceTotal(targetUnit),
        lesson16GerundTotal: getInitialLesson16GerundTotal(targetUnit),
        lesson16InterviewTotal: getInitialLesson16InterviewTotal(targetUnit),
        lesson17CardsTotal: getInitialLesson17CardsTotal(targetUnit),
        lesson17PhrasesTotal: getInitialLesson17PhrasesTotal(targetUnit),
        lesson17StudioTotal: getInitialLesson17StudioTotal(targetUnit),
        lesson20CollocationsTotal: getInitialLesson20CollocationsTotal(targetUnit),
        lesson20HabitDilemmasTotal: getInitialLesson20HabitDilemmasTotal(targetUnit),
        lesson20PlannerTotal: getInitialLesson20PlannerTotal(targetUnit),
        lesson26CategoriesTotal: getInitialLesson26CategoriesTotal(targetUnit),
        lesson26DialoguesTotal: getInitialLesson26DialoguesTotal(targetUnit),
        lesson26SpeakingTotal: getInitialLesson26SpeakingTotal(targetUnit),
        lesson26QuizTotal: getInitialLesson26QuizTotal(targetUnit),
        halloweenTotal: getInitialHalloweenTotal(targetUnit),
      }));
    }

    // Ensure valid active tab for unit
    if (unitId === 'unitKahoot') {
      if (
        activeTab !== 'tab-kahoot-arena' &&
        activeTab !== 'tab-kahoot-flashcards' &&
        activeTab !== 'tab-kahoot-study'
      ) {
        setActiveTab('tab-kahoot-arena');
      }
    } else if (unitId === 'unitHalloween') {
      if (
        activeTab !== 'tab-escape-story' &&
        activeTab !== 'tab-escape-flashcards' &&
        activeTab !== 'tab-escape-chambers' &&
        activeTab !== 'tab-escape-summary'
      ) {
        setActiveTab('tab-escape-story');
      }
    } else if (unitId === 'unit26') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-categories' &&
        activeTab !== 'tab-dialogues' &&
        activeTab !== 'tab-speaking' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit20') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-exercises' &&
        activeTab !== 'tab-healthy-week' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unitRevision') {
      if (
        activeTab !== 'tab-revision-flashcards' &&
        activeTab !== 'tab-study-guide' &&
        activeTab !== 'tab-revision-exercises' &&
        activeTab !== 'tab-revision-break' &&
        activeTab !== 'tab-revision-summary'
      ) {
        setActiveTab('tab-revision-flashcards');
      }
    } else if (unitId === 'unit17') {
      if (
        activeTab !== 'tab-speaking-cards' &&
        activeTab !== 'tab-debate-phrases' &&
        activeTab !== 'tab-speaking-studio' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-speaking-cards');
      }
    } else if (unitId === 'unit16') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-preference-scale' &&
        activeTab !== 'tab-gerund-practice' &&
        activeTab !== 'tab-interview-studio' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit15') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-suffix-matrix' &&
        activeTab !== 'tab-treasure-hunt' &&
        activeTab !== 'tab-creative-studio' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit13') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-symbols' &&
        activeTab !== 'tab-reading' &&
        activeTab !== 'tab-venn' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit11') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-adjectives-sort' &&
        activeTab !== 'tab-nuances' &&
        activeTab !== 'tab-workshop' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit9') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-register-sort' &&
        activeTab !== 'tab-nuances' &&
        activeTab !== 'tab-invitations' &&
        activeTab !== 'tab-summary' &&
        activeTab !== 'tab-revision-break'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit7') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-compounds' &&
        activeTab !== 'tab-nuances' &&
        activeTab !== 'tab-portrait' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit6') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-city-skies' &&
        activeTab !== 'tab-dialogue' &&
        activeTab !== 'tab-speaking' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit5') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-time-indicators' &&
        activeTab !== 'tab-tense-choice' &&
        activeTab !== 'tab-quick-fire' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit4') {
      if (
        activeTab !== 'tab-flashcards' &&
        activeTab !== 'tab-cloze' &&
        activeTab !== 'tab-quiz' &&
        activeTab !== 'tab-summary'
      ) {
        setActiveTab('tab-flashcards');
      }
    } else if (unitId === 'unit3') {
      if (
        activeTab === 'tab-gaps' ||
        activeTab === 'tab-unscramble' ||
        activeTab === 'tab-cloze' ||
        activeTab === 'tab-quiz' ||
        activeTab === 'tab-time-indicators' ||
        activeTab === 'tab-tense-choice' ||
        activeTab === 'tab-quick-fire' ||
        activeTab === 'tab-summary'
      ) {
        setActiveTab('tab-collocations');
      } else if (activeTab === 'tab-profile') {
        setActiveTab('tab-reflection');
      }
    } else if (unitId === 'unit2') {
      if (
        activeTab === 'tab-gaps' ||
        activeTab === 'tab-profile' ||
        activeTab === 'tab-collocations' ||
        activeTab === 'tab-listening' ||
        activeTab === 'tab-cloze' ||
        activeTab === 'tab-quiz' ||
        activeTab === 'tab-time-indicators' ||
        activeTab === 'tab-tense-choice' ||
        activeTab === 'tab-quick-fire' ||
        activeTab === 'tab-summary'
      ) {
        setActiveTab('tab-unscramble');
      }
    } else {
      if (
        activeTab === 'tab-unscramble' ||
        activeTab === 'tab-reflection' ||
        activeTab === 'tab-collocations' ||
        activeTab === 'tab-listening' ||
        activeTab === 'tab-cloze' ||
        activeTab === 'tab-quiz' ||
        activeTab === 'tab-time-indicators' ||
        activeTab === 'tab-tense-choice' ||
        activeTab === 'tab-quick-fire' ||
        activeTab === 'tab-summary'
      ) {
        setActiveTab('tab-gaps');
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#e0f2fe] via-[#e8f4fd] to-[#dbeafe] text-slate-900 pb-16 relative overflow-x-hidden">
      {/* Subtle, playful rounded background geometry */}
      <div className="fixed top-8 left-6 w-72 h-72 rounded-full bg-white/50 blur-2xl pointer-events-none -z-10" />
      <div className="fixed top-1/4 right-8 w-96 h-96 rounded-full bg-sky-200/50 blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-12 left-1/4 w-80 h-80 rounded-full bg-amber-100/40 blur-3xl pointer-events-none -z-10" />

      {/* Playful floating subtle geometric shapes */}
      <div className="fixed top-24 right-1/4 w-12 h-12 rounded-2xl bg-amber-200/30 rotate-12 pointer-events-none -z-10" />
      <div className="fixed bottom-36 left-12 w-14 h-14 rounded-full border-4 border-white/40 pointer-events-none -z-10" />
      <div className="fixed top-2/3 right-16 w-8 h-8 rounded-full bg-rose-200/30 pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 relative z-10">
        {/* Navigation & Header */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          units={CURRICULUM_UNITS}
          activeUnitId={activeUnitId}
          onSelectUnit={handleSelectUnit}
          activeProfile={activeProfile}
          unitBadges={unitBadges}
          overallMastery={overallMastery}
          profiles={profiles}
          onSwitchProfile={handleSwitchProfile}
          onCreateProfile={handleCreateProfile}
          onUpdateProfileName={handleUpdateProfileName}
          onDeleteProfile={handleDeleteProfile}
          onResetProfile={handleResetProfile}
          onRefreshProfiles={() => setProfiles(loadAllProfiles())}
          scores={{
            ...scores,
            flashcardsTotal: currentUnit.flashcards.length,
          }}
          isTranslateBarOpen={isTranslateBarOpen}
          onToggleTranslateBar={toggleTranslateBar}
        />

        {/* AI Capability Feature: Translate & Pedagogical Nuance Bar */}
        <AITranslateBar
          activeUnitId={activeUnitId}
          isOpen={isTranslateBarOpen}
          onToggleOpen={toggleTranslateBar}
          onClose={() => setIsTranslateBarOpen(false)}
        />

        {/* Tab 1: Flashcards / Grammar Guide */}
        {activeTab === 'tab-flashcards' && (
          <main id="tab-flashcards-pane" className="animate-in fade-in duration-200">
            <FlashcardsTab
              key={activeUnitId}
              flashcards={currentUnit.flashcards}
              isStudyOnly={activeUnitId === 'unit4' || activeUnitId === 'unit5'}
              onMasterCountChange={
                activeUnitId === 'unit4' || activeUnitId === 'unit5'
                  ? undefined
                  : handleMasterCountChange
              }
            />
          </main>
        )}

        {/* Tab 2: Categorization (Unit 1) OR Rule Sorter (Unit 2) OR Relationship Sorter (Unit 3) */}
        {activeTab === 'tab-sorting' && (
          <main id="tab-sorting-pane" className="animate-in fade-in duration-200">
            {activeUnitId === 'unit3' ? (
              <RelationshipSorterTab
                key={`unit3-sorter-${activeUnitId}`}
                currentUnit={currentUnit}
                onScoreUpdate={handleSortingScoreUpdate}
                onNextTab={() => setActiveTab('tab-collocations')}
              />
            ) : activeUnitId === 'unit2' && currentUnit.ruleSorting ? (
              <RuleSignalSorterTab
                key={`unit2-rules-${activeUnitId}`}
                currentUnit={currentUnit}
                onScoreUpdate={handleSortingScoreUpdate}
                onNextTab={() => setActiveTab('tab-unscramble')}
              />
            ) : currentUnit.sorting ? (
              <CategorizationTab
                key={`unit1-cat-${activeUnitId}`}
                sortingData={currentUnit.sorting}
                onScoreUpdate={handleSortingScoreUpdate}
              />
            ) : null}
          </main>
        )}

        {/* Tab 3: Reading Gap-Fill (Unit 1) */}
        {activeTab === 'tab-gaps' && activeUnitId === 'unit1' && (
          <main id="tab-gaps-pane" className="animate-in fade-in duration-200">
            <ReadingGapFillTab
              key={activeUnitId}
              readingData={currentUnit.reading}
              onScoreUpdate={handleReadingScoreUpdate}
            />
          </main>
        )}

        {/* Tab 3: Sentence Unscrambler (Unit 2) */}
        {activeTab === 'tab-unscramble' && activeUnitId === 'unit2' && (
          <main id="tab-unscramble-pane" className="animate-in fade-in duration-200">
            <SentenceUnscramblerTab
              key={`unscramble-${activeUnitId}`}
              currentUnit={currentUnit}
              onScoreUpdate={handleReadingScoreUpdate}
              onNextTab={() => setActiveTab('tab-reflection')}
            />
          </main>
        )}

        {/* Tab 3: Collocation Cloze Builder (Unit 3) */}
        {activeTab === 'tab-collocations' && activeUnitId === 'unit3' && (
          <main id="tab-collocations-pane" className="animate-in fade-in duration-200">
            <CollocationClozeTab
              key={`collocations-${activeUnitId}`}
              currentUnit={currentUnit}
              onScoreUpdate={handleReadingScoreUpdate}
              onNextTab={() => setActiveTab('tab-listening')}
            />
          </main>
        )}

        {/* Tab 4: Listening Comprehension & Quiz (Unit 3) */}
        {activeTab === 'tab-listening' && activeUnitId === 'unit3' && (
          <main id="tab-listening-pane" className="animate-in fade-in duration-200">
            <ListeningComprehensionTab
              key={`listening-${activeUnitId}`}
              currentUnit={currentUnit}
              onScoreUpdate={handleListeningScoreUpdate}
              onNextTab={() => setActiveTab('tab-reflection')}
            />
          </main>
        )}

        {/* Tab 4: Reflection (Unit 2 Habit or Unit 3 Friendship) */}
        {activeTab === 'tab-reflection' && activeUnitId === 'unit3' && (
          <main id="tab-reflection-unit3-pane" className="animate-in fade-in duration-200">
            <FriendshipReflectionTab
              key={`reflection-unit3-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onProfileUpdate={setProfile}
            />
          </main>
        )}

        {activeTab === 'tab-reflection' && activeUnitId === 'unit2' && (
          <main id="tab-reflection-pane" className="animate-in fade-in duration-200">
            <HabitReflectionTab
              key={`reflection-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onProfileUpdate={setProfile}
            />
          </main>
        )}

        {/* Final Tab: Profile & Submission (Unit 1 only) */}
        {activeTab === 'tab-profile' && activeUnitId === 'unit1' && (
          <main id="tab-profile-pane" className="animate-in fade-in duration-200">
            <ProfileAvatarTab
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onProfileUpdate={setProfile}
            />
          </main>
        )}

        {/* Lesson 4 Exercise 2: Text with Fill in the Blanks */}
        {activeTab === 'tab-cloze' && activeUnitId === 'unit4' && (
          <main id="tab-cloze-unit4-pane" className="animate-in fade-in duration-200">
            <Lesson4FillInBlanksTab
              key={`cloze-${activeUnitId}`}
              currentUnit={currentUnit}
              savedAnswers={lesson4ClozeAnswers}
              savedChecked={lesson4ClozeChecked}
              onSaveAnswers={(newAnswers, hasChecked, score, total, completed) => {
                setLesson4ClozeAnswers(newAnswers);
                setLesson4ClozeChecked(hasChecked);
                handleLesson4ClozeScoreUpdate(score, total, completed);
              }}
              onScoreUpdate={handleLesson4ClozeScoreUpdate}
              onNextTab={() => setActiveTab('tab-quiz')}
            />
          </main>
        )}

        {/* Lesson 4 Exercise 3: Quiz */}
        {activeTab === 'tab-quiz' && activeUnitId === 'unit4' && (
          <main id="tab-quiz-unit4-pane" className="animate-in fade-in duration-200">
            <Lesson4QuizTab
              key={`quiz-${activeUnitId}`}
              currentUnit={currentUnit}
              savedAnswers={lesson4QuizAnswers}
              onSaveAnswers={(newAnswers, score, total, completed) => {
                setLesson4QuizAnswers(newAnswers);
                handleLesson4QuizScoreUpdate(score, total, completed);
              }}
              onScoreUpdate={handleLesson4QuizScoreUpdate}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 4 Summary & Submit */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit4' && (
          <main id="tab-summary-unit4-pane" className="animate-in fade-in duration-200">
            <Lesson4SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onProfileUpdate={setProfile}
            />
          </main>
        )}

        {/* Lesson 5 Exercise 2: Time Expressions & Indicators */}
        {activeTab === 'tab-time-indicators' && activeUnitId === 'unit5' && (
          <main id="tab-time-indicators-unit5-pane" className="animate-in fade-in duration-200">
            <Lesson5TimeIndicatorsTab
              key={`time-indicators-${activeUnitId}`}
              currentUnit={currentUnit}
              savedForSince={lesson5TimeAnswers?.forSince}
              savedGaps={lesson5TimeAnswers?.gapAnswers}
              onSaveProgress={(forSinceAnswers, gapAnswers, score, total, completed) => {
                setLesson5TimeAnswers({ forSince: forSinceAnswers, gapAnswers });
                setLesson5TimeChecked(completed);
                handleLesson5TimeScoreUpdate(score, total, completed);
              }}
              onScoreUpdate={handleLesson5TimeScoreUpdate}
              onNextTab={() => setActiveTab('tab-tense-choice')}
            />
          </main>
        )}

        {/* Lesson 5 Exercise 3: Tense Choice Challenge */}
        {activeTab === 'tab-tense-choice' && activeUnitId === 'unit5' && (
          <main id="tab-tense-choice-unit5-pane" className="animate-in fade-in duration-200">
            <Lesson5TenseChoiceTab
              key={`tense-choice-${activeUnitId}`}
              currentUnit={currentUnit}
              savedAnswers={lesson5TenseAnswers}
              onSaveAnswers={(newAnswers, score, total, completed) => {
                setLesson5TenseAnswers(newAnswers);
                setLesson5TenseChecked(completed);
                handleLesson5TenseScoreUpdate(score, total, completed);
              }}
              onScoreUpdate={handleLesson5TenseScoreUpdate}
              onNextTab={() => setActiveTab('tab-quick-fire')}
            />
          </main>
        )}

        {/* Lesson 5 Exercise 4: Quick-Fire Dialogue Challenge */}
        {activeTab === 'tab-quick-fire' && activeUnitId === 'unit5' && (
          <main id="tab-quick-fire-unit5-pane" className="animate-in fade-in duration-200">
            <Lesson5QuickFireTab
              key={`quick-fire-${activeUnitId}`}
              currentUnit={currentUnit}
              savedAnswers={lesson5QuickFireAnswers}
              onSaveAnswers={(newAnswers, score, total, completed) => {
                setLesson5QuickFireAnswers(newAnswers);
                setLesson5QuickFireChecked(completed);
                handleLesson5QuickFireScoreUpdate(score, total, completed);
              }}
              onScoreUpdate={handleLesson5QuickFireScoreUpdate}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 5 Summary & Submit */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit5' && (
          <main id="tab-summary-unit5-pane" className="animate-in fade-in duration-200">
            <Lesson5SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onProfileUpdate={setProfile}
            />
          </main>
        )}

        {/* Lesson 6 Exercise 4: Travelling Through City Skies */}
        {activeTab === 'tab-city-skies' && activeUnitId === 'unit6' && (
          <main id="tab-city-skies-unit6-pane" className="animate-in fade-in duration-200">
            <Lesson6CitySkiesTab
              key={`city-skies-${activeUnitId}`}
              currentUnit={currentUnit}
              savedAnswers={lesson6CitySkiesAnswers}
              savedChecked={lesson6CitySkiesChecked}
              onSaveAnswers={(newAnswers, hasChecked, score, total, completed) => {
                setLesson6CitySkiesAnswers(newAnswers);
                setLesson6CitySkiesChecked(hasChecked);
                handleLesson6CitySkiesScoreUpdate(score, total, completed);
              }}
              onScoreUpdate={handleLesson6CitySkiesScoreUpdate}
              onNextTab={() => setActiveTab('tab-dialogue')}
            />
          </main>
        )}

        {/* Lesson 6 Exercise 5: Kate & Elena Chester Dialogue */}
        {activeTab === 'tab-dialogue' && activeUnitId === 'unit6' && (
          <main id="tab-dialogue-unit6-pane" className="animate-in fade-in duration-200">
            <Lesson6DialogueTab
              key={`dialogue-${activeUnitId}`}
              currentUnit={currentUnit}
              savedAnswers={lesson6DialogueAnswers}
              savedChecked={lesson6DialogueChecked}
              onSaveAnswers={(newAnswers, hasChecked, score, total, completed) => {
                setLesson6DialogueAnswers(newAnswers);
                setLesson6DialogueChecked(hasChecked);
                handleLesson6DialogueScoreUpdate(score, total, completed);
              }}
              onScoreUpdate={handleLesson6DialogueScoreUpdate}
              onNextTab={() => setActiveTab('tab-speaking')}
            />
          </main>
        )}

        {/* Lesson 6 Exercise 6: Imaginative Speaking */}
        {activeTab === 'tab-speaking' && activeUnitId === 'unit6' && (
          <main id="tab-speaking-unit6-pane" className="animate-in fade-in duration-200">
            <Lesson6SpeakingTab
              key={`speaking-${activeUnitId}`}
              currentUnit={currentUnit}
              savedResponses={lesson6SpeakingResponses}
              savedFavoriteId={lesson6SpeakingFavorite}
              onSaveResponses={(newResponses, favoriteId, score, total, completed) => {
                setLesson6SpeakingResponses(newResponses);
                setLesson6SpeakingFavorite(favoriteId);
                handleLesson6SpeakingScoreUpdate(score, total, completed);
              }}
              onScoreUpdate={handleLesson6SpeakingScoreUpdate}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 6 Summary & Submit */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit6' && (
          <main id="tab-summary-unit6-pane" className="animate-in fade-in duration-200">
            <Lesson6SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onProfileUpdate={setProfile}
            />
          </main>
        )}

        {/* Lesson 7 & 8: Compound Adjectives & Trait Classification */}
        {activeTab === 'tab-compounds' && activeUnitId === 'unit7' && currentUnit.lesson7CompoundSort && (
          <main id="tab-compounds-unit7-pane" className="animate-in fade-in duration-200">
            <Lesson7CompoundSortTab
              key={`compounds-${activeUnitId}`}
              config={currentUnit.lesson7CompoundSort}
              onComplete={handleLesson7CompoundSortComplete}
              onNextTab={() => setActiveTab('tab-nuances')}
            />
          </main>
        )}

        {/* Lesson 7 & 8: Language Nuances & Dilemmas */}
        {activeTab === 'tab-nuances' && activeUnitId === 'unit7' && currentUnit.lesson7Nuances && (
          <main id="tab-nuances-unit7-pane" className="animate-in fade-in duration-200">
            <Lesson7NuancesTab
              key={`nuances-${activeUnitId}`}
              config={currentUnit.lesson7Nuances}
              onComplete={handleLesson7NuancesComplete}
              onNextTab={() => setActiveTab('tab-portrait')}
            />
          </main>
        )}

        {/* Lesson 7 & 8: Personality Portrait & Essay/Photo Submission */}
        {activeTab === 'tab-portrait' && activeUnitId === 'unit7' && currentUnit.lesson7Portrait && (
          <main id="tab-portrait-unit7-pane" className="animate-in fade-in duration-200">
            <Lesson7PortraitTab
              key={`portrait-${activeUnitId}`}
              config={currentUnit.lesson7Portrait}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onComplete={handleLesson7PortraitComplete}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 7 & 8: Summary & Teacher Submission */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit7' && (
          <main id="tab-summary-unit7-pane" className="animate-in fade-in duration-200">
            <Lesson7SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
            />
          </main>
        )}

        {/* Lesson 9: Register & Event Sorter */}
        {activeTab === 'tab-register-sort' && activeUnitId === 'unit9' && currentUnit.lesson9RegisterSort && (
          <main id="tab-register-sort-unit9-pane" className="animate-in fade-in duration-200">
            <Lesson9RegisterSortTab
              key={`regsort-${activeUnitId}`}
              config={currentUnit.lesson9RegisterSort}
              savedExpressionAnswers={lesson9RegisterSortAnswers}
              savedExpressionChecked={lesson9RegisterSortChecked}
              savedEventAnswers={lesson9EventAnswers}
              savedEventChecked={lesson9EventChecked}
              onSaveState={(exprs, exprsChecked, evts, evtsChecked) => {
                setLesson9RegisterSortAnswers(exprs);
                setLesson9RegisterSortChecked(exprsChecked);
                setLesson9EventAnswers(evts);
                setLesson9EventChecked(evtsChecked);
              }}
              onComplete={handleLesson9RegisterSortComplete}
              onNextTab={() => setActiveTab('tab-nuances')}
            />
          </main>
        )}

        {/* Lesson 9: Nuances & Dialogues */}
        {activeTab === 'tab-nuances' && activeUnitId === 'unit9' && currentUnit.lesson9Nuances && (
          <main id="tab-nuances-unit9-pane" className="animate-in fade-in duration-200">
            <Lesson9NuancesTab
              key={`nuances-${activeUnitId}`}
              config={currentUnit.lesson9Nuances}
              savedDilemmaAnswers={lesson9NuanceAnswers}
              savedDilemmaChecked={lesson9NuanceChecked}
              savedDialogueAnswers={lesson9DialogueAnswers}
              savedDialogueChecked={lesson9DialogueChecked}
              onSaveState={(dilemmas, dChecked, dialogues, dialChecked) => {
                setLesson9NuanceAnswers(dilemmas);
                setLesson9NuanceChecked(dChecked);
                setLesson9DialogueAnswers(dialogues);
                setLesson9DialogueChecked(dialChecked);
              }}
              onComplete={handleLesson9NuancesComplete}
              onNextTab={() => setActiveTab('tab-invitations')}
            />
          </main>
        )}

        {/* Lesson 9: Invitation Writing Studio */}
        {activeTab === 'tab-invitations' && activeUnitId === 'unit9' && currentUnit.lesson9Invitation && (
          <main id="tab-invitations-unit9-pane" className="animate-in fade-in duration-200">
            <Lesson9InvitationWorkshopTab
              key={`invitations-${activeUnitId}`}
              config={currentUnit.lesson9Invitation}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onComplete={handleLesson9InvitationComplete}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 9: Summary & Teacher Submission */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit9' && (
          <main id="tab-summary-unit9-pane" className="animate-in fade-in duration-200">
            <Lesson9SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onGoToRevisionBreak={() => setActiveTab('tab-revision-break')}
            />
          </main>
        )}

        {/* Lesson 11: Adjective & Intensifier Matrix */}
        {activeTab === 'tab-adjectives-sort' && activeUnitId === 'unit11' && currentUnit.lesson11AdjectiveSort && (
          <main id="tab-adjectives-sort-unit11-pane" className="animate-in fade-in duration-200">
            <Lesson11AdjectiveSortTab
              key={`adjsort-${activeUnitId}`}
              config={currentUnit.lesson11AdjectiveSort}
              savedAdjectiveAnswers={lesson11AdjectiveAnswers}
              savedAdjectiveChecked={lesson11AdjectiveChecked}
              savedIntensifierAnswers={lesson11IntensifierAnswers}
              savedIntensifierChecked={lesson11IntensifierChecked}
              onSaveState={(adjAnswers, adjChecked, intAnswers, intChecked) => {
                setLesson11AdjectiveAnswers(adjAnswers);
                setLesson11AdjectiveChecked(adjChecked);
                setLesson11IntensifierAnswers(intAnswers);
                setLesson11IntensifierChecked(intChecked);
              }}
              onComplete={handleLesson11AdjectiveSortComplete}
              onNextTab={() => setActiveTab('tab-nuances')}
            />
          </main>
        )}

        {/* Lesson 11: Nuances & Dialogues */}
        {activeTab === 'tab-nuances' && activeUnitId === 'unit11' && currentUnit.lesson11Nuances && (
          <main id="tab-nuances-unit11-pane" className="animate-in fade-in duration-200">
            <Lesson11NuancesTab
              key={`nuances-${activeUnitId}`}
              config={currentUnit.lesson11Nuances}
              savedDilemmaAnswers={lesson11NuanceAnswers}
              savedDilemmaChecked={lesson11NuanceChecked}
              savedDialogueAnswers={lesson11DialogueAnswers}
              savedDialogueChecked={lesson11DialogueChecked}
              onSaveState={(dilemmas, dChecked, dialogues, dialChecked) => {
                setLesson11NuanceAnswers(dilemmas);
                setLesson11NuanceChecked(dChecked);
                setLesson11DialogueAnswers(dialogues);
                setLesson11DialogueChecked(dialChecked);
              }}
              onComplete={handleLesson11NuancesComplete}
              onNextTab={() => setActiveTab('tab-workshop')}
            />
          </main>
        )}

        {/* Lesson 11: Communicative Experience Studio */}
        {activeTab === 'tab-workshop' && activeUnitId === 'unit11' && currentUnit.lesson11Workshop && (
          <main id="tab-workshop-unit11-pane" className="animate-in fade-in duration-200">
            <Lesson11ExperienceWorkshopTab
              key={`workshop-${activeUnitId}`}
              config={currentUnit.lesson11Workshop}
              profile={profile}
              savedTransformIntensifiers={lesson11TransformIntensifiers}
              savedTransformAdjectives={lesson11TransformAdjectives}
              savedTransformChecked={lesson11TransformChecked}
              savedComparativeAnswers={lesson11ComparativeAnswers}
              savedComparativeChecked={lesson11ComparativeChecked}
              savedReflectionText={lesson11ReflectionText}
              savedReflectionPrompt={lesson11ReflectionPrompt}
              onSaveState={(tInts, tAdjs, tChecked, cAnswers, cChecked, refText, refPrompt) => {
                setLesson11TransformIntensifiers(tInts);
                setLesson11TransformAdjectives(tAdjs);
                setLesson11TransformChecked(tChecked);
                setLesson11ComparativeAnswers(cAnswers);
                setLesson11ComparativeChecked(cChecked);
                setLesson11ReflectionText(refText);
                setLesson11ReflectionPrompt(refPrompt);
              }}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onComplete={handleLesson11WorkshopComplete}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 11: Summary & Submission */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit11' && (
          <main id="tab-summary-unit11-pane" className="animate-in fade-in duration-200">
            <Lesson11SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
            />
          </main>
        )}

        {/* Lesson 13: Symbols & Governments */}
        {activeTab === 'tab-symbols' && activeUnitId === 'unit13' && currentUnit.lesson13Symbols && (
          <main id="tab-symbols-unit13-pane" className="animate-in fade-in duration-200">
            <Lesson13SymbolsTab
              key={`symbols-${activeUnitId}`}
              config={currentUnit.lesson13Symbols}
              savedWalesAnswers={lesson13WalesAnswers}
              savedWalesChecked={lesson13WalesChecked}
              savedGovAnswers={lesson13GovAnswers}
              savedGovChecked={lesson13GovChecked}
              savedClozeAnswers={lesson13ClozeAnswers}
              savedClozeChecked={lesson13ClozeChecked}
              onSaveState={(wAnswers, wChecked, gAnswers, gChecked, cAnswers, cChecked) => {
                setLesson13WalesAnswers(wAnswers);
                setLesson13WalesChecked(wChecked);
                setLesson13GovAnswers(gAnswers);
                setLesson13GovChecked(gChecked);
                setLesson13ClozeAnswers(cAnswers);
                setLesson13ClozeChecked(cChecked);
              }}
              onComplete={handleLesson13SymbolsComplete}
              onNextTab={() => setActiveTab('tab-reading')}
            />
          </main>
        )}

        {/* Lesson 13: Flying the Flag Reading */}
        {activeTab === 'tab-reading' && activeUnitId === 'unit13' && currentUnit.lesson13Reading && (
          <main id="tab-reading-unit13-pane" className="animate-in fade-in duration-200">
            <Lesson13ReadingTab
              key={`reading-${activeUnitId}`}
              config={currentUnit.lesson13Reading}
              savedReadingAnswers={lesson13ReadingAnswers}
              savedReadingChecked={lesson13ReadingChecked}
              savedVocabAnswers={lesson13VocabAnswers}
              savedVocabChecked={lesson13VocabChecked}
              onSaveState={(rAnswers, rChecked, vAnswers, vChecked) => {
                setLesson13ReadingAnswers(rAnswers);
                setLesson13ReadingChecked(rChecked);
                setLesson13VocabAnswers(vAnswers);
                setLesson13VocabChecked(vChecked);
              }}
              onComplete={handleLesson13ReadingComplete}
              onNextTab={() => setActiveTab('tab-venn')}
            />
          </main>
        )}

        {/* Lesson 13: Intercultural Venn Studio */}
        {activeTab === 'tab-venn' && activeUnitId === 'unit13' && currentUnit.lesson13VennStudio && (
          <main id="tab-venn-unit13-pane" className="animate-in fade-in duration-200">
            <Lesson13VennStudioTab
              key={`venn-${activeUnitId}`}
              config={currentUnit.lesson13VennStudio}
              profile={profile}
              savedVennPlacements={lesson13VennPlacements}
              savedVennChecked={lesson13VennChecked}
              savedPhraseAnswers={lesson13PhraseAnswers}
              savedPhraseChecked={lesson13PhraseChecked}
              savedReflectionText={lesson13ReflectionText}
              savedReflectionCustom={lesson13ReflectionCustom}
              savedReflectionSelectedPrompt={lesson13ReflectionPrompt}
              onSaveState={(vPlacements, vChecked, pAnswers, pChecked, refText, refCustom, refPrompt) => {
                setLesson13VennPlacements(vPlacements);
                setLesson13VennChecked(vChecked);
                setLesson13PhraseAnswers(pAnswers);
                setLesson13PhraseChecked(pChecked);
                setLesson13ReflectionText(refText);
                setLesson13ReflectionCustom(refCustom);
                setLesson13ReflectionPrompt(refPrompt);
              }}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onComplete={handleLesson13VennStudioComplete}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 13: Summary & Submission */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit13' && (
          <main id="tab-summary-unit13-pane" className="animate-in fade-in duration-200">
            <Lesson13SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
            />
          </main>
        )}

        {/* Lesson 15: Suffix Matrix & Word Lab */}
        {activeTab === 'tab-suffix-matrix' && activeUnitId === 'unit15' && currentUnit.lesson15SuffixMatrix && (
          <main id="tab-suffix-matrix-unit15-pane" className="animate-in fade-in duration-200">
            <Lesson15SuffixMatrixTab
              key={`suffix-${activeUnitId}`}
              config={currentUnit.lesson15SuffixMatrix}
              savedWarmupAnswers={lesson15WarmupAnswers}
              savedWarmupChecked={lesson15WarmupChecked}
              savedMatrixAnswers={lesson15MatrixAnswers}
              savedMatrixChecked={lesson15MatrixChecked}
              savedNuanceAnswers={lesson15NuanceAnswers}
              savedNuanceChecked={lesson15NuanceChecked}
              onSaveState={(wAns, wChk, mAns, mChk, nAns, nChk) => {
                setLesson15WarmupAnswers(wAns);
                setLesson15WarmupChecked(wChk);
                setLesson15MatrixAnswers(mAns);
                setLesson15MatrixChecked(mChk);
                setLesson15NuanceAnswers(nAns);
                setLesson15NuanceChecked(nChk);
              }}
              onComplete={handleLesson15SuffixComplete}
              onNextTab={() => setActiveTab('tab-treasure-hunt')}
            />
          </main>
        )}

        {/* Lesson 15: Treasure Hunters Reading & Gap-Fill */}
        {activeTab === 'tab-treasure-hunt' && activeUnitId === 'unit15' && currentUnit.lesson15TreasureHunt && (
          <main id="tab-treasure-hunt-unit15-pane" className="animate-in fade-in duration-200">
            <Lesson15TreasureHuntTab
              key={`treasure-${activeUnitId}`}
              config={currentUnit.lesson15TreasureHunt}
              savedAnswers={lesson15TreasureAnswers}
              savedChecked={lesson15TreasureChecked}
              savedQuizAnswers={lesson15QuizAnswers}
              savedQuizChecked={lesson15QuizChecked}
              onSaveState={(tAns, tChk, qAns, qChk) => {
                setLesson15TreasureAnswers(tAns);
                setLesson15TreasureChecked(tChk);
                setLesson15QuizAnswers(qAns);
                setLesson15QuizChecked(qChk);
              }}
              onComplete={handleLesson15TreasureComplete}
              onNextTab={() => setActiveTab('tab-creative-studio')}
            />
          </main>
        )}

        {/* Lesson 15: Creative Studio & Multi-Derivation Quiz */}
        {activeTab === 'tab-creative-studio' && activeUnitId === 'unit15' && currentUnit.lesson15CreativeStudio && (
          <main id="tab-creative-studio-unit15-pane" className="animate-in fade-in duration-200">
            <Lesson15CreativeStudioTab
              key={`creative-${activeUnitId}`}
              config={currentUnit.lesson15CreativeStudio}
              studentProfile={profile}
              savedMultiAnswers={lesson15MultiAnswers}
              savedMultiChecked={lesson15MultiChecked}
              savedHobbiesText={lesson15HobbiesText}
              savedHobbyChosen={lesson15HobbyChosen}
              savedChecklist={lesson15Checklist}
              onSaveState={(mAns, mChk, hText, hChosen, chkList) => {
                setLesson15MultiAnswers(mAns);
                setLesson15MultiChecked(mChk);
                setLesson15HobbiesText(hText);
                setLesson15HobbyChosen(hChosen);
                setLesson15Checklist(chkList);
              }}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onComplete={handleLesson15CreativeComplete}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 15: Summary & Submission */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit15' && (
          <main id="tab-summary-unit15-pane" className="animate-in fade-in duration-200">
            <Lesson15SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
            />
          </main>
        )}

        {/* Lesson 16: Preference Scale & Grammatical Structure Lab */}
        {activeTab === 'tab-preference-scale' && activeUnitId === 'unit16' && currentUnit.lesson16PreferenceScale && (
          <main id="tab-preference-scale-unit16-pane" className="animate-in fade-in duration-200">
            <Lesson16PreferenceScaleTab
              key={`pref-${activeUnitId}`}
              config={currentUnit.lesson16PreferenceScale}
              savedScaleAnswers={lesson16ScaleAnswers}
              savedScaleChecked={lesson16ScaleChecked}
              savedStructureAnswers={lesson16StructureAnswers}
              savedStructureChecked={lesson16StructureChecked}
              savedNuanceAnswers={lesson16NuanceAnswers}
              savedNuanceChecked={lesson16NuanceChecked}
              onSaveState={(scAns, scChk, stAns, stChk, nuAns, nuChk) => {
                setLesson16ScaleAnswers(scAns);
                setLesson16ScaleChecked(scChk);
                setLesson16StructureAnswers(stAns);
                setLesson16StructureChecked(stChk);
                setLesson16NuanceAnswers(nuAns);
                setLesson16NuanceChecked(nuChk);
              }}
              onComplete={handleLesson16PreferenceComplete}
              onNextTab={() => setActiveTab('tab-gerund-practice')}
            />
          </main>
        )}

        {/* Lesson 16: Gerund Consolidation Workshop */}
        {activeTab === 'tab-gerund-practice' && activeUnitId === 'unit16' && currentUnit.lesson16GerundConsolidation && (
          <main id="tab-gerund-practice-unit16-pane" className="animate-in fade-in duration-200">
            <Lesson16GerundPracticeTab
              key={`gerund-${activeUnitId}`}
              config={currentUnit.lesson16GerundConsolidation}
              savedGerundAnswers={lesson16GerundAnswers}
              savedGerundChecked={lesson16GerundChecked}
              savedQuizAnswers={lesson16QuizAnswers}
              savedQuizChecked={lesson16QuizChecked}
              onSaveState={(gAns, gChk, qAns, qChk) => {
                setLesson16GerundAnswers(gAns);
                setLesson16GerundChecked(gChk);
                setLesson16QuizAnswers(qAns);
                setLesson16QuizChecked(qChk);
              }}
              onComplete={handleLesson16GerundComplete}
              onNextTab={() => setActiveTab('tab-interview-studio')}
            />
          </main>
        )}

        {/* Lesson 16: Pair Interview & Tastes Portfolio */}
        {activeTab === 'tab-interview-studio' && activeUnitId === 'unit16' && currentUnit.lesson16InterviewStudio && (
          <main id="tab-interview-studio-unit16-pane" className="animate-in fade-in duration-200">
            <Lesson16InterviewStudioTab
              key={`interview-${activeUnitId}`}
              config={currentUnit.lesson16InterviewStudio}
              savedCategory={lesson16InterviewCategory}
              savedEnjoyText={lesson16EnjoyText}
              savedCantStandText={lesson16CantStandText}
              savedComparativeText={lesson16ComparativeText}
              savedChecklist={lesson16Checklist}
              onSaveState={(cat, enj, cSt, comp, chk) => {
                setLesson16InterviewCategory(cat);
                setLesson16EnjoyText(enj);
                setLesson16CantStandText(cSt);
                setLesson16ComparativeText(comp);
                setLesson16Checklist(chk);
                setProfile((p) => ({
                  ...p,
                  unit16Reflection: {
                    chosenCategory: cat,
                    enjoyActivity: enj,
                    cantStandActivity: cSt,
                    comparativeEssay: comp,
                    preferenceVerbsUsed: [],
                    checklistCompleted: chk,
                  }
                }));
              }}
              onComplete={handleLesson16InterviewComplete}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 16: Summary & Submission */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit16' && (
          <main id="tab-summary-unit16-pane" className="animate-in fade-in duration-200">
            <Lesson16SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
            />
          </main>
        )}

        {/* Lesson 17: 10 Visual Speaking & Debate Cards */}
        {activeTab === 'tab-speaking-cards' && activeUnitId === 'unit17' && currentUnit.lesson17SpeakingCards && (
          <main id="tab-speaking-cards-unit17-pane" className="animate-in fade-in duration-200">
            <Lesson17SpeakingCardsTab
              key={`cards-${activeUnitId}`}
              config={currentUnit.lesson17SpeakingCards}
              stanceAnswers={lesson17StanceAnswers}
              cardNotes={lesson17CardNotes}
              completedCards={lesson17CompletedCards}
              onStanceChange={(cardId, stance) => {
                setLesson17StanceAnswers((prev) => ({ ...prev, [cardId]: stance }));
              }}
              onNotesChange={(cardId, notes) => {
                setLesson17CardNotes((prev) => ({ ...prev, [cardId]: notes }));
                setLesson17ActiveCardId(cardId);
              }}
              onToggleCardCompleted={(cardId) => {
                setLesson17CompletedCards((prev) =>
                  prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
                );
              }}
              onCompleteTask={handleLesson17CardsComplete}
              isCompleted={scores.lesson17CardsCompleted}
            />
          </main>
        )}

        {/* Lesson 17: Debate & Opinion Phrases Matrix */}
        {activeTab === 'tab-debate-phrases' && activeUnitId === 'unit17' && currentUnit.lesson17DebatePhrases && (
          <main id="tab-debate-phrases-unit17-pane" className="animate-in fade-in duration-200">
            <Lesson17DebatePhrasesTab
              key={`phrases-${activeUnitId}`}
              config={currentUnit.lesson17DebatePhrases}
              quizAnswers={lesson17PhrasesQuizAnswers}
              quizChecked={lesson17PhrasesQuizChecked}
              matchingAnswers={lesson17MatchingAnswers}
              matchingChecked={lesson17MatchingChecked}
              onQuizAnswer={(qId, idx) => setLesson17PhrasesQuizAnswers((prev) => ({ ...prev, [qId]: idx }))}
              onQuizCheck={() => setLesson17PhrasesQuizChecked(true)}
              onQuizReset={() => {
                setLesson17PhrasesQuizChecked(false);
                setLesson17PhrasesQuizAnswers({});
              }}
              onMatchingAnswer={(pId, cat) => setLesson17MatchingAnswers((prev) => ({ ...prev, [pId]: cat }))}
              onMatchingCheck={() => setLesson17MatchingChecked(true)}
              onMatchingReset={() => {
                setLesson17MatchingChecked(false);
                setLesson17MatchingAnswers({});
              }}
              onCompleteTask={handleLesson17PhrasesComplete}
              isCompleted={scores.lesson17PhrasesCompleted}
            />
          </main>
        )}

        {/* Lesson 17: Speaking Studio & Monologue */}
        {activeTab === 'tab-speaking-studio' && activeUnitId === 'unit17' && currentUnit.lesson17SpeakingStudio && currentUnit.lesson17SpeakingCards && (
          <main id="tab-speaking-studio-unit17-pane" className="animate-in fade-in duration-200">
            <Lesson17SpeakingStudioTab
              key={`studio-${activeUnitId}`}
              cardsConfig={currentUnit.lesson17SpeakingCards}
              studioConfig={currentUnit.lesson17SpeakingStudio}
              activeCardId={lesson17ActiveCardId || 'card-1'}
              stanceAnswers={lesson17StanceAnswers}
              cardNotes={lesson17CardNotes}
              checklistSelected={lesson17ChecklistSelected}
              speakingTimeSeconds={lesson17SpeakingTime}
              onSelectCard={(cId) => setLesson17ActiveCardId(cId)}
              onStanceChange={(cId, st) => setLesson17StanceAnswers((prev) => ({ ...prev, [cId]: st }))}
              onNotesChange={(cId, notes) => setLesson17CardNotes((prev) => ({ ...prev, [cId]: notes }))}
              onToggleChecklistItem={(item) => {
                setLesson17ChecklistSelected((prev) =>
                  prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
                );
              }}
              onSpeakingTimeChange={(time) => setLesson17SpeakingTime(time)}
              onCompleteTask={handleLesson17StudioComplete}
              isCompleted={scores.lesson17StudioCompleted}
            />
          </main>
        )}

        {/* Lesson 17: Summary & Submission */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit17' && (
          <main id="tab-summary-unit17-pane" className="animate-in fade-in duration-200">
            <Lesson17SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              completedCardsCount={lesson17CompletedCards.length}
              activeCardTopic={currentUnit.lesson17SpeakingCards?.cards.find((c) => c.id === lesson17ActiveCardId)?.topic}
              argumentNotes={lesson17CardNotes[lesson17ActiveCardId || 'card-1']}
            />
          </main>
        )}

        {/* Lesson 20: Tab 1 - Flashcards & Lifestyle Vocabulary Guide */}
        {activeTab === 'tab-flashcards' && activeUnitId === 'unit20' && (
          <main id="tab-flashcards-unit20-pane" className="animate-in fade-in duration-200">
            <FlashcardsTab
              key={`flashcards-${activeUnitId}`}
              flashcards={currentUnit.flashcards}
              onMasterCountChange={(count) => {
                setScores((prev) => ({ ...prev, flashcardsMastered: count }));
              }}
            />
          </main>
        )}

        {/* Lesson 20: Tab 2 - 2 Interactive Exercises (Collocations & Habits) */}
        {activeTab === 'tab-exercises' && activeUnitId === 'unit20' && currentUnit.lesson20Config && (
          <main id="tab-exercises-unit20-pane" className="animate-in fade-in duration-200">
            <Lesson20ExercisesTab
              key={`exercises-${activeUnitId}`}
              config={currentUnit.lesson20Config}
              savedMatchingAnswers={lesson20MatchingAnswers}
              savedMatchingChecked={lesson20MatchingChecked}
              savedGapAnswers={lesson20GapAnswers}
              savedGapChecked={lesson20GapChecked}
              savedDilemmaAnswers={lesson20DilemmaAnswers}
              savedDilemmaChecked={lesson20DilemmaChecked}
              onSaveState={(mAns, mChk, gAns, gChk, dAns, dChk) => {
                setLesson20MatchingAnswers(mAns);
                setLesson20MatchingChecked(mChk);
                setLesson20GapAnswers(gAns);
                setLesson20GapChecked(gChk);
                setLesson20DilemmaAnswers(dAns);
                setLesson20DilemmaChecked(dChk);
              }}
              onCompleteExercise1={handleLesson20CollocationsComplete}
              onCompleteExercise2={handleLesson20DilemmasComplete}
              onNextTab={() => setActiveTab('tab-healthy-week')}
            />
          </main>
        )}

        {/* Lesson 20: Tab 3 - Plan Your Healthy Week Playful Studio */}
        {activeTab === 'tab-healthy-week' && activeUnitId === 'unit20' && currentUnit.lesson20Config && (
          <main id="tab-healthy-week-unit20-pane" className="animate-in fade-in duration-200">
            <Lesson20HealthyPlannerTab
              key={`planner-${activeUnitId}`}
              config={currentUnit.lesson20Config}
              savedPlan={profile.lesson20Plan}
              onSavePlan={(plan) => {
                setProfile((p) => ({ ...p, lesson20Plan: plan }));
              }}
              onCompletePlanner={handleLesson20PlannerComplete}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 20: Tab 4 - Summary, Diploma & Submit */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit20' && (
          <main id="tab-summary-unit20-pane" className="animate-in fade-in duration-200">
            <Lesson20SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
            />
          </main>
        )}

        {/* Lesson 26: Tab 2 - Sorter Matrix (4 Semantic Groups) */}
        {activeTab === 'tab-categories' && activeUnitId === 'unit26' && currentUnit.lesson26Config && (
          <main id="tab-categories-unit26-pane" className="animate-in fade-in duration-200">
            <Lesson26CategoriesTab
              key={`categories-${activeUnitId}`}
              config={currentUnit.lesson26Config}
              savedAnswers={lesson26CategoriesAnswers}
              savedChecked={lesson26CategoriesChecked}
              onSaveState={(ans, chk) => {
                setLesson26CategoriesAnswers(ans);
                setLesson26CategoriesChecked(chk);
              }}
              onComplete={handleLesson26CategoriesComplete}
              onNextTab={() => setActiveTab('tab-dialogues')}
            />
          </main>
        )}

        {/* Lesson 26: Tab 3 - Contextual Dialogues & Grammar (Gateway pp. 87 & 106) */}
        {activeTab === 'tab-dialogues' && activeUnitId === 'unit26' && currentUnit.lesson26Config && (
          <main id="tab-dialogues-unit26-pane" className="animate-in fade-in duration-200">
            <Lesson26DialoguesTab
              key={`dialogues-${activeUnitId}`}
              config={currentUnit.lesson26Config}
              savedAnswers={lesson26DialogueAnswers}
              savedChecked={lesson26DialogueChecked}
              onSaveState={(ans, chk) => {
                setLesson26DialogueAnswers(ans);
                setLesson26DialogueChecked(chk);
              }}
              onComplete={handleLesson26DialoguesComplete}
              onNextTab={() => setActiveTab('tab-speaking')}
            />
          </main>
        )}

        {/* Lesson 26: Tab 4 - Pair Speaking Simulation & Reflection */}
        {activeTab === 'tab-speaking' && activeUnitId === 'unit26' && currentUnit.lesson26Config && (
          <main id="tab-speaking-unit26-pane" className="animate-in fade-in duration-200">
            <Lesson26SpeakingTab
              key={`speaking-${activeUnitId}`}
              config={currentUnit.lesson26Config}
              studentProfile={profile}
              savedNotes={lesson26SpeakingNotes}
              savedActiveId={lesson26ActiveSpeakingId}
              savedPersonalSentence={lesson26PersonalSentence}
              onSaveState={(notes, actId, pSentence) => {
                setLesson26SpeakingNotes(notes);
                setLesson26ActiveSpeakingId(actId);
                setLesson26PersonalSentence(pSentence);
              }}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onComplete={handleLesson26SpeakingComplete}
              onNextTab={() => setActiveTab('tab-summary')}
            />
          </main>
        )}

        {/* Lesson 26: Tab 5 - Formative Self-Evaluation Quiz, Checklist, Diploma & Submit */}
        {activeTab === 'tab-summary' && activeUnitId === 'unit26' && (
          <main id="tab-summary-unit26-pane" className="animate-in fade-in duration-200">
            <Lesson26SummaryTab
              key={`summary-${activeUnitId}`}
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onUpdateQuizScore={handleLesson26QuizComplete}
            />
          </main>
        )}

        {/* Unit Revision: Tab 1 - 40 Revision Flashcards with Blank Sentences */}
        {activeTab === 'tab-revision-flashcards' && activeUnitId === 'unitRevision' && (
          <main id="tab-revision-flashcards-pane" className="animate-in fade-in duration-200">
            <RevisionFlashcardsTab
              onNavigateToExercises={() => setActiveTab('tab-revision-exercises')}
              onNavigateToExam={() => setActiveTab('tab-revision-break')}
            />
          </main>
        )}

        {/* Unit Revision: Tab 2 - Study Guide (Comprehensive Review Material Lessons 1–17) */}
        {activeTab === 'tab-study-guide' && activeUnitId === 'unitRevision' && (
          <main id="tab-study-guide-pane" className="animate-in fade-in duration-200">
            <RevisionStudyGuideTab
              onNavigateToExercises={() => setActiveTab('tab-revision-exercises')}
              onNavigateToExam={() => setActiveTab('tab-revision-break')}
            />
          </main>
        )}

        {/* Unit Revision: Tab 2 - Interactive Revision Exercises (4 Interactive Tasks) */}
        {activeTab === 'tab-revision-exercises' && activeUnitId === 'unitRevision' && (
          <main id="tab-revision-exercises-pane" className="animate-in fade-in duration-200">
            <RevisionExercisesTab
              onScoreUpdate={handleRevisionExercisesScoreUpdate}
              onNavigateToExam={() => setActiveTab('tab-revision-break')}
            />
          </main>
        )}

        {/* Unit Revision: Tab 3 - Milestone Exam (40 Diagnostic Questions • 100 Points) */}
        {activeTab === 'tab-revision-break' && (
          <main id="tab-revision-break-pane" className="animate-in fade-in duration-200">
            <RevisionBreakQuizTab
              key={`revision-break-${activeUnitId}`}
              scores={scores}
              profile={profile}
              onScoreUpdate={handleRevisionBreakScoreUpdate}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
            />
          </main>
        )}

        {/* Unit Revision: Tab 4 - Milestone Summary & Submission */}
        {activeTab === 'tab-revision-summary' && activeUnitId === 'unitRevision' && (
          <main id="tab-revision-summary-pane" className="animate-in fade-in duration-200">
            <RevisionSummaryTab
              currentUnit={currentUnit}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onNavigateToStudyGuide={() => setActiveTab('tab-study-guide')}
              onNavigateToExercises={() => setActiveTab('tab-revision-exercises')}
              onNavigateToExam={() => setActiveTab('tab-revision-break')}
            />
          </main>
        )}

        {/* Special Halloween Unit: Tab 1 - Story Prologue & Manor Map */}
        {activeTab === 'tab-escape-story' && activeUnitId === 'unitHalloween' && currentUnit.halloweenEscapeConfig && (
          <main id="tab-escape-story-pane" className="animate-in fade-in duration-200">
            <HalloweenEscapePrologueTab
              key={`halloween-prologue-${activeUnitId}`}
              config={currentUnit.halloweenEscapeConfig}
              state={halloweenState}
              onUpdateState={(partial) => setHalloweenState((prev) => ({ ...prev, ...partial }))}
              onStartEscape={() => setActiveTab('tab-escape-chambers')}
            />
          </main>
        )}

        {/* Special Halloween Unit: Tab 2 - Grimoire Flashcards */}
        {activeTab === 'tab-escape-flashcards' && activeUnitId === 'unitHalloween' && (
          <main id="tab-escape-flashcards-pane" className="animate-in fade-in duration-200">
            <FlashcardsTab
              key={`flashcards-${activeUnitId}`}
              flashcards={currentUnit.flashcards}
              onMasterCountChange={(count) => {
                setScores((prev) => ({ ...prev, flashcardsMastered: count }));
              }}
            />
          </main>
        )}

        {/* Special Halloween Unit: Tab 3 - The 4 Secret Chambers Escape Room */}
        {activeTab === 'tab-escape-chambers' && activeUnitId === 'unitHalloween' && currentUnit.halloweenEscapeConfig && (
          <main id="tab-escape-chambers-pane" className="animate-in fade-in duration-200">
            <HalloweenEscapeRoomTab
              key={`halloween-chambers-${activeUnitId}`}
              config={currentUnit.halloweenEscapeConfig}
              state={halloweenState}
              onUpdateState={(partial) => setHalloweenState((prev) => ({ ...prev, ...partial }))}
              onCompleteEscape={handleHalloweenEscapeComplete}
              onNextTab={() => setActiveTab('tab-escape-summary')}
            />
          </main>
        )}

        {/* Special Halloween Unit: Tab 4 - Escape Master Diploma & Submission */}
        {activeTab === 'tab-escape-summary' && activeUnitId === 'unitHalloween' && (
          <main id="tab-escape-summary-pane" className="animate-in fade-in duration-200">
            <HalloweenEscapeSummaryTab
              key={`halloween-summary-${activeUnitId}`}
              currentUnit={currentUnit}
              state={halloweenState}
              scores={scores}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
            />
          </main>
        )}

        {/* Mega Kahoot Arena: Tab 1 - Live Kahoot Arena Game */}
        {activeTab === 'tab-kahoot-arena' && activeUnitId === 'unitKahoot' && (
          <main id="tab-kahoot-arena-pane" className="animate-in fade-in duration-200">
            <KahootArenaTab
              key={`kahoot-arena-${activeUnitId}`}
              currentUnit={currentUnit}
              profile={profile}
              onUpdateProfile={(updated) => setProfile((p) => ({ ...p, ...updated }))}
              onQuizComplete={(score, total, percentage) => {
                setScores((prev) => ({
                  ...prev,
                  kahootScore: score,
                  kahootTotal: total,
                  kahootCompleted: true,
                }));
              }}
            />
          </main>
        )}

        {/* Mega Kahoot Arena: Tab 2 - Master Flashcards */}
        {activeTab === 'tab-kahoot-flashcards' && activeUnitId === 'unitKahoot' && (
          <main id="tab-kahoot-flashcards-pane" className="animate-in fade-in duration-200">
            <FlashcardsTab
              key={`flashcards-${activeUnitId}`}
              flashcards={currentUnit.flashcards}
              onMasterCountChange={(count) => {
                setScores((prev) => ({ ...prev, flashcardsMastered: count }));
              }}
            />
          </main>
        )}

        {/* Mega Kahoot Arena: Tab 3 - Curriculum Study Bank & Rule Keys */}
        {activeTab === 'tab-kahoot-study' && activeUnitId === 'unitKahoot' && (
          <main id="tab-kahoot-study-pane" className="animate-in fade-in duration-200">
            <KahootStudyGuideTab
              key={`kahoot-study-${activeUnitId}`}
              currentUnit={currentUnit}
            />
          </main>
        )}
      </div>

      {/* Floating AI Translate Bar Quick Launcher (when bar is closed) */}
      {!isTranslateBarOpen && (
        <div className="fixed bottom-5 right-5 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <button
            type="button"
            onClick={toggleTranslateBar}
            className="group flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-slate-900 text-amber-300 hover:bg-slate-800 border-2 border-amber-300/80 shadow-[0_6px_20px_rgba(0,0,0,0.25)] cursor-pointer transition-all hover:scale-105 active:scale-95"
            title="Open AI Translate Bar (Ctrl+T)"
          >
            <Languages className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
            <span className="text-xs font-black tracking-tight text-white">AI Translate</span>
            <span className="text-[10px] bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded-full font-bold">
              Gemini
            </span>
          </button>
        </div>
      )}

      <OfflineIndicator />
    </div>
  );
}
