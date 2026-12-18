export interface Flashcard {
  word: string;
  bareWord?: string; // Base / root word without suffix (e.g. "happy")
  rootType?: string; // Part of speech of the bare word (e.g. "adjective", "noun", "verb")
  suffix?: string; // Suffix appended (e.g. "-ness", "-ful", "-less", "-ion")
  spellingRule?: string; // Spelling adjustment note (e.g. "y changes to i before -ness")
  type?: string;
  phonetic?: string;
  partOfSpeech?: string;
  mk?: string; // Macedonian translation
  translation?: string;
  def?: string;
  definition?: string;
  example?: string;
  category?: string;
  formula?: string;
  usageFocus?: string;
  contrastPair?: {
    sentenceA: string;
    labelA: string;
    sentenceB: string;
    labelB: string;
  };
  videoUrl?: string;
  videoExternalUrl?: string;
  alternativeVideoUrl?: string;
  alternativeVideoExternalUrl?: string;
  primaryVideoLabel?: string;
  alternativeVideoLabel?: string;
  videoTitle?: string;
  videoTakeaways?: string[];
  isVideoCard?: boolean;
}

export interface Category {
  id: string;
  label: string;
  description?: string;
}

export interface SortingWord {
  id: string;
  word: string;
  category: string | string[]; // Can belong to one or multiple acceptable categories (e.g. 'short' can be height or hair)
}

export interface ReadingParagraph {
  id: string;
  colorName: string;
  badgeBg: string;
  badgeText: string;
  textBefore: string;
  gapKey: string; // e.g. "a"
  targetAnswer: string;
  textMid?: string;
  secondGapKey?: string;
  secondTargetAnswer?: string;
  textAfter?: string;
}

export interface RuleSortingItem {
  id: string;
  text: string;
  type: 'rule' | 'time_signal';
  category: 'present_simple' | 'present_continuous';
  explanation: string;
}

export interface UnscrambleSentence {
  id: string;
  tense: 'present_simple' | 'present_continuous';
  label: string;
  hint: string;
  targetTokens: string[];
  scrambledTokens: string[];
  explanation: string;
}

export interface AIReflectionFeedback {
  overallScore: number;
  cefrLevel: string;
  aspectAccuracyFeedback: string;
  adverbPlacementFeedback: string;
  generalEncouragement: string;
  sentenceAnalysis: {
    sentenceIndex: number;
    type: 'habit' | 'right_now';
    originalText: string;
    isCorrect: boolean;
    targetTenseUsed: boolean;
    adverbPlacementCorrect: boolean;
    feedback: string;
    suggestion?: string;
  }[];
  source?: string;
}

export interface RelationshipSorterItem {
  id: string;
  word: string;
  category: 'green_flags' | 'red_flags' | 'circles';
}

export interface RelationshipSorterZone {
  id: 'green_flags' | 'red_flags' | 'circles';
  title: string;
  subtitle: string;
  theme: 'emerald' | 'rose' | 'sky';
  expectedCount: number;
}

export interface RelationshipSorterConfig {
  title: string;
  instructions: string;
  zones: RelationshipSorterZone[];
  items: RelationshipSorterItem[];
}

export interface CollocationClozeSentence {
  id: string;
  sentenceNumber: number;
  fullText: string;
  explanation: string;
  parts: {
    type: 'text' | 'gap';
    text?: string;
    gapId?: string;
    correctWords?: string[];
  }[];
}

export interface FriendshipAIFeedback {
  overallScore: number;
  cefrLevel: string;
  vocabularyFeedback: string;
  differentiationFeedback: string;
  generalEncouragement: string;
  analysis: {
    promptIndex: number;
    promptTitle: string;
    studentText: string;
    isSatisfactory: boolean;
    detectedKeywords: string[];
    feedback: string;
    suggestion?: string;
  }[];
  source?: string;
}

export interface ListeningQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  timestamp?: string;
}

export interface ListeningTranscriptLine {
  id: string;
  speaker: string;
  time: string;
  text: string;
}

export interface ListeningComprehensionConfig {
  title: string;
  subtitle: string;
  audioNotebookUrl: string;
  quizNotebookUrl: string;
  durationMinutes: string;
  speakers: { name: string; role: string; avatarBg: string }[];
  transcript: ListeningTranscriptLine[];
  questions: ListeningQuestion[];
}

export interface Lesson4ClozeSegment {
  type: 'text' | 'gap';
  content?: string;
  gapId?: string;
  targetAnswer?: string;
  acceptableAnswers?: string[];
  hint?: string;
  mkTranslation?: string;
}

export interface Lesson4ClozeParagraph {
  id: string;
  partNumber: number;
  title: string;
  badge: string;
  segments: Lesson4ClozeSegment[];
}

export interface Lesson4ClozeConfig {
  title: string;
  subtitle: string;
  instructions: string;
  wordBank: string[];
  paragraphs: Lesson4ClozeParagraph[];
}

export interface Lesson4QuizQuestion {
  id: string;
  category: 'Collocations' | 'Phrases & Expressions' | 'Idioms';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  mkTranslation?: string;
}

export interface ForSinceItem {
  id: string;
  phrase: string;
  category: 'for' | 'since';
  explanation: string;
  mkTranslation?: string;
}

export interface TimeMarkerGapItem {
  id: string;
  sentenceBefore: string;
  targetMarker: string;
  sentenceAfter: string;
  options: string[];
  explanation: string;
  mkTranslation?: string;
}

export interface Lesson5TimeIndicatorsConfig {
  title: string;
  subtitle: string;
  instructions: string;
  forSinceItems: ForSinceItem[];
  gapItems: TimeMarkerGapItem[];
}

export interface Lesson5TenseChoiceItem {
  id: string;
  sentencePrefix: string;
  verbBase: string;
  sentenceSuffix: string;
  options: [string, string]; // [Simple form, Continuous form]
  correctIndex: number;
  reasonBadge: string;
  explanation: string;
  mkTranslation?: string;
}

export interface Lesson5QuickFireItem {
  id: string;
  situation: string;
  question: string;
  options: string[];
  correctIndex: number;
  tenseUsed: 'Present Perfect Simple' | 'Present Perfect Continuous';
  evidenceOrResultNote: string;
  explanation: string;
  mkTranslation?: string;
}

export interface Lesson6CitySkiesGap {
  id: string;
  letter: string;
  targetWord: string;
  explanation: string;
  mkTranslation?: string;
}

export interface Lesson6CitySkiesSegment {
  type: 'text' | 'gap';
  content?: string;
  gapId?: string;
  letter?: string;
}

export interface Lesson6CitySkiesConfig {
  title: string;
  subtitle: string;
  instructions: string;
  wordBank: string[];
  segments: Lesson6CitySkiesSegment[];
  gaps: Lesson6CitySkiesGap[];
}

export interface Lesson6DialogueTurn {
  id: string;
  speaker: 'Kate' | 'Elena';
  avatarColor: string;
  textBefore: string;
  gapId?: string;
  letter?: string;
  verb?: string;
  targetAnswers?: string[]; // e.g. ["have been living", "have lived", "'ve been living", "'ve lived"]
  defaultAnswer?: string;
  explanation?: string;
  mkTranslation?: string;
  textMid?: string;
  secondGapId?: string;
  secondLetter?: string;
  secondVerb?: string;
  secondTargetAnswers?: string[];
  secondDefaultAnswer?: string;
  secondExplanation?: string;
  secondMkTranslation?: string;
  textAfter?: string;
}

export interface Lesson6DialogueConfig {
  title: string;
  subtitle: string;
  instructions: string;
  location: string;
  turns: Lesson6DialogueTurn[];
}

export interface Lesson6SpeakingPrompt {
  id: string;
  number: number;
  question: string;
  situation: string;
  exampleAnswer: string;
  modelAnswers: string[];
  hints: string[];
  mkTranslation: string;
}

export interface Lesson6SpeakingConfig {
  title: string;
  subtitle: string;
  instructions: string;
  reachHigherNote: string;
  prompts: Lesson6SpeakingPrompt[];
}

import { RevisionBreakQuizConfig } from './data/revisionQuizData';

export interface CurriculumUnit {
  id: string;
  title: string;
  subtitle: string;
  level: string;
  flashcards: Flashcard[];
  sorting?: {
    title: string;
    instructions: string;
    categories: Category[];
    words: SortingWord[];
  };
  reading?: {
    heading: string;
    subheading: string;
    options: string[];
    paragraphs: ReadingParagraph[];
  };
  ruleSorting?: {
    title: string;
    instructions: string;
    items: RuleSortingItem[];
  };
  sentenceUnscrambler?: {
    title: string;
    instructions: string;
    sentences: UnscrambleSentence[];
  };
  relationshipSorter?: RelationshipSorterConfig;
  collocationSentences?: CollocationClozeSentence[];
  listening?: ListeningComprehensionConfig;
  lesson4Cloze?: Lesson4ClozeConfig;
  lesson4Quiz?: Lesson4QuizQuestion[];
  lesson5TimeIndicators?: Lesson5TimeIndicatorsConfig;
  lesson5TenseChoices?: Lesson5TenseChoiceItem[];
  lesson5QuickFire?: Lesson5QuickFireItem[];
  lesson6CitySkies?: Lesson6CitySkiesConfig;
  lesson6Dialogue?: Lesson6DialogueConfig;
  lesson6Speaking?: Lesson6SpeakingConfig;
  lesson7CompoundSort?: Lesson7CompoundSortConfig;
  lesson7Nuances?: Lesson7NuancesConfig;
  lesson7Portrait?: Lesson7PortraitConfig;
  lesson9RegisterSort?: Lesson9RegisterSortConfig;
  lesson9Nuances?: Lesson9NuancesConfig;
  lesson9Invitation?: Lesson9InvitationConfig;
  lesson11AdjectiveSort?: Lesson11AdjectiveSortConfig;
  lesson11Nuances?: Lesson11NuancesConfig;
  lesson11Workshop?: Lesson11WorkshopConfig;
  lesson13Symbols?: Lesson13SymbolsConfig;
  lesson13Reading?: Lesson13ReadingConfig;
  lesson13VennStudio?: Lesson13VennStudioConfig;
  lesson15SuffixMatrix?: Lesson15SuffixMatrixConfig;
  lesson15TreasureHunt?: Lesson15TreasureHuntConfig;
  lesson15CreativeStudio?: Lesson15CreativeStudioConfig;
  lesson16PreferenceScale?: Lesson16PreferenceScaleConfig;
  lesson16GerundConsolidation?: Lesson16GerundConsolidationConfig;
  lesson16InterviewStudio?: Lesson16InterviewStudioConfig;
  lesson17SpeakingCards?: Lesson17SpeakingCardsConfig;
  lesson17DebatePhrases?: Lesson17DebatePhrasesConfig;
  lesson17SpeakingStudio?: Lesson17SpeakingStudioConfig;
  revisionBreak?: RevisionBreakQuizConfig;
  revisionReviewMaterial?: RevisionReviewMaterialConfig;
  revisionExercises?: RevisionExercisesConfig;
  lesson20Config?: Lesson20Config;
  lesson26Config?: Lesson26Config;
  halloweenEscapeConfig?: HalloweenEscapeRoomConfig;
  kahootConfig?: KahootQuizConfig;
  googleFormConfig?: GoogleFormConfig;
}

// ==========================================
// Lesson 26: Phrasal Verbs for Relationships, Family & Social Interactions
// ==========================================

export type Lesson26SemanticCategory =
  | 'family_growing'
  | 'friendship_socializing'
  | 'emotions_support'
  | 'encounters_communication';

export interface Lesson26PhrasalVerbItem {
  id: string;
  verb: string;
  category: Lesson26SemanticCategory;
  categoryLabel: string;
  mkTranslation: string;
  definition: string;
  exampleSentence: string;
  grammaticalPattern: string;
  synonymOrTip?: string;
  emoji: string;
}

export interface Lesson26DialogueLine {
  speaker: string;
  avatarBg: string;
  textBefore: string;
  gapId?: string;
  correctAnswer?: string;
  options?: string[];
  explanation?: string;
  mkTranslation?: string;
  textAfter?: string;
}

export interface Lesson26Dialogue {
  id: string;
  title: string;
  theme: string;
  context: string;
  bookReference: string;
  lines: Lesson26DialogueLine[];
}

export interface Lesson26SpeakingPrompt {
  id: string;
  title: string;
  category: string;
  question: string;
  followUp: string;
  starterPhrase: string;
  targetVerbs: string[];
  mkTranslation: string;
  modelAnswer: string;
}

export interface Lesson26SelfEvalQuestion {
  id: string;
  question: string;
  category: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  targetVerb: string;
}

export interface Lesson26Config {
  title: string;
  subtitle: string;
  boardWarmUp: {
    introHeading: string;
    introSentences: {
      sentence: string;
      verb: string;
      mkMeaning: string;
      teacherNote: string;
    }[];
  };
  phrasalVerbs: Lesson26PhrasalVerbItem[];
  dialogues: Lesson26Dialogue[];
  speakingPrompts: Lesson26SpeakingPrompt[];
  selfEvalQuestions: Lesson26SelfEvalQuestion[];
  checklistCriteria: {
    id: string;
    label: string;
    description: string;
  }[];
}

// ==========================================
// Kahoot Mega Quiz Arena Types
// ==========================================

export type KahootShape = 'triangle' | 'diamond' | 'circle' | 'square';

export interface KahootQuestion {
  id: string;
  questionNumber: number;
  category: string;
  topicBadge: string;
  question: string;
  options: [string, string, string, string]; // [0: Red Triangle, 1: Blue Diamond, 2: Yellow Circle, 3: Green Square]
  correctIndex: number;
  explanation: string;
  mkExplanation: string;
  timeLimitSeconds?: number;
  grammarTip?: string;
}

export interface KahootSimulatedPlayer {
  id: string;
  name: string;
  avatar: string;
  score: number;
  streak: number;
  accuracyRate: number;
  speedFactor: number;
}

export interface KahootQuizConfig {
  title: string;
  subtitle: string;
  description: string;
  totalQuestions: number;
  categories: {
    id: string;
    name: string;
    emoji: string;
    description: string;
    questionCount: number;
  }[];
  questions: KahootQuestion[];
}

export interface KahootResultRecord {
  score: number;
  totalPossible: number;
  correctCount: number;
  questionsCount: number;
  highestStreak: number;
  percentage: number;
  averageTimeSeconds: number;
  completedAt: number;
}

// ==========================================
// Lesson 20: Healthy Habits & Active Living Types
// ==========================================

export interface Lesson20CollocationMatchingItem {
  id: string;
  verb: string;
  targetPartner: string;
  mk: string;
  explanation: string;
}

export interface Lesson20CollocationGapItem {
  id: string;
  sentenceBefore: string;
  targetCollocation: string;
  sentenceAfter: string;
  options: string[];
  mkHint: string;
  explanation: string;
}

export interface Lesson20HabitDilemmaQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  targetCollocationUsed: string;
}

export interface Lesson20HabitDilemmaItem {
  id: string;
  teenName: string;
  age: number;
  avatarEmoji: string;
  avatarColor: string;
  problemTitle: string;
  lifestyleDescription: string;
  symptoms: string[];
  questions: Lesson20HabitDilemmaQuestion[];
}

export interface MealItem {
  id: string;
  name: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  emoji: string;
  color: string;
  caloriesEst: number;
  tags: string[];
  description: string;
  nutritionalPerks: string[];
}

export interface PhysicalActivityItem {
  id: string;
  name: string;
  category: 'cardio' | 'strength' | 'flexibility' | 'recreational' | 'recovery';
  emoji: string;
  color: string;
  intensity: 'Light' | 'Moderate' | 'High';
  caloriesPerHour: number;
  description: string;
  funBenefit: string;
  targetCollocation: string;
}

export interface DayHealthyPlan {
  dayKey: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
  dayLabel: string;
  dayShort: string;
  waterGlasses: number; // 0 - 8
  breakfast: string;
  lunch: string;
  dinner: string;
  snack: string;
  activityId: string;
  activityDuration: number; // e.g. 15, 30, 45, 60
  activityIntensity: 'Light' | 'Moderate' | 'High';
  customNotes: string;
}

export interface Lesson20InspirationTemplate {
  id: string;
  title: string;
  emoji: string;
  subtitle: string;
  description: string;
  weeklyGoal: string;
  reflectionPledge: string;
  days: Record<string, Partial<DayHealthyPlan>>;
}

export interface Lesson20HealthyWeekPlan {
  weekDays: Record<string, DayHealthyPlan>;
  weeklyGoal: string;
  reflectionPledge: string;
  selectedTemplate?: string;
  collocationsUsed: string[];
  completedDaysCount: number;
}

export interface Lesson20Config {
  title: string;
  subtitle: string;
  instructions: string;
  collocationChallenge: {
    title: string;
    subtitle: string;
    matchingItems: Lesson20CollocationMatchingItem[];
    gapItems: Lesson20CollocationGapItem[];
  };
  habitDilemmas: Lesson20HabitDilemmaItem[];
  mealCatalog: MealItem[];
  activityCatalog: PhysicalActivityItem[];
  inspirationTemplates: Lesson20InspirationTemplate[];
}

// ==========================================
// Special Event: Halloween Escape Room Types
// ==========================================

export interface InventoryItem {
  id: string;
  name: string;
  icon: string;
  description: string;
  obtainedAtChamber: number;
  clueText?: string;
}

export interface EscapeIdiomMatchItem {
  id: string;
  idiom: string;
  meaning: string;
  literalDistractor: string;
  exampleSentence: string;
  mk: string;
  emoji?: string;
  hint?: string;
}

export interface EscapeAnagramItem {
  id: string;
  scrambled: string;
  targetWord: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb';
  definition: string;
  chamberClue: string;
  emoji?: string;
  hint?: string;
  letters?: string[];
}

export interface EscapeConditionalPotionStep {
  id: string;
  stepNumber: number;
  ingredient: string;
  icon: string;
  conditionalRule: string;
  conditionType: 'Zero Conditional' | 'First Conditional' | 'Second Conditional';
  correctOrder: number;
  title?: string;
  simpleQuestion?: string;
  options?: string[];
  correctAnswer?: string;
  emoji?: string;
}

export interface EscapePhrasalVerbLockItem {
  id: string;
  sentenceBefore: string;
  phrasalVerb: string;
  sentenceAfter: string;
  options: string[];
  mkHint: string;
  emoji?: string;
}

export interface EscapeModalDeductionGap {
  id: string;
  speaker: string;
  context: string;
  sentenceBefore: string;
  targetDeduction: string;
  sentenceAfter: string;
  options: string[];
  explanation: string;
  emoji?: string;
}

export interface EscapePortraitRiddle {
  id: string;
  ancestorName: string;
  years: string;
  portraitDesc: string;
  alibiOrClue: string;
  isCulpritWithCipher: boolean;
  cipherHint: string;
  emoji?: string;
  question?: string;
  options?: string[];
  correctAnswer?: string;
}

export interface EscapeMasterIncantationFragment {
  chamberId: number;
  chamberName: string;
  fragmentRune: string;
  fragmentWord: string;
  translation: string;
  grammaticalRole: string;
}

export interface EscapeChamber {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  atmosphereDescription: string;
  ambientSound: string;
  doorStatus: 'locked' | 'unlocked' | 'completed';
  requiredKeyItem?: string;
  rewardItem: InventoryItem;
  fragment: EscapeMasterIncantationFragment;
  points: number;
  hints: string[];
  levelTitle?: string;
  emoji?: string;
}

export interface HalloweenEscapeState {
  currentChamber: number;
  unlockedChambers: number[];
  completedChambers: number[];
  inventory: InventoryItem[];
  hintsUsedCount: number;
  timerSeconds: number;
  timerMode: 'countdown' | 'detective';
  isTimerRunning: boolean;
  isEscaped: boolean;
  escapedAtTimestamp?: number;
  idiomMatches: Record<string, string>;
  idiomsChecked: boolean;
  anagramAnswers: Record<string, string>;
  anagramsChecked: boolean;
  potionOrder: string[];
  potionChecked: boolean;
  phrasalAnswers: Record<string, string>;
  phrasalChecked: boolean;
  modalAnswers: Record<string, string>;
  modalChecked: boolean;
  selectedPortraitId: string | null;
  portraitChecked: boolean;
  masterIncantationOrder: string[];
  masterIncantationChecked: boolean;
  reflectionPledge: string;
  candies?: number;
  lives?: number;
  stars?: Record<number, number>;
  level2LetterClicks?: Record<string, string[]>;
  bossAnswers?: Record<string, string>;
  bossChecked?: boolean;
}

export interface HalloweenEscapeRoomConfig {
  title: string;
  subtitle: string;
  mansionName: string;
  storyPrologue: string;
  instructions: string[];
  timeLimitSeconds: number;
  maxScore: number;
  chambers: EscapeChamber[];
  idiomsPuzzle: {
    title: string;
    instructions: string;
    items: EscapeIdiomMatchItem[];
    anagrams: EscapeAnagramItem[];
  };
  potionCryptPuzzle: {
    title: string;
    instructions: string;
    steps: EscapeConditionalPotionStep[];
    phrasalLocks: EscapePhrasalVerbLockItem[];
  };
  galleryPuzzle: {
    title: string;
    instructions: string;
    modalGaps: EscapeModalDeductionGap[];
    portraits: EscapePortraitRiddle[];
  };
  masterIncantationPuzzle: {
    title: string;
    instructions: string;
    fragments: EscapeMasterIncantationFragment[];
    finalSpellSentence: string;
    fullTranslation: string;
  };
}

// Complete Lessons 1–17 Revision Material & Exercise Types
export interface ReviewModuleRule {
  ruleTitle: string;
  ruleExplanation: string;
  examples: {
    en: string;
    mk: string;
    isCorrect?: boolean;
    note?: string;
  }[];
}

export interface ReviewModuleVocab {
  word: string;
  partOfSpeech: string;
  lesson: string;
  mk: string;
  definition: string;
  exampleSentence: string;
}

export interface ReviewModuleTrap {
  trapTitle: string;
  wrongUsage: string;
  correctUsage: string;
  explanation: string;
  mkExplanation: string;
}

export interface ReviewModule {
  id: string;
  moduleNumber: number;
  title: string;
  coveredLessons: string;
  badgeEmoji: string;
  colorTheme: string;
  summary: string;
  rules: ReviewModuleRule[];
  vocabulary: ReviewModuleVocab[];
  examTraps: ReviewModuleTrap[];
  audioPhrases: { text: string; label: string; mk: string }[];
}

export interface RevisionReviewMaterialConfig {
  title: string;
  subtitle: string;
  instructions: string;
  modules: ReviewModule[];
}

export interface RevisionExerciseSorterItem {
  id: string;
  token: string;
  category: 'stative_verbs' | 'extreme_adjectives' | 'negative_morphemes' | 'debate_connectors';
  explanation: string;
  mkTranslation: string;
}

export interface RevisionExerciseDoctorItem {
  id: string;
  lessonTag: string;
  incorrectSentence: string;
  options: string[];
  correctIndex: number;
  errorType: string;
  explanation: string;
  mkTip: string;
}

export interface RevisionExerciseClozeItem {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  correctWord: string;
  options: string[];
  lessonTag: string;
  mkTranslation: string;
  explanation: string;
}

export interface RevisionExerciseMatcherItem {
  id: string;
  communicationGoal: string;
  mkGoal: string;
  lessonTag: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RevisionExercisesConfig {
  title: string;
  subtitle: string;
  instructions: string;
  sorterItems: RevisionExerciseSorterItem[];
  doctorItems: RevisionExerciseDoctorItem[];
  clozeItems: RevisionExerciseClozeItem[];
  matcherItems: RevisionExerciseMatcherItem[];
}

// Lesson 9: Formal & Informal Invitations
export type InvitationRegisterType = 'formal' | 'informal' | 'rsvp_logistics';
export type EventClassificationType = 'formal_event' | 'informal_event';

export interface Lesson9ExpressionItem {
  id: string;
  phrase: string;
  register: InvitationRegisterType;
  mkTranslation: string;
  contextNote: string;
  isSpokenOrWritten?: 'written' | 'spoken' | 'both';
}

export interface Lesson9EventItem {
  id: string;
  eventName: string;
  category: EventClassificationType;
  mkTranslation: string;
  typicalInviter: string;
  recommendedRegister: 'formal' | 'informal';
  typicalPhrases: string[];
}

export interface Lesson9RegisterSortConfig {
  title: string;
  instructions: string;
  warmupInvitations: {
    informal: {
      title: string;
      text: string;
      sender: string;
      features: string[];
    };
    formal: {
      title: string;
      text: string;
      sender: string;
      features: string[];
    };
  };
  expressions: Lesson9ExpressionItem[];
  events: Lesson9EventItem[];
}

export interface Lesson9NuanceDilemmaOption {
  id: string;
  text: string;
  isCorrect: boolean;
  register: 'formal' | 'informal';
  explanation: string;
}

export interface Lesson9NuanceDilemma {
  id: string;
  situation: string;
  recipient: string;
  registerRequired: 'formal' | 'informal';
  options: Lesson9NuanceDilemmaOption[];
  mkHint: string;
}

export interface Lesson9DialogueLine {
  speaker: string;
  textBefore: string;
  gapKey: string;
  correctAnswer: string;
  options: string[];
  textAfter: string;
}

export interface Lesson9DialoguePrompt {
  id: string;
  title: string;
  context: string;
  register: 'formal' | 'informal';
  speakerA: string;
  speakerB: string;
  dialogueLines: Lesson9DialogueLine[];
}

export interface Lesson9NuancesConfig {
  title: string;
  instructions: string;
  dilemmas: Lesson9NuanceDilemma[];
  dialogues: Lesson9DialoguePrompt[];
}

export interface Lesson9InvitationModel {
  title: string;
  register: 'formal' | 'informal';
  recipient: string;
  occasion: string;
  content: string;
  salutation: string;
  openingPhrase: string;
  eventDetails: string;
  closingSignOff: string;
  rsvpInstruction: string;
  keyVocabulary: string[];
}

export interface Lesson9InvitationConfig {
  title: string;
  instructions: string;
  informalModel: Lesson9InvitationModel;
  formalModel: Lesson9InvitationModel;
  registerChecklistCriteria: {
    id: string;
    label: string;
    description: string;
    register: 'formal' | 'informal' | 'both';
  }[];
}

// Lesson 11: Gradable & Extreme Adjectives and Intensifiers
export type AdjectiveType = 'gradable' | 'extreme';
export type IntensifierCompatibility = 'gradable_only' | 'extreme_only' | 'both';

export interface Lesson11AdjectiveItem {
  id: string;
  word: string;
  type: AdjectiveType;
  pairedWord: string;
  mkTranslation: string;
  definition: string;
  exampleSentence: string;
}

export interface Lesson11IntensifierItem {
  id: string;
  modifier: string;
  compatibility: IntensifierCompatibility;
  explanation: string;
  exampleGradable?: string;
  exampleExtreme?: string;
}

export interface Lesson11AdjectiveSortConfig {
  title: string;
  instructions: string;
  adjectives: Lesson11AdjectiveItem[];
  intensifiers: Lesson11IntensifierItem[];
  ruleSummary: {
    gradableRule: string;
    extremeRule: string;
    bridgeRule: string;
  };
}

export interface Lesson11NuanceDilemmaOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface Lesson11NuanceDilemma {
  id: string;
  context: string;
  question: string;
  options: Lesson11NuanceDilemmaOption[];
  mkHint: string;
  grammaticalFocus: string;
}

export interface Lesson11DialogueLine {
  speaker: string;
  textBefore: string;
  gapKey: string;
  correctAnswer: string;
  options: string[];
  textAfter: string;
  explanation?: string;
}

export interface Lesson11DialoguePrompt {
  id: string;
  title: string;
  setting: string;
  speakerA: string;
  speakerB: string;
  dialogueLines: Lesson11DialogueLine[];
}

export interface Lesson11NuancesConfig {
  title: string;
  instructions: string;
  dilemmas: Lesson11NuanceDilemma[];
  dialogues: Lesson11DialoguePrompt[];
}

export interface Lesson11TransformSentence {
  id: string;
  original: string;
  baseAdjective: string;
  extremeAdjective: string;
  acceptableIntensifiers: string[];
  targetSentencePattern: string;
  options: {
    intensifierOptions: string[];
    adjectiveOptions: string[];
  };
  correctIntensifier: string;
  correctAdjective: string;
  explanation: string;
  mkTranslation: string;
}

export interface Lesson11ComparativeItem {
  id: string;
  prompt: string;
  sentenceBefore: string;
  gapId: string;
  sentenceAfter: string;
  options: string[];
  correctAnswer: string;
  differenceType: 'big_difference' | 'small_difference' | 'equative' | 'superlative';
  explanation: string;
  mkHint: string;
}

export interface Lesson11WorkshopConfig {
  title: string;
  instructions: string;
  transformSentences: Lesson11TransformSentence[];
  comparativeItems: Lesson11ComparativeItem[];
  reflectionPrompts: {
    id: string;
    title: string;
    description: string;
    guidingQuestions: string[];
    requiredAdjectiveCount: number;
    requiredModifierCount: number;
  }[];
}

// Lesson 13: Cultural Heritage & National Symbols (Gateway B1+ Unit 9, pp. 110–111)
export type NationalSymbolCategory =
  | 'currency'
  | 'royal_family'
  | 'capital_city'
  | 'flag'
  | 'national_symbol'
  | 'official_language'
  | 'national_anthem'
  | 'population';

export interface Lesson13SymbolMatchItem {
  id: string;
  category: NationalSymbolCategory;
  categoryLabel: string;
  walesExample: string;
  walesDetails: string;
  mkTranslation: string;
  mkEquivalent: string;
  ukEquivalent: string;
  usEquivalent: string;
}

export type GovernmentTypeKey = 'constitutional_monarchy' | 'democracy' | 'monarchy' | 'republic';

export interface Lesson13GovernmentItem {
  id: string;
  type: GovernmentTypeKey;
  term: string;
  mkTranslation: string;
  definition: string;
  features: string[];
  exampleCountries: string[];
  explanation: string;
}

export type CivicTermKey =
  | 'campaign'
  | 'general_election'
  | 'laws'
  | 'member'
  | 'political_party'
  | 'politician'
  | 'run'
  | 'vote';

export interface Lesson13CivicTermItem {
  id: string;
  key: CivicTermKey;
  term: string;
  partOfSpeech: string;
  definition: string;
  mkTranslation: string;
  exampleSentence: string;
}

export interface Lesson13GovClozeItem {
  gapKey: string;
  correctAnswer: string;
  options: string[];
  hint: string;
  mkHint: string;
}

export interface Lesson13SymbolsConfig {
  title: string;
  instructions: string;
  walesItems: Lesson13SymbolMatchItem[];
  governmentTypes: Lesson13GovernmentItem[];
  civicTerms: Lesson13CivicTermItem[];
  clozePassage: {
    title: string;
    intro: string;
    textParts: { text: string; gapKey?: string }[];
    gaps: Record<string, Lesson13GovClozeItem>;
  };
}

export interface Lesson13FlagInfo {
  id: string;
  country: string;
  flagName: string;
  flagEmoji: string;
  colors: string[];
  heraldicSymbols: string[];
  historicalMeaning: string;
  trivia: string;
  mkSummary: string;
}

export interface Lesson13ReadingParagraph {
  id: string;
  paragraphNumber: number;
  title: string;
  flagKey: string;
  text: string;
  audioKey?: string;
  didYouKnow: string;
}

export interface Lesson13ReadingQuestion {
  id: string;
  questionNumber: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  quoteFromText: string;
  mkHint: string;
}

export interface Lesson13VocabularyInContextItem {
  id: string;
  word: string;
  sentenceFromText: string;
  definition: string;
  mkTranslation: string;
  options: string[];
  correctOption: string;
}

export interface Lesson13ReadingConfig {
  title: string;
  instructions: string;
  readingHeading: string;
  readingSubheading: string;
  paragraphs: Lesson13ReadingParagraph[];
  flags: Lesson13FlagInfo[];
  questions: Lesson13ReadingQuestion[];
  vocabularyItems: Lesson13VocabularyInContextItem[];
}

export type VennCategoryKey = 'mk_only' | 'shared' | 'uk_only';

export interface Lesson13VennItem {
  id: string;
  text: string;
  correctCategory: VennCategoryKey;
  holidayCategory: 'new_year_winter' | 'easter_spring' | 'national_patriotic';
  holidayName: string;
  mkExplanation: string;
  culturalNote: string;
}

export interface Lesson13ComparisonPhrase {
  id: string;
  prompt: string;
  stem: string; // e.g. "In both cultures...", "Unlike in our country..."
  sentenceBefore: string;
  gapId: string;
  sentenceAfter: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  mkHint: string;
}

export interface Lesson13ReflectionPrompt {
  id: string;
  title: string;
  mkTitle: string;
  description: string;
  guidingQuestions: string[];
  requiredWordCount: number;
  suggestedPhrases: string[];
}

export interface Lesson13VennStudioConfig {
  title: string;
  instructions: string;
  vennCategories: {
    id: VennCategoryKey;
    title: string;
    mkTitle: string;
    badgeColor: string;
    bgGradient: string;
  }[];
  vennItems: Lesson13VennItem[];
  comparisonPhrases: Lesson13ComparisonPhrase[];
  reflectionPrompts: Lesson13ReflectionPrompt[];
}

// ==================== LESSON 15: WORD FORMATION (NOUN & ADJECTIVE SUFFIXES) ====================

export type SuffixType = 'adjective_suffix' | 'noun_suffix';
export type WordDerivationCategory =
  | 'verb_to_adjective'
  | 'noun_to_adjective'
  | 'adjective_to_noun'
  | 'verb_to_noun'
  | 'noun_to_noun';

export interface Lesson15WarmupBoardDerivation {
  derivedWord: string;
  suffix: string;
  targetPartOfSpeech: 'noun' | 'adjective';
  transformationType: WordDerivationCategory;
  spellingRule: string;
  mkMeaning: string;
  exampleSentence: string;
}

export interface Lesson15WarmupBoardItem {
  id: string;
  rootWord: string;
  rootPartOfSpeech: 'noun' | 'verb' | 'adjective';
  mkTranslation: string;
  derivations: Lesson15WarmupBoardDerivation[];
}

export interface Lesson15SuffixRuleItem {
  suffix: string;
  type: SuffixType;
  meaning: string;
  mkMeaning: string;
  spellingNote: string;
  examples: string[];
}

export interface Lesson15SuffixMatrixItem {
  id: string;
  baseWord: string;
  basePartOfSpeech: string;
  suffix: string;
  derivedWord: string;
  derivedPartOfSpeech: 'noun' | 'adjective';
  derivationType: WordDerivationCategory;
  spellingChange: string;
  mkTranslation: string;
  exampleSentence: string;
}

export interface Lesson15SuffixNuanceOption {
  word: string;
  suffix: string;
  partOfSpeech: string;
  explanation: string;
  mkMeaning: string;
}

export interface Lesson15SuffixNuanceCard {
  id: string;
  question: string;
  context: string;
  baseWord: string;
  options: Lesson15SuffixNuanceOption[];
  correctAnswer: string;
  whyCorrect: string;
  mkTip: string;
}

export interface Lesson15SuffixMatrixConfig {
  title: string;
  instructions: string;
  warmupBoard: Lesson15WarmupBoardItem[];
  rulesReference: Lesson15SuffixRuleItem[];
  sortingItems: Lesson15SuffixMatrixItem[];
  nuanceCards: Lesson15SuffixNuanceCard[];
}

export interface Lesson15TreasureGapItem {
  id: string;
  gapNumber: number;
  baseWord: string;
  basePartOfSpeech: string;
  correctWord: string;
  suffixUsed: string;
  targetPartOfSpeech: 'adjective' | 'noun';
  spellingRuleApplied: string;
  mkTranslation: string;
  options: string[];
  explanation: string;
  contextSentence: string;
}

export interface Lesson15TreasureParagraph {
  id: string;
  paragraphNumber: number;
  title: string;
  textParts: { text: string; gapId?: string }[];
  didYouKnow: string;
  spellingTip: string;
}

export interface Lesson15ComprehensionQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  mkHint: string;
}

export interface Lesson15TreasureHuntConfig {
  title: string;
  instructions: string;
  paragraphs: Lesson15TreasureParagraph[];
  gaps: Record<string, Lesson15TreasureGapItem>;
  comprehensionQuestions: Lesson15ComprehensionQuestion[];
  vocabularyGlossary: {
    word: string;
    base: string;
    suffix: string;
    pos: string;
    definition: string;
    mkTranslation: string;
  }[];
}

export interface Lesson15MultiDerivationSlot {
  prompt: string;
  correctAnswer: string;
  partOfSpeech: string;
  suffix: string;
  options: string[];
  explanation: string;
}

export interface Lesson15MultiDerivationItem {
  id: string;
  rootWord: string;
  rootPartOfSpeech: string;
  promptText: string;
  slot1: Lesson15MultiDerivationSlot;
  slot2: Lesson15MultiDerivationSlot;
}

export interface Lesson15HobbiesPrompt {
  id: string;
  hobby: string;
  suggestedRoots: string[];
  suggestedDerivations: string[];
  starterTemplate: string;
  exampleResponse: string;
}

export interface Lesson15FormativeChecklistItem {
  id: string;
  criterionMk: string;
  criterionEn: string;
  example: string;
}

export interface Lesson15CreativeStudioConfig {
  title: string;
  instructions: string;
  multiDerivationItems: Lesson15MultiDerivationItem[];
  hobbiesPrompts: Lesson15HobbiesPrompt[];
  wordBank: { word: string; suffix: string; pos: string; mk: string }[];
  formativeChecklist: Lesson15FormativeChecklistItem[];
}

// ==================== LESSON 16: VERBS OF PREFERENCE & GERUNDS ====================

export type PreferenceTier =
  | 'love' // ++++ Strong positive (love, adore, be crazy about)
  | 'like' // +++ Moderate positive (like, enjoy, prefer, be keen on)
  | 'dont_mind' // ++ Neutral / Tolerant (don't mind, tolerate, it's okay)
  | 'dislike' // + Mild negative (dislike, don't like, not keen on)
  | 'cant_stand'; // --- Extreme negative (can't stand, hate, detest, can't bear)

export type PreferenceFollowerType = 'noun' | 'gerund' | 'both';

export interface Lesson16PreferenceVerbItem {
  id: string;
  verbPhrase: string;
  tier: PreferenceTier;
  symbol: string; // "++++", "+++", "++", "+", "---"
  mkTranslation: string;
  intensityDescription: string;
  exampleNoun: string;
  exampleGerund: string;
  usageNote: string;
}

export interface Lesson16ScaleSortingCard {
  id: string;
  expression: string;
  correctTier: PreferenceTier;
  mkTranslation: string;
  contextSentence: string;
  explanation: string;
}

export interface Lesson16StructureClassifierItem {
  id: string;
  sentence: string;
  targetPhrase: string;
  followerType: 'noun' | 'gerund';
  followedElement: string;
  mkTranslation: string;
  ruleExplanation: string;
}

export interface Lesson16PreferenceScaleConfig {
  title: string;
  instructions: string;
  preferenceVerbs: Lesson16PreferenceVerbItem[];
  scaleSortingItems: Lesson16ScaleSortingCard[];
  structureClassifierItems: Lesson16StructureClassifierItem[];
  nuanceCheckItems: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    mkTip: string;
  }[];
}

export interface Lesson16GerundSentenceItem {
  id: string;
  sentenceNumber: number;
  preferenceVerb: string;
  baseVerb: string;
  correctGerund: string;
  spellingRule: string;
  sentencePrefix: string;
  sentenceSuffix: string;
  options: string[];
  mkTranslation: string;
  explanation: string;
  bookSource: string; // e.g. "p. 77 Ex. 6d" or "p. 77 Ex. 8"
}

export interface Lesson16GerundConsolidationConfig {
  title: string;
  subtitle: string;
  instructions: string;
  sentences: Lesson16GerundSentenceItem[];
  spellingRulesSummary: {
    ruleName: string;
    ruleDescription: string;
    examples: string[];
    mkExplanation: string;
  }[];
  comprehensionQuiz: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface Lesson16InterviewQuestionPrompt {
  id: string;
  category: 'sport' | 'music' | 'food' | 'travel' | 'school';
  categoryLabel: string;
  iconEmoji: string;
  questionEn: string;
  questionMk: string;
  suggestedPreferenceVerbs: string[];
  suggestedActivities: { en: string; mk: string }[];
  modelAnswerA: string;
  modelAnswerB: string;
}

export interface Lesson16InterviewStudioConfig {
  title: string;
  instructions: string;
  categories: Lesson16InterviewQuestionPrompt[];
  sentenceStarters: {
    tier: PreferenceTier;
    starter: string;
    tone: string;
  }[];
  formativeChecklist: {
    id: string;
    criterionMk: string;
    criterionEn: string;
    example: string;
  }[];
}

// Lesson 17: Speaking, Debating & Expressing Opinions
export type DebateStance = 'strongly_agree' | 'agree' | 'neutral' | 'disagree' | 'strongly_disagree';

export interface VisualSpeakingCard {
  id: string;
  number: number;
  topic: string;
  category: string;
  debateQuestion: string;
  themeColor: string; // "violet", "rose", "amber", "emerald", "sky", "indigo", "teal", "orange", "fuchsia", "cyan"
  iconName: string;
  visualPrompt: string;
  sceneImageDescription: string;
  proPoints: string[];
  conPoints: string[];
  keyPhrases: {
    phrase: string;
    function: string;
    mk: string;
  }[];
  guidedQuestions: string[];
  bestPracticeTip: {
    ruleTitle: string;
    description: string;
    exampleFormula: string;
  };
  usefulVocabulary: {
    word: string;
    partOfSpeech: string;
    mk: string;
    def: string;
  }[];
}

export interface BestPracticeStrategy {
  id: string;
  title: string;
  badge: string;
  principle: string;
  mkPrinciple: string;
  steps: {
    step: string;
    desc: string;
    example: string;
  }[];
  doAndDont: {
    doText: string;
    dontText: string;
  };
}

export interface DebatePhraseItem {
  id: string;
  phrase: string;
  category: 'opinion' | 'agreement' | 'disagreement' | 'countering' | 'thinking_time';
  categoryLabel: string;
  formality: 'casual' | 'standard' | 'formal';
  mkTranslation: string;
  exampleSentence: string;
  tip: string;
}

export interface DebateQuizQuestion {
  id: string;
  scenario: string;
  context: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diplomaticFeedback: string;
}

export interface Lesson17SpeakingCardsConfig {
  title: string;
  subtitle: string;
  instructions: string;
  cards: VisualSpeakingCard[];
  bestPracticeStrategies: BestPracticeStrategy[];
}

export interface Lesson17DebatePhrasesConfig {
  title: string;
  subtitle: string;
  instructions: string;
  phrases: DebatePhraseItem[];
  practiceQuiz: DebateQuizQuestion[];
}

export interface Lesson17SpeakingStudioConfig {
  title: string;
  subtitle: string;
  instructions: string;
  timeChallengeOptions: number[];
  evaluationRubric: {
    criterion: string;
    mkCriterion: string;
    target: string;
  }[];
}

export interface Lesson7CompoundSortItem {
  id: string;
  word: string;
  category: 'positive' | 'negative' | 'physical';
  mkTranslation: string;
  explanation: string;
  isCompound?: boolean;
}

export interface Lesson7AdjectiveCompoundBuilderItem {
  id: string;
  prefix: string; // e.g., "open", "green", "shoulder", "two", "narrow", "old"
  suffix: string; // e.g., "-minded", "-eyed", "-length", "-faced", "-fashioned"
  fullWord: string; // e.g., "open-minded"
  definition: string;
  mkTranslation: string;
  exampleSentence: string;
}

export interface Lesson7CompoundSortConfig {
  title: string;
  instructions: string;
  words: Lesson7CompoundSortItem[];
  compounds: Lesson7AdjectiveCompoundBuilderItem[];
}

export interface Lesson7NuanceDilemma {
  id: string;
  wordA: string;
  wordB: string;
  question: string;
  scenario: string;
  correctAnswer: string;
  explanation: string;
  mkContrast: string;
}

export interface Lesson7ContextSentence {
  id: string;
  sentenceBefore: string;
  targetWord: string;
  sentenceAfter: string;
  options: string[];
  explanation: string;
  mkHint: string;
}

export interface Lesson7NuancesConfig {
  title: string;
  instructions: string;
  dilemmas: Lesson7NuanceDilemma[];
  contextSentences: Lesson7ContextSentence[];
}

export interface Lesson7PortraitConfig {
  title: string;
  instructions: string;
  appearanceOptions: string[];
  characterOptions: string[];
  modelEssay: {
    title: string;
    text: string;
    highlightedAppearance: string[];
    highlightedCharacter: string[];
  };
  rubricCriteria: {
    id: string;
    label: string;
    description: string;
  }[];
}

export interface GoogleFormConfig {
  formId: string;
  unitTitle: string;
  formUrl?: string;
  responsesEditUrl?: string;
  entries: {
    studentName?: string;
    unitTitle?: string;
    task1Score?: string;
    task2Score?: string;
    productionText?: string;
    timeIndicators?: string;
    tenseChoice?: string;
    quickFire?: string;
    productionPractice?: string;
    [key: string]: string | undefined;
  };
}

export type TraitEmotion = 'cheerful' | 'serious' | 'confident' | 'shy' | 'creative';
export type HairStyle = 'straight' | 'curly' | 'spiky' | 'bald' | 'ponytail';
export type SkinTone = '#ffd1b3' | '#f5c396' | '#e0ac69' | '#c68642' | '#8d5524';
export type HairColor = '#1c1917' | '#eab308' | '#b45309' | '#475569' | '#ef4444';

export interface AvatarConfig {
  skinTone: SkinTone;
  hairStyle: HairStyle;
  hairColor: HairColor;
  trait: TraitEmotion;
  clothingColor: string;
  hasGlasses: boolean;
}

export interface StudentProfile {
  name: string;
  dominantTrait: TraitEmotion;
  justification: string;
  avatar: AvatarConfig;
  unit2Reflection?: {
    habits: [string, string, string];
    rightNow: [string, string, string];
    aiFeedback?: AIReflectionFeedback | null;
  };
  unit3Reflection?: {
    completion1: string;
    completion2: string;
    extensionText: string;
    aiFeedback?: FriendshipAIFeedback | null;
  };
  unit4Reflection?: {
    sentence1: string;
    sentence2: string;
  };
  unit5Reflection?: {
    sentenceSimple: string;
    sentenceContinuous: string;
  };
  unit6Reflection?: {
    speakingResponses: Record<string, string>;
    mostImaginativeIndex?: number;
    personalNotes?: string;
  };
  unit7Reflection?: {
    selectedAppearance: string[];
    selectedCharacter: string[];
    essayTitle: string;
    essayText: string;
    essayPhotoUrl?: string;
    peerChecklist: Record<string, boolean>;
    personalNotes?: string;
  };
  unit9Reflection?: {
    informalTitle: string;
    informalText: string;
    formalTitle: string;
    formalText: string;
    photoUrl?: string;
    checklistItems: Record<string, boolean>;
    aiFeedback?: {
      overallScore: number;
      cefrLevel: string;
      registerAccuracy: string;
      strengths: string[];
      suggestions: string[];
      teacherComment: string;
    } | null;
    personalNotes?: string;
  };
  unit11Reflection?: {
    reflectionPrompt: string;
    reflectionText: string;
    adjectivesUsed: string[];
    modifiersUsed: string[];
    feedback?: {
      overallScore: number;
      cefrLevel: string;
      vocabularyAccuracy: string;
      comparativeAccuracy: string;
      teacherComment: string;
    } | null;
    personalNotes?: string;
  };
  unit13Reflection?: {
    reflectionPrompt: string;
    reflectionText: string;
    customExperienced: string;
    comparisonPhrasesUsed: string[];
    feedback?: {
      overallScore: number;
      cefrLevel: string;
      interculturalAccuracy: string;
      teacherComment: string;
    } | null;
    personalNotes?: string;
  };
  unit15Reflection?: {
    hobbyChosen: string;
    reflectionText: string;
    derivedWordsUsed: string[];
    checklistCompleted: string[];
    feedback?: {
      overallScore: number;
      cefrLevel: string;
      morphologicalAccuracy: string;
      teacherComment: string;
    } | null;
    personalNotes?: string;
  };
  unit16Reflection?: {
    chosenCategory: string;
    enjoyActivity: string;
    cantStandActivity: string;
    comparativeEssay: string;
    preferenceVerbsUsed: string[];
    checklistCompleted: string[];
    feedback?: {
      overallScore: number;
      cefrLevel: string;
      gerundAccuracy: string;
      teacherComment: string;
    } | null;
    personalNotes?: string;
  };
  unit17Reflection?: {
    selectedCardId?: string;
    cardTopic?: string;
    stance?: DebateStance;
    argumentNotes?: string;
    usedPhrases?: string[];
    speakingTimeSeconds?: number;
    checklistCompleted?: string[];
    feedback?: {
      overallScore: number;
      cefrLevel: string;
      debateQuality: string;
      teacherComment: string;
    } | null;
    personalNotes?: string;
  };
  lesson20Plan?: Lesson20HealthyWeekPlan;
  unit26Reflection?: {
    personalRelationshipSentence: string;
    targetVerbUsed: string;
    speakingNotes?: Record<string, string>;
    selectedSpeakingPromptId?: string;
    checklistCompleted?: string[];
  };
  halloweenEscapePlan?: HalloweenEscapeState;
  revisionBreakResult?: {
    score: number;
    total: number;
    percentage: number;
    grade: string;
    completedAt: number;
  };
  kahootResult?: KahootResultRecord;
}

export interface ActivityScores {
  sortingScore: number;
  sortingTotal: number;
  sortingCompleted: boolean;
  readingScore: number;
  readingTotal: number;
  readingCompleted: boolean;
  flashcardsMastered: number;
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
  halloweenScore?: number;
  halloweenTotal?: number;
  halloweenCompleted?: boolean;
  halloweenTimeSpent?: number;
  kahootScore?: number;
  kahootTotal?: number;
  kahootCompleted?: boolean;
  kahootStreak?: number;
}

export type BadgeTier = 'locked' | 'bronze' | 'silver' | 'gold' | 'diamond';

export interface ExerciseScoreItem {
  id: string;
  title: string;
  score: number;
  total: number;
  completed: boolean;
}

export interface UnitBadgeStatus {
  unitId: string;
  unitTitle: string;
  shortTitle: string;
  iconName: string;
  tier: BadgeTier;
  score: number;
  maxScore: number;
  percentage: number;
  isCompleted: boolean;
  tokenAwarded: boolean;
  tokenName: string;
  tokenEmoji: string;
  tokenDescription: string;
  exercises: ExerciseScoreItem[];
}

export interface OverallMastery {
  totalPoints: number;
  maxPossiblePoints: number;
  percentage: number;
  totalTokens: number;
  maxTokens: number;
  goldTokens: number;
  rankTitle: string;
  rankEmoji: string;
  nextRankAt: number;
  pointsToNextRank: number;
}

export interface UserExerciseStates {
  unit4ClozeAnswers: Record<string, string>;
  unit4ClozeChecked: boolean;
  unit4QuizAnswers: Record<string, number>;
  unit5TimeAnswers: {
    forSince: Record<string, 'for' | 'since'>;
    gapAnswers: Record<string, string>;
  };
  unit5TimeChecked: boolean;
  unit5TenseAnswers: Record<string, number>;
  unit5TenseChecked: boolean;
  unit5QuickFireAnswers: Record<string, number>;
  unit5QuickFireChecked: boolean;
  lesson6CitySkiesAnswers: Record<string, string>;
  lesson6CitySkiesChecked: boolean;
  lesson6DialogueAnswers: Record<string, string>;
  lesson6DialogueChecked: boolean;
  lesson6SpeakingResponses: Record<string, string>;
  lesson6SpeakingFavorite: string;
  lesson9RegisterSortAnswers?: Record<string, string>;
  lesson9RegisterSortChecked?: boolean;
  lesson9EventAnswers?: Record<string, string>;
  lesson9EventChecked?: boolean;
  lesson9NuanceAnswers?: Record<string, string>;
  lesson9NuanceChecked?: boolean;
  lesson9DialogueAnswers?: Record<string, string>;
  lesson9DialogueChecked?: boolean;
  lesson11AdjectiveAnswers?: Record<string, string>;
  lesson11AdjectiveChecked?: boolean;
  lesson11IntensifierAnswers?: Record<string, string>;
  lesson11IntensifierChecked?: boolean;
  lesson11NuanceAnswers?: Record<string, string>;
  lesson11NuanceChecked?: boolean;
  lesson11DialogueAnswers?: Record<string, string>;
  lesson11DialogueChecked?: boolean;
  lesson11TransformIntensifiers?: Record<string, string>;
  lesson11TransformAdjectives?: Record<string, string>;
  lesson11TransformChecked?: boolean;
  lesson11ComparativeAnswers?: Record<string, string>;
  lesson11ComparativeChecked?: boolean;
  lesson11ReflectionText?: string;
  lesson11ReflectionSelectedPrompt?: string;
  lesson13SymbolsAnswers?: Record<string, string>;
  lesson13SymbolsChecked?: boolean;
  lesson13GovAnswers?: Record<string, string>;
  lesson13GovChecked?: boolean;
  lesson13CivicAnswers?: Record<string, string>;
  lesson13CivicChecked?: boolean;
  lesson13ClozeAnswers?: Record<string, string>;
  lesson13ClozeChecked?: boolean;
  lesson13ReadingAnswers?: Record<string, number>;
  lesson13ReadingChecked?: boolean;
  lesson13VocabAnswers?: Record<string, string>;
  lesson13VocabChecked?: boolean;
  lesson13VennPlacements?: Record<string, 'mk_only' | 'shared' | 'uk_only'>;
  lesson13VennChecked?: boolean;
  lesson13PhraseAnswers?: Record<string, string>;
  lesson13PhraseChecked?: boolean;
  lesson13ReflectionText?: string;
  lesson13ReflectionCustom?: string;
  lesson13ReflectionSelectedPrompt?: string;
  lesson15WarmupAnswers?: Record<string, string>;
  lesson15WarmupChecked?: boolean;
  lesson15MatrixAnswers?: Record<string, string>;
  lesson15MatrixChecked?: boolean;
  lesson15NuanceAnswers?: Record<string, string>;
  lesson15NuanceChecked?: boolean;
  lesson15TreasureAnswers?: Record<string, string>;
  lesson15TreasureChecked?: boolean;
  lesson15ReadingQuizAnswers?: Record<string, number>;
  lesson15ReadingQuizChecked?: boolean;
  lesson15MultiDerivAnswers?: Record<string, string>;
  lesson15MultiDerivChecked?: boolean;
  lesson15HobbiesText?: string;
  lesson15HobbyChosen?: string;
  lesson15ChecklistSelected?: string[];
  lesson16ScaleAnswers?: Record<string, PreferenceTier>;
  lesson16ScaleChecked?: boolean;
  lesson16StructureAnswers?: Record<string, 'noun' | 'gerund'>;
  lesson16StructureChecked?: boolean;
  lesson16NuanceAnswers?: Record<string, number>;
  lesson16NuanceChecked?: boolean;
  lesson16GerundAnswers?: Record<string, string>;
  lesson16GerundChecked?: boolean;
  lesson16GerundQuizAnswers?: Record<string, number>;
  lesson16GerundQuizChecked?: boolean;
  lesson16InterviewCategory?: string;
  lesson16EnjoyText?: string;
  lesson16CantStandText?: string;
  lesson16ComparativeText?: string;
  lesson16ChecklistSelected?: string[];
  lesson17StanceAnswers?: Record<string, DebateStance>;
  lesson17CardNotes?: Record<string, string>;
  lesson17CompletedCards?: string[];
  lesson17PhrasesQuizAnswers?: Record<string, number>;
  lesson17PhrasesQuizChecked?: boolean;
  lesson17MatchingAnswers?: Record<string, string>;
  lesson17MatchingChecked?: boolean;
  lesson17ActiveCardId?: string;
  lesson17SpeakingTime?: number;
  lesson17ChecklistSelected?: string[];
  lesson20CollocationMatchingAnswers?: Record<string, string>;
  lesson20CollocationMatchingChecked?: boolean;
  lesson20CollocationGapAnswers?: Record<string, string>;
  lesson20CollocationGapChecked?: boolean;
  lesson20DilemmaAnswers?: Record<string, number>;
  lesson20DilemmaChecked?: boolean;
  lesson20ActivePlannerDay?: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
  lesson26CategoriesAnswers?: Record<string, Lesson26SemanticCategory>;
  lesson26CategoriesChecked?: boolean;
  lesson26DialogueAnswers?: Record<string, string>;
  lesson26DialogueChecked?: boolean;
  lesson26SpeakingNotes?: Record<string, string>;
  lesson26ActiveSpeakingId?: string;
  lesson26PersonalSentence?: string;
  lesson26ChecklistSelected?: string[];
  lesson26QuizAnswers?: Record<string, number>;
  lesson26QuizChecked?: boolean;
  halloweenEscapeState?: HalloweenEscapeState;
}

export interface UnitScoreRecord {
  sortingScore: number;
  sortingTotal: number;
  sortingCompleted: boolean;
  readingScore: number;
  readingTotal: number;
  readingCompleted: boolean;
  flashcardsMastered: number;
  listeningScore?: number;
  listeningTotal?: number;
  listeningCompleted?: boolean;
}

export interface UserProfileAccount {
  id: string;
  name: string;
  createdAt: number;
  lastActiveAt: number;
  profile: StudentProfile;
  scores: ActivityScores;
  unitScores: Record<string, UnitScoreRecord>;
  exerciseStates: UserExerciseStates;
  activeUnitId?: string;
  teacherNote?: string;
  teacherRating?: number;
  teacherTags?: string[];
}

export interface AITranslationExample {
  en: string;
  target: string;
}

export interface AITranslationResult {
  originalText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  detectedSourceLang?: string;
  pronunciation?: string;
  partOfSpeech?: string;
  cefrLevel?: 'A1' | 'A2' | 'B1' | 'B1+' | 'B2' | 'C1' | string;
  definitionInEnglish?: string;
  definitionInTarget?: string;
  examples: AITranslationExample[];
  teacherNotes?: string;
  synonyms?: string[];
  antonyms?: string[];
  source: 'gemini_ai' | 'curriculum_dictionary' | 'heuristic';
}

export interface TranslationHistoryItem {
  id: string;
  originalText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  timestamp: number;
  cefrLevel?: string;
  partOfSpeech?: string;
}

