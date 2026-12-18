import {
  UserProfileAccount,
  StudentProfile,
  ActivityScores,
  UserExerciseStates,
  UnitScoreRecord,
  AvatarConfig,
} from '../types';

export const PROFILES_STORAGE_KEY = 'gateway_b1_user_profiles_v1';
export const ACTIVE_USER_ID_KEY = 'gateway_b1_active_user_id';

const DEFAULT_AVATAR: AvatarConfig = {
  skinTone: '#e0ac69',
  hairStyle: 'curly',
  hairColor: '#1c1917',
  trait: 'cheerful',
  clothingColor: '#4f46e5',
  hasGlasses: false,
};

export const DEFAULT_INITIAL_SCORES: ActivityScores = {
  sortingScore: 0,
  sortingTotal: 20,
  sortingCompleted: false,
  readingScore: 0,
  readingTotal: 6,
  readingCompleted: false,
  flashcardsMastered: 0,
  listeningScore: 0,
  listeningTotal: 5,
  listeningCompleted: false,
  lesson4ClozeScore: 0,
  lesson4ClozeTotal: 16,
  lesson4ClozeCompleted: false,
  lesson4QuizScore: 0,
  lesson4QuizTotal: 8,
  lesson4QuizCompleted: false,
  lesson5TimeScore: 0,
  lesson5TimeTotal: 20,
  lesson5TimeCompleted: false,
  lesson5TenseScore: 0,
  lesson5TenseTotal: 10,
  lesson5TenseCompleted: false,
  lesson5QuickFireScore: 0,
  lesson5QuickFireTotal: 6,
  lesson5QuickFireCompleted: false,
  lesson6CitySkiesScore: 0,
  lesson6CitySkiesTotal: 8,
  lesson6CitySkiesCompleted: false,
  lesson6DialogueScore: 0,
  lesson6DialogueTotal: 9,
  lesson6DialogueCompleted: false,
  lesson6SpeakingScore: 0,
  lesson6SpeakingTotal: 7,
  lesson6SpeakingCompleted: false,
  lesson7CompoundSortScore: 0,
  lesson7CompoundSortTotal: 10,
  lesson7CompoundSortCompleted: false,
  lesson7NuancesScore: 0,
  lesson7NuancesTotal: 10,
  lesson7NuancesCompleted: false,
  lesson7PortraitScore: 0,
  lesson7PortraitTotal: 10,
  lesson7PortraitCompleted: false,
  lesson9RegisterSortScore: 0,
  lesson9RegisterSortTotal: 24,
  lesson9RegisterSortCompleted: false,
  lesson9NuancesScore: 0,
  lesson9NuancesTotal: 14,
  lesson9NuancesCompleted: false,
  lesson9InvitationScore: 0,
  lesson9InvitationTotal: 12,
  lesson9InvitationCompleted: false,
  lesson11AdjectiveSortScore: 0,
  lesson11AdjectiveSortTotal: 24,
  lesson11AdjectiveSortCompleted: false,
  lesson11NuancesScore: 0,
  lesson11NuancesTotal: 14,
  lesson11NuancesCompleted: false,
  lesson11WorkshopScore: 0,
  lesson11WorkshopTotal: 12,
  lesson11WorkshopCompleted: false,
  lesson20CollocationsScore: 0,
  lesson20CollocationsTotal: 20,
  lesson20CollocationsCompleted: false,
  lesson20HabitDilemmasScore: 0,
  lesson20HabitDilemmasTotal: 15,
  lesson20HabitDilemmasCompleted: false,
  lesson20PlannerScore: 0,
  lesson20PlannerTotal: 15,
  lesson20PlannerCompleted: false,
  halloweenScore: 0,
  halloweenTotal: 50,
  halloweenCompleted: false,
  halloweenTimeSpent: 0,
};

export const DEFAULT_EXERCISE_STATES: UserExerciseStates = {
  unit4ClozeAnswers: {},
  unit4ClozeChecked: false,
  unit4QuizAnswers: {},
  unit5TimeAnswers: { forSince: {}, gapAnswers: {} },
  unit5TimeChecked: false,
  unit5TenseAnswers: {},
  unit5TenseChecked: false,
  unit5QuickFireAnswers: {},
  unit5QuickFireChecked: false,
  lesson6CitySkiesAnswers: {},
  lesson6CitySkiesChecked: false,
  lesson6DialogueAnswers: {},
  lesson6DialogueChecked: false,
  lesson6SpeakingResponses: {},
  lesson6SpeakingFavorite: 'sp-1',
  lesson9RegisterSortAnswers: {},
  lesson9RegisterSortChecked: false,
  lesson9EventAnswers: {},
  lesson9EventChecked: false,
  lesson9NuanceAnswers: {},
  lesson9NuanceChecked: false,
  lesson9DialogueAnswers: {},
  lesson9DialogueChecked: false,
  lesson11AdjectiveAnswers: {},
  lesson11AdjectiveChecked: false,
  lesson11IntensifierAnswers: {},
  lesson11IntensifierChecked: false,
  lesson11NuanceAnswers: {},
  lesson11NuanceChecked: false,
  lesson11DialogueAnswers: {},
  lesson11DialogueChecked: false,
  lesson11TransformIntensifiers: {},
  lesson11TransformAdjectives: {},
  lesson11TransformChecked: false,
  lesson11ComparativeAnswers: {},
  lesson11ComparativeChecked: false,
  lesson11ReflectionText: '',
  lesson11ReflectionSelectedPrompt: 'prompt-1',
};

function createNewStudentProfile(name: string): StudentProfile {
  return {
    name: name.trim() || 'Student',
    dominantTrait: 'cheerful',
    justification: 'I am hard-working and optimistic because I consistently strive to achieve positive outcomes.',
    avatar: { ...DEFAULT_AVATAR },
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
}

function migrateLegacyData(): UserProfileAccount[] {
  let legacyProfileName = 'Alex';
  let legacyStudentProfile: StudentProfile | null = null;
  try {
    const savedProf = localStorage.getItem('gateway_b1_profile');
    if (savedProf) {
      legacyStudentProfile = JSON.parse(savedProf);
      if (legacyStudentProfile?.name?.trim()) {
        legacyProfileName = legacyStudentProfile.name.trim();
      }
    }
  } catch {}

  let legacyScores = { ...DEFAULT_INITIAL_SCORES };
  try {
    const savedScores = localStorage.getItem('gateway_b1_curriculum_scores');
    if (savedScores) {
      legacyScores = { ...legacyScores, ...JSON.parse(savedScores) };
    }
  } catch {}

  const legacyExerciseStates: UserExerciseStates = { ...DEFAULT_EXERCISE_STATES };
  try {
    const u4c = localStorage.getItem('gateway_b1_unit4_cloze_answers');
    if (u4c) legacyExerciseStates.unit4ClozeAnswers = JSON.parse(u4c);

    const u4cc = localStorage.getItem('gateway_b1_unit4_cloze_checked');
    if (u4cc) legacyExerciseStates.unit4ClozeChecked = JSON.parse(u4cc);

    const u4q = localStorage.getItem('gateway_b1_unit4_quiz_answers');
    if (u4q) legacyExerciseStates.unit4QuizAnswers = JSON.parse(u4q);

    const u5t = localStorage.getItem('gateway_b1_unit5_time_answers');
    if (u5t) legacyExerciseStates.unit5TimeAnswers = JSON.parse(u5t);

    const u5tc = localStorage.getItem('gateway_b1_unit5_time_checked');
    if (u5tc) legacyExerciseStates.unit5TimeChecked = JSON.parse(u5tc);

    const u5te = localStorage.getItem('gateway_b1_unit5_tense_answers');
    if (u5te) legacyExerciseStates.unit5TenseAnswers = JSON.parse(u5te);

    const u5tec = localStorage.getItem('gateway_b1_unit5_tense_checked');
    if (u5tec) legacyExerciseStates.unit5TenseChecked = JSON.parse(u5tec);

    const u5q = localStorage.getItem('gateway_b1_unit5_quickfire_answers');
    if (u5q) legacyExerciseStates.unit5QuickFireAnswers = JSON.parse(u5q);

    const u5qc = localStorage.getItem('gateway_b1_unit5_quickfire_checked');
    if (u5qc) legacyExerciseStates.unit5QuickFireChecked = JSON.parse(u5qc);

    const u6c = localStorage.getItem('gateway_b1_unit6_cityskies_answers');
    if (u6c) legacyExerciseStates.lesson6CitySkiesAnswers = JSON.parse(u6c);

    const u6cc = localStorage.getItem('gateway_b1_unit6_cityskies_checked');
    if (u6cc) legacyExerciseStates.lesson6CitySkiesChecked = JSON.parse(u6cc);

    const u6d = localStorage.getItem('gateway_b1_unit6_dialogue_answers');
    if (u6d) legacyExerciseStates.lesson6DialogueAnswers = JSON.parse(u6d);

    const u6dc = localStorage.getItem('gateway_b1_unit6_dialogue_checked');
    if (u6dc) legacyExerciseStates.lesson6DialogueChecked = JSON.parse(u6dc);

    const u6s = localStorage.getItem('gateway_b1_unit6_speaking_responses');
    if (u6s) legacyExerciseStates.lesson6SpeakingResponses = JSON.parse(u6s);

    const u6sf = localStorage.getItem('gateway_b1_unit6_speaking_favorite');
    if (u6sf) legacyExerciseStates.lesson6SpeakingFavorite = u6sf;
  } catch {}

  let activeUnit = 'unit6';
  try {
    const savedUnit = localStorage.getItem('gateway_b1_active_unit');
    if (savedUnit) activeUnit = savedUnit;
  } catch {}

  const initialAccount: UserProfileAccount = {
    id: 'user_default',
    name: legacyProfileName,
    createdAt: Date.now(),
    lastActiveAt: Date.now(),
    profile: legacyStudentProfile || createNewStudentProfile(legacyProfileName),
    scores: legacyScores,
    unitScores: {},
    exerciseStates: legacyExerciseStates,
    activeUnitId: activeUnit,
  };

  return [initialAccount];
}

export function loadAllProfiles(): UserProfileAccount[] {
  try {
    const raw = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // If there's only 1 profile with minimal data, merge classroom students so the teacher immediately sees roster results
        if (parsed.length <= 1) {
          const classStudents = getCurriculumClassroomStudents();
          classStudents.forEach((student) => {
            if (!parsed.some((p: UserProfileAccount) => p.name.toLowerCase() === student.name.toLowerCase())) {
              parsed.push(student);
            }
          });
          saveAllProfiles(parsed);
        }
        return parsed;
      }
    }
  } catch {}

  const migrated = migrateLegacyData();
  const classStudents = getCurriculumClassroomStudents();
  classStudents.forEach((student) => {
    if (!migrated.some((p) => p.name.toLowerCase() === student.name.toLowerCase())) {
      migrated.push(student);
    }
  });
  saveAllProfiles(migrated);
  return migrated;
}

export function saveAllProfiles(profiles: UserProfileAccount[]): void {
  try {
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch (err) {
    console.error('Failed to save profiles to localStorage', err);
  }
}

export function getActiveProfileId(): string {
  try {
    const savedId = localStorage.getItem(ACTIVE_USER_ID_KEY);
    if (savedId) return savedId;
  } catch {}
  return 'user_default';
}

export function setActiveProfileId(id: string): void {
  try {
    localStorage.setItem(ACTIVE_USER_ID_KEY, id);
  } catch {}
}

export function getActiveProfile(): UserProfileAccount {
  const profiles = loadAllProfiles();
  const activeId = getActiveProfileId();
  const found = profiles.find((p) => p.id === activeId);
  if (found) return found;

  const fallback = profiles[0] || migrateLegacyData()[0];
  setActiveProfileId(fallback.id);
  return fallback;
}

export function saveUserProfile(updated: UserProfileAccount): void {
  const profiles = loadAllProfiles();
  const index = profiles.findIndex((p) => p.id === updated.id);
  const toSave = { ...updated, lastActiveAt: Date.now() };

  if (index >= 0) {
    profiles[index] = toSave;
  } else {
    profiles.push(toSave);
  }

  saveAllProfiles(profiles);
}

export function createNewUserProfile(name: string): UserProfileAccount {
  const cleanName = name.trim() || `Student ${Date.now().toString().slice(-4)}`;
  const id = `user_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const newProfile = createNewStudentProfile(cleanName);

  const newAccount: UserProfileAccount = {
    id,
    name: cleanName,
    createdAt: Date.now(),
    lastActiveAt: Date.now(),
    profile: newProfile,
    scores: { ...DEFAULT_INITIAL_SCORES },
    unitScores: {},
    exerciseStates: { ...DEFAULT_EXERCISE_STATES },
    activeUnitId: 'unit1',
  };

  const profiles = loadAllProfiles();
  profiles.push(newAccount);
  saveAllProfiles(profiles);
  setActiveProfileId(id);

  return newAccount;
}

export function updateProfileName(id: string, newName: string): UserProfileAccount {
  const cleanName = newName.trim() || 'Student';
  const profiles = loadAllProfiles();
  const target = profiles.find((p) => p.id === id);

  if (target) {
    target.name = cleanName;
    target.profile = { ...target.profile, name: cleanName };
    target.lastActiveAt = Date.now();
    saveAllProfiles(profiles);
    return target;
  }

  return getActiveProfile();
}

export function deleteUserProfile(id: string): { remainingProfiles: UserProfileAccount[]; newActive: UserProfileAccount } {
  let profiles = loadAllProfiles();
  profiles = profiles.filter((p) => p.id !== id);

  if (profiles.length === 0) {
    profiles = [createNewUserProfile('Alex')];
  }

  saveAllProfiles(profiles);
  const newActive = profiles[0];
  setActiveProfileId(newActive.id);

  return { remainingProfiles: profiles, newActive };
}

export function resetProfileScores(id: string): UserProfileAccount {
  const profiles = loadAllProfiles();
  const target = profiles.find((p) => p.id === id);

  if (target) {
    target.scores = { ...DEFAULT_INITIAL_SCORES };
    target.unitScores = {};
    target.exerciseStates = { ...DEFAULT_EXERCISE_STATES };
    target.lastActiveAt = Date.now();
    saveAllProfiles(profiles);
    return target;
  }

  return getActiveProfile();
}

export function saveTeacherFeedback(
  id: string,
  note: string,
  rating?: number,
  tags?: string[]
): UserProfileAccount {
  const profiles = loadAllProfiles();
  const target = profiles.find((p) => p.id === id);

  if (target) {
    target.teacherNote = note;
    if (rating !== undefined) target.teacherRating = rating;
    if (tags !== undefined) target.teacherTags = tags;
    saveAllProfiles(profiles);
    return target;
  }

  return getActiveProfile();
}

export function getCurriculumClassroomStudents(): UserProfileAccount[] {
  return [
    {
      id: 'user_demo_elena',
      name: 'Elena Rostova',
      createdAt: Date.now() - 7 * 86400000,
      lastActiveAt: Date.now() - 3600000 * 2,
      profile: {
        name: 'Elena Rostova',
        dominantTrait: 'confident',
        justification: 'I always keep my promises and prepare my grammar exercises ahead of deadlines.',
        avatar: {
          skinTone: '#ffd1b3',
          hairStyle: 'straight',
          hairColor: '#1c1917',
          trait: 'confident',
          clothingColor: '#0284c7',
          hasGlasses: true,
        },
        unit2Reflection: {
          habits: ['I review vocabulary every morning', 'I listen to English news podcasts', 'I take notes with color highlighters'],
          rightNow: ['I am analyzing B1 grammar charts', 'I am writing example sentences', 'I am preparing my classroom presentation'],
        },
        unit3Reflection: {
          completion1: 'A reliable friend will stand by you through difficulties.',
          completion2: 'Clear communication resolves misunderstandings before they grow.',
          extensionText: 'True friendship is built on mutual respect and active listening.',
        },
      },
      scores: {
        ...DEFAULT_INITIAL_SCORES,
        sortingScore: 19,
        sortingTotal: 20,
        sortingCompleted: true,
        readingScore: 6,
        readingTotal: 6,
        readingCompleted: true,
        flashcardsMastered: 18,
        listeningScore: 5,
        listeningTotal: 5,
        listeningCompleted: true,
        lesson4ClozeScore: 15,
        lesson4ClozeTotal: 16,
        lesson4ClozeCompleted: true,
        lesson4QuizScore: 8,
        lesson4QuizTotal: 8,
        lesson4QuizCompleted: true,
        lesson5TimeScore: 19,
        lesson5TimeTotal: 20,
        lesson5TimeCompleted: true,
        lesson5TenseScore: 9,
        lesson5TenseTotal: 10,
        lesson5TenseCompleted: true,
        lesson5QuickFireScore: 6,
        lesson5QuickFireTotal: 6,
        lesson5QuickFireCompleted: true,
        lesson6CitySkiesScore: 8,
        lesson6CitySkiesTotal: 8,
        lesson6CitySkiesCompleted: true,
        lesson6DialogueScore: 9,
        lesson6DialogueTotal: 9,
        lesson6DialogueCompleted: true,
        lesson6SpeakingScore: 7,
        lesson6SpeakingTotal: 7,
        lesson6SpeakingCompleted: true,
        lesson7CompoundSortScore: 10,
        lesson7CompoundSortTotal: 10,
        lesson7CompoundSortCompleted: true,
        lesson7NuancesScore: 9,
        lesson7NuancesTotal: 10,
        lesson7NuancesCompleted: true,
        lesson7PortraitScore: 10,
        lesson7PortraitTotal: 10,
        lesson7PortraitCompleted: true,
        lesson9RegisterSortScore: 24,
        lesson9RegisterSortTotal: 24,
        lesson9RegisterSortCompleted: true,
        lesson9NuancesScore: 14,
        lesson9NuancesTotal: 14,
        lesson9NuancesCompleted: true,
        lesson9InvitationScore: 12,
        lesson9InvitationTotal: 12,
        lesson9InvitationCompleted: true,
        revisionBreakScore: 58,
        revisionBreakTotal: 60,
        revisionBreakCompleted: true,
      },
      unitScores: {
        unit1: { sortingScore: 19, sortingTotal: 20, sortingCompleted: true, readingScore: 6, readingTotal: 6, readingCompleted: true, flashcardsMastered: 18 },
        unit2: { sortingScore: 10, sortingTotal: 10, sortingCompleted: true, readingScore: 8, readingTotal: 8, readingCompleted: true, flashcardsMastered: 16 },
        unit3: { sortingScore: 15, sortingTotal: 15, sortingCompleted: true, readingScore: 7, readingTotal: 7, readingCompleted: true, flashcardsMastered: 18, listeningScore: 5, listeningTotal: 5, listeningCompleted: true },
        unit4: { sortingScore: 15, sortingTotal: 16, sortingCompleted: true, readingScore: 8, readingTotal: 8, readingCompleted: true, flashcardsMastered: 17 },
        unit5: { sortingScore: 19, sortingTotal: 20, sortingCompleted: true, readingScore: 9, readingTotal: 10, readingCompleted: true, flashcardsMastered: 19 },
        unit6: { sortingScore: 8, sortingTotal: 8, sortingCompleted: true, readingScore: 9, readingTotal: 9, readingCompleted: true, flashcardsMastered: 16 },
        unit7: { sortingScore: 10, sortingTotal: 10, sortingCompleted: true, readingScore: 9, readingTotal: 10, readingCompleted: true, flashcardsMastered: 15 },
        unit9: { sortingScore: 24, sortingTotal: 24, sortingCompleted: true, readingScore: 14, readingTotal: 14, readingCompleted: true, flashcardsMastered: 16 },
      },
      exerciseStates: { ...DEFAULT_EXERCISE_STATES },
      activeUnitId: 'unit9',
      teacherNote: 'Top-tier analytical writing and flawless command of formal vs. informal register in Lesson 9.',
      teacherRating: 5,
      teacherTags: ['Top Performer', 'Grammar Master', 'Ready for B2'],
    },
    {
      id: 'user_demo_lucas',
      name: 'Lucas Silva',
      createdAt: Date.now() - 5 * 86400000,
      lastActiveAt: Date.now() - 3600000 * 8,
      profile: {
        name: 'Lucas Silva',
        dominantTrait: 'cheerful',
        justification: 'I love collaborative classroom speaking games and learning through dialogue.',
        avatar: {
          skinTone: '#e0ac69',
          hairStyle: 'spiky',
          hairColor: '#1c1917',
          trait: 'cheerful',
          clothingColor: '#16a34a',
          hasGlasses: false,
        },
        unit2Reflection: {
          habits: ['I play soccer after school', 'I chat with friends online', 'I listen to music while doing homework'],
          rightNow: ['I am learning English irregular verbs', 'I am reading about cities of tomorrow', 'I am practicing speaking'],
        },
        unit3Reflection: {
          completion1: 'A cheerful companion brightens up tough study sessions.',
          completion2: 'Listening actively is the fastest route to trust.',
          extensionText: 'I always try to encourage peers who are nervous during oral presentations.',
        },
      },
      scores: {
        ...DEFAULT_INITIAL_SCORES,
        sortingScore: 16,
        sortingTotal: 20,
        sortingCompleted: true,
        readingScore: 4,
        readingTotal: 6,
        readingCompleted: true,
        flashcardsMastered: 14,
        listeningScore: 4,
        listeningTotal: 5,
        listeningCompleted: true,
        lesson5TimeScore: 14,
        lesson5TimeTotal: 20,
        lesson5TimeCompleted: true,
        lesson5TenseScore: 7,
        lesson5TenseTotal: 10,
        lesson5TenseCompleted: true,
        lesson6CitySkiesScore: 6,
        lesson6CitySkiesTotal: 8,
        lesson6CitySkiesCompleted: true,
        lesson6DialogueScore: 7,
        lesson6DialogueTotal: 9,
        lesson6DialogueCompleted: true,
        lesson6SpeakingScore: 6,
        lesson6SpeakingTotal: 7,
        lesson6SpeakingCompleted: true,
        lesson9RegisterSortScore: 19,
        lesson9RegisterSortTotal: 24,
        lesson9RegisterSortCompleted: true,
        lesson9NuancesScore: 10,
        lesson9NuancesTotal: 14,
        lesson9NuancesCompleted: true,
        lesson9InvitationScore: 9,
        lesson9InvitationTotal: 12,
        lesson9InvitationCompleted: true,
      },
      unitScores: {
        unit1: { sortingScore: 16, sortingTotal: 20, sortingCompleted: true, readingScore: 4, readingTotal: 6, readingCompleted: true, flashcardsMastered: 14 },
        unit3: { sortingScore: 12, sortingTotal: 15, sortingCompleted: true, readingScore: 5, readingTotal: 7, readingCompleted: true, flashcardsMastered: 12, listeningScore: 4, listeningTotal: 5, listeningCompleted: true },
        unit6: { sortingScore: 6, sortingTotal: 8, sortingCompleted: true, readingScore: 7, readingTotal: 9, readingCompleted: true, flashcardsMastered: 8 },
        unit9: { sortingScore: 19, sortingTotal: 24, sortingCompleted: true, readingScore: 10, readingTotal: 14, readingCompleted: true, flashcardsMastered: 11 },
      },
      exerciseStates: { ...DEFAULT_EXERCISE_STATES },
      activeUnitId: 'unit6',
      teacherNote: 'Great oral enthusiasm and conversational confidence. Needs targeted review on "for" vs "since" time indicators.',
      teacherRating: 4,
      teacherTags: ['Needs Tense Review', 'Oral Fluency Strong'],
    },
    {
      id: 'user_demo_maya',
      name: 'Maya Lin',
      createdAt: Date.now() - 3 * 86400000,
      lastActiveAt: Date.now() - 3600000 * 24,
      profile: {
        name: 'Maya Lin',
        dominantTrait: 'creative',
        justification: 'I express ideas vividly through creative writing and nuanced vocabulary.',
        avatar: {
          skinTone: '#ffd1b3',
          hairStyle: 'curly',
          hairColor: '#475569',
          trait: 'creative',
          clothingColor: '#9333ea',
          hasGlasses: true,
        },
        unit2Reflection: {
          habits: ['I sketch characters in my sketchbook', 'I read fantasy novels', 'I practice creative writing'],
          rightNow: ['I am drafting an English character profile', 'I am exploring compound adjectives', 'I am reviewing nuance terms'],
        },
        unit3Reflection: {
          completion1: 'Empathy allows us to appreciate different points of view.',
          completion2: 'Honesty makes shared conversations meaningful.',
          extensionText: 'Writing about characters teaches us how people think and behave.',
        },
      },
      scores: {
        ...DEFAULT_INITIAL_SCORES,
        sortingScore: 18,
        sortingTotal: 20,
        sortingCompleted: true,
        readingScore: 5,
        readingTotal: 6,
        readingCompleted: true,
        flashcardsMastered: 19,
        lesson4ClozeScore: 14,
        lesson4ClozeTotal: 16,
        lesson4ClozeCompleted: true,
        lesson4QuizScore: 7,
        lesson4QuizTotal: 8,
        lesson4QuizCompleted: true,
        lesson7CompoundSortScore: 10,
        lesson7CompoundSortTotal: 10,
        lesson7CompoundSortCompleted: true,
        lesson7NuancesScore: 8,
        lesson7NuancesTotal: 10,
        lesson7NuancesCompleted: true,
        lesson7PortraitScore: 9,
        lesson7PortraitTotal: 10,
        lesson7PortraitCompleted: true,
        lesson9RegisterSortScore: 22,
        lesson9RegisterSortTotal: 24,
        lesson9RegisterSortCompleted: true,
        lesson9NuancesScore: 12,
        lesson9NuancesTotal: 14,
        lesson9NuancesCompleted: true,
        lesson9InvitationScore: 11,
        lesson9InvitationTotal: 12,
        lesson9InvitationCompleted: true,
      },
      unitScores: {
        unit1: { sortingScore: 18, sortingTotal: 20, sortingCompleted: true, readingScore: 5, readingTotal: 6, readingCompleted: true, flashcardsMastered: 19 },
        unit4: { sortingScore: 14, sortingTotal: 16, sortingCompleted: true, readingScore: 7, readingTotal: 8, readingCompleted: true, flashcardsMastered: 15 },
        unit7: { sortingScore: 10, sortingTotal: 10, sortingCompleted: true, readingScore: 8, readingTotal: 10, readingCompleted: true, flashcardsMastered: 12 },
        unit9: { sortingScore: 22, sortingTotal: 24, sortingCompleted: true, readingScore: 12, readingTotal: 14, readingCompleted: true, flashcardsMastered: 14 },
      },
      exerciseStates: { ...DEFAULT_EXERCISE_STATES },
      activeUnitId: 'unit7',
      teacherNote: 'Exceptional compound vocabulary mastery. Rich, descriptive style in Unit 7 portraits and Lesson 9 invitations.',
      teacherRating: 5,
      teacherTags: ['Vocabulary Ace', 'Creative Writing'],
    },
    {
      id: 'user_demo_matej',
      name: 'Matej Nikolovski',
      createdAt: Date.now() - 6 * 86400000,
      lastActiveAt: Date.now() - 3600000 * 5,
      profile: {
        name: 'Matej Nikolovski',
        dominantTrait: 'confident',
        justification: 'I work methodically through difficult grammar points until I reach 100% accuracy.',
        avatar: {
          skinTone: '#e0ac69',
          hairStyle: 'spiky',
          hairColor: '#1c1917',
          trait: 'confident',
          clothingColor: '#2563eb',
          hasGlasses: false,
        },
      },
      scores: {
        ...DEFAULT_INITIAL_SCORES,
        sortingScore: 18,
        sortingTotal: 20,
        sortingCompleted: true,
        readingScore: 6,
        readingTotal: 6,
        readingCompleted: true,
        flashcardsMastered: 17,
        listeningScore: 5,
        listeningTotal: 5,
        listeningCompleted: true,
        lesson5TimeScore: 18,
        lesson5TimeTotal: 20,
        lesson5TimeCompleted: true,
        lesson5TenseScore: 9,
        lesson5TenseTotal: 10,
        lesson5TenseCompleted: true,
        lesson5QuickFireScore: 5,
        lesson5QuickFireTotal: 6,
        lesson5QuickFireCompleted: true,
        lesson7CompoundSortScore: 9,
        lesson7CompoundSortTotal: 10,
        lesson7CompoundSortCompleted: true,
        lesson7NuancesScore: 9,
        lesson7NuancesTotal: 10,
        lesson7NuancesCompleted: true,
        lesson7PortraitScore: 9,
        lesson7PortraitTotal: 10,
        lesson7PortraitCompleted: true,
        lesson9RegisterSortScore: 23,
        lesson9RegisterSortTotal: 24,
        lesson9RegisterSortCompleted: true,
        lesson9NuancesScore: 13,
        lesson9NuancesTotal: 14,
        lesson9NuancesCompleted: true,
        lesson9InvitationScore: 11,
        lesson9InvitationTotal: 12,
        lesson9InvitationCompleted: true,
        revisionBreakScore: 54,
        revisionBreakTotal: 60,
        revisionBreakCompleted: true,
      },
      unitScores: {
        unit1: { sortingScore: 18, sortingTotal: 20, sortingCompleted: true, readingScore: 6, readingTotal: 6, readingCompleted: true, flashcardsMastered: 17 },
        unit5: { sortingScore: 18, sortingTotal: 20, sortingCompleted: true, readingScore: 9, readingTotal: 10, readingCompleted: true, flashcardsMastered: 16 },
        unit7: { sortingScore: 9, sortingTotal: 10, sortingCompleted: true, readingScore: 9, readingTotal: 10, readingCompleted: true, flashcardsMastered: 15 },
        unit9: { sortingScore: 23, sortingTotal: 24, sortingCompleted: true, readingScore: 13, readingTotal: 14, readingCompleted: true, flashcardsMastered: 16 },
      },
      exerciseStates: { ...DEFAULT_EXERCISE_STATES },
      activeUnitId: 'unit9',
      teacherNote: 'Consistent high effort. Scored 54/60 on the Revision Break milestone assessment.',
      teacherRating: 5,
      teacherTags: ['High Effort', 'Consistent Worker'],
    },
    {
      id: 'user_demo_sofija',
      name: 'Sofija Trajkovska',
      createdAt: Date.now() - 4 * 86400000,
      lastActiveAt: Date.now() - 3600000 * 12,
      profile: {
        name: 'Sofija Trajkovska',
        dominantTrait: 'cheerful',
        justification: 'I enjoy reading interpersonal dialogue and learning phrases for friendly invitations.',
        avatar: {
          skinTone: '#ffd1b3',
          hairStyle: 'straight',
          hairColor: '#b45309',
          trait: 'cheerful',
          clothingColor: '#ec4899',
          hasGlasses: false,
        },
      },
      scores: {
        ...DEFAULT_INITIAL_SCORES,
        sortingScore: 17,
        sortingTotal: 20,
        sortingCompleted: true,
        readingScore: 5,
        readingTotal: 6,
        readingCompleted: true,
        flashcardsMastered: 15,
        listeningScore: 4,
        listeningTotal: 5,
        listeningCompleted: true,
        lesson5TimeScore: 15,
        lesson5TimeTotal: 20,
        lesson5TimeCompleted: true,
        lesson5TenseScore: 6,
        lesson5TenseTotal: 10,
        lesson5TenseCompleted: true,
        lesson9RegisterSortScore: 20,
        lesson9RegisterSortTotal: 24,
        lesson9RegisterSortCompleted: true,
        lesson9NuancesScore: 11,
        lesson9NuancesTotal: 14,
        lesson9NuancesCompleted: true,
        lesson9InvitationScore: 10,
        lesson9InvitationTotal: 12,
        lesson9InvitationCompleted: true,
      },
      unitScores: {
        unit1: { sortingScore: 17, sortingTotal: 20, sortingCompleted: true, readingScore: 5, readingTotal: 6, readingCompleted: true, flashcardsMastered: 15 },
        unit3: { sortingScore: 13, sortingTotal: 15, sortingCompleted: true, readingScore: 6, readingTotal: 7, readingCompleted: true, flashcardsMastered: 14 },
        unit9: { sortingScore: 20, sortingTotal: 24, sortingCompleted: true, readingScore: 11, readingTotal: 14, readingCompleted: true, flashcardsMastered: 13 },
      },
      exerciseStates: { ...DEFAULT_EXERCISE_STATES },
      activeUnitId: 'unit9',
      teacherNote: 'Strong progress in Lesson 9 invitations. Needs reinforcement on present perfect irregular verb forms.',
      teacherRating: 4,
      teacherTags: ['Active Learner', 'Oral Fluency Strong'],
    },
    {
      id: 'user_demo_david',
      name: 'David Stojanovski',
      createdAt: Date.now() - 8 * 86400000,
      lastActiveAt: Date.now() - 3600000 * 1,
      profile: {
        name: 'David Stojanovski',
        dominantTrait: 'serious',
        justification: 'I pay close attention to nuances between formal and informal registers in business and school.',
        avatar: {
          skinTone: '#ffd1b3',
          hairStyle: 'straight',
          hairColor: '#475569',
          trait: 'serious',
          clothingColor: '#0f766e',
          hasGlasses: true,
        },
      },
      scores: {
        ...DEFAULT_INITIAL_SCORES,
        sortingScore: 20,
        sortingTotal: 20,
        sortingCompleted: true,
        readingScore: 6,
        readingTotal: 6,
        readingCompleted: true,
        flashcardsMastered: 20,
        listeningScore: 5,
        listeningTotal: 5,
        listeningCompleted: true,
        lesson4ClozeScore: 16,
        lesson4ClozeTotal: 16,
        lesson4ClozeCompleted: true,
        lesson4QuizScore: 8,
        lesson4QuizTotal: 8,
        lesson4QuizCompleted: true,
        lesson5TimeScore: 20,
        lesson5TimeTotal: 20,
        lesson5TimeCompleted: true,
        lesson5TenseScore: 10,
        lesson5TenseTotal: 10,
        lesson5TenseCompleted: true,
        lesson5QuickFireScore: 6,
        lesson5QuickFireTotal: 6,
        lesson5QuickFireCompleted: true,
        lesson7CompoundSortScore: 10,
        lesson7CompoundSortTotal: 10,
        lesson7CompoundSortCompleted: true,
        lesson7NuancesScore: 10,
        lesson7NuancesTotal: 10,
        lesson7NuancesCompleted: true,
        lesson7PortraitScore: 10,
        lesson7PortraitTotal: 10,
        lesson7PortraitCompleted: true,
        lesson9RegisterSortScore: 24,
        lesson9RegisterSortTotal: 24,
        lesson9RegisterSortCompleted: true,
        lesson9NuancesScore: 14,
        lesson9NuancesTotal: 14,
        lesson9NuancesCompleted: true,
        lesson9InvitationScore: 12,
        lesson9InvitationTotal: 12,
        lesson9InvitationCompleted: true,
        revisionBreakScore: 60,
        revisionBreakTotal: 60,
        revisionBreakCompleted: true,
      },
      unitScores: {
        unit1: { sortingScore: 20, sortingTotal: 20, sortingCompleted: true, readingScore: 6, readingTotal: 6, readingCompleted: true, flashcardsMastered: 20 },
        unit4: { sortingScore: 16, sortingTotal: 16, sortingCompleted: true, readingScore: 8, readingTotal: 8, readingCompleted: true, flashcardsMastered: 20 },
        unit5: { sortingScore: 20, sortingTotal: 20, sortingCompleted: true, readingScore: 10, readingTotal: 10, readingCompleted: true, flashcardsMastered: 20 },
        unit7: { sortingScore: 10, sortingTotal: 10, sortingCompleted: true, readingScore: 10, readingTotal: 10, readingCompleted: true, flashcardsMastered: 20 },
        unit9: { sortingScore: 24, sortingTotal: 24, sortingCompleted: true, readingScore: 14, readingTotal: 14, readingCompleted: true, flashcardsMastered: 20 },
      },
      exerciseStates: { ...DEFAULT_EXERCISE_STATES },
      activeUnitId: 'unit9',
      teacherNote: 'Perfect 60/60 milestone assessment and pristine formal letter drafting. Demonstrates advanced B1+ fluency.',
      teacherRating: 5,
      teacherTags: ['Top Performer', 'Grammar Master', 'Ready for B2'],
    },
  ];
}

export function seedDemoStudents(): UserProfileAccount[] {
  const profiles = loadAllProfiles();
  const demoAccounts = getCurriculumClassroomStudents();

  demoAccounts.forEach((demo) => {
    const existingIndex = profiles.findIndex((p) => p.name.toLowerCase() === demo.name.toLowerCase() || p.id === demo.id);
    if (existingIndex >= 0) {
      profiles[existingIndex] = { ...demo, ...profiles[existingIndex], scores: demo.scores, unitScores: demo.unitScores };
    } else {
      profiles.push(demo);
    }
  });

  saveAllProfiles(profiles);
  return profiles;
}

export function exportStudentsToCsv(profiles: UserProfileAccount[]): string {
  const headers = [
    'Student ID',
    'Student Name',
    'Dominant Trait',
    'Created Date',
    'Last Active Date',
    'Sorting Score',
    'Reading Score',
    'Flashcards Mastered',
    'Listening Score',
    'Unit 4 Cloze Score',
    'Unit 4 Quiz Score',
    'Unit 5 Time Score',
    'Unit 5 Tense Choice Score',
    'Unit 5 QuickFire Score',
    'Unit 6 City Skies Score',
    'Unit 6 Dialogue Score',
    'Unit 6 Speaking Score',
    'Unit 7 Compounds Score',
    'Unit 7 Nuances Score',
    'Unit 7 Portrait Score',
    'Teacher Rating (1-5)',
    'Teacher Feedback Notes',
  ];

  const rows = profiles.map((p) => {
    const s = p.scores;
    const clean = (val: string | number | undefined) =>
      `"${String(val ?? '').replace(/"/g, '""')}"`;

    return [
      clean(p.id),
      clean(p.name),
      clean(p.profile?.dominantTrait || ''),
      clean(new Date(p.createdAt).toLocaleDateString()),
      clean(new Date(p.lastActiveAt).toLocaleString()),
      clean(`${s.sortingScore}/${s.sortingTotal}`),
      clean(`${s.readingScore}/${s.readingTotal}`),
      clean(s.flashcardsMastered),
      clean(s.listeningScore !== undefined ? `${s.listeningScore}/${s.listeningTotal || 5}` : 'N/A'),
      clean(s.lesson4ClozeScore !== undefined ? `${s.lesson4ClozeScore}/${s.lesson4ClozeTotal || 16}` : 'N/A'),
      clean(s.lesson4QuizScore !== undefined ? `${s.lesson4QuizScore}/${s.lesson4QuizTotal || 8}` : 'N/A'),
      clean(s.lesson5TimeScore !== undefined ? `${s.lesson5TimeScore}/${s.lesson5TimeTotal || 20}` : 'N/A'),
      clean(s.lesson5TenseScore !== undefined ? `${s.lesson5TenseScore}/${s.lesson5TenseTotal || 10}` : 'N/A'),
      clean(s.lesson5QuickFireScore !== undefined ? `${s.lesson5QuickFireScore}/${s.lesson5QuickFireTotal || 6}` : 'N/A'),
      clean(s.lesson6CitySkiesScore !== undefined ? `${s.lesson6CitySkiesScore}/${s.lesson6CitySkiesTotal || 8}` : 'N/A'),
      clean(s.lesson6DialogueScore !== undefined ? `${s.lesson6DialogueScore}/${s.lesson6DialogueTotal || 9}` : 'N/A'),
      clean(s.lesson6SpeakingScore !== undefined ? `${s.lesson6SpeakingScore}/${s.lesson6SpeakingTotal || 7}` : 'N/A'),
      clean(s.lesson7CompoundSortScore !== undefined ? `${s.lesson7CompoundSortScore}/${s.lesson7CompoundSortTotal || 10}` : 'N/A'),
      clean(s.lesson7NuancesScore !== undefined ? `${s.lesson7NuancesScore}/${s.lesson7NuancesTotal || 10}` : 'N/A'),
      clean(s.lesson7PortraitScore !== undefined ? `${s.lesson7PortraitScore}/${s.lesson7PortraitTotal || 10}` : 'N/A'),
      clean(p.teacherRating || ''),
      clean(p.teacherNote || ''),
    ].join(',');
  });

  // UTF-8 BOM for Excel compatibility
  return '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
}

export function downloadStudentsCsv(profiles: UserProfileAccount[]): void {
  const csvData = exportStudentsToCsv(profiles);
  const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `TeacherMarina_GatewayB1_Students_Report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
