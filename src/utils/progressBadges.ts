import { ActivityScores, StudentProfile, UnitBadgeStatus, BadgeTier, OverallMastery, UnitScoreRecord } from '../types';

export interface ProgressBadgeConfig {
  unitId: string;
  unitTitle: string;
  shortTitle: string;
  iconName: string;
  tokenName: string;
  tokenEmoji: string;
  tokenDescription: string;
}

export const UNIT_BADGE_CONFIGS: ProgressBadgeConfig[] = [
  {
    unitId: 'unit1',
    unitTitle: 'Unit 1: Personality & Appearance',
    shortTitle: 'U1: Personality',
    iconName: 'Sparkles',
    tokenName: 'Empathy Star',
    tokenEmoji: '🌟',
    tokenDescription: 'Mastered physical traits, descriptors, and character psychology.',
  },
  {
    unitId: 'unit2',
    unitTitle: 'Unit 2: Habit Patterns & Rules',
    shortTitle: 'U2: Habits & Rules',
    iconName: 'Zap',
    tokenName: 'Habit Spark',
    tokenEmoji: '⚡',
    tokenDescription: 'Mastered Present Simple habits vs. Present Continuous actions.',
  },
  {
    unitId: 'unit3',
    unitTitle: 'Unit 3: Friendship Dynamics & Listening',
    shortTitle: 'U3: Friendship',
    iconName: 'HeartHandshake',
    tokenName: 'Kinship Crest',
    tokenEmoji: '🤝',
    tokenDescription: 'Mastered relationship collocations, flags, and podcast comprehension.',
  },
  {
    unitId: 'unit4',
    unitTitle: 'Unit 4: Personality Expressions & Quiz',
    shortTitle: 'U4: Describing People',
    iconName: 'Compass',
    tokenName: 'Lexicon Compass',
    tokenEmoji: '🧭',
    tokenDescription: 'Mastered narrative descriptions and subtle language nuances.',
  },
  {
    unitId: 'unit5',
    unitTitle: 'Unit 5: Time Indicators & Tense Mastery',
    shortTitle: 'U5: Time & Tense',
    iconName: 'Hourglass',
    tokenName: 'Chronos Hourglass',
    tokenEmoji: '⏳',
    tokenDescription: 'Mastered Present Perfect vs. Past Simple with for & since indicators.',
  },
  {
    unitId: 'unit6',
    unitTitle: 'Unit 6: City Skies & Social Dialogue',
    shortTitle: 'U6: City Skies',
    iconName: 'Building2',
    tokenName: 'Skyline Emblem',
    tokenEmoji: '🏙️',
    tokenDescription: 'Mastered architectural vocabulary, conversations, and speaking fluency.',
  },
  {
    unitId: 'unit7',
    unitTitle: 'Unit 7 & 8: Personality Portrait & Compounds',
    shortTitle: 'U7: Portraits',
    iconName: 'Palette',
    tokenName: 'Master Portraitist',
    tokenEmoji: '🎨',
    tokenDescription: 'Mastered compound adjectives, character nuances, and portrait essay writing.',
  },
  {
    unitId: 'unit9',
    unitTitle: 'Unit 1 Lesson 9: Formal & Informal Invitations',
    shortTitle: 'U9: Invitations',
    iconName: 'Mail',
    tokenName: 'Diplomatic Seal',
    tokenEmoji: '✉️',
    tokenDescription: 'Mastered formal and informal registers, event classification, and invitation writing.',
  },
  {
    unitId: 'unit11',
    unitTitle: 'Unit 1 Lesson 11: Gradable & Extreme Adjectives and Intensifiers',
    shortTitle: 'U11: Adjectives',
    iconName: 'Sparkles',
    tokenName: 'Intensifier Crest',
    tokenEmoji: '⚡',
    tokenDescription: 'Mastered gradable vs extreme adjectives, intensifiers, and comparative modifiers.',
  },
  {
    unitId: 'unit13',
    unitTitle: 'Unit 1 Lesson 13: Cultural Heritage & National Symbols',
    shortTitle: 'U13: Heritage',
    iconName: 'Globe',
    tokenName: 'Intercultural Ambassador Crest',
    tokenEmoji: '🌐',
    tokenDescription: 'Mastered national symbols, government types, flag heritage, and intercultural Venn comparison.',
  },
  {
    unitId: 'unit15',
    unitTitle: 'Unit 1 Lesson 15: Word Formation (Noun & Adjective Suffixes)',
    shortTitle: 'U15: Morphology',
    iconName: 'Puzzle',
    tokenName: 'Morphology Master Crest',
    tokenEmoji: '🧩',
    tokenDescription: 'Mastered adjective and noun suffixes, spelling transformations, and creative hobbies writing.',
  },
  {
    unitId: 'unit16',
    unitTitle: 'Unit 1 Lesson 16: Verbs of Preference & Gerunds (-ing)',
    shortTitle: 'U16: Preferences',
    iconName: 'Heart',
    tokenName: 'Preference & Gerund Master Crest',
    tokenEmoji: '💖',
    tokenDescription: 'Mastered preference scale classification, noun vs gerund followers, Gateway B1+ consolidation, and pair interview portfolio.',
  },
  {
    unitId: 'unit17',
    unitTitle: 'Unit 1 Lesson 17: Speaking, Debating & Expressing Opinions',
    shortTitle: 'U17: Speaking & Debate',
    iconName: 'MessageSquareQuote',
    tokenName: 'Orator & Debate Master Crest',
    tokenEmoji: '🎙️',
    tokenDescription: 'Mastered 10 visual speaking and debate cards, diplomatic opinion phrases, and timed speaking arguments.',
  },
  {
    unitId: 'unit20',
    unitTitle: 'Lesson 20: Healthy Habits & Active Living',
    shortTitle: 'L20: Healthy Living',
    iconName: 'Activity',
    tokenName: 'Vitality & Balanced Life Crest',
    tokenEmoji: '🥑',
    tokenDescription: 'Mastered lifestyle collocations, habit dilemma diagnosis, and weekly healthy plan studio.',
  },
  {
    unitId: 'unit26',
    unitTitle: 'Lesson 26: Phrasal Verbs for Relationships & Family',
    shortTitle: 'L26: Phrasal Verbs',
    iconName: 'Users',
    tokenName: 'Relationship & Phrasal Crest',
    tokenEmoji: '🤝',
    tokenDescription: 'Mastered 18 phrasal verbs for family, friendship, emotions, and communication with Gateway B1+ dialogues and personal reflection.',
  },
  {
    unitId: 'unitHalloween',
    unitTitle: 'Special Event: Halloween Escape Room',
    shortTitle: 'Halloween Escape',
    iconName: 'Ghost',
    tokenName: 'Blackwood Manor Escape Amulet',
    tokenEmoji: '🎃',
    tokenDescription: 'Deciphered the 4 locked chambers, spooky idioms, and broke the 100-year linguistic curse.',
  },
  {
    unitId: 'unitKahoot',
    unitTitle: '🏆 Mega Kahoot Arena: Complete B1+ Curriculum',
    shortTitle: 'Kahoot Championship',
    iconName: 'Zap',
    tokenName: 'Kahoot Grand Champion Trophy',
    tokenEmoji: '🏆',
    tokenDescription: 'Competed in the full curriculum Kahoot Arena across all 40 questions spanning grammar, friendship, tenses, adjectives, wellness, and phrasal verbs.',
  },
  {
    unitId: 'unitRevision',
    unitTitle: 'Complete Revision: Lessons 1–17 Test & Study Guide',
    shortTitle: 'Lessons 1–17 Revision',
    iconName: 'Trophy',
    tokenName: 'Grand Laureate Trophy',
    tokenEmoji: '🏆',
    tokenDescription: 'Demonstrated complete curriculum mastery across all 17 lessons (Milestone Exam & Revision Portfolio).',
  },
];

export function calculateUnitBadges(
  scores: ActivityScores,
  unitScores: Record<string, UnitScoreRecord> = {},
  profile?: StudentProfile,
  activeUnitId?: string
): UnitBadgeStatus[] {
  const safeScores: ActivityScores = scores || ({} as ActivityScores);
  return UNIT_BADGE_CONFIGS.map((cfg) => {
    let exercises: { id: string; title: string; score: number; total: number; completed: boolean }[] = [];

    switch (cfg.unitId) {
      case 'unit1': {
        const u1Record = unitScores['unit1'];
        const sortingScore = u1Record ? u1Record.sortingScore : (activeUnitId === 'unit1' ? (safeScores.sortingScore || 0) : 0);
        const sortingTotal = u1Record?.sortingTotal || 20;
        const sortingCompleted = u1Record ? u1Record.sortingCompleted : (activeUnitId === 'unit1' ? (safeScores.sortingCompleted || false) : false);

        const readingScore = u1Record ? u1Record.readingScore : (activeUnitId === 'unit1' ? (safeScores.readingScore || 0) : 0);
        const readingTotal = u1Record?.readingTotal || 6;
        const readingCompleted = u1Record ? u1Record.readingCompleted : (activeUnitId === 'unit1' ? (safeScores.readingCompleted || false) : false);

        const flashcards = u1Record ? u1Record.flashcardsMastered : (activeUnitId === 'unit1' ? (safeScores.flashcardsMastered || 0) : 0);

        exercises = [
          { id: 'u1-sort', title: 'Appearance Matrix Sorter', score: sortingScore, total: sortingTotal, completed: sortingCompleted },
          { id: 'u1-read', title: 'Personality Reading Gap-Fill', score: readingScore, total: readingTotal, completed: readingCompleted },
          { id: 'u1-flash', title: 'Vocabulary Flashcards Mastered', score: flashcards, total: 20, completed: flashcards >= 15 },
        ];
        break;
      }

      case 'unit2': {
        const u2Record = unitScores['unit2'];
        const sortingScore = u2Record ? u2Record.sortingScore : (activeUnitId === 'unit2' ? (safeScores.sortingScore || 0) : 0);
        const sortingTotal = u2Record?.sortingTotal || 10;
        const sortingCompleted = u2Record ? u2Record.sortingCompleted : (activeUnitId === 'unit2' ? (safeScores.sortingCompleted || false) : false);

        const readingScore = u2Record ? u2Record.readingScore : (activeUnitId === 'unit2' ? (safeScores.readingScore || 0) : 0);
        const readingTotal = u2Record?.readingTotal || 8;
        const readingCompleted = u2Record ? u2Record.readingCompleted : (activeUnitId === 'unit2' ? (safeScores.readingCompleted || false) : false);

        const hasReflection = !!(profile?.unit2Reflection?.habits?.[0]?.trim() || profile?.unit2Reflection?.aiFeedback);

        exercises = [
          { id: 'u2-sort', title: 'Rule & Signal Sorter', score: sortingScore, total: sortingTotal, completed: sortingCompleted },
          { id: 'u2-unscramble', title: 'Sentence Unscrambler', score: readingScore, total: readingTotal, completed: readingCompleted },
          { id: 'u2-reflection', title: 'Habits Reflection Portfolio', score: hasReflection ? 2 : 0, total: 2, completed: hasReflection },
        ];
        break;
      }

      case 'unit3': {
        const u3Record = unitScores['unit3'];
        const sortingScore = u3Record ? u3Record.sortingScore : (activeUnitId === 'unit3' ? (safeScores.sortingScore || 0) : 0);
        const sortingTotal = u3Record?.sortingTotal || 15;
        const sortingCompleted = u3Record ? u3Record.sortingCompleted : (activeUnitId === 'unit3' ? (safeScores.sortingCompleted || false) : false);

        const readingScore = u3Record ? u3Record.readingScore : (activeUnitId === 'unit3' ? (safeScores.readingScore || 0) : 0);
        const readingTotal = u3Record?.readingTotal || 7;
        const readingCompleted = u3Record ? u3Record.readingCompleted : (activeUnitId === 'unit3' ? (safeScores.readingCompleted || false) : false);

        const listeningScore = u3Record?.listeningScore ?? safeScores.listeningScore ?? 0;
        const listeningTotal = u3Record?.listeningTotal ?? safeScores.listeningTotal ?? 5;
        const listeningCompleted = u3Record?.listeningCompleted ?? safeScores.listeningCompleted ?? false;

        const hasReflection = !!(profile?.unit3Reflection?.completion1?.trim() || profile?.unit3Reflection?.aiFeedback);

        exercises = [
          { id: 'u3-sort', title: 'Relationship Traits Sorter', score: sortingScore, total: sortingTotal, completed: sortingCompleted },
          { id: 'u3-colloc', title: 'Collocation Cloze Builder', score: readingScore, total: readingTotal, completed: readingCompleted },
          { id: 'u3-listen', title: 'Podcast Listening Quiz', score: listeningScore, total: listeningTotal, completed: listeningCompleted },
          { id: 'u3-reflect', title: 'Friendship Reflection Portfolio', score: hasReflection ? 2 : 0, total: 2, completed: hasReflection },
        ];
        break;
      }

      case 'unit4': {
        const clozeScore = safeScores.lesson4ClozeScore ?? 0;
        const clozeTotal = safeScores.lesson4ClozeTotal || 16;
        const clozeCompleted = safeScores.lesson4ClozeCompleted || false;

        const quizScore = safeScores.lesson4QuizScore ?? 0;
        const quizTotal = safeScores.lesson4QuizTotal || 8;
        const quizCompleted = safeScores.lesson4QuizCompleted || false;

        exercises = [
          { id: 'u4-cloze', title: 'Narrative Cloze Gap-Fill', score: clozeScore, total: clozeTotal, completed: clozeCompleted },
          { id: 'u4-quiz', title: 'Language Nuances Quiz', score: quizScore, total: quizTotal, completed: quizCompleted },
        ];
        break;
      }

      case 'unit5': {
        const timeScore = safeScores.lesson5TimeScore ?? 0;
        const timeTotal = safeScores.lesson5TimeTotal || 20;
        const timeCompleted = safeScores.lesson5TimeCompleted || false;

        const tenseScore = safeScores.lesson5TenseScore ?? 0;
        const tenseTotal = safeScores.lesson5TenseTotal || 10;
        const tenseCompleted = safeScores.lesson5TenseCompleted || false;

        const quickFireScore = safeScores.lesson5QuickFireScore ?? 0;
        const quickFireTotal = safeScores.lesson5QuickFireTotal || 6;
        const quickFireCompleted = safeScores.lesson5QuickFireCompleted || false;

        exercises = [
          { id: 'u5-time', title: 'For/Since & Time Gaps', score: timeScore, total: timeTotal, completed: timeCompleted },
          { id: 'u5-tense', title: 'Tense Choice Dilemmas', score: tenseScore, total: tenseTotal, completed: tenseCompleted },
          { id: 'u5-quickfire', title: 'Grammar Quick-Fire', score: quickFireScore, total: quickFireTotal, completed: quickFireCompleted },
        ];
        break;
      }

      case 'unit6': {
        const citySkiesScore = safeScores.lesson6CitySkiesScore ?? 0;
        const citySkiesTotal = safeScores.lesson6CitySkiesTotal || 8;
        const citySkiesCompleted = safeScores.lesson6CitySkiesCompleted || false;

        const dialogueScore = safeScores.lesson6DialogueScore ?? 0;
        const dialogueTotal = safeScores.lesson6DialogueTotal || 9;
        const dialogueCompleted = safeScores.lesson6DialogueCompleted || false;

        const speakingScore = safeScores.lesson6SpeakingScore ?? 0;
        const speakingTotal = safeScores.lesson6SpeakingTotal || 7;
        const speakingCompleted = safeScores.lesson6SpeakingCompleted || false;

        exercises = [
          { id: 'u6-cityskies', title: 'City Skies Reading Gaps', score: citySkiesScore, total: citySkiesTotal, completed: citySkiesCompleted },
          { id: 'u6-dialogue', title: 'Social Dialogue Builder', score: dialogueScore, total: dialogueTotal, completed: dialogueCompleted },
          { id: 'u6-speaking', title: 'Speaking Portfolio Records', score: speakingScore, total: speakingTotal, completed: speakingCompleted },
        ];
        break;
      }

      case 'unit7': {
        const compoundScore = safeScores.lesson7CompoundSortScore ?? 0;
        const compoundTotal = safeScores.lesson7CompoundSortTotal || 10;
        const compoundCompleted = safeScores.lesson7CompoundSortCompleted || false;

        const nuancesScore = safeScores.lesson7NuancesScore ?? 0;
        const nuancesTotal = safeScores.lesson7NuancesTotal || 10;
        const nuancesCompleted = safeScores.lesson7NuancesCompleted || false;

        const portraitScore = safeScores.lesson7PortraitScore ?? 0;
        const portraitTotal = safeScores.lesson7PortraitTotal || 10;
        const portraitCompleted = safeScores.lesson7PortraitCompleted || false;

        exercises = [
          { id: 'u7-compound', title: 'Compound Adjective Matrix', score: compoundScore, total: compoundTotal, completed: compoundCompleted },
          { id: 'u7-nuances', title: 'Language Nuance Dilemmas', score: nuancesScore, total: nuancesTotal, completed: nuancesCompleted },
          { id: 'u7-portrait', title: 'Personality Portrait Essay', score: portraitScore, total: portraitTotal, completed: portraitCompleted },
        ];
        break;
      }

      case 'unit9': {
        const regSortScore = safeScores.lesson9RegisterSortScore ?? 0;
        const regSortTotal = safeScores.lesson9RegisterSortTotal || 24;
        const regSortCompleted = safeScores.lesson9RegisterSortCompleted || false;

        const nuancesScore = safeScores.lesson9NuancesScore ?? 0;
        const nuancesTotal = safeScores.lesson9NuancesTotal || 14;
        const nuancesCompleted = safeScores.lesson9NuancesCompleted || false;

        const invitationScore = safeScores.lesson9InvitationScore ?? 0;
        const invitationTotal = safeScores.lesson9InvitationTotal || 12;
        const invitationCompleted = safeScores.lesson9InvitationCompleted || false;

        exercises = [
          { id: 'u9-regsort', title: 'Register & Event Sorter', score: regSortScore, total: regSortTotal, completed: regSortCompleted },
          { id: 'u9-nuances', title: 'Nuances & Gateway Dialogues', score: nuancesScore, total: nuancesTotal, completed: nuancesCompleted },
          { id: 'u9-invitation', title: 'Invitation Studio & Register Checklist', score: invitationScore, total: invitationTotal, completed: invitationCompleted },
        ];
        break;
      }

      case 'unit11': {
        const adjSortScore = safeScores.lesson11AdjectiveSortScore ?? 0;
        const adjSortTotal = safeScores.lesson11AdjectiveSortTotal || 24;
        const adjSortCompleted = safeScores.lesson11AdjectiveSortCompleted || false;

        const nuancesScore = safeScores.lesson11NuancesScore ?? 0;
        const nuancesTotal = safeScores.lesson11NuancesTotal || 14;
        const nuancesCompleted = safeScores.lesson11NuancesCompleted || false;

        const workshopScore = safeScores.lesson11WorkshopScore ?? 0;
        const workshopTotal = safeScores.lesson11WorkshopTotal || 12;
        const workshopCompleted = safeScores.lesson11WorkshopCompleted || false;

        exercises = [
          { id: 'u11-adjsort', title: 'Adjective & Intensifier Matrix', score: adjSortScore, total: adjSortTotal, completed: adjSortCompleted },
          { id: 'u11-nuances', title: 'Nuances & Gateway Dialogues', score: nuancesScore, total: nuancesTotal, completed: nuancesCompleted },
          { id: 'u11-workshop', title: 'Communicative Experience Studio', score: workshopScore, total: workshopTotal, completed: workshopCompleted },
        ];
        break;
      }

      case 'unit13': {
        const symbolsScore = safeScores.lesson13SymbolsScore ?? 0;
        const symbolsTotal = safeScores.lesson13SymbolsTotal || 20;
        const symbolsCompleted = safeScores.lesson13SymbolsCompleted || false;

        const readingScore = safeScores.lesson13ReadingScore ?? 0;
        const readingTotal = safeScores.lesson13ReadingTotal || 15;
        const readingCompleted = safeScores.lesson13ReadingCompleted || false;

        const studioScore = safeScores.lesson13VennStudioScore ?? 0;
        const studioTotal = safeScores.lesson13VennStudioTotal || 15;
        const studioCompleted = safeScores.lesson13VennStudioCompleted || false;

        exercises = [
          { id: 'u13-symbols', title: 'Symbols & Governments', score: symbolsScore, total: symbolsTotal, completed: symbolsCompleted },
          { id: 'u13-reading', title: 'Flying the Flag Reading', score: readingScore, total: readingTotal, completed: readingCompleted },
          { id: 'u13-venn', title: 'Intercultural Venn Studio', score: studioScore, total: studioTotal, completed: studioCompleted },
        ];
        break;
      }

      case 'unit15': {
        const suffixScore = safeScores.lesson15SuffixScore ?? 0;
        const suffixTotal = safeScores.lesson15SuffixTotal || 20;
        const suffixCompleted = safeScores.lesson15SuffixCompleted || false;

        const treasureScore = safeScores.lesson15TreasureScore ?? 0;
        const treasureTotal = safeScores.lesson15TreasureTotal || 15;
        const treasureCompleted = safeScores.lesson15TreasureCompleted || false;

        const creativeScore = safeScores.lesson15CreativeScore ?? 0;
        const creativeTotal = safeScores.lesson15CreativeTotal || 15;
        const creativeCompleted = safeScores.lesson15CreativeCompleted || false;

        exercises = [
          { id: 'u15-suffix', title: 'Suffix Matrix & Lab', score: suffixScore, total: suffixTotal, completed: suffixCompleted },
          { id: 'u15-treasure', title: 'Treasure Hunters Reading', score: treasureScore, total: treasureTotal, completed: treasureCompleted },
          { id: 'u15-creative', title: 'Creative Studio & Quiz', score: creativeScore, total: creativeTotal, completed: creativeCompleted },
        ];
        break;
      }

      case 'unit16': {
        const prefScore = safeScores.lesson16PreferenceScore ?? 0;
        const prefTotal = safeScores.lesson16PreferenceTotal || 20;
        const prefCompleted = safeScores.lesson16PreferenceCompleted || false;

        const gerundScore = safeScores.lesson16GerundScore ?? 0;
        const gerundTotal = safeScores.lesson16GerundTotal || 15;
        const gerundCompleted = safeScores.lesson16GerundCompleted || false;

        const interviewScore = safeScores.lesson16InterviewScore ?? 0;
        const interviewTotal = safeScores.lesson16InterviewTotal || 15;
        const interviewCompleted = safeScores.lesson16InterviewCompleted || false;

        exercises = [
          { id: 'u16-preference', title: 'Preference Scale & Verb Matrix', score: prefScore, total: prefTotal, completed: prefCompleted },
          { id: 'u16-gerund', title: 'Gerund Consolidation (p. 77)', score: gerundScore, total: gerundTotal, completed: gerundCompleted },
          { id: 'u16-interview', title: 'Pair Interview Studio', score: interviewScore, total: interviewTotal, completed: interviewCompleted },
        ];
        break;
      }

      case 'unit17': {
        const cardsScore = safeScores.lesson17CardsScore ?? 0;
        const cardsTotal = safeScores.lesson17CardsTotal || 20;
        const cardsCompleted = safeScores.lesson17CardsCompleted || false;

        const phrasesScore = safeScores.lesson17PhrasesScore ?? 0;
        const phrasesTotal = safeScores.lesson17PhrasesTotal || 15;
        const phrasesCompleted = safeScores.lesson17PhrasesCompleted || false;

        const studioScore = safeScores.lesson17StudioScore ?? 0;
        const studioTotal = safeScores.lesson17StudioTotal || 15;
        const studioCompleted = safeScores.lesson17StudioCompleted || false;

        exercises = [
          { id: 'u17-cards', title: '10 Visual Speaking & Debate Cards', score: cardsScore, total: cardsTotal, completed: cardsCompleted },
          { id: 'u17-phrases', title: 'Debate & Opinion Phrases Matrix', score: phrasesScore, total: phrasesTotal, completed: phrasesCompleted },
          { id: 'u17-studio', title: 'Speaking Studio & Monologue', score: studioScore, total: studioTotal, completed: studioCompleted },
        ];
        break;
      }

      case 'unit20': {
        const collocScore = safeScores.lesson20CollocationsScore ?? 0;
        const collocTotal = safeScores.lesson20CollocationsTotal || 20;
        const collocCompleted = safeScores.lesson20CollocationsCompleted || false;

        const dilemmaScore = safeScores.lesson20HabitDilemmasScore ?? 0;
        const dilemmaTotal = safeScores.lesson20HabitDilemmasTotal || 15;
        const dilemmaCompleted = safeScores.lesson20HabitDilemmasCompleted || false;

        const plannerScore = safeScores.lesson20PlannerScore ?? (profile?.lesson20Plan ? 15 : 0);
        const plannerTotal = safeScores.lesson20PlannerTotal || 15;
        const plannerCompleted = safeScores.lesson20PlannerCompleted || !!profile?.lesson20Plan;

        exercises = [
          { id: 'u20-collocations', title: 'Lifestyle Collocations & Phrasals', score: collocScore, total: collocTotal, completed: collocCompleted },
          { id: 'u20-dilemmas', title: 'Teen Habit Dilemmas & Diagnosis', score: dilemmaScore, total: dilemmaTotal, completed: dilemmaCompleted },
          { id: 'u20-planner', title: 'Plan Your Healthy Week Studio', score: plannerScore, total: plannerTotal, completed: plannerCompleted },
        ];
        break;
      }

      case 'unit26': {
        const catScore = safeScores.lesson26CategoriesScore ?? 0;
        const catTotal = safeScores.lesson26CategoriesTotal || 18;
        const catCompleted = safeScores.lesson26CategoriesCompleted || false;

        const diagScore = safeScores.lesson26DialoguesScore ?? 0;
        const diagTotal = safeScores.lesson26DialoguesTotal || 18;
        const diagCompleted = safeScores.lesson26DialoguesCompleted || false;

        const speakScore = safeScores.lesson26SpeakingScore ?? (profile?.unit26Reflection?.personalRelationshipSentence ? 10 : 0);
        const speakTotal = safeScores.lesson26SpeakingTotal || 10;
        const speakCompleted = safeScores.lesson26SpeakingCompleted || !!profile?.unit26Reflection?.personalRelationshipSentence;

        const quizScore = safeScores.lesson26QuizScore ?? 0;
        const quizTotal = safeScores.lesson26QuizTotal || 10;
        const quizCompleted = safeScores.lesson26QuizCompleted || false;

        exercises = [
          { id: 'u26-categories', title: 'Phrasal Verb Sorter Matrix', score: catScore, total: catTotal, completed: catCompleted },
          { id: 'u26-dialogues', title: 'Contextual Dialogues (pp. 87 & 106)', score: diagScore, total: diagTotal, completed: diagCompleted },
          { id: 'u26-speaking', title: 'Pair Speaking & Personal Sentence', score: speakScore, total: speakTotal, completed: speakCompleted },
          { id: 'u26-quiz', title: 'Formative Self-Evaluation Quiz', score: quizScore, total: quizTotal, completed: quizCompleted },
        ];
        break;
      }

      case 'unitHalloween': {
        const escapeScore = safeScores.halloweenScore ?? (profile?.halloweenEscapePlan?.isEscaped ? 50 : 0);
        const escapeTotal = safeScores.halloweenTotal || 50;
        const escapeCompleted = safeScores.halloweenCompleted || !!profile?.halloweenEscapePlan?.isEscaped;

        exercises = [
          { id: 'h-escape', title: 'Blackwood Manor Escape Chambers (4 Rooms)', score: escapeScore, total: escapeTotal, completed: escapeCompleted },
        ];
        break;
      }

      case 'unitKahoot': {
        const kScore = safeScores.kahootScore ?? (profile?.kahootResult?.score ?? 0);
        const kTotal = safeScores.kahootTotal || 40000;
        const kCompleted = safeScores.kahootCompleted || Boolean(profile?.kahootResult);

        exercises = [
          { id: 'kahoot-arena', title: 'Kahoot Live Championship Arena', score: kScore, total: kTotal, completed: kCompleted },
        ];
        break;
      }

      case 'unitRevision': {
        const uRevRecord = unitScores['unitRevision'];
        const quizScore = uRevRecord ? ((uRevRecord as any).revisionBreakScore ?? 0) : (safeScores.revisionBreakScore ?? 0);
        const quizTotal = 100;
        const quizCompleted = uRevRecord ? Boolean((uRevRecord as any).revisionBreakCompleted) : Boolean(safeScores.revisionBreakCompleted);

        const exScore = uRevRecord ? ((uRevRecord as any).revisionExercisesScore ?? 0) : (safeScores.revisionExercisesScore ?? 0);
        const exTotal = 40;
        const exCompleted = uRevRecord ? Boolean((uRevRecord as any).revisionExercisesCompleted) : Boolean(safeScores.revisionExercisesCompleted);

        exercises = [
          {
            id: 'rev-exercises',
            title: 'Interactive Revision Exercises (4 Tasks)',
            score: exScore,
            total: exTotal,
            completed: exCompleted,
          },
          {
            id: 'rev-quiz-all',
            title: 'Lessons 1–17 Milestone Exam (40 Questions)',
            score: quizScore,
            total: quizTotal,
            completed: quizCompleted,
          },
        ];
        break;
      }
    }

    const unitScore = exercises.reduce((acc, curr) => acc + curr.score, 0);
    const unitMaxScore = exercises.reduce((acc, curr) => acc + curr.total, 0) || 1;
    const completedCount = exercises.filter((e) => e.completed).length;
    const allCompleted = exercises.length > 0 && completedCount === exercises.length;
    const percentage = Math.round((unitScore / unitMaxScore) * 100);

    let tier: BadgeTier = 'locked';
    if (percentage >= 95 && allCompleted) {
      tier = 'diamond';
    } else if (percentage >= 75 && (allCompleted || completedCount >= exercises.length - 1)) {
      tier = 'gold';
    } else if (percentage >= 50 || completedCount >= 1) {
      tier = 'silver';
    } else if (unitScore > 0 || completedCount > 0) {
      tier = 'bronze';
    }

    const tokenAwarded = tier !== 'locked';

    return {
      unitId: cfg.unitId,
      unitTitle: cfg.unitTitle,
      shortTitle: cfg.shortTitle,
      iconName: cfg.iconName,
      tier,
      score: unitScore,
      maxScore: unitMaxScore,
      percentage,
      isCompleted: allCompleted,
      tokenAwarded,
      tokenName: cfg.tokenName,
      tokenEmoji: cfg.tokenEmoji,
      tokenDescription: cfg.tokenDescription,
      exercises,
    };
  });
}

export function calculateOverallMastery(unitBadges: UnitBadgeStatus[]): OverallMastery {
  const totalPoints = unitBadges.reduce((acc, u) => acc + u.score, 0);
  const maxPossiblePoints = unitBadges.reduce((acc, u) => acc + u.maxScore, 0) || 1;
  const percentage = Math.round((totalPoints / maxPossiblePoints) * 100);

  const totalTokens = unitBadges.filter((u) => u.tokenAwarded).length;
  const goldTokens = unitBadges.filter((u) => u.tier === 'gold' || u.tier === 'diamond').length;
  const maxTokens = unitBadges.length;

  let rankTitle = 'Novice Explorer';
  let rankEmoji = '🌱';
  let nextRankAt = 50;

  if (totalPoints >= 180) {
    rankTitle = 'Grand Language Master';
    rankEmoji = '👑';
    nextRankAt = 220;
  } else if (totalPoints >= 135) {
    rankTitle = 'Gateway Champion';
    rankEmoji = '🏆';
    nextRankAt = 180;
  } else if (totalPoints >= 90) {
    rankTitle = 'Proficient Linguist';
    rankEmoji = '⚡';
    nextRankAt = 135;
  } else if (totalPoints >= 45) {
    rankTitle = 'Apprentice Scholar';
    rankEmoji = '📖';
    nextRankAt = 90;
  }

  const pointsToNextRank = Math.max(0, nextRankAt - totalPoints);

  return {
    totalPoints,
    maxPossiblePoints,
    percentage,
    totalTokens,
    maxTokens,
    goldTokens,
    rankTitle,
    rankEmoji,
    nextRankAt,
    pointsToNextRank,
  };
}
