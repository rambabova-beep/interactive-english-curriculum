import { CurriculumUnit } from '../types';
import { REVISION_QUIZ_CONFIG } from './revisionQuizData';
import { REVISION_40_FLASHCARDS } from './revisionFlashcardsData';
import { UNIT_11_CURRICULUM } from './lesson11Data';
import { UNIT_13_CURRICULUM } from './lesson13Data';
import { UNIT_15_CURRICULUM } from './lesson15Data';
import { UNIT_16_CURRICULUM } from './lesson16Data';
import { UNIT_17_CURRICULUM } from './lesson17Data';
import { UNIT_20_CURRICULUM } from './lesson20Data';
import { UNIT_26_CURRICULUM } from './lesson26Data';
import { UNIT_HALLOWEEN_CURRICULUM } from './halloweenEscapeData';
import { UNIT_KAHOOT_CURRICULUM } from './kahootQuizData';

export const TEACHER_EMAIL = "rambabova@gmail.com";

export const CURRICULUM_UNITS: Record<string, CurriculumUnit> = {
  unit1: {
    id: "unit1",
    title: "Unit 1 Lesson 1: Personality & Appearance",
    subtitle: "Character traits, physical descriptions & psychology",
    level: "Intermediate (B1-B2)",
    flashcards: [
      { word: "affectionate", type: "adj", mk: "приврзан / љубезен", def: "Showing fond feelings, warmth, and care openly.", example: "She is very affectionate with her younger siblings." },
      { word: "arrogant", type: "adj", mk: "арогантен / вообразен", def: "Believing that you are superior and better than others.", example: "He can seem arrogant when he refuses to listen to feedback." },
      { word: "bossy", type: "adj", mk: "авторитарен / командува", def: "Frequently ordering other people around in an unpleasant way.", example: "Stop being bossy and let others make their own decisions." },
      { word: "cheerful", type: "adj", mk: "весел / расположен", def: "Noticeably happy, optimistic, and smiling often.", example: "Her cheerful smile brightened up the whole classroom." },
      { word: "generous", type: "adj", mk: "дарежлив", def: "Willing to give time, help, or resources freely to others.", example: "He is always generous with his advice and support." },
      { word: "impatient", type: "adj", mk: "нестрплив", def: "Easily irritated by delays, traffic, or waiting.", example: "Drivers become impatient during rush hour." },
      { word: "loyal", type: "adj", mk: "лојален / верен", def: "Steadfast in support, trust, and allegiance to friends.", example: "A loyal companion will support you through challenges." },
      { word: "optimistic", type: "adj", mk: "оптимистичен", def: "Expecting good outcomes and looking at the bright side.", example: "Despite difficulties, she stayed cheerful and optimistic." },
      { word: "reliable", type: "adj", mk: "доверлив / сигурен", def: "Consistently dependable, responsible, and trustworthy.", example: "He is a reliable friend who never breaks a promise." },
      { word: "sensitive", type: "adj", mk: "чувствителен", def: "Quick to detect, feel, and empathize with emotions.", example: "Be gentle with your critique because he is quite sensitive." },
      { word: "stocky", type: "adj (build)", mk: "набиен / збиен", def: "Broad, sturdy, and solidly built body stature.", example: "The rugby player had a short, stocky physique." },
      { word: "well-built", type: "adj (build)", mk: "добро граден", def: "Having a strong, robust, and muscular body frame.", example: "Athletes are typically well-built with toned muscles." },
      { word: "wavy", type: "adj (hair)", mk: "брановидна (коса)", def: "Curving smoothly between straight and fully curly hair.", example: "She has long, wavy chestnut hair cascading down." },
      { word: "spiky", type: "adj (hair)", mk: "боцкаста (коса)", def: "Formed into distinct, sharp upward points with styling gel.", example: "He styled his dark hair into a cool spiky hairstyle." },
      { word: "medium-height", type: "adj (height)", mk: "со средна висина", def: "Neither markedly tall nor noticeably short in stature.", example: "The suspect is described as medium-height with blue eyes." },
      { word: "gorgeous", type: "adj (general)", mk: "прекрасен / восхитувачки", def: "Strikingly beautiful, attractive, and magnificent.", example: "The view from the mountain top was absolutely gorgeous." },
      { word: "tidy", type: "adj", mk: "уреден", def: "Keeping possessions neatly arranged, clean, and organized.", example: "Her study desk is always tidy and spotless." },
      { word: "serious", type: "adj", mk: "сериозен", def: "Thoughtful, quiet, solemn, and not laughing often.", example: "He had a serious expression while reading the exam paper." },
      { word: "outgoing", type: "adj", mk: "друштвен / отворен", def: "Socially confident, friendly, and enjoying conversation.", example: "Outgoing people usually make friends with ease." },
      { word: "shy", type: "adj", mk: "срамежлив", def: "Reserved, timid, and nervous around unfamiliar people.", example: "He was too shy to speak in front of a large audience." }
    ],
    sorting: {
      title: "Physical Appearance Matrix",
      instructions: "Drag each descriptor token or tap to assign into its correct morphological category (Build, Height, Hair / Beard, or General).",
      categories: [
        { id: "build", label: "Build & Stature", description: "Body frame, physique, muscularity" },
        { id: "height", label: "Height", description: "Vertical stature and elevation" },
        { id: "hair", label: "Hair & Features", description: "Hair texture, color, style, beard" },
        { id: "general", label: "General Appearance", description: "Overall impressions & aesthetic traits" }
      ],
      words: [
        { id: "sw-1", word: "attractive", category: "general" },
        { id: "sw-2", word: "bald", category: "hair" },
        { id: "sw-3", word: "blonde", category: "hair" },
        { id: "sw-4", word: "curly", category: "hair" },
        { id: "sw-5", word: "cute", category: "general" },
        { id: "sw-6", word: "dark", category: "hair" },
        { id: "sw-7", word: "fair", category: "hair" },
        { id: "sw-8", word: "good-looking", category: "general" },
        { id: "sw-9", word: "gorgeous", category: "general" },
        { id: "sw-10", word: "long", category: "hair" },
        { id: "sw-11", word: "medium-height", category: "height" },
        { id: "sw-12", word: "medium-length", category: "hair" },
        { id: "sw-13", word: "plain", category: "general" },
        { id: "sw-14", word: "pretty", category: "general" },
        { id: "sw-15", word: "short", category: ["height", "hair"] },
        { id: "sw-16", word: "spiky", category: "hair" },
        { id: "sw-17", word: "stocky", category: "build" },
        { id: "sw-18", word: "straight", category: "hair" },
        { id: "sw-19", word: "strong", category: "build" },
        { id: "sw-20", word: "tall", category: "height" },
        { id: "sw-21", word: "thin", category: "build" },
        { id: "sw-22", word: "wavy", category: "hair" },
        { id: "sw-23", word: "well-built", category: "build" }
      ]
    },
    reading: {
      heading: "Does Your Favourite Colour Say Something About You?",
      subheading: "Psychological color personality profiles — choose the fitting personality adjective for each gap.",
      options: ["affectionate", "arrogant", "bossy", "energetic", "generous", "impatient", "loyal", "optimistic", "outgoing", "reliable", "serious", "sensitive", "shy", "tidy"],
      paragraphs: [
        {
          id: "rp-1",
          colorName: "Red",
          badgeBg: "bg-red-600 text-white",
          badgeText: "Red",
          textBefore: "You are determined and confident. Perhaps you are also (a)",
          gapKey: "a",
          targetAnswer: "outgoing",
          textMid: "— you enjoy meeting and talking to people. You might be (b)",
          secondGapKey: "b",
          secondTargetAnswer: "impatient",
          textAfter: ", too – you hate waiting!"
        },
        {
          id: "rp-2",
          colorName: "Blue",
          badgeBg: "bg-blue-600 text-white",
          badgeText: "Blue",
          textBefore: "You are probably hard-working and easy-going. You may also be (c)",
          gapKey: "c",
          targetAnswer: "generous",
          textAfter: ", happy to give other people your time."
        },
        {
          id: "rp-3",
          colorName: "Green",
          badgeBg: "bg-emerald-600 text-white",
          badgeText: "Green",
          textBefore: "You are (d)",
          gapKey: "d",
          targetAnswer: "loyal",
          textMid: "to your friends, ready to stay and help them even in difficult times. Maybe that's also because you are (e)",
          secondGapKey: "e",
          secondTargetAnswer: "affectionate",
          textAfter: ", too, and show friends that you love and care about them."
        },
        {
          id: "rp-4",
          colorName: "White",
          badgeBg: "bg-slate-700 text-white",
          badgeText: "White",
          textBefore: "You are well-organised and (f)",
          gapKey: "f",
          targetAnswer: "tidy",
          textAfter: "— you like things to be in the right place."
        },
        {
          id: "rp-5",
          colorName: "Black",
          badgeBg: "bg-neutral-900 text-white",
          badgeText: "Black",
          textBefore: "You are possibly very artistic and clever. And you may also be quite (g)",
          gapKey: "g",
          targetAnswer: "serious",
          textMid: ", thinking a lot and not laughing much. You may also be quite (h)",
          secondGapKey: "h",
          secondTargetAnswer: "sensitive",
          textAfter: "— you care about others and don't want to hurt them."
        },
        {
          id: "rp-6",
          colorName: "Brown",
          badgeBg: "bg-amber-800 text-white",
          badgeText: "Brown",
          textBefore: "This is the colour of people who are calm and also (i)",
          gapKey: "i",
          targetAnswer: "reliable",
          textAfter: ". You know you can depend on them."
        },
        {
          id: "rp-7",
          colorName: "Purple",
          badgeBg: "bg-purple-600 text-white",
          badgeText: "Purple",
          textBefore: "You are probably quite imaginative. But you can be (j)",
          gapKey: "j",
          targetAnswer: "bossy",
          textMid: ", always telling others what to do. Sometimes you are (k)",
          secondGapKey: "k",
          secondTargetAnswer: "arrogant",
          textAfter: "and think you are better than everyone."
        },
        {
          id: "rp-8",
          colorName: "Yellow",
          badgeBg: "bg-amber-500 text-slate-900",
          badgeText: "Yellow",
          textBefore: "You are lively and (l)",
          gapKey: "l",
          targetAnswer: "energetic",
          textMid: "— you always love being active. You're generally very cheerful and (m)",
          secondGapKey: "m",
          secondTargetAnswer: "optimistic",
          textAfter: "and think good things will happen."
        },
        {
          id: "rp-9",
          colorName: "Pink",
          badgeBg: "bg-pink-500 text-white",
          badgeText: "Pink",
          textBefore: "You are probably clever. But perhaps you are also (n)",
          gapKey: "n",
          targetAnswer: "shy",
          textAfter: "and find it hard to chat to new people."
        }
      ]
    },
    googleFormConfig: {
      formId: "1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A",
      unitTitle: "Unit 1: Lesson 1 (Personality & Colors)",
      entries: {
        studentName: "entry.1534423426",
        unitTitle: "entry.170704677",
        task1Score: "entry.549649767",
        task2Score: "entry.924761987",
        productionText: "entry.142533221"
      }
    }
  },
  unit2: {
    id: "unit2",
    title: "Unit 1 Lesson 2: Present Simple vs. Present Continuous",
    subtitle: "Habits, permanent states vs. actions happening right now & temporary trends",
    level: "Intermediate (B1+) • Gymnasium",
    flashcards: [
      {
        word: "Present Simple",
        type: "Tense: S + V(s/es)",
        mk: "Сегашно просто време",
        def: "Used for regular habits, repeated routines, general scientific truths, and permanent situations.",
        example: "She usually drinks green tea in the morning, and the train leaves at 8:00 AM."
      },
      {
        word: "Present Continuous",
        type: "Tense: S + be + V-ing",
        mk: "Сегашно трајно време",
        def: "Used for actions happening right at this moment, temporary states, and developing trends.",
        example: "I am writing my grammar reflections right now while my brother is studying."
      },
      {
        word: "always / usually",
        type: "Adverbs of frequency",
        mk: "секогаш / обично",
        def: "Present Simple signal words placed before the main verb (or after 'to be') to show regular routine frequency.",
        example: "He always arrives on time; they usually eat dinner together at seven."
      },
      {
        word: "right now / at the moment",
        type: "Time expressions",
        mk: "токму сега / во моментов",
        def: "Key time markers triggering Present Continuous because they specify an action in progress right now.",
        example: "We are practicing our English pronunciation right now."
      },
      {
        word: "stative verbs",
        type: "Grammar category",
        mk: "статични глаголи (чувства / мисли)",
        def: "Verbs describing states, thoughts, feelings, or possession (know, believe, understand, love, belong) rarely used in -ing.",
        example: "I understand the grammar explanation (NOT: 'I am understanding')."
      },
      {
        word: "temporary situations",
        type: "Grammar usage",
        mk: "привремени состојби",
        def: "Situations true for a limited period around the present (e.g. this week, these days) using Present Continuous.",
        example: "She is living with her aunt this month until her new flat is ready."
      },
      {
        word: "Look! / Listen!",
        type: "Imperative signals",
        mk: "сигнали за внимание",
        def: "Imperative calls to attention that indicate an event is occurring at this very second.",
        example: "Look! The school bus is arriving at the station."
      },
      {
        word: "timetables & schedules",
        type: "Grammar usage",
        mk: "возен ред / распоред",
        def: "Fixed public events, flights, and school schedules expressed using Present Simple.",
        example: "The evening museum tour starts at 6:30 PM tomorrow."
      }
    ],
    ruleSorting: {
      title: "Grammar Rule & Time Signal Sorter",
      instructions: "Drag each card or tap to place it into the correct bucket: Present Simple or Present Continuous.",
      items: [
        {
          id: "rs-1",
          text: "Regular habits, daily routines & repeated actions",
          type: "rule",
          category: "present_simple",
          explanation: "Habitual actions happen regularly and always require the Present Simple."
        },
        {
          id: "rs-2",
          text: "Actions happening at the exact moment of speaking",
          type: "rule",
          category: "present_continuous",
          explanation: "Real-time, progressive actions take Present Continuous (be + V-ing)."
        },
        {
          id: "rs-3",
          text: "Permanent situations & scientific/general truths",
          type: "rule",
          category: "present_simple",
          explanation: "Facts that never change (e.g., Water boils at 100°C) use Present Simple."
        },
        {
          id: "rs-4",
          text: "Temporary situations happening around now (this week/month)",
          type: "rule",
          category: "present_continuous",
          explanation: "Temporary arrangements that are not permanent use Present Continuous."
        },
        {
          id: "rs-5",
          text: "Timetables, official schedules & fixed programs",
          type: "rule",
          category: "present_simple",
          explanation: "Public transport and timetable departures use Present Simple."
        },
        {
          id: "rs-6",
          text: "Changing, developing, or evolving trends",
          type: "rule",
          category: "present_continuous",
          explanation: "Trends and gradual changes (e.g., 'The climate is getting warmer') take continuous aspect."
        },
        {
          id: "rs-7",
          text: "Stative verbs (feelings, thoughts, possession: like, know, want)",
          type: "rule",
          category: "present_simple",
          explanation: "Stative verbs express a mental or emotional state, not an action, so they stay in Simple."
        },
        {
          id: "rs-8",
          text: "Annoying repeated habits with 'always' ('He is always interrupting!')",
          type: "rule",
          category: "present_continuous",
          explanation: "Expressing emotional irritation about an annoying frequent habit uses Continuous + always."
        },
        {
          id: "rs-9",
          text: "always / usually / often / rarely",
          type: "time_signal",
          category: "present_simple",
          explanation: "Adverbs of frequency describe habit regularity and go before the main verb in Present Simple."
        },
        {
          id: "rs-10",
          text: "right now / at the moment / at present",
          type: "time_signal",
          category: "present_continuous",
          explanation: "Pinpoints the current instant, triggering the progressive continuous aspect."
        },
        {
          id: "rs-11",
          text: "every morning / on Fridays / twice a month",
          type: "time_signal",
          category: "present_simple",
          explanation: "Periodic time expressions indicate regular routine intervals in Present Simple."
        },
        {
          id: "rs-12",
          text: "currently / these days / nowadays",
          type: "time_signal",
          category: "present_continuous",
          explanation: "Refers to a temporary trend or state spanning the current period."
        },
        {
          id: "rs-13",
          text: "hardly ever / seldom / never",
          type: "time_signal",
          category: "present_simple",
          explanation: "Negative or near-zero frequency adverbs belong to habitual Present Simple."
        },
        {
          id: "rs-14",
          text: "Look! / Listen! (imperatives pointing to current event)",
          type: "time_signal",
          category: "present_continuous",
          explanation: "Imperative sensory alerts draw attention to an event happening right now."
        },
        {
          id: "rs-15",
          text: "most of the time / from time to time",
          type: "time_signal",
          category: "present_simple",
          explanation: "General frequency phrases indicate recurring patterns in Present Simple."
        },
        {
          id: "rs-16",
          text: "this week / this semester / for the time being",
          type: "time_signal",
          category: "present_continuous",
          explanation: "Specifies a bounded temporary time frame requiring Present Continuous."
        }
      ]
    },
    sentenceUnscrambler: {
      title: "Tense-Based Sentence Unscrambler",
      instructions: "Drag or tap the scrambled word tiles in sequence to reconstruct grammatically accurate sentences for both tenses.",
      sentences: [
        {
          id: "sc-1",
          tense: "present_simple",
          label: "Present Simple • Morning Routine",
          hint: "Frequency adverb 'usually' sits between the subject and the main verb with third-person -s.",
          targetTokens: ["She", "usually", "drinks", "green", "tea", "before", "breakfast", "."],
          scrambledTokens: ["tea", "usually", "drinks", "before", "She", "green", ".", "breakfast"],
          explanation: "Correct word order: Subject ('She') + Adverb ('usually') + Verb ('drinks') + Object + Time clause."
        },
        {
          id: "sc-2",
          tense: "present_continuous",
          label: "Present Continuous • Right Now",
          hint: "Auxiliary 'are' + present participle 'studying', ending with the time signal 'right now'.",
          targetTokens: ["They", "are", "studying", "for", "their", "grammar", "exam", "right", "now", "."],
          scrambledTokens: ["for", "are", "now", "grammar", "They", "studying", "their", "exam", "right", "."],
          explanation: "Correct word order: Subject ('They') + Auxiliary ('are') + Participle ('studying') + Prepositional phrase + Time marker ('right now')."
        },
        {
          id: "sc-3",
          tense: "present_simple",
          label: "Present Simple • Scientific Fact",
          hint: "A universal law of nature uses Present Simple with singular verb 'boils'.",
          targetTokens: ["Water", "boils", "at", "one", "hundred", "degrees", "Celsius", "."],
          scrambledTokens: ["degrees", "at", "Celsius", "boils", "one", "Water", "hundred", "."],
          explanation: "General scientific facts always take Present Simple without continuous aspect."
        },
        {
          id: "sc-4",
          tense: "present_continuous",
          label: "Present Continuous • Temporary State",
          hint: "Temporary stay signaled by 'this semester' with 'is staying'.",
          targetTokens: ["My", "cousin", "is", "staying", "in", "London", "this", "semester", "."],
          scrambledTokens: ["staying", "in", "London", "cousin", "semester", "is", "this", "My", "."],
          explanation: "Temporary arrangements (limited to 'this semester') use Present Continuous."
        },
        {
          id: "sc-5",
          tense: "present_simple",
          label: "Present Simple • Negative Routine",
          hint: "Negative habit with auxiliary 'do not' followed by base verb 'take'.",
          targetTokens: ["We", "do", "not", "take", "the", "bus", "on", "Fridays", "."],
          scrambledTokens: ["not", "bus", "take", "on", "the", "We", "do", "Fridays", "."],
          explanation: "Negative habits use do/does not + base verb followed by routine day phrases ('on Fridays')."
        },
        {
          id: "sc-6",
          tense: "present_continuous",
          label: "Present Continuous • Sensory Cue",
          hint: "Attention signal 'Listen !' immediately triggers present continuous for sounds happening right now.",
          targetTokens: ["Listen", "!", "The", "birds", "are", "singing", "in", "the", "garden", "."],
          scrambledTokens: ["singing", "birds", "Listen", "the", "are", "The", "in", "!", "garden", "."],
          explanation: "'Listen!' directs the listener's attention to an action happening at the current moment."
        },
        {
          id: "sc-7",
          tense: "present_simple",
          label: "Present Simple • Stative Verb Question",
          hint: "'Understand' is a stative verb of cognition; form question with 'Do you...'.",
          targetTokens: ["Do", "you", "understand", "the", "difference", "between", "these", "tenses", "?"],
          scrambledTokens: ["difference", "you", "between", "Do", "these", "understand", "the", "tenses", "?"],
          explanation: "Stative verbs (understand, know, like) are not used in continuous aspect; use Present Simple."
        },
        {
          id: "sc-8",
          tense: "present_continuous",
          label: "Present Continuous • Question for Today",
          hint: "Wh-question inversion: 'Why is he wearing...' with time marker 'today'.",
          targetTokens: ["Why", "is", "he", "wearing", "a", "winter", "coat", "today", "?"],
          scrambledTokens: ["wearing", "a", "coat", "Why", "winter", "today", "is", "he", "?"],
          explanation: "Wh-question order: Question word + Auxiliary (is) + Subject (he) + Verb-ing (wearing) + Object + Time marker."
        }
      ]
    },
    sorting: {
      title: "Grammar Rule & Time Signal Sorter",
      instructions: "Sort grammar rules, adverbs of frequency, and time signals into Present Simple and Present Continuous.",
      categories: [
        { id: "present_simple", label: "Present Simple", description: "Habits, facts, routines & frequency adverbs" },
        { id: "present_continuous", label: "Present Continuous", description: "In progress now, temporary & time signals" }
      ],
      words: [
        { id: "u2-1", word: "daily routines", category: "present_simple" },
        { id: "u2-2", word: "action right now", category: "present_continuous" },
        { id: "u2-3", word: "scientific truths", category: "present_simple" },
        { id: "u2-4", word: "temporary states", category: "present_continuous" },
        { id: "u2-5", word: "always / usually", category: "present_simple" },
        { id: "u2-6", word: "at the moment", category: "present_continuous" },
        { id: "u2-7", word: "every morning", category: "present_simple" },
        { id: "u2-8", word: "Look! / Listen!", category: "present_continuous" },
        { id: "u2-9", word: "stative verbs", category: "present_simple" },
        { id: "u2-10", word: "these days", category: "present_continuous" },
        { id: "u2-11", word: "seldom / rarely", category: "present_simple" },
        { id: "u2-12", word: "currently", category: "present_continuous" },
        { id: "u2-13", word: "timetables & departures", category: "present_simple" },
        { id: "u2-14", word: "developing trends", category: "present_continuous" },
        { id: "u2-15", word: "on weekends", category: "present_simple" },
        { id: "u2-16", word: "this week", category: "present_continuous" }
      ]
    },
    reading: {
      heading: "Present Simple vs. Present Continuous Contrast",
      subheading: "Complete each sentence with the correct tense marker or rule.",
      options: ["always", "right now", "usually", "at the moment", "every day", "currently"],
      paragraphs: [
        {
          id: "u2-p1",
          colorName: "Habit",
          badgeBg: "bg-emerald-600 text-white",
          badgeText: "Habit",
          textBefore: "I (a)",
          gapKey: "a",
          targetAnswer: "usually",
          textMid: "wake up early, but (b)",
          secondGapKey: "b",
          secondTargetAnswer: "right now",
          textAfter: "I am relaxing in bed."
        },
        {
          id: "u2-p2",
          colorName: "Temporary",
          badgeBg: "bg-indigo-600 text-white",
          badgeText: "Progress",
          textBefore: "She works (c)",
          gapKey: "c",
          targetAnswer: "every day",
          textMid: ", but (d)",
          secondGapKey: "d",
          secondTargetAnswer: "at the moment",
          textAfter: "she is on vacation."
        },
        {
          id: "u2-p3",
          colorName: "Study",
          badgeBg: "bg-amber-600 text-white",
          badgeText: "Routine",
          textBefore: "He (e)",
          gapKey: "e",
          targetAnswer: "always",
          textMid: "studies at night, and is (f)",
          secondGapKey: "f",
          secondTargetAnswer: "currently",
          textAfter: "preparing for IELTS."
        }
      ]
    },
    googleFormConfig: {
      formId: "1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A",
      unitTitle: "Unit 1: Lesson 2 (Present Simple vs. Continuous)",
      entries: {
        studentName: "entry.1534423426",
        unitTitle: "entry.170704677",
        task1Score: "entry.549649767",
        task2Score: "entry.924761987",
        productionText: "entry.142533221"
      }
    }
  },
  unit3: {
    id: "unit3",
    title: "Unit 1 Lesson 3: Friendship & Relationships",
    subtitle: "Gateway to the World B1+, pp. 6–7: Human relations, connection circles, values & conflict",
    level: "Intermediate (B1+) • Gymnasium",
    flashcards: [
      // People & Circles
      {
        word: "classmate",
        type: "noun (person)",
        mk: "соученик / соученичка",
        def: "A person who is in the same class as you at school, college, or university.",
        example: "Maya and I have been classmates since the first grade in primary school.",
        category: "People & Circles"
      },
      {
        word: "buddy / mate (informal)",
        type: "noun (informal)",
        mk: "другар / другарка (неформално)",
        def: "A close friend or companion used warmly in everyday, informal speech.",
        example: "I am going to play basketball with my gym buddies this afternoon.",
        category: "People & Circles"
      },
      {
        word: "companion",
        type: "noun (person)",
        mk: "придружник / сопатник",
        def: "A person with whom one spends a lot of time or travels together.",
        example: "A loyal dog is often considered humankind's most faithful companion.",
        category: "People & Circles"
      },
      {
        word: "acquaintance",
        type: "noun (person)",
        mk: "познаник / познаничка",
        def: "A person you know slightly, but who is not a close personal friend.",
        example: "We say hello whenever we meet in town, but he is just an acquaintance.",
        category: "People & Circles"
      },
      {
        word: "peer",
        type: "noun (person)",
        mk: "врсник / врсничка",
        def: "A person of the same age, social status, or educational ability as you.",
        example: "Teenagers often turn to their peers for advice and mutual support.",
        category: "People & Circles"
      },
      {
        word: "colleague",
        type: "noun (person)",
        mk: "колега / колешка",
        def: "A person with whom one works closely in a profession, job, or business.",
        example: "She collaborated with her colleagues to finish the scientific report.",
        category: "People & Circles"
      },
      {
        word: "soulmate",
        type: "noun (person)",
        mk: "сродна душа",
        def: "A person ideally suited to another as a close confidant, partner, or lifelong friend.",
        example: "They understand each other without words; they are true soulmates.",
        category: "People & Circles"
      },
      {
        word: "conversation",
        type: "noun",
        mk: "разговор",
        def: "An interactive talk between two or more people exchanging thoughts and ideas.",
        example: "We had a meaningful conversation about our plans for gymnasium graduation.",
        category: "People & Circles"
      },
      {
        word: "chat",
        type: "noun / verb",
        mk: "муабет / кус разговор",
        def: "An informal, friendly, lighthearted talk, either in person or online.",
        example: "Let's grab a hot chocolate and have a quick chat after school.",
        category: "People & Circles"
      },
      {
        word: "laughter",
        type: "noun",
        mk: "смеа",
        def: "The action, sound, or feeling of laughing together in joy and amusement.",
        example: "The cafeteria was alive with genuine laughter and enthusiastic chatting.",
        category: "People & Circles"
      },
      {
        word: "joke",
        type: "noun",
        mk: "шега / виц",
        def: "Something said or done to provoke amusement, fun, or joyful laughter.",
        example: "He told a witty joke that made the whole study group laugh out loud.",
        category: "People & Circles"
      },
      {
        word: "adventure",
        type: "noun",
        mk: "авантура",
        def: "An exciting, bold, and perhaps somewhat daring experience or journey.",
        example: "Hiking through the Mavrovo national park was a breathtaking adventure.",
        category: "People & Circles"
      },
      {
        word: "memory",
        type: "noun",
        mk: "спомен",
        def: "Something remembered from the past that retains emotional warmth and value.",
        example: "Looking at childhood photo albums brought back so many cherished memories.",
        category: "People & Circles"
      },
      {
        word: "celebration",
        type: "noun",
        mk: "прослава",
        def: "The action of marking an important occasion with festivities, friends, and joy.",
        example: "All our classmates gathered for an energetic end-of-year celebration.",
        category: "People & Circles"
      },
      {
        word: "meeting / gathering",
        type: "noun",
        mk: "собир / средба",
        def: "An assembly or coming together of people for social connection or discussion.",
        example: "Our weekend gathering gave us a chance to catch up on everyone's news.",
        category: "People & Circles"
      },

      // Values & Bonds (Positive Qualities)
      {
        word: "trust",
        type: "noun / verb",
        mk: "доверба",
        def: "Firm belief in the reliability, truth, honesty, or ability of someone.",
        example: "Trust takes years to build, but it forms the solid foundation of true friendship.",
        category: "Values & Bonds"
      },
      {
        word: "loyalty / faithfulness",
        type: "noun (quality)",
        mk: "верност / лојалност",
        def: "Steadfast allegiance, devotion, and steadfast support through difficult times.",
        example: "Her loyalty was evident when she stood by her friend despite rumors.",
        category: "Values & Bonds"
      },
      {
        word: "honesty / truthfulness",
        type: "noun (quality)",
        mk: "искреност / вистинитост",
        def: "The quality of being sincere, truthful, and free of deceit or manipulation.",
        example: "Honesty allows buddies to communicate openly without fear of judgment.",
        category: "Values & Bonds"
      },
      {
        word: "kindness",
        type: "noun (quality)",
        mk: "љубезност / добрина",
        def: "The quality of being friendly, generous, considerate, and warm-hearted.",
        example: "A simple act of unexpected kindness can brighten someone's whole day.",
        category: "Values & Bonds"
      },
      {
        word: "respect",
        type: "noun / verb",
        mk: "почитување / респект",
        def: "Due regard for the feelings, opinions, boundaries, or dignity of others.",
        example: "Mutual respect ensures that differing opinions do not turn into hostility.",
        category: "Values & Bonds"
      },
      {
        word: "patience",
        type: "noun (quality)",
        mk: "трпение",
        def: "The capacity to accept delays, hardships, or differences calmly and gently.",
        example: "She showed admirable patience while helping her classmate understand physics.",
        category: "Values & Bonds"
      },
      {
        word: "forgiveness",
        type: "noun (quality)",
        mk: "простување",
        def: "The conscious act of letting go of resentment or anger after an offense.",
        example: "Genuine forgiveness allowed the two friends to rebuild their broken bond.",
        category: "Values & Bonds"
      },
      {
        word: "affection",
        type: "noun (feeling)",
        mk: "наклонетост / приврзаност",
        def: "A warm, gentle feeling of fondness, caring, and emotional liking.",
        example: "She spoke about her childhood buddies with noticeable affection.",
        category: "Values & Bonds"
      },
      {
        word: "closeness",
        type: "noun (state)",
        mk: "блискост",
        def: "The state of sharing intimate trust, empathy, and emotional proximity.",
        example: "Even after moving abroad, their emotional closeness remained untouched.",
        category: "Values & Bonds"
      },
      {
        word: "connection",
        type: "noun (bond)",
        mk: "поврзаност",
        def: "A meaningful relationship or link where individuals deeply understand each other.",
        example: "They felt an immediate connection from the very first music rehearsal.",
        category: "Values & Bonds"
      },
      {
        word: "bond",
        type: "noun (bond)",
        mk: "нераскинлива врска / спона",
        def: "A strong, enduring emotional tie or shared experience uniting individuals.",
        example: "Overcoming challenges together forged an unbreakable bond between them.",
        category: "Values & Bonds"
      },

      // Conflicts & Challenges
      {
        word: "argument / quarrel / disagreement",
        type: "noun (conflict)",
        mk: "расправија / кавга / несогласување",
        def: "A heated verbal dispute or clash between opposing perspectives.",
        example: "They had a brief quarrel over chores, but made up before dinner.",
        category: "Conflict & Challenges"
      },
      {
        word: "misunderstanding",
        type: "noun (challenge)",
        mk: "недоразбирање",
        def: "A failure to understand a situation, intention, or message correctly.",
        example: "Clear communication is the best antidote to an accidental misunderstanding.",
        category: "Conflict & Challenges"
      },
      {
        word: "jealousy",
        type: "noun (emotion)",
        mk: "љубомора",
        def: "An unhealthy feeling of envy, possessiveness, or rivalry toward another's success.",
        example: "Unchecked jealousy can poison even the healthiest interpersonal relationships.",
        category: "Conflict & Challenges"
      },
      {
        word: "betrayal",
        type: "noun (action)",
        mk: "предавство",
        def: "An act of breaking someone's trust, faith, confidentiality, or loyalty.",
        example: "Revealing private confidences to classmates was seen as a cruel betrayal.",
        category: "Conflict & Challenges"
      },
      {
        word: "distance",
        type: "noun (challenge)",
        mk: "оддалеченост",
        def: "Physical space or emotional separation that creates a barrier between people.",
        example: "Maintaining friendship across geographic distance requires deliberate effort.",
        category: "Conflict & Challenges"
      },
      {
        word: "separation",
        type: "noun (event)",
        mk: "разделба",
        def: "The state or process of moving apart, parting ways, or living detached.",
        example: "Their temporary separation after graduation made their reunion even sweeter.",
        category: "Conflict & Challenges"
      },
      {
        word: "conflict",
        type: "noun (conflict)",
        mk: "конфликт / судир",
        def: "A serious, prolonged disagreement, clash, or friction between individuals.",
        example: "Gymnasium teachers encouraged students to resolve interpersonal conflict peacefully.",
        category: "Conflict & Challenges"
      },

      // Collocations
      {
        word: "close friend",
        type: "collocation",
        mk: "близок пријател",
        def: "A friend with whom you share deep trust, personal thoughts, and intimacy.",
        example: "I only share my private dreams and worries with my close friends.",
        category: "Collocations"
      },
      {
        word: "best friend",
        type: "collocation",
        mk: "најдобар пријател",
        def: "The one friend you value, trust, and cherish above all other companions.",
        example: "Mark has been my best friend ever since we sat at the same desk in year one.",
        category: "Collocations"
      },
      {
        word: "childhood friend",
        type: "collocation",
        mk: "пријател од детството",
        def: "A friend you have known and shared life with since early childhood days.",
        example: "Sara and I have known each other since kindergarten; she is my true childhood friend.",
        category: "Collocations"
      },
      {
        word: "true friend",
        type: "collocation",
        mk: "вистински пријател",
        def: "A sincere, genuine friend who stands beside you through adversity without conditions.",
        example: "A true friend is someone who walks in when the rest of the world walks out.",
        category: "Collocations"
      },
      {
        word: "loyal friend",
        type: "collocation",
        mk: "лојален пријател",
        def: "A steadfast friend who always defends you, keeps promises, and never wavers.",
        example: "Elena showed she is a loyal friend by defending me when I wasn't present.",
        category: "Collocations"
      },
      {
        word: "mutual friend",
        type: "collocation",
        mk: "заеднички пријател",
        def: "A shared friend who knows two people who may otherwise not know each other.",
        example: "We were introduced at the birthday gathering by a mutual friend from our club.",
        category: "Collocations"
      },
      {
        word: "family friend",
        type: "collocation",
        mk: "семеен пријател",
        def: "A trusted friend who is close to and warmly embraced by an entire family.",
        example: "Uncle Dragan has been our trusted family friend for more than twenty years.",
        category: "Collocations"
      },
      {
        word: "online friend",
        type: "collocation",
        mk: "онлајн пријател",
        def: "A friend you communicate with primarily through the internet, social media, or gaming.",
        example: "I practice my Italian language skills every weekend with an online friend from Rome.",
        category: "Collocations"
      }
    ],
    relationshipSorter: {
      title: "3-Column Relationship Matrix",
      instructions: "Drag each token or tap to place it into the correct category: Green Flags (Values), Red Flags (Conflicts), or Circles (Connections).",
      zones: [
        {
          id: "green_flags",
          title: "Green Flags (Values & Bonds)",
          subtitle: "Essential virtues and positive bonds in lasting friendships",
          theme: "emerald",
          expectedCount: 7
        },
        {
          id: "red_flags",
          title: "Red Flags (Conflicts & Challenges)",
          subtitle: "Warning signs, interpersonal friction, and negative hurdles",
          theme: "rose",
          expectedCount: 6
        },
        {
          id: "circles",
          title: "Relationship Circles (Types of Connection)",
          subtitle: "Degrees of social circles and interpersonal relationships",
          theme: "sky",
          expectedCount: 6
        }
      ],
      items: [
        // Green Flags (7)
        { id: "rsi-1", word: "loyalty", category: "green_flags" },
        { id: "rsi-2", word: "honesty", category: "green_flags" },
        { id: "rsi-3", word: "forgiveness", category: "green_flags" },
        { id: "rsi-4", word: "respect", category: "green_flags" },
        { id: "rsi-5", word: "closeness", category: "green_flags" },
        { id: "rsi-6", word: "kindness", category: "green_flags" },
        { id: "rsi-7", word: "patience", category: "green_flags" },

        // Red Flags (6)
        { id: "rsi-8", word: "jealousy", category: "red_flags" },
        { id: "rsi-9", word: "betrayal", category: "red_flags" },
        { id: "rsi-10", word: "misunderstanding", category: "red_flags" },
        { id: "rsi-11", word: "quarrel", category: "red_flags" },
        { id: "rsi-12", word: "separation", category: "red_flags" },
        { id: "rsi-13", word: "distance", category: "red_flags" },

        // Relationship Circles (6)
        { id: "rsi-14", word: "soulmate", category: "circles" },
        { id: "rsi-15", word: "peer", category: "circles" },
        { id: "rsi-16", word: "acquaintance", category: "circles" },
        { id: "rsi-17", word: "classmate", category: "circles" },
        { id: "rsi-18", word: "buddy", category: "circles" },
        { id: "rsi-19", word: "colleague", category: "circles" }
      ]
    },
    collocationSentences: [
      {
        id: "cs-1",
        sentenceNumber: 1,
        fullText: "Sara and I have known each other since kindergarten; she is my true childhood friend.",
        explanation: "A 'childhood friend' is someone you have grown up with since early childhood.",
        parts: [
          { type: "text", text: "Sara and I have known each other since kindergarten; she is my true " },
          { type: "gap", gapId: "g1", correctWords: ["childhood friend"] },
          { type: "text", text: "." }
        ]
      },
      {
        id: "cs-2",
        sentenceNumber: 2,
        fullText: "We had a slight misunderstanding about the meeting time, but we solved it quickly.",
        explanation: "'Misunderstanding' refers to an accidental confusion or failure to communicate properly.",
        parts: [
          { type: "text", text: "We had a slight " },
          { type: "gap", gapId: "g2", correctWords: ["misunderstanding"] },
          { type: "text", text: " about the meeting time, but we solved it quickly." }
        ]
      },
      {
        id: "cs-3",
        sentenceNumber: 3,
        fullText: "A healthy friendship requires mutual respect and trust.",
        explanation: "'Respect' and 'trust' are twin cornerstones of healthy interpersonal relationships.",
        parts: [
          { type: "text", text: "A healthy friendship requires mutual " },
          { type: "gap", gapId: "g3a", correctWords: ["respect", "trust"] },
          { type: "text", text: " and " },
          { type: "gap", gapId: "g3b", correctWords: ["trust", "respect"] },
          { type: "text", text: "." }
        ]
      },
      {
        id: "cs-4",
        sentenceNumber: 4,
        fullText: "Mark is just an acquaintance; we say hello in the hallway, but we aren't close.",
        explanation: "An 'acquaintance' is someone you recognize and greet, but are not emotionally close with.",
        parts: [
          { type: "text", text: "Mark is just an " },
          { type: "gap", gapId: "g4", correctWords: ["acquaintance"] },
          { type: "text", text: "; we say hello in the hallway, but we aren't close." }
        ]
      },
      {
        id: "cs-5",
        sentenceNumber: 5,
        fullText: "When two people drift apart, physical distance can sometimes cause an emotional separation.",
        explanation: "Physical 'distance' can test friendships and lead to painful emotional 'separation'.",
        parts: [
          { type: "text", text: "When two people drift apart, physical " },
          { type: "gap", gapId: "g5a", correctWords: ["distance"] },
          { type: "text", text: " can sometimes cause an emotional " },
          { type: "gap", gapId: "g5b", correctWords: ["separation"] },
          { type: "text", text: "." }
        ]
      }
    ],
    // Baseline sorting & reading compatibility
    sorting: {
      title: "Relationship Circles",
      instructions: "Sort vocabulary words into relationships, positive qualities, or conflict.",
      categories: [
        { id: "circles", label: "Circles & Connections" },
        { id: "values", label: "Values & Positive Bonds" },
        { id: "conflict", label: "Conflict & Challenges" }
      ],
      words: [
        { id: "w-1", word: "classmate", category: "circles" },
        { id: "w-2", word: "trust", category: "values" },
        { id: "w-3", word: "jealousy", category: "conflict" }
      ]
    },
    reading: {
      heading: "Friendship & Human Relations",
      subheading: "Collocation and vocabulary context builder",
      options: ["childhood friend", "misunderstanding", "respect", "trust", "acquaintance", "distance", "separation"],
      paragraphs: []
    },
    listening: {
      title: "Dialogue: Circles of Friendship & Human Bonds",
      subtitle: "Gateway to the World B1+ • NotebookLM Discussion & Comprehension Quiz",
      audioNotebookUrl: "https://notebook.google.com/notebook/11b2106d-6959-466b-aeae-81a444fa8b4c/artifact/eb508abc-a60d-46cd-8718-ea4b21ad2862?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_",
      quizNotebookUrl: "https://notebook.google.com/notebook/11b2106d-6959-466b-aeae-81a444fa8b4c/artifact/9d71beb9-a305-417e-97ec-cff9baf68963?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_",
      durationMinutes: "3:45",
      speakers: [
        { name: "Maya", role: "Language & Communications Host", avatarBg: "bg-purple-600" },
        { name: "Alex", role: "Adolescent Psychology & Social Dynamics", avatarBg: "bg-blue-600" }
      ],
      transcript: [
        {
          id: "t-1",
          speaker: "Maya",
          time: "00:05",
          text: "Welcome back everyone! Today we're exploring Unit 1 Lesson 3—Friendship & Human Relations. Alex, in high school and gymnasiums we cross paths with hundreds of people, but how do we truly distinguish our connections?"
        },
        {
          id: "t-2",
          speaker: "Alex",
          time: "00:28",
          text: "That is such a fundamental distinction, Maya. Many people use the word 'friend' far too broadly. In reality, you have classmates and peers whom you see daily for group work, and acquaintances you simply say hi to in the hallways. But a true close buddy or best friend is someone where mutual loyalty, trust, and vulnerability exist."
        },
        {
          id: "t-3",
          speaker: "Maya",
          time: "01:02",
          text: "And sometimes people even speak of finding a 'soulmate'—a kindred spirit who seems to understand your worldview intuitively without needing lengthy explanations!"
        },
        {
          id: "t-4",
          speaker: "Alex",
          time: "01:25",
          text: "Exactly. But healthy relationships also face turbulence. Conflicts are natural. Most often, they stem from sudden misunderstandings when communication falters, or even jealousy when friends start hanging out with new peer groups."
        },
        {
          id: "t-5",
          speaker: "Maya",
          time: "01:58",
          text: "And that's where key English collocations become vital! If you disagree strongly, you might 'have a row' or temporarily 'fall out with' someone. But what sets durable friendships apart when they don't see eye to eye?"
        },
        {
          id: "t-6",
          speaker: "Alex",
          time: "02:30",
          text: "They take the initiative to 'clear the air'! They talk openly about hurt feelings instead of letting silent resentment fester. True friends are willing to apologise, offer forgiveness, and stand by someone through adversity."
        },
        {
          id: "t-7",
          speaker: "Maya",
          time: "03:00",
          text: "What about physical separation—like moving to a different city or changing schools? Do those bonds inevitably fade?"
        },
        {
          id: "t-8",
          speaker: "Alex",
          time: "03:22",
          text: "Not inevitably! While distance can cause friends to 'drift apart' if communication lapses, genuine friends prioritise 'keeping in touch'. True friendship isn't about physical proximity; it's anchored in genuine care, honesty, and mutual respect."
        }
      ],
      questions: [
        {
          id: "lq-1",
          question: "According to Alex, what is the key difference between an acquaintance and a close friend?",
          options: [
            "Acquaintances live in different cities, while close friends are always in the same classroom.",
            "Close friends are defined by deep mutual loyalty and trust, whereas acquaintances are people you only greet casually.",
            "Acquaintances spend more leisure time together during weekends.",
            "There is no practical distinction between the two in social psychology."
          ],
          correctIndex: 1,
          explanation: "Alex explains that while acquaintances are casual connections you greet in passing, true close friends are distinguished by deep trust, loyalty, and emotional vulnerability.",
          timestamp: "00:28"
        },
        {
          id: "lq-2",
          question: "How do the hosts describe the concept of a 'soulmate' or kindred spirit?",
          options: [
            "A classmate who only helps you study right before exams.",
            "A friend who never disagrees with you under any circumstances.",
            "A unique connection with someone who understands your thoughts and feelings intuitively.",
            "An acquaintance who shares identical musical taste but lives abroad."
          ],
          correctIndex: 2,
          explanation: "Maya characterizes a soulmate as someone who connects with and understands your emotional and intellectual perspective almost intuitively.",
          timestamp: "01:02"
        },
        {
          id: "lq-3",
          question: "What are identified as the most frequent root causes of friendship conflicts?",
          options: [
            "Excessive academic homework and schedule clashes.",
            "Misunderstandings due to poor communication, and feelings of jealousy.",
            "Disagreements over fashion styles and favorite sports teams.",
            "Having too many mutual friends on social media."
          ],
          correctIndex: 1,
          explanation: "The hosts note that interpersonal conflicts typically arise from communication breakdown creating misunderstandings, or insecurity leading to jealousy.",
          timestamp: "01:25"
        },
        {
          id: "lq-4",
          question: "What does the idiom 'clear the air' mean in the dialogue?",
          options: [
            "Open the classroom windows to ventilate the room.",
            "Address unspoken tensions and misunderstandings openly to restore harmony.",
            "Avoid speaking to each other for several weeks until anger subsides.",
            "Transfer to a different school after an argument."
          ],
          correctIndex: 1,
          explanation: "'Clear the air' refers to having a transparent, honest dialogue to discuss lingering resentment and resolve relationship friction.",
          timestamp: "02:30"
        },
        {
          id: "lq-5",
          question: "Why do friends sometimes 'drift apart' according to the speakers?",
          options: [
            "Because physical distance or lack of conscious effort leads to a gradual loss of contact.",
            "Because one friend intentionally blocked the other online.",
            "Because having different hobbies always destroys friendships immediately.",
            "Because high school rules forbid friendships between different grades."
          ],
          correctIndex: 0,
          explanation: "The dialogue explains that when distance occurs or friends fail to make an effort to keep in touch, relationships can naturally drift apart over time.",
          timestamp: "03:22"
        },
        {
          id: "lq-6",
          question: "What does it mean when friends do NOT 'see eye to eye'?",
          options: [
            "They have significant height differences.",
            "They avoid making eye contact during conversations.",
            "They have conflicting opinions or viewpoints on an issue.",
            "They both need to wear corrective glasses."
          ],
          correctIndex: 2,
          explanation: "The idiom 'to see eye to eye' means to agree. Therefore, not seeing eye to eye means holding differing perspectives or disagreeing.",
          timestamp: "01:58"
        }
      ]
    },
    googleFormConfig: {
      formId: "1FAIpQLSeihvLtkobcU6aeVrUj6mouWp84UKbeFTs1XPowr67VdbuJ2A",
      unitTitle: "Unit 1: Lesson 3 (Friendship & Relations)",
      entries: {
        studentName: "entry.1770794699",
        unitTitle: "entry.1606182675",
        task1Score: "entry.1593841468",
        task2Score: "entry.1786660035",
        productionText: "entry.201058248"
      }
    }
  },
  unit4: {
    id: "unit4",
    title: "Unit 1 Lesson 4: Collocations, Phrases & Idioms",
    subtitle: "Gateway to the World B1+ • Friendship Collocations, Interactive Phrases & Figurative Idioms",
    level: "Intermediate (B1+) • Gymnasium",
    flashcards: [
      // 1. Collocations (Колокации)
      {
        word: "close friend",
        type: "noun phrase (collocation)",
        mk: "близок пријател",
        def: "A friend with whom you share deep trust, affection, thoughts, and personal secrets.",
        example: "I can talk to my close friend about anything without feeling judged.",
        category: "Collocations"
      },
      {
        word: "best friend",
        type: "noun phrase (collocation)",
        mk: "најдобар пријател",
        def: "The one friend you feel closest to and prioritize above all other companions.",
        example: "Sarah has been my best friend since our very first day in secondary school.",
        category: "Collocations"
      },
      {
        word: "childhood friend",
        type: "noun phrase (collocation)",
        mk: "пријател од детството",
        def: "A companion you have known and grown up with since early childhood.",
        example: "Even though we live in different cities now, my childhood friend and I still message weekly.",
        category: "Collocations"
      },
      {
        word: "true friend",
        type: "noun phrase (collocation)",
        mk: "вистински пријател",
        def: "A genuine, sincere, and dependable companion who supports you unselfishly.",
        example: "A true friend tells you the honest truth even when it might be difficult to hear.",
        category: "Collocations"
      },
      {
        word: "loyal friend",
        type: "noun phrase (collocation)",
        mk: "лојален / верен пријател",
        def: "A companion who remains faithful, trustworthy, and steadfast in every situation.",
        example: "David is a loyal friend who defended me when others were spreading rumors.",
        category: "Collocations"
      },
      {
        word: "mutual friend",
        type: "noun phrase (collocation)",
        mk: "заеднички пријател",
        def: "A person who is a friend of two people who may not otherwise know each other.",
        example: "We first met at a birthday party through a mutual friend from our tennis club.",
        category: "Collocations"
      },
      {
        word: "family friend",
        type: "noun phrase (collocation)",
        mk: "семеен пријател",
        def: "A person who has a close and longstanding bond with an entire family.",
        example: "Dr. Evans is an old family friend who frequently visits us for Sunday lunch.",
        category: "Collocations"
      },
      {
        word: "online friend",
        type: "noun phrase (collocation)",
        mk: "онлајн пријател / интернет другар",
        def: "A person you know and interact with primarily or exclusively via the internet.",
        example: "I play cooperative strategy games every weekend with an online friend from Sweden.",
        category: "Collocations"
      },

      // 2. Phrases & Expressions (Фрази и изрази)
      {
        word: "get in touch with",
        type: "phrasal verb / phrase",
        mk: "да стапиш во контакт со",
        def: "To communicate or establish contact with someone by phone, message, or email.",
        example: "I need to get in touch with Maria to confirm what time our project meeting starts.",
        category: "Phrases & Expressions"
      },
      {
        word: "express your feelings",
        type: "phrase",
        mk: "да ги изразиш своите чувства",
        def: "To state or demonstrate your emotional state, thoughts, and reactions openly.",
        example: "It is much healthier to express your feelings than to bottle them up inside.",
        category: "Phrases & Expressions"
      },
      {
        word: "reach out",
        type: "phrasal verb",
        mk: "да контактираш / да понудиш помош",
        def: "To initiate contact with someone to offer support, ask for advice, or show care.",
        example: "Don't hesitate to reach out if you ever feel overwhelmed by school assignments.",
        category: "Phrases & Expressions"
      },
      {
        word: "interact with",
        type: "verb phrase",
        mk: "да комуницираш / соработуваш со",
        def: "To communicate, engage, or spend time actively involved with other people.",
        example: "Extracurricular clubs give students valuable chances to interact with peers from other grades.",
        category: "Phrases & Expressions"
      },
      {
        word: "put into words",
        type: "phrase",
        mk: "да искажеш со зборови",
        def: "To formulate and articulate complex thoughts or deep feelings clearly in language.",
        example: "She was so moved by the surprise celebration that she could barely put her gratitude into words.",
        category: "Phrases & Expressions"
      },
      {
        word: "give your opinion",
        type: "phrase",
        mk: "да го кажеш своето мислење",
        def: "To state your personal perspective, viewpoint, or judgment on a subject.",
        example: "Our teacher always encourages every student to give their opinion during classroom debates.",
        category: "Phrases & Expressions"
      },
      {
        word: "have a lot in common",
        type: "phrase",
        mk: "да имате многу заедничко",
        def: "To share similar interests, attitudes, values, hobbies, or life experiences.",
        example: "We became friends instantly because we have a lot in common, including a love for indie music.",
        category: "Phrases & Expressions"
      },
      {
        word: "get on well with",
        type: "phrasal verb",
        mk: "добро да се согласуваш со",
        def: "To enjoy a pleasant, friendly, and smooth rapport with someone without friction.",
        example: "I get on well with my roommates because we all respect each other's quiet study hours.",
        category: "Phrases & Expressions"
      },
      {
        word: "get to know",
        type: "verb phrase",
        mk: "да запознаеш некого подобро",
        def: "To spend time with someone and gradually discover their character and qualities.",
        example: "It takes patience and shared experiences to truly get to know a new classmate.",
        category: "Phrases & Expressions"
      },
      {
        word: "have a good relationship with",
        type: "phrase",
        mk: "да имаш добар однос со",
        def: "To maintain a healthy, positive, supportive, and harmonious connection with someone.",
        example: "Elena has a good relationship with her coach, which helps her athletic confidence.",
        category: "Phrases & Expressions"
      },
      {
        word: "come from the same background",
        type: "phrase",
        mk: "да потекнувате од иста средина",
        def: "To share similar social, cultural, family, or educational upbringings.",
        example: "Although they didn't come from the same background, their shared moral values united them.",
        category: "Phrases & Expressions"
      },
      {
        word: "keep in touch",
        type: "phrase",
        mk: "да одржуваш контакт",
        def: "To continue communicating regularly with someone despite physical distance or busy schedules.",
        example: "Social messaging apps make it easy for graduated students to keep in touch.",
        category: "Phrases & Expressions"
      },

      // 3. Idioms (Идиоми)
      {
        word: "a shoulder to cry on",
        type: "idiom",
        mk: "рамо за плачење (поддршка)",
        def: "A sympathetic and caring person who listens to your sorrows and comforts you.",
        example: "Whenever I feel down, my sister is always a dependable shoulder to cry on.",
        category: "Idioms"
      },
      {
        word: "get along (with someone)",
        type: "idiom / phrasal",
        mk: "да се сложуваш со некого",
        def: "To have a harmonious, peaceful relationship with someone without frequent arguing.",
        example: "Do you get along with your new lab partner during biology experiments?",
        category: "Idioms"
      },
      {
        word: "through thick and thin",
        type: "idiom",
        mk: "низ добро и зло (во секакви околности)",
        def: "Under all conditions, enduring both difficult times and prosperous periods loyally.",
        example: "True friends stick together through thick and thin, no matter how hard life gets.",
        category: "Idioms"
      },
      {
        word: "as thick as thieves",
        type: "idiom",
        mk: "многу блиски / неразделни пријатели",
        def: "Extremely close, inseparable, and sharing confidential secrets with each other.",
        example: "Those two have been as thick as thieves ever since they joined the school robotics team.",
        category: "Idioms"
      },
      {
        word: "friends for life",
        type: "idiom",
        mk: "пријатели за цел живот",
        def: "Companions whose bond is permanent, unbreakable, and lasting throughout their lifetime.",
        example: "After surviving that intense mountain expedition together, they became friends for life.",
        category: "Idioms"
      },
      {
        word: "fall out and make up",
        type: "idiomatic phrase",
        mk: "да се скараш и да се смириш",
        def: "To have a disagreement or quarrel, and later reconcile and restore friendly relations.",
        example: "Close friends sometimes fall out and make up, and their bond often becomes stronger.",
        category: "Idioms"
      },
      {
        word: "down to earth",
        type: "idiom (adjective)",
        mk: "приземен / скромен и реален",
        def: "Practical, realistic, unpretentious, sensible, and humble in behavior.",
        example: "Despite winning the national science olympiad, Stefan remains completely down to earth.",
        category: "Idioms"
      },
      {
        word: "a tough cookie",
        type: "idiom (noun phrase)",
        mk: "силна / издржлива личност",
        def: "A resilient, determined person who copes bravely with pain, stress, or hardship.",
        example: "Grandma is a tough cookie; she recovered from surgery in just a few days without complaint.",
        category: "Idioms"
      },
      {
        word: "wear your heart on your sleeve",
        type: "idiom",
        mk: "отворено да ги покажуваш емоциите",
        def: "To display your genuine feelings and emotions openly so everyone can see them.",
        example: "You always know when Anna is worried because she wears her heart on her sleeve.",
        category: "Idioms"
      },
      {
        word: "go the extra mile",
        type: "idiom",
        mk: "да вложиш дополнителен напор",
        def: "To make a special effort that exceeds what is required in order to help or please someone.",
        example: "Our homeroom teacher always goes the extra mile to help students preparing for university.",
        category: "Idioms"
      },
      {
        word: "cold feet",
        type: "idiom",
        mk: "да се исплашиш / поколебаш во последен момент",
        def: "Sudden hesitation, nervous fear, or loss of confidence right before a big commitment or event.",
        example: "He planned to audition for the school musical, but got cold feet outside the auditorium door.",
        category: "Idioms"
      }
    ],
    sorting: {
      title: "Collocation & Idiom Categorization",
      instructions: "Sort vocabulary items into Collocations, Phrases, or Figurative Idioms.",
      categories: [
        { id: "collocations", label: "Collocations", description: "Natural word partnerships (e.g. close friend, mutual friend)" },
        { id: "phrases", label: "Phrases & Expressions", description: "Communicative phrases (e.g. reach out, express feelings)" },
        { id: "idioms", label: "Idioms", description: "Figurative expressions (e.g. thick as thieves, tough cookie)" }
      ],
      words: [
        { id: "u4-w1", word: "close friend", category: "collocations" },
        { id: "u4-w2", word: "mutual friend", category: "collocations" },
        { id: "u4-w3", word: "reach out", category: "phrases" },
        { id: "u4-w4", word: "express your feelings", category: "phrases" },
        { id: "u4-w5", word: "as thick as thieves", category: "idioms" },
        { id: "u4-w6", word: "through thick and thin", category: "idioms" }
      ]
    },
    reading: {
      heading: "Friendship Expressions",
      subheading: "Complete with target vocabulary",
      options: [],
      paragraphs: []
    },
    lesson4Cloze: {
      title: "Text Fill in the Blanks: The Story of True Companions",
      subtitle: "Read the story of four gymnasium students and insert the appropriate collocation, phrase, or idiom into each blank.",
      instructions: "Click any word token from the vocabulary bank below, then tap the target blank in the story. You can also tap a filled gap to return the word.",
      wordBank: [
        "get to know",
        "mutual friend",
        "come from the same background",
        "had a lot in common",
        "as thick as thieves",
        "down to earth",
        "reach out",
        "put into words",
        "wear his heart on his sleeve",
        "express their feelings",
        "fall out and make up",
        "loyal friend",
        "a shoulder to cry on",
        "go the extra mile",
        "through thick and thin",
        "friends for life"
      ],
      paragraphs: [
        {
          id: "p1",
          partNumber: 1,
          title: "Part 1: Forging New Connections",
          badge: "Meeting & Connecting",
          segments: [
            { type: "text", content: "When Leo first transferred to our gymnasium, he wondered how long it would take to " },
            {
              type: "gap",
              gapId: "g1",
              targetAnswer: "get to know",
              hint: "Gradually learn about someone's personality (МК: да запознаеш некого подобро)",
              mkTranslation: "да запознаеш некого подобро"
            },
            { type: "text", content: " anyone. Fortunately, Elena stepped in; she was our " },
            {
              type: "gap",
              gapId: "g2",
              targetAnswer: "mutual friend",
              hint: "A shared friend who connects two people (МК: заеднички пријател)",
              mkTranslation: "заеднички пријател"
            },
            { type: "text", content: " and introduced us during the welcome assembly. Even though we didn't " },
            {
              type: "gap",
              gapId: "g3",
              targetAnswer: "come from the same background",
              hint: "Share similar social, cultural, or family upbringings (МК: да потекнувате од иста средина)",
              mkTranslation: "да потекнувате од иста средина"
            },
            { type: "text", content: ", we soon discovered that we " },
            {
              type: "gap",
              gapId: "g4",
              targetAnswer: "had a lot in common",
              acceptableAnswers: ["had a lot in common", "have a lot in common"],
              hint: "Shared similar hobbies, interests, and humor (МК: имавме многу заедничко)",
              mkTranslation: "да имате многу заедничко"
            },
            { type: "text", content: ", particularly our passion for competitive robotics and astronomy. Within just a month, we were practically " },
            {
              type: "gap",
              gapId: "g5",
              targetAnswer: "as thick as thieves",
              hint: "Inseparable companions who share all their secrets (МК: неразделни / многу блиски пријатели)",
              mkTranslation: "многу блиски / неразделни пријатели"
            },
            { type: "text", content: ", spending every lunch break working on our science project." }
          ]
        },
        {
          id: "p2",
          partNumber: 2,
          title: "Part 2: Communicating & Facing Friction",
          badge: "Empathy & Resolution",
          segments: [
            { type: "text", content: "Of course, even the closest companions occasionally experience moments of tension and " },
            {
              type: "gap",
              gapId: "g6",
              targetAnswer: "fall out and make up",
              hint: "Argue and subsequently reconcile and forgive (МК: да се скараш и да се смириш)",
              mkTranslation: "да се скараш и да се смириш"
            },
            { type: "text", content: ". Last November, after a stressful exam week, a misunderstanding occurred. Leo found it difficult to " },
            {
              type: "gap",
              gapId: "g7",
              targetAnswer: "put into words",
              hint: "Articulate complex thoughts or emotional pain clearly (МК: да искажеш со зборови)",
              mkTranslation: "да искажеш со зборови"
            },
            { type: "text", content: " why he felt overwhelmed. Fortunately, Elena is very sensible and " },
            {
              type: "gap",
              gapId: "g8",
              targetAnswer: "down to earth",
              hint: "Practical, modest, and realistic in character (МК: приземен / скромен и реален)",
              mkTranslation: "приземен / скромен и реален"
            },
            { type: "text", content: ", so she advised us to " },
            {
              type: "gap",
              gapId: "g9",
              targetAnswer: "reach out",
              hint: "Initiate contact to offer support or resolve an issue (МК: да контактираш / понудиш помош)",
              mkTranslation: "да контактираш / да понудиш помош"
            },
            { type: "text", content: " rather than let silent resentment fester. She reminded us that Leo tends to " },
            {
              type: "gap",
              gapId: "g10",
              targetAnswer: "wear his heart on his sleeve",
              acceptableAnswers: ["wear his heart on his sleeve", "wear your heart on your sleeve"],
              hint: "Show emotions and feelings openly (МК: отворено да ги покажуваш емоциите)",
              mkTranslation: "отворено да ги покажуваш емоциите"
            },
            { type: "text", content: ", so he feels criticism deeply. By sitting down over hot chocolate and being willing to " },
            {
              type: "gap",
              gapId: "g11",
              targetAnswer: "express their feelings",
              acceptableAnswers: ["express their feelings", "express your feelings"],
              hint: "State emotions and concerns honestly and openly (МК: да ги изразиш своите чувства)",
              mkTranslation: "да ги изразиш своите чувства"
            },
            { type: "text", content: ", we cleared the air within twenty minutes." }
          ]
        },
        {
          id: "p3",
          partNumber: 3,
          title: "Part 3: Lifelong Loyalty",
          badge: "Bonds & Resilience",
          segments: [
            { type: "text", content: "A few months later, when my family faced an unexpected health emergency, Leo proved he was a genuinely " },
            {
              type: "gap",
              gapId: "g12",
              targetAnswer: "loyal friend",
              hint: "A steadfast, faithful friend who never abandons you (МК: лојален / верен пријател)",
              mkTranslation: "лојален / верен пријател"
            },
            { type: "text", content: ". He was always there to offer " },
            {
              type: "gap",
              gapId: "g13",
              targetAnswer: "a shoulder to cry on",
              hint: "A compassionate, comforting listener in tough moments (МК: рамо за плачење / поддршка)",
              mkTranslation: "рамо за плачење (поддршка)"
            },
            { type: "text", content: ", and he would willingly " },
            {
              type: "gap",
              gapId: "g14",
              targetAnswer: "go the extra mile",
              hint: "Make extra effort beyond what is required to help (МК: да вложиш дополнителен напор)",
              mkTranslation: "да вложиш дополнителен напор"
            },
            { type: "text", content: " by bringing me chemistry notes every single evening. Standing by one another " },
            {
              type: "gap",
              gapId: "g15",
              targetAnswer: "through thick and thin",
              hint: "Under all circumstances, in good times and bad (МК: низ добро и зло)",
              mkTranslation: "низ добро и зло (во секакви околности)"
            },
            { type: "text", content: " showed us that our bond is not temporary—we will remain " },
            {
              type: "gap",
              gapId: "g16",
              targetAnswer: "friends for life",
              hint: "Permanent, enduring lifelong friends (МК: пријатели за цел живот)",
              mkTranslation: "пријатели за цел живот"
            },
            { type: "text", content: "." }
          ]
        }
      ]
    },
    lesson4Quiz: [
      {
        id: "l4q-1",
        category: "Collocations",
        question: "David is close friends with Sarah, and David is also good friends with Liam. If Sarah and Liam meet each other at a party through David, David is their...",
        options: [
          "online friend",
          "mutual friend",
          "childhood friend",
          "family friend"
        ],
        correctIndex: 1,
        explanation: "A mutual friend is a person who is a friend of two people who may not otherwise know each other. (МК: заеднички пријател)",
        mkTranslation: "заеднички пријател"
      },
      {
        id: "l4q-2",
        category: "Collocations",
        question: "Sophie and Emma have been playing in the same neighborhood sandbox and attending school together since they were four years old. Emma is Sophie's...",
        options: [
          "childhood friend",
          "online friend",
          "casual acquaintance",
          "colleague"
        ],
        correctIndex: 0,
        explanation: "A childhood friend is someone whose companionship began in early childhood. (МК: пријател од детството)",
        mkTranslation: "пријател од детството"
      },
      {
        id: "l4q-3",
        category: "Collocations",
        question: "When classmates were spreading unkind rumors about Alex, Daniel stood up for him in front of everyone and refused to believe the gossip. Daniel proved that he is a...",
        options: [
          "loyal friend",
          "bossy acquaintance",
          "distant classmate",
          "temporary companion"
        ],
        correctIndex: 0,
        explanation: "A loyal friend remains faithful, trustworthy, and supportive under challenging circumstances. (МК: лојален / верен пријател)",
        mkTranslation: "лојален / верен пријател"
      },
      {
        id: "l4q-4",
        category: "Collocations",
        question: "Kosta spends hours every weekend playing competitive strategy games and discussing programming with someone in Sweden whom he has never met in person. This person is his...",
        options: [
          "family friend",
          "online friend",
          "childhood friend",
          "soulmate"
        ],
        correctIndex: 1,
        explanation: "An online friend is someone you communicate with and know primarily or solely through internet channels. (МК: онлајн пријател / интернет другар)",
        mkTranslation: "онлајн пријател"
      },
      {
        id: "l4q-5",
        category: "Phrases & Expressions",
        question: "When Oliver received the prestigious national science scholarship, he was so overwhelmed with emotion that he found it impossible to...",
        options: [
          "put into words",
          "reach out",
          "interact with",
          "keep in touch"
        ],
        correctIndex: 0,
        explanation: "To 'put into words' means to express complicated thoughts or deep emotions clearly in language. (МК: да искажеш со зборови)",
        mkTranslation: "да искажеш со зборови"
      },
      {
        id: "l4q-6",
        category: "Phrases & Expressions",
        question: "If you notice that a classmate is feeling stressed, lonely, or struggling with homework, the kindest thing to do is to...",
        options: [
          "reach out",
          "get cold feet",
          "fall out and make up",
          "keep distance"
        ],
        correctIndex: 0,
        explanation: "To 'reach out' means to initiate contact or offer support and encouragement to someone. (МК: да контактираш / понудиш помош)",
        mkTranslation: "да контактираш / понудиш помош"
      },
      {
        id: "l4q-7",
        category: "Phrases & Expressions",
        question: "Even though the international exchange students had different native languages, religions, and traditions, they bonded quickly because friends do NOT need to...",
        options: [
          "come from the same background",
          "wear their heart on their sleeve",
          "have cold feet",
          "give their opinion"
        ],
        correctIndex: 0,
        explanation: "To 'come from the same background' means having a similar upbringing, culture, or social origin. (МК: да потекнувате од иста средина)",
        mkTranslation: "да потекнувате од иста средина"
      },
      {
        id: "l4q-8",
        category: "Phrases & Expressions",
        question: "Mila and her biology project partner share ideas easily, laugh during experiments, and never argue. She is happy because she...",
        options: [
          "gets on well with him",
          "gets cold feet",
          "is a tough cookie",
          "drifts apart from him"
        ],
        correctIndex: 0,
        explanation: "To 'get on well with someone' means to enjoy a smooth, pleasant, and friendly relationship with them. (МК: добро да се согласуваш со некого)",
        mkTranslation: "добро да се согласуваш со некого"
      },
      {
        id: "l4q-9",
        category: "Idioms",
        question: "Elena practiced her English speech for days, but five minutes before stepping onto the stage in front of 300 students, she panicked and wanted to back out. She got...",
        options: [
          "cold feet",
          "a tough cookie",
          "down to earth",
          "thick as thieves"
        ],
        correctIndex: 0,
        explanation: "'To get cold feet' means to experience sudden nervousness, fear, or hesitation before a major performance or decision. (МК: да се исплашиш / поколебаш во последен момент)",
        mkTranslation: "да се исплашиш во последен момент"
      },
      {
        id: "l4q-10",
        category: "Idioms",
        question: "You never have to guess what Lucas is feeling because his facial expressions and words always reveal his mood immediately. Lucas...",
        options: [
          "wears his heart on his sleeve",
          "is a tough cookie",
          "has cold feet",
          "goes the extra mile"
        ],
        correctIndex: 0,
        explanation: "'To wear your heart on your sleeve' means to display your genuine feelings openly for everyone to see. (МК: отворено да ги покажуваш емоциите)",
        mkTranslation: "отворено да ги покажуваш емоциите"
      },
      {
        id: "l4q-11",
        category: "Idioms",
        question: "Since joining the drama club, Maya and Jessica spend every free period together, share all their secrets, and finish each other's sentences. They are...",
        options: [
          "as thick as thieves",
          "down to earth",
          "getting cold feet",
          "casual acquaintances"
        ],
        correctIndex: 0,
        explanation: "'As thick as thieves' describes two or more people who are extremely close, inseparable, and share intimate secrets. (МК: неразделни / многу блиски пријатели)",
        mkTranslation: "многу блиски / неразделни пријатели"
      },
      {
        id: "l4q-12",
        category: "Idioms",
        question: "After failing his driving test on his first try, Andrej called his best friend, who listened patiently for an hour and offered comforting words. His friend was...",
        options: [
          "a shoulder to cry on",
          "a tough cookie",
          "cold feet",
          "an online peer"
        ],
        correctIndex: 0,
        explanation: "'A shoulder to cry on' is a compassionate person who listens sympathetically to your troubles and provides comforting emotional support. (МК: рамо за плачење / поддршка)",
        mkTranslation: "рамо за плачење (поддршка)"
      },
      {
        id: "l4q-13",
        category: "Idioms",
        question: "Friendships that successfully endure long distances, teenage arguments, exam stress, and life transitions prove that companions can stay together...",
        options: [
          "through thick and thin",
          "with cold feet",
          "as mutual acquaintances",
          "without speaking"
        ],
        correctIndex: 0,
        explanation: "'Through thick and thin' means staying loyal and united through all circumstances, both favorable and difficult. (МК: низ добро и зло)",
        mkTranslation: "низ добро и зло (во секакви околности)"
      },
      {
        id: "l4q-14",
        category: "Idioms",
        question: "Despite fracturing her wrist during the basketball championship, Jana scored the decisive point and refused to cry or complain. Her coach called her...",
        options: [
          "a tough cookie",
          "cold feet",
          "down to earth",
          "an online friend"
        ],
        correctIndex: 0,
        explanation: "'A tough cookie' is a resilient, strong-willed person who handles pain or adversity with determination. (МК: силна / издржлива личност)",
        mkTranslation: "силна / издржлива личност"
      },
      {
        id: "l4q-15",
        category: "Idioms",
        question: "When Martin spent four hours of his Saturday creating colorful revision summaries to help his struggling classmate pass the B1 exam, he really...",
        options: [
          "went the extra mile",
          "got cold feet",
          "fell out and made up",
          "wore his heart on his sleeve"
        ],
        correctIndex: 0,
        explanation: "'To go the extra mile' means to make a much greater effort than what is expected in order to help someone or achieve excellence. (МК: да вложиш дополнителен напор)",
        mkTranslation: "да вложиш дополнителен напор"
      },
      {
        id: "l4q-16",
        category: "Idioms",
        question: "Although her parents are world-famous concert pianists, Irina speaks modestly, helps clean the classroom, and treats every classmate with equal warmth. She is very...",
        options: [
          "down to earth",
          "a tough cookie",
          "getting cold feet",
          "as thick as thieves"
        ],
        correctIndex: 0,
        explanation: "'Down to earth' describes someone who is practical, realistic, unpretentious, sensible, and humble. (МК: приземен / скромен и реален)",
        mkTranslation: "приземен / скромен и реален"
      }
    ],
    googleFormConfig: {
      formId: "1FAIpQLSfo3ZDnTo6uw9vHhbxkSI5nYG9vXiw7k4UB0eTLGY2mukMm0g",
      unitTitle: "Unit 1: Lesson 4 (Collocations, Phrases & Idioms)",
      formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfo3ZDnTo6uw9vHhbxkSI5nYG9vXiw7k4UB0eTLGY2mukMm0g/viewform?usp=publish-editor",
      entries: {
        studentName: "entry.1770794699",
        unitTitle: "entry.1606182675",
        task1Score: "entry.1593841468",
        task2Score: "entry.1786660035",
        productionText: "entry.201058248"
      }
    }
  },
  unit5: {
    id: "unit5",
    title: "Lesson 5: Present Perfect Simple vs Continuous",
    subtitle: "Gateway to the World B1+ • Unit 2 (pp. 38–39, 42) • Result vs. Duration & Time Expressions",
    level: "B1+ Higher Intermediate",
    flashcards: [
      {
        word: "Result vs. Duration: The Core Difference",
        type: "TENSE CONTRAST",
        formula: "Simple = Result (Finished)  |  Continuous = Duration (Process/Evidence)",
        usageFocus: "Compare: 'I have painted my room' vs 'I have been painting my room'",
        contrastPair: {
          sentenceA: "I have painted my room. (Result: The job is 100% finished, look at the fresh color!)",
          labelA: "Present Perfect Simple -> Result",
          sentenceB: "I have been painting my room all morning. (Process: My clothes are dirty, I'm still painting!)",
          labelB: "Present Perfect Continuous -> Duration / Process"
        },
        mk: "Разлика меѓу завршен резултат и активност во тек",
        def: "Present Perfect Simple emphasizes that an activity is finished and focuses on the end result or quantity. Present Perfect Continuous emphasizes how long an action has been happening, or that an action was ongoing recently with visible signs.",
        example: "I have read three books this month (result). I have been reading all morning (duration).",
        category: "Present Perfect Simple"
      },
      {
        word: "Present Perfect Simple: How to Form",
        type: "GRAMMAR FORMULA",
        formula: "have / has + past participle (V3 / -ed)",
        usageFocus: "Positive: have/has + V3  |  Negative: haven't/hasn't + V3  |  Question: Have/Has + subject + V3?",
        mk: "Формирање на Present Perfect Simple",
        def: "Formed with auxiliary verb 'have' (I/you/we/they) or 'has' (he/she/it) + past participle (regular verbs end in -ed; irregular verbs take the 3rd column, e.g., seen, done, written).",
        example: "She has already submitted her project. / Have you ever flown in a helicopter?",
        category: "Present Perfect Simple"
      },
      {
        word: "Present Perfect Simple: When to Use",
        type: "USAGE RULES",
        formula: "Focus on RESULT, QUANTITY, NUMBER OF TIMES + STATIVE VERBS",
        usageFocus: "Answers 'How many?', 'How much?', 'How many times?' + verbs that cannot be continuous",
        mk: "Употреба: Резултат, количина, број на пати, статични глаголи",
        def: "Use Simple when: 1) The focus is on a completed achievement or result; 2) Stating how many things or times something happened; 3) With stative verbs (know, like, have, believe, understand) which never take -ing.",
        example: "We have visited Lake Ohrid five times. / I have known Filip since primary school.",
        category: "Present Perfect Simple"
      },
      {
        word: "Present Perfect Continuous: How to Form",
        type: "GRAMMAR FORMULA",
        formula: "have / has + been + verb-ing",
        usageFocus: "Positive: have/has been doing  |  Negative: haven't/hasn't been doing  |  Question: Have/Has + been doing?",
        mk: "Формирање на Present Perfect Continuous",
        def: "Formed with 'have' or 'has' + 'been' (always 'been') + the verb with an '-ing' ending (working, waiting, studying, painting, running).",
        example: "He has been fixing his bicycle for two hours. / I haven't been sleeping well lately.",
        category: "Present Perfect Continuous"
      },
      {
        word: "Present Perfect Continuous: When to Use",
        type: "USAGE RULES",
        formula: "Focus on DURATION ('How long?') & VISIBLE EVIDENCE in the Present",
        usageFocus: "Unfinished ongoing actions + Recent actions that explain a present physical state",
        mk: "Употреба: Времетраење на дејство, процес, видлив доказ во сегашноста",
        def: "Use Continuous when: 1) Emphasizing the duration of an activity from the past continuing now; 2) The activity has just stopped but there is clear visible evidence (dirty hands, sweat, red eyes, wet pavement).",
        example: "Why are your hands dirty? – I've been fixing my bike! / It has been raining all afternoon.",
        category: "Present Perfect Continuous"
      },
      {
        word: "Time Indicators: FOR vs. SINCE (p. 42)",
        type: "TIME EXPRESSIONS",
        formula: "FOR + Period / Duration  |  SINCE + Specific Starting Point",
        usageFocus: "FOR + two hours, three days, ages, a long time  |  SINCE + 9:00 AM, yesterday, 2021, lunch",
        mk: "Индикатори за време: FOR (период) наспроти SINCE (почетна точка)",
        def: "'FOR' is used with a duration/period of time measuring how long an action has lasted. 'SINCE' is used with a specific point in time when the action started.",
        example: "We have lived in Bitola FOR ten years. / We have lived in Bitola SINCE 2014.",
        category: "Time Indicators"
      },
      {
        word: "Time Indicators: JUST, ALREADY, YET (p. 42)",
        type: "TIME EXPRESSIONS",
        formula: "JUST = short time ago  |  ALREADY = sooner than expected  |  YET = negatives & questions (at end)",
        usageFocus: "JUST & ALREADY go between have/has and V3; YET goes at the very end of the sentence",
        mk: "Индикатори за време: JUST (штотуку), ALREADY (веќе), YET (сè уште / веќе)",
        def: "'Just' means a few moments ago. 'Already' emphasizes that something is completed earlier than anticipated. 'Yet' is used in negative sentences ('haven't done yet') and questions ('have you done yet?').",
        example: "I have just arrived! / She has already eaten breakfast. / Have you finished your homework yet?",
        category: "Time Indicators"
      },
      {
        word: "Time Indicators: EVER, NEVER, RECENTLY (p. 42)",
        type: "TIME EXPRESSIONS",
        formula: "EVER = at any time (questions)  |  NEVER = at no time  |  RECENTLY / LATELY = in the recent past",
        usageFocus: "EVER in questions for life experience  |  NEVER in positive sentences with negative meaning",
        mk: "Индикатори за време: EVER (некогаш во животот), NEVER (никогаш), RECENTLY (неодамна)",
        def: "'Ever' is used in questions asking about life experiences ('Have you ever...?'). 'Never' is used to state you haven't experienced something. 'Recently' and 'lately' refer to events occurring in the recent period.",
        example: "Have you ever met a celebrity? / I have never tried snowboarding. / They have been practicing recently.",
        category: "Time Indicators"
      },
      {
        word: "Quick Video: Simple vs. Continuous (1:11)",
        type: "QUICK VIDEO LESSON",
        isVideoCard: true,
        mk: "Брзо видео предавање: Прост наспроти траен перфект (1 мин 11 сек)",
        def: "Watch this engaging, 1-minute video contrasting completed results ('I have washed the car') with ongoing processes ('I have been washing the car').",
        videoUrl: "https://www.youtube-nocookie.com/embed/6aiXzsyEvAA",
        videoExternalUrl: "https://www.youtube.com/watch?v=6aiXzsyEvAA",
        primaryVideoLabel: "Quick Lesson (1:11)",
        alternativeVideoUrl: "https://www.youtube-nocookie.com/embed/FMqeuJkRIcc",
        alternativeVideoExternalUrl: "https://www.youtube.com/watch?v=FMqeuJkRIcc",
        alternativeVideoLabel: "40-Sec Quick Rule",
        videoTitle: "Present Perfect Simple vs Continuous (Under 2 min)",
        videoTakeaways: [
          "Present Perfect Simple = Result & Finished Action ('I have washed the car – look how clean it is!')",
          "Present Perfect Continuous = Activity, Process & Duration ('I have been washing the car – I am soaked!')",
          "Quantity vs Duration: Use Simple for 'How many?' / Use Continuous for 'How long?'",
          "Stative verbs (know, like, believe) always use Simple ('I have known her for years')"
        ],
        category: "Video Lesson"
      }
    ],
    sorting: {
      title: "Grammar Sorting",
      instructions: "Sort sentences and indicators into simple and continuous categories.",
      categories: [
        { id: "simple", label: "Present Perfect Simple" },
        { id: "continuous", label: "Present Perfect Continuous" }
      ],
      words: []
    },
    reading: {
      heading: "Grammar in Context",
      subheading: "Result versus Duration",
      options: [],
      paragraphs: []
    },
    lesson5TimeIndicators: {
      title: "Time Expressions & Indicators Mastery",
      subtitle: "Gateway B1+ p. 42 • For vs. Since & Time Markers",
      instructions: "Classify periods vs. starting points and select the correct time markers.",
      forSinceItems: [
        { id: "fs-1", phrase: "three hours", category: "for", explanation: "Three hours is a duration/period of time.", mkTranslation: "три часа" },
        { id: "fs-2", phrase: "2020", category: "since", explanation: "2020 is a specific starting point in time.", mkTranslation: "2020 година" },
        { id: "fs-3", phrase: "two weeks", category: "for", explanation: "Two weeks is a period/duration.", mkTranslation: "две недели" },
        { id: "fs-4", phrase: "this morning", category: "since", explanation: "This morning is a specific point in time.", mkTranslation: "утрово" },
        { id: "fs-5", phrase: "a long time", category: "for", explanation: "A long time is a period/duration.", mkTranslation: "долго време" },
        { id: "fs-6", phrase: "8:30 AM", category: "since", explanation: "8:30 AM is an exact clock time.", mkTranslation: "8:30 наутро" },
        { id: "fs-7", phrase: "five years", category: "for", explanation: "Five years is a duration of time.", mkTranslation: "пет години" },
        { id: "fs-8", phrase: "last Friday", category: "since", explanation: "Last Friday marks the starting day.", mkTranslation: "минатиот петок" },
        { id: "fs-9", phrase: "ten minutes", category: "for", explanation: "Ten minutes is a period of time.", mkTranslation: "десет минути" },
        { id: "fs-10", phrase: "childhood", category: "since", explanation: "Childhood represents a specific period starting point.", mkTranslation: "детството" },
        { id: "fs-11", phrase: "an hour and a half", category: "for", explanation: "An hour and a half is a duration.", mkTranslation: "час и половина" },
        { id: "fs-12", phrase: "March", category: "since", explanation: "March is a specific calendar month starting point.", mkTranslation: "март" }
      ],
      gapItems: [
        {
          id: "tmg-1",
          sentenceBefore: "I can't believe it! I have",
          targetMarker: "just",
          sentenceAfter: "won the first prize in the national essay competition a moment ago!",
          options: ["just", "yet", "since", "for"],
          explanation: "'Just' indicates an action completed a very short time ago (штотуку).",
          mkTranslation: "штотуку победив"
        },
        {
          id: "tmg-2",
          sentenceBefore: "Don't remind me to tidy my room; I have",
          targetMarker: "already",
          sentenceAfter: "cleaned everything and made the bed ahead of schedule.",
          options: ["already", "yet", "ever", "since"],
          explanation: "'Already' emphasizes that an action is completed earlier than anticipated (веќе).",
          mkTranslation: "веќе исчистив"
        },
        {
          id: "tmg-3",
          sentenceBefore: "Has the teacher arrived in the classroom",
          targetMarker: "yet",
          sentenceAfter: "? No, she is still in the teachers' room.",
          options: ["yet", "just", "already", "never"],
          explanation: "'Yet' goes at the end of questions and negative sentences (сè уште / веќе).",
          mkTranslation: "дали веќе пристигна наставничката?"
        },
        {
          id: "tmg-4",
          sentenceBefore: "Have you",
          targetMarker: "ever",
          sentenceAfter: "travelled outside of North Macedonia by airplane?",
          options: ["ever", "never", "yet", "for"],
          explanation: "'Ever' is used in questions asking about lifetime experiences (некогаш досега).",
          mkTranslation: "дали некогаш си патувал?"
        },
        {
          id: "tmg-5",
          sentenceBefore: "My younger brother has",
          targetMarker: "never",
          sentenceAfter: "eaten seafood because he is strongly allergic to fish.",
          options: ["never", "ever", "already", "yet"],
          explanation: "'Never' gives a positive sentence a negative meaning regarding life experience (никогаш).",
          mkTranslation: "никогаш нема јадено"
        },
        {
          id: "tmg-6",
          sentenceBefore: "Stefan has been learning English",
          targetMarker: "for",
          sentenceAfter: "seven years and speaks fluently with great confidence.",
          options: ["for", "since", "already", "just"],
          explanation: "'For' precedes a period/duration of time ('seven years').",
          mkTranslation: "веќе седум години (период)"
        },
        {
          id: "tmg-7",
          sentenceBefore: "Elena hasn't checked her smartphone",
          targetMarker: "since",
          sentenceAfter: "she started doing her physics test at 10:00 AM.",
          options: ["since", "for", "yet", "never"],
          explanation: "'Since' introduces the specific starting moment of an action.",
          mkTranslation: "уште од 10 часот (почетна точка)"
        },
        {
          id: "tmg-8",
          sentenceBefore: "Have you seen Damjan",
          targetMarker: "recently",
          sentenceAfter: "? He has been training very hard for the city marathon.",
          options: ["recently", "already", "yet", "since"],
          explanation: "'Recently' / 'lately' refers to events or activities taking place in the near past.",
          mkTranslation: "во последно време / неодамна"
        }
      ]
    },
    lesson5TenseChoices: [
      {
        id: "tc-1",
        sentencePrefix: "I",
        verbBase: "read",
        sentenceSuffix: "three entire novels this month for my literature seminar.",
        options: ["have read", "have been reading"],
        correctIndex: 0,
        reasonBadge: "Result / Quantity",
        explanation: "Present Perfect Simple is required because the speaker states a completed quantity/number of items ('three entire novels').",
        mkTranslation: "Прочитав три цели романи овој месец (завршен резултат/количина)."
      },
      {
        id: "tc-2",
        sentencePrefix: "I",
        verbBase: "read",
        sentenceSuffix: "this fantasy book all morning and I'm still only on chapter four.",
        options: ["have read", "have been reading"],
        correctIndex: 1,
        reasonBadge: "Duration / Process",
        explanation: "Present Perfect Continuous is required because 'all morning' emphasizes the ongoing duration of an unfinished action.",
        mkTranslation: "Ја читам оваа книга целото утро (активност во тек)."
      },
      {
        id: "tc-3",
        sentencePrefix: "Why are your hands covered in black grease? — I",
        verbBase: "fix",
        sentenceSuffix: "my motorcycle out in the garage.",
        options: ["have fixed", "have been fixing"],
        correctIndex: 1,
        reasonBadge: "Visible Evidence",
        explanation: "Continuous is used to explain present visible evidence (grease on hands) caused by recent continuous physical activity.",
        mkTranslation: "Зошто ти се рацете валкани? — Го поправав моторот."
      },
      {
        id: "tc-4",
        sentencePrefix: "Look! My motorcycle works perfectly now because I",
        verbBase: "fix",
        sentenceSuffix: "the engine problem.",
        options: ["have fixed", "have been fixing"],
        correctIndex: 0,
        reasonBadge: "Completed Result",
        explanation: "Simple is used because the problem is resolved and the motorcycle works now (completed result).",
        mkTranslation: "Го поправив проблемот со моторот (завршено со резултат)."
      },
      {
        id: "tc-5",
        sentencePrefix: "Marko and I",
        verbBase: "know",
        sentenceSuffix: "each other since we started kindergarten together.",
        options: ["have known", "have been knowing"],
        correctIndex: 0,
        reasonBadge: "Stative Verb",
        explanation: "'Know' is a stative verb expressing a state of mind, so it cannot be used in continuous tenses.",
        mkTranslation: "Се знаеме со Марко уште од градинка (статичен глагол)."
      },
      {
        id: "tc-6",
        sentencePrefix: "Mila is exhausted because she",
        verbBase: "train",
        sentenceSuffix: "at the gym for two solid hours without taking a break.",
        options: ["has trained", "has been training"],
        correctIndex: 1,
        reasonBadge: "Duration & Fatigue",
        explanation: "Continuous emphasizes the duration ('for two hours') and explains her current visible fatigue.",
        mkTranslation: "Мила е преморена затоа што тренираше 2 часа."
      },
      {
        id: "tc-7",
        sentencePrefix: "How many text messages",
        verbBase: "send",
        sentenceSuffix: "to your project team today?",
        options: ["have you sent", "have you been sending"],
        correctIndex: 0,
        reasonBadge: "How many? (Quantity)",
        explanation: "When asking 'How many?' items have been completed, we always use the Present Perfect Simple.",
        mkTranslation: "Колку пораки испрати денес? (прашање за количина)."
      },
      {
        id: "tc-8",
        sentencePrefix: "How long",
        verbBase: "wait",
        sentenceSuffix: "here at the bus stop in the cold weather?",
        options: ["have you waited", "have you been waiting"],
        correctIndex: 1,
        reasonBadge: "How long? (Duration)",
        explanation: "When asking 'How long?' an activity has lasted up to the present moment, we prefer Present Perfect Continuous.",
        mkTranslation: "Колку долго чекаш тука на автобуската? (прашање за времетраење)."
      },
      {
        id: "tc-9",
        sentencePrefix: "They",
        verbBase: "paint",
        sentenceSuffix: "the kitchen walls all day; the paint smell is still very strong.",
        options: ["have painted", "have been painting"],
        correctIndex: 1,
        reasonBadge: "Duration & Evidence",
        explanation: "The focus is on the activity lasting 'all day' with present sensory evidence (paint smell).",
        mkTranslation: "Цел ден ги фарбаат ѕидовите во кујната."
      },
      {
        id: "tc-10",
        sentencePrefix: "They",
        verbBase: "paint",
        sentenceSuffix: "all four bedrooms and the entire apartment looks brand new.",
        options: ["have painted", "have been painting"],
        correctIndex: 0,
        reasonBadge: "Completed Result",
        explanation: "All four bedrooms are completely finished, resulting in a brand new appearance (achievement/result).",
        mkTranslation: "Ги исфарбаа сите четири спални соби (завршена задача)."
      }
    ],
    lesson5QuickFire: [
      {
        id: "qf-1",
        situation: "Dirty Hands / Evidence",
        question: "Why are your hands so dirty and covered in dirt?",
        options: [
          "I've been gardening in the backyard!",
          "I have gardened five flowers!"
        ],
        correctIndex: 0,
        tenseUsed: "Present Perfect Continuous",
        evidenceOrResultNote: "Present physical evidence (dirt on hands) requires 'have been + -ing'.",
        explanation: "Continuous is the natural reflex when explaining present visible signs of physical activity.",
        mkTranslation: "Зошто ти се валкани рацете? — Садев во дворот!"
      },
      {
        id: "qf-2",
        situation: "Completed Task / Result",
        question: "Have you finished your English project for tomorrow?",
        options: [
          "Yes, I have just finished it!",
          "Yes, I have been finishing it all morning!"
        ],
        correctIndex: 0,
        tenseUsed: "Present Perfect Simple",
        evidenceOrResultNote: "Completed action with 'just' emphasizes the finished result.",
        explanation: "When answering whether a task is complete, we use Simple with 'just' ('I have just finished it').",
        mkTranslation: "Дали го заврши проектот? — Да, штотуку го завршив!"
      },
      {
        id: "qf-3",
        situation: "Out of Breath / Visible Physical Proof",
        question: "Why are you panting and completely out of breath?",
        options: [
          "I have been running to catch the bus!",
          "I have run two buses!"
        ],
        correctIndex: 0,
        tenseUsed: "Present Perfect Continuous",
        evidenceOrResultNote: "Physical symptom (panting) caused by recent continuous physical exertion.",
        explanation: "'I have been running' explains your current physical condition.",
        mkTranslation: "Зошто се задишуваш? — Трчав за да го фатам автобусот!"
      },
      {
        id: "qf-4",
        situation: "Count / How Many Done",
        question: "How many pages of the chemistry revision guide have you completed?",
        options: [
          "I've read twenty-five pages so far.",
          "I have been reading twenty-five pages."
        ],
        correctIndex: 0,
        tenseUsed: "Present Perfect Simple",
        evidenceOrResultNote: "Stating a specific number of completed units requires Simple.",
        explanation: "When stating 'twenty-five pages' (completed amount), we use Present Perfect Simple.",
        mkTranslation: "Колку страници прочита? — Прочитав 25 страници досега."
      },
      {
        id: "qf-5",
        situation: "Wet Hair / Proof of Activity",
        question: "Your hair is dripping wet! Where have you been?",
        options: [
          "I've been swimming at the town pool!",
          "I have swum two pools!"
        ],
        correctIndex: 0,
        tenseUsed: "Present Perfect Continuous",
        evidenceOrResultNote: "Visible evidence (dripping wet hair) calls for continuous form.",
        explanation: "The wet hair is direct proof of the recent activity of swimming.",
        mkTranslation: "Косата ти е мокра! — Пливав во градскиот базен!"
      },
      {
        id: "qf-6",
        situation: "Duration with Stative Verb",
        question: "How long have you and Sara been close friends?",
        options: [
          "We have known each other for six years.",
          "We have been knowing each other for six years."
        ],
        correctIndex: 0,
        tenseUsed: "Present Perfect Simple",
        evidenceOrResultNote: "'Know' is a stative verb and cannot be used in continuous.",
        explanation: "Even when answering 'How long?', stative verbs like 'know' must stay in the Simple form.",
        mkTranslation: "Колку долго се познавате? — Се знаеме шест години."
      }
    ],
    googleFormConfig: {
      formId: "1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w",
      unitTitle: "Unit 2: Lesson 5 (Present Perfect Simple vs Continuous)",
      formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w/viewform?usp=publish-editor",
      entries: {
        studentName: "entry.1414892335",
        unitTitle: "entry.1414892335",
        task1Score: "entry.366340186",
        task2Score: "entry.1483914245",
        productionText: "entry.1414892335",
        timeIndicators: "entry.366340186",
        tenseChoice: "entry.1483914245",
        quickFire: "entry.1473394623",
        productionPractice: "entry.1414892335"
      }
    }
  },
  unit6: {
    id: "unit6",
    title: "Lesson 6: Travelling Through City Skies",
    subtitle: "Gateway to the World B1+ • Unit 3 (p. 39) • Urban Cable Cars, Chester Dialogue & Imaginative Speaking",
    level: "B1+ Higher Intermediate",
    flashcards: [
      {
        word: "Urban Cable Cars (City Skies)",
        type: "VOCABULARY & COLLOCATIONS",
        formula: "take a decision • install cable cars • reduce crime & pollution",
        usageFocus: "Urban transit systems in Medellin, La Paz, Santorini and Nizhny Novgorod",
        mk: "Урбани жичници низ градските неба",
        def: "Aerial ropeways used as public transit in mountainous or hilly cities. They produce zero local emissions, bypass traffic congestion, and glide over dangerous terrain safely.",
        example: "Cities around the world have taken the decision to install urban cable cars to reduce traffic and pollution.",
        category: "City Skies Vocabulary"
      },
      {
        word: "Present Perfect Simple: Results & Facts",
        type: "CORE GRAMMAR",
        formula: "have / has + past participle (V3 / -ed)",
        usageFocus: "Result, quantity, permanent states ('all my life'), and 'yet' with negatives",
        contrastPair: {
          sentenceA: "I have lived in Chester all my life. (Permanent lifetime state)",
          labelA: "Present Perfect Simple -> Permanent State",
          sentenceB: "I have made two really good friends. (Completed count / result)",
          labelB: "Present Perfect Simple -> Finished Quantity"
        },
        mk: "Present Perfect Simple: Резултати, факти, завршени броеви и трајни состојби",
        def: "Use Present Perfect Simple when focusing on a completed achievement, number of friends made, or permanent lifetime facts.",
        example: "I haven't finished my course yet. / I have lived here all my life.",
        category: "Present Perfect Simple"
      },
      {
        word: "Present Perfect Continuous: Duration & Causes",
        type: "CORE GRAMMAR",
        formula: "have / has + been + verb-ing",
        usageFocus: "Ongoing temporary activities, duration ('for six months'), and physical cause/effect",
        contrastPair: {
          sentenceA: "I have been living in Chester for six months. (Temporary ongoing period)",
          labelA: "Present Perfect Continuous -> Duration",
          sentenceB: "I've been cutting chilli peppers! (Explains why eyes are red)",
          labelB: "Present Perfect Continuous -> Physical Evidence"
        },
        mk: "Present Perfect Continuous: Траење, привремени процеси и причини за видлив доказ",
        def: "Use Present Perfect Continuous for actions in progress over a period of time, or recent activities that explain a present physical condition.",
        example: "How long have you been studying journalism? / I've been working at the radio station.",
        category: "Present Perfect Continuous"
      },
      {
        word: "Live, Work & Study: Duration Rules",
        type: "GRAMMAR IN DIALOGUE",
        formula: "Present Perfect Continuous (temporary duration) vs Simple (permanent state)",
        usageFocus: "How long have you been living here? vs I have lived here all my life.",
        contrastPair: {
          sentenceA: "I have lived here all my life. (Permanent lifetime state -> Simple)",
          labelA: "Present Perfect Simple -> Lifetime / Permanent",
          sentenceB: "I have been studying here for six months. (Temporary period -> Continuous)",
          labelB: "Present Perfect Continuous -> Ongoing Process"
        },
        mk: "Глаголите live, work, study: Траење наспроти постојана состојба",
        def: "With verbs like 'live', 'work', and 'study', both tenses are often possible. Present Perfect Continuous emphasizes an ongoing temporary period or recent duration ('for six months'). Present Perfect Simple is preferred when emphasizing permanence ('all my life').",
        example: "Elena has been living in Chester for six months, while Kate has lived there all her life.",
        category: "Present Perfect Continuous"
      },
      {
        word: "'Yet' with Negatives & Questions",
        type: "GRAMMAR RULE",
        formula: "haven't / hasn't + V3 ... YET  |  Have / Has ... V3 ... YET?",
        usageFocus: "End of clause: referring to something expected that has not happened yet",
        mk: "Употреба на 'yet' во одречни реченици и прашања",
        def: "'Yet' is placed at the end of negative sentences and questions with Present Perfect Simple to show an action is expected to happen soon.",
        example: "I haven't finished my university course yet. / Has the radio broadcast started yet?",
        category: "Present Perfect Simple"
      },
      {
        word: "Achievements & Numbers (Friends Made)",
        type: "GRAMMAR RULE",
        formula: "have / has + V3 (quantity / result)",
        usageFocus: "Answers 'How many?': completed achievements rather than ongoing process",
        mk: "Завршени резултати и број на постигнувања",
        def: "When stating how many people you have met or friends you have made, use the Present Perfect Simple because you are reporting a completed count.",
        example: "I have made two really good friends on the course.",
        category: "Present Perfect Simple"
      },
      {
        word: "Explaining Present Evidence: 'Why are you...?'",
        type: "USE IT... DON'T LOSE IT!",
        formula: "Why are you [state]? — I've been [action-ing] + I've just [action V3]!",
        usageFocus: "Combining Continuous (recent activity) with Simple (immediate trigger event)",
        contrastPair: {
          sentenceA: "Why are your eyes red? — I've been cutting chilli peppers and I've just touched my eyes!",
          labelA: "Continuous (cutting peppers) + Simple (touched eyes)",
          sentenceB: "Why are your hands dirty? — I've been fixing my bicycle chain!",
          labelB: "Continuous explains current physical evidence"
        },
        mk: "Објаснување на видлив доказ во сегашноста",
        def: "When someone asks why you have red eyes, dirty hands, or a wet shirt, use Present Perfect Continuous to describe the recent activity that caused it, and Present Perfect Simple with 'just' for a finished trigger event.",
        example: "Why are your hands so dirty? — I've been repairing my bike and I've got grease on my fingers!",
        category: "Present Perfect Continuous"
      },
      {
        word: "Transparent Floors & Heights",
        type: "TOPIC VOCABULARY",
        formula: "transparent floors • afraid of heights • aerial view",
        usageFocus: "Descriptions of cable car architecture and sensory experiences",
        mk: "Транспарентни подови и страв од височина",
        def: "Glass bottom cabins allowing passengers to see directly below. A thrilling tourist feature for travelers who are not afraid of heights.",
        example: "Some cable cars have transparent floors, so don't look down if you are afraid of heights!",
        category: "City Skies Vocabulary"
      }
    ],
    sorting: {
      title: "Grammar Sorting",
      instructions: "Sort sentences and indicators into simple and continuous categories.",
      categories: [
        { id: "simple", label: "Present Perfect Simple" },
        { id: "continuous", label: "Present Perfect Continuous" }
      ],
      words: []
    },
    reading: {
      heading: "Grammar in Context",
      subheading: "Result versus Duration",
      options: [],
      paragraphs: []
    },
    lesson6CitySkies: {
      title: "Travelling Through City Skies!",
      subtitle: "Gateway to the World B1+ • Unit 3 (p. 39) • Exercise 4",
      instructions: "Complete the text with these words. There are more words than spaces so you don't need to use them all.",
      wordBank: [
        "become",
        "becoming",
        "been",
        "being",
        "has",
        "have",
        "having",
        "started",
        "starting",
        "taken",
        "taking",
        "travelled",
        "travelling",
        "used",
        "using"
      ],
      gaps: [
        {
          id: "cs-a",
          letter: "a",
          targetWord: "taken",
          explanation: "Collocation 'take a decision' (донесе одлука). Present Perfect: 'have taken the decision'.",
          mkTranslation: "ја донесоа одлуката (take a decision)"
        },
        {
          id: "cs-b",
          letter: "b",
          targetWord: "been",
          explanation: "Present Perfect Continuous auxiliary: has + been + using (користи жичници уште од 2004).",
          mkTranslation: "користи во континуитет (has been using)"
        },
        {
          id: "cs-c",
          letter: "c",
          targetWord: "have",
          explanation: "Plural subject 'other cities' takes plural auxiliary 'have' + past participle 'begun'.",
          mkTranslation: "започнаа (градовите имаат започнато)"
        },
        {
          id: "cs-d",
          letter: "d",
          targetWord: "become",
          explanation: "Past participle of become is 'become' (have become popular = станаа популарни).",
          mkTranslation: "станаа популарни (have become)"
        },
        {
          id: "cs-e",
          letter: "e",
          targetWord: "using",
          explanation: "Present Perfect Continuous: have been + using (ги користат веќе некое време).",
          mkTranslation: "ги користат (have been using)"
        },
        {
          id: "cs-f",
          letter: "f",
          targetWord: "has",
          explanation: "Singular subject 'this new type of transport' takes singular auxiliary 'has' + reduced.",
          mkTranslation: "го намали криминалот (has reduced)"
        },
        {
          id: "cs-g",
          letter: "g",
          targetWord: "travelling",
          explanation: "Present Perfect Continuous: have been + travelling (кои патуваат во овие жичници).",
          mkTranslation: "патуваат (have been travelling)"
        },
        {
          id: "cs-h",
          letter: "h",
          targetWord: "started",
          explanation: "Past participle 'started' followed by infinitive: Tourists have started to use them, too.",
          mkTranslation: "започнаа да ги користат (have started to use)"
        }
      ],
      segments: [
        { type: "text", content: "To reduce pollution and traffic, different cities around the world have " },
        { type: "gap", gapId: "cs-a", letter: "a" },
        { type: "text", content: " the decision to install urban cable cars. The Colombian city of Medellin has " },
        { type: "gap", gapId: "cs-b", letter: "b" },
        { type: "text", content: " using cable cars as part of their transport system since 2004. Since then, other cities " },
        { type: "gap", gapId: "cs-c", letter: "c" },
        { type: "text", content: " begun to do the same. They have " },
        { type: "gap", gapId: "cs-d", letter: "d" },
        { type: "text", content: " popular because they are relatively cheap to build, they are quiet, and they don't cause pollution. Places like Santorini (Greece), Nizhny Novgorod (Russia) and La Paz (Bolivia) have been " },
        { type: "gap", gapId: "cs-e", letter: "e" },
        { type: "text", content: " them for some time now precisely because they make it easier to travel in areas with hills and rivers. What's more, in the case of Medellin, this new type of transport " },
        { type: "gap", gapId: "cs-f", letter: "f" },
        { type: "text", content: " reduced crime because the cable car takes you over dangerous parts of the city, not through them. And in many cities it isn't only residents who have been " },
        { type: "gap", gapId: "cs-g", letter: "g" },
        { type: "text", content: " in these cable cars. Tourists have " },
        { type: "gap", gapId: "cs-h", letter: "h" },
        { type: "text", content: " to use them, too, because you get great views of the city. But some cable cars have transparent floors, so don't look down if you're afraid of heights!" }
      ]
    },
    lesson6Dialogue: {
      title: "Kate & Elena: Living in Chester",
      subtitle: "Gateway to the World B1+ • Unit 3 (p. 39) • Exercise 5",
      instructions: "Complete the dialogue with the present perfect simple or continuous forms of the verbs given.",
      location: "Chester, England • University Café",
      turns: [
        {
          id: "turn-1",
          speaker: "Kate",
          avatarColor: "bg-blue-600",
          textBefore: "So, Elena, you're Mexican, but at the moment you're living here in Chester. How long",
          gapId: "dial-a",
          letter: "a",
          verb: "live",
          targetAnswers: [
            "have you been living",
            "have you lived",
            "'ve you been living",
            "have you been living here",
            "have you lived here"
          ],
          defaultAnswer: "have you been living",
          explanation: "Question asking about duration ('How long'). With 'live', both 'have you been living' (continuous) and 'have you lived' (simple) are grammatically correct.",
          mkTranslation: "Колку долго живееш тука? (How long have you been living / lived?)",
          textAfter: "here?"
        },
        {
          id: "turn-2",
          speaker: "Elena",
          avatarColor: "bg-emerald-600",
          textBefore: "For six months. I",
          gapId: "dial-b",
          letter: "b",
          verb: "study",
          targetAnswers: [
            "have been studying",
            "'ve been studying",
            "have studied"
          ],
          defaultAnswer: "have been studying",
          explanation: "'For six months' emphasizes ongoing duration of studying at university: 'I have been studying'.",
          mkTranslation: "Студирам на универзитетот веќе шест месеци (have been studying).",
          textMid: "at the university, but I",
          secondGapId: "dial-c",
          secondLetter: "c",
          secondVerb: "not finish",
          secondTargetAnswers: [
            "haven't finished",
            "have not finished",
            "'ve not finished"
          ],
          secondDefaultAnswer: "haven't finished",
          secondExplanation: "'Yet' requires Present Perfect Simple in the negative: 'haven't finished my course yet'.",
          secondMkTranslation: "но сè уште не сум го завршила курсот (haven't finished).",
          textAfter: "my course yet."
        },
        {
          id: "turn-3",
          speaker: "Kate",
          avatarColor: "bg-blue-600",
          textBefore: "What",
          gapId: "dial-d",
          letter: "d",
          verb: "study",
          targetAnswers: [
            "have you been studying",
            "have you studied"
          ],
          defaultAnswer: "have you been studying",
          explanation: "Asking about the ongoing academic subject: 'What have you been studying?' (or 'have you studied?').",
          mkTranslation: "Што студираш? (What have you been studying?)",
          textAfter: "?"
        },
        {
          id: "turn-4",
          speaker: "Elena",
          avatarColor: "bg-emerald-600",
          textBefore: "Journalism. I",
          gapId: "dial-e",
          letter: "e",
          verb: "work",
          targetAnswers: [
            "have been working",
            "'ve been working",
            "have worked",
            "'ve worked"
          ],
          defaultAnswer: "have been working",
          explanation: "Temporary work placement ('finishes next month') calls for Present Perfect Continuous: 'I have been working'.",
          mkTranslation: "Работам и во една радиостаница тука (have been working).",
          textAfter: "at a radio station here, too. That finishes next month."
        },
        {
          id: "turn-5",
          speaker: "Kate",
          avatarColor: "bg-blue-600",
          textBefore: "Where exactly",
          gapId: "dial-f",
          letter: "f",
          verb: "live",
          targetAnswers: [
            "have you been living",
            "have you lived"
          ],
          defaultAnswer: "have you been living",
          explanation: "Asking about Elena's current temporary residence: 'Where exactly have you been living?'",
          mkTranslation: "Каде точно живееш? (Where exactly have you been living / lived?)",
          textAfter: "?"
        },
        {
          id: "turn-6",
          speaker: "Elena",
          avatarColor: "bg-emerald-600",
          textBefore: "Well, I",
          gapId: "dial-g",
          letter: "g",
          verb: "make",
          targetAnswers: [
            "have made",
            "'ve made"
          ],
          defaultAnswer: "have made",
          explanation: "Reporting a completed achievement/number ('two really good friends') requires Present Perfect Simple: 'I have made'.",
          mkTranslation: "Стекнав двајца навистина добри пријатели (have made).",
          textMid: "two really good friends on the course. We",
          secondGapId: "dial-h",
          secondLetter: "h",
          secondVerb: "live",
          secondTargetAnswers: [
            "have been living",
            "'ve been living",
            "have lived",
            "'ve lived"
          ],
          secondDefaultAnswer: "have been living",
          secondExplanation: "Ongoing shared accommodation: 'We have been living in a small house near the centre.'",
          secondMkTranslation: "Живееме во мала куќа блиску до центарот (have been living / have lived).",
          textAfter: "in a small house near the centre. Chester's lovely."
        },
        {
          id: "turn-7",
          speaker: "Kate",
          avatarColor: "bg-blue-600",
          textBefore: "Yes. I'm lucky. I",
          gapId: "dial-i",
          letter: "i",
          verb: "live",
          targetAnswers: [
            "have lived",
            "'ve lived",
            "have been living",
            "'ve been living"
          ],
          defaultAnswer: "have lived",
          explanation: "With 'all my life', Present Perfect Simple 'have lived' is the standard permanent expression (Continuous is also accepted).",
          mkTranslation: "Живеам тука цел мој живот (have lived here all my life).",
          textAfter: "here all my life."
        }
      ]
    },
    lesson6Speaking: {
      title: "Use it ... don't lose it! • Imaginative Speaking",
      subtitle: "Gateway to the World B1+ • Unit 3 (p. 39) • Exercise 6",
      instructions: "Take it in turns to ask and answer the questions. Use the present perfect continuous or simple in your answers. When you finish, decide which answers are the most imaginative.",
      reachHigherNote: "Gateway B1+ Reach Higher: page 137",
      prompts: [
        {
          id: "sp-1",
          number: 1,
          question: "Why are your eyes red?",
          situation: "Visible physical evidence: irritated or watery eyes",
          exampleAnswer: "I've been cutting chilli peppers and I've just touched my eyes!",
          modelAnswers: [
            "I've been cutting chilli peppers and I've just touched my eyes!",
            "I've been chopping a huge bowl of onions for dinner and I've started crying!",
            "I've been swimming in the town pool and the chlorine has irritated my eyes!"
          ],
          hints: [
            "cutting chilli peppers / chopping onions",
            "swimming in the chlorinated pool",
            "staring at my computer screen playing games all night"
          ],
          mkTranslation: "Зошто ти се црвени очите? (Пример од учебникот: Сецкав лути пиперчиња и штотуку си ги допрев очите!)"
        },
        {
          id: "sp-2",
          number: 2,
          question: "Why are you smiling?",
          situation: "Happy facial expression / joyful demeanor",
          exampleAnswer: "I've just received a message that I won first prize in the photography contest!",
          modelAnswers: [
            "I've just received a message that I won first prize in the photography contest!",
            "I've been watching funny cat videos on the internet all afternoon!",
            "My best friend has just asked me to go to a rock concert this Saturday!"
          ],
          hints: [
            "just passed my exam with top grades",
            "watching hilarious comedy videos",
            "won tickets to a football match"
          ],
          mkTranslation: "Зошто се смееш? (Објасни со скоро завршена радосна вест или активност)"
        },
        {
          id: "sp-3",
          number: 3,
          question: "Why are you bored?",
          situation: "Restless or frustrated feeling from waiting or lack of stimulation",
          exampleAnswer: "I've been waiting for my train for two hours and the battery on my phone has died!",
          modelAnswers: [
            "I've been waiting for my train for two hours and the battery on my phone has died!",
            "I've been sitting in this doctor's waiting room since nine o'clock this morning!",
            "It has been raining all weekend so we haven't been able to go outside!"
          ],
          hints: [
            "waiting for someone who is late",
            "listening to a dull lecture",
            "stuck indoors because of bad weather"
          ],
          mkTranslation: "Зошто ти е здодевно? (Користете времетраење 'have been waiting for hours' + резултат)"
        },
        {
          id: "sp-4",
          number: 4,
          question: "Why are you so tired?",
          situation: "Physical or mental exhaustion, yawning, low energy",
          exampleAnswer: "I've been revising for my biology exam all night and I've only slept two hours!",
          modelAnswers: [
            "I've been revising for my biology exam all night and I've only slept two hours!",
            "I've been training for the half-marathon and I've run twenty kilometers today!",
            "I've been helping my uncle move heavy furniture into his new third-floor flat!"
          ],
          hints: [
            "studying late into the night",
            "running or intense sports training",
            "working hard in the garden all morning"
          ],
          mkTranslation: "Зошто си толку уморен? (Објаснете со непрекината активност: have been revising/running)"
        },
        {
          id: "sp-5",
          number: 5,
          question: "Why is your shirt wet?",
          situation: "Soaked clothing, dripping water, physical dampness",
          exampleAnswer: "I've been washing my golden retriever in the garden and he has jumped straight onto me!",
          modelAnswers: [
            "I've been washing my golden retriever in the garden and he has jumped straight onto me!",
            "I've been walking home in the pouring rain because I forgot my umbrella!",
            "We've been having a giant water balloon battle in the park with my classmates!"
          ],
          hints: [
            "washing a dog or washing the car",
            "walking in the rain without an umbrella",
            "water fight with water pistols / balloons"
          ],
          mkTranslation: "Зошто ти е маицата мокра? (Идеално: have been washing the dog / walking in the rain)"
        },
        {
          id: "sp-6",
          number: 6,
          question: "Why are you hiding behind the sofa?",
          situation: "Fear, startled reaction, playful stealth, or hiding from someone",
          exampleAnswer: "I've been watching a terrifying horror movie and I've just heard a strange scratching noise in the kitchen!",
          modelAnswers: [
            "I've been watching a terrifying horror movie and I've just heard a strange scratching noise in the kitchen!",
            "We've been planning a surprise birthday party for my sister and she has just unlocked the front door!",
            "I've been hiding because my little brother is looking for me in a game of hide-and-seek!"
          ],
          hints: [
            "watching a scary horror film",
            "preparing a surprise party for a friend",
            "escaping a huge bee or spider that flew in"
          ],
          mkTranslation: "Зошто се криеш зад каучот? (Најкреативно прашање: страшен филм, игра или изненадување!)"
        },
        {
          id: "sp-7",
          number: 7,
          question: "Why are your hands so dirty?",
          situation: "Visible physical evidence: black grease, soil, paint, or flour on hands",
          exampleAnswer: "I've been repairing the chain on my mountain bike and black grease has leaked all over my fingers!",
          modelAnswers: [
            "I've been repairing the chain on my mountain bike and black grease has leaked all over my fingers!",
            "I've been planting tomato seedlings and flowering shrubs in the garden with my grandmother!",
            "I've been painting the bedroom walls bright blue and my brush has slipped!"
          ],
          hints: [
            "fixing a bicycle or motorcycle engine",
            "planting vegetables in muddy garden soil",
            "painting walls or sculpting clay"
          ],
          mkTranslation: "Зошто ти се рацете толку валкани? (have been fixing the bike / gardening in the yard)"
        }
      ]
    },
    googleFormConfig: {
      formId: "1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w",
      unitTitle: "Unit 2: Lesson 6 (City Skies, Dialogue & Speaking)",
      formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w/viewform?usp=publish-editor",
      entries: {
        studentName: "entry.1414892335",
        unitTitle: "entry.1414892335",
        task1Score: "entry.366340186",
        task2Score: "entry.1483914245",
        productionText: "entry.1414892335",
        citySkies: "entry.366340186",
        dialogue: "entry.1483914245",
        speaking: "entry.1473394623",
        productionPractice: "entry.1414892335"
      }
    }
  },
  unit7: {
    id: "unit7",
    title: "Lesson 7 & 8: Personality Portraits & Compound Adjectives",
    subtitle: "Gateway to the World B1+ • Unit 1 (pp. 6, 9) • Compound Adjectives, Sensitive Nuances & Written Portrait",
    level: "B1+ Higher Intermediate",
    flashcards: [
      {
        word: "Compound Adjective Structure (p. 6)",
        type: "GRAMMAR FORMULA",
        formula: "Adjective/Adverb + Noun + -ed  |  Noun + Noun  |  Number + Noun + -ed",
        usageFocus: "Forming descriptive hyphenated adjectives: open-minded, green-eyed, shoulder-length, eight-year-old",
        contrastPair: {
          sentenceA: "He has an open mind -> He is an open-minded person.",
          labelA: "Phrase -> Compound Adjective",
          sentenceB: "Her hair reaches her shoulders -> She has shoulder-length hair.",
          labelB: "Description -> Hyphenated Compound"
        },
        mk: "Структура на сложени придавки (придавка/прилог + именка со наставка -ed)",
        def: "Compound adjectives are formed when two words connect with a hyphen before a noun to express a single descriptive meaning (e.g. open-minded, green-eyed, two-faced).",
        example: "He is a very open-minded person who always respects other cultures.",
        category: "Compound Adjectives"
      },
      {
        word: "wide-eyed",
        type: "COMPOUND ADJECTIVE",
        formula: "wide + eye + -ed (Physical & Expression)",
        usageFocus: "Having fully opened eyes with astonishment, innocence, or curiosity",
        mk: "со широко отворени очи, зачуден, наивен",
        def: "Having the eyes open wide, especially with surprise, curiosity, or childlike innocence.",
        example: "The eight-year-old child looked at the magicians with wide-eyed wonder.",
        category: "Compound Adjectives"
      },
      {
        word: "green-eyed",
        type: "COMPOUND ADJECTIVE",
        formula: "green + eye + -ed (Physical & Idiom)",
        usageFocus: "Literally green-eyed OR metaphorically consumed by jealousy ('the green-eyed monster')",
        mk: "зеленоок / завидлив, љубоморен",
        def: "Having green-coloured eyes; idiomatically describing someone experiencing intense jealousy.",
        example: "The green-eyed girl gazed at the artwork with great fascination.",
        category: "Compound Adjectives"
      },
      {
        word: "open-minded",
        type: "COMPOUND ADJECTIVE",
        formula: "open + mind + -ed (Positive trait)",
        usageFocus: "Willing to consider new ideas, unprejudiced, tolerant and welcoming to diverse opinions",
        mk: "со отворен ум, толерантен, слободоумен",
        def: "Willing to listen to and consider new concepts, cultural differences, and opinions without prejudice.",
        example: "Our English teacher is very open-minded; she always encourages diverse points of view.",
        category: "Positive Traits"
      },
      {
        word: "narrow-minded",
        type: "COMPOUND ADJECTIVE",
        formula: "narrow + mind + -ed (Negative trait)",
        usageFocus: "Unwilling to accept or understand new ideas, intolerant of diverse perspectives",
        mk: "тесноград, ограничен, нетолерантен",
        def: "Not willing to accept ideas or ways of behaving that are different from your own; intolerant.",
        example: "Don't be so narrow-minded; try to understand other perspectives before judging them.",
        category: "Negative Traits"
      },
      {
        word: "greedy",
        type: "NEGATIVE CHARACTER TRAIT",
        formula: "greed + -y (Selfish accumulation)",
        usageFocus: "Excessive desire for more money, possessions, or food than is fair or needed",
        mk: "лаком, алчен за пари или имот",
        def: "Wanting a lot more food, money, power, or possessions than you really need.",
        example: "The greedy merchant refused to share any of his profits with the workers.",
        category: "Negative Traits"
      },
      {
        word: "prejudiced",
        type: "NEGATIVE CHARACTER TRAIT",
        formula: "pre- (before) + judge + -ed",
        usageFocus: "Holding unreasonable, biased dislike or hostility against people who are different",
        mk: "полн со предрасуди, пристрасен",
        def: "Having an unreasonable and unfair dislike of, or preference for, someone based on their group or background.",
        example: "He realized his older relatives were prejudiced against modern technology and diverse music.",
        category: "Negative Traits"
      },
      {
        word: "old-fashioned",
        type: "COMPOUND ADJECTIVE",
        formula: "old + fashion + -ed (Style & Outlook)",
        usageFocus: "Belonging to past eras; traditional in dress, customs, or beliefs",
        mk: "старомоден, традиционален",
        def: "Not modern; belonging to or typical of a time in the past; preferring traditional styles.",
        example: "My grandfather wears old-fashioned tweed jackets, but his views on life are remarkably modern.",
        category: "Compound Adjectives"
      },
      {
        word: "positive",
        type: "POSITIVE PERSONALITY TRAIT",
        formula: "positivity / optimistic mindset",
        usageFocus: "Focusing on the good qualities, constructive opportunities, and hope in every situation",
        mk: "позитивен, оптимист, конструктивен",
        def: "Full of hope and confidence, or giving cause for hope and confidence; thinking about what is good.",
        example: "Elena maintains a positive attitude even when preparing for difficult gymnasium exams.",
        category: "Positive Traits"
      },
      {
        word: "sociable",
        type: "POSITIVE PERSONALITY TRAIT",
        formula: "society -> soci + -able (Friendly in groups)",
        usageFocus: "Enjoying the company of other people; friendly and easy to converse with",
        mk: "друштвен, комуникативен, сака друштво",
        def: "Liking to be with and talk to other people; fond of company and socializing.",
        example: "Mark is very sociable; he strikes up conversations easily at school sporting events.",
        category: "Positive Traits"
      },
      {
        word: "outgoing",
        type: "POSITIVE PERSONALITY TRAIT",
        formula: "out + going (Extraverted & bold)",
        usageFocus: "Confident, energetic, and socially proactive when meeting new people",
        mk: "отворен кон луѓе, слободен во комуникација",
        def: "Friendly, confident, and energetic; finding it easy to talk to people and join activities.",
        example: "Her outgoing personality made her the perfect candidate for student council president.",
        category: "Positive Traits"
      },
      {
        word: "talkative",
        type: "PERSONALITY TRAIT",
        formula: "talk + -ative (Fond of talking)",
        usageFocus: "Talking a lot in a lively, communicative manner",
        mk: "зборлив, разговорлив",
        def: "Tending to talk a great deal; willing and eager to speak with others.",
        example: "Our English conversation club is lively because everyone is so talkative and engaging.",
        category: "Positive Traits"
      },
      {
        word: "shy",
        type: "CHARACTER DISPOSITION",
        formula: "Nervous in social interaction",
        usageFocus: "Feeling nervous and uncomfortable when speaking with new or unfamiliar people",
        mk: "срамежлив, плашлив во друштво",
        def: "Nervous and uncomfortable in the company of other people, especially strangers.",
        example: "Although Ana is naturally shy in large gatherings, she speaks eloquently in small seminars.",
        category: "Negative Traits"
      },
      {
        word: "reserved",
        type: "CHARACTER DISPOSITION",
        formula: "reserve + -ed (Quiet self-control)",
        usageFocus: "Holding back emotions, quiet, not openly showing thoughts or feelings to strangers",
        mk: "воздржан, повлечен, затворен",
        def: "Slow to reveal emotions or opinions; quiet and keeping one's thoughts to oneself.",
        example: "Petar is a reserved student who listens attentively before offering a thoughtful opinion.",
        category: "Negative Traits"
      },
      {
        word: "lively",
        type: "POSITIVE PERSONALITY TRAIT",
        formula: "life -> live + -ly (High vitality)",
        usageFocus: "Full of life, physical energy, movement, and infectious enthusiasm",
        mk: "жив, темпераментен, полн со енергија",
        def: "Full of energy, excitement, and cheerfulness; active and vigorous.",
        example: "The lively group of teenagers filled the classroom with laughter and brilliant ideas.",
        category: "Positive Traits"
      },
      {
        word: "cheerful",
        type: "POSITIVE PERSONALITY TRAIT",
        formula: "cheer + -ful (Noticeably happy)",
        usageFocus: "Noticeably optimistic, smiling, and bringing good humor to everyone",
        mk: "весел, расположен, насмеан",
        def: "Noticeably happy and optimistic; showing good spirits and good humor.",
        example: "A cheerful morning greeting from your classmate can brighten the entire school day.",
        category: "Positive Traits"
      },
      {
        word: "serious",
        type: "CHARACTER DISPOSITION",
        formula: "Earnest, solemn, or grave",
        usageFocus: "Demanding deep thought, earnest, not easily amused or joking lightly",
        mk: "сериозен, строг, трезвен",
        def: "Thinking deeply about things; not joking or laughing much; earnest and solemn.",
        example: "David is very serious about his academic studies and rarely gets distracted during class.",
        category: "Negative Traits"
      },
      {
        word: "sensitive",
        type: "LANGUAGE NUANCE TRAIT",
        formula: "sense + -itive (Emotionally responsive)",
        usageFocus: "Easily hurt emotionally OR deeply empathetic to the feelings and needs of others",
        mk: "чувствителен, пречувствителен, ранлив",
        def: "Easily upset by the things people say or do; also having acute awareness of feelings.",
        example: "Be gentle with your feedback because Maria is sensitive to constructive criticism.",
        category: "Negative Traits"
      },
      {
        word: "confident",
        type: "POSITIVE PERSONALITY TRAIT",
        formula: "Healthy assurance in one's abilities",
        usageFocus: "Believing in one's talents and ability to succeed without arrogance",
        mk: "самоуверен, сигурен во себе",
        def: "Feeling or showing certainty about one's abilities or qualities; self-assured.",
        example: "She felt confident walking onto the debate stage because she had rehearsed her arguments.",
        category: "Positive Traits"
      },
      {
        word: "overconfident",
        type: "NEGATIVE CHARACTER TRAIT",
        formula: "over- + confident (Excessive pride)",
        usageFocus: "Exaggerated self-belief leading to recklessness, lack of preparation, and avoidable mistakes",
        mk: "претерано самоуверен, препотентен",
        def: "Excessively confident; too proud, which frequently leads to careless errors or failure.",
        example: "The overconfident runner slowed down before the finish line and lost the race at the final second.",
        category: "Negative Traits"
      },
      {
        word: "forgetful",
        type: "NEGATIVE HABIT / TRAIT",
        formula: "forget + -ful (Frequent memory slips)",
        usageFocus: "Often forgetting things, dates, keys, or promised homework assignments",
        mk: "заборава, расеан, забораван",
        def: "Apt to forget things; having a poor memory or failing to remember important details.",
        example: "Stefan is so forgetful that he left his English textbook on the city bus twice this week.",
        category: "Negative Traits"
      },
      {
        word: "sensible",
        type: "POSITIVE PERSONALITY TRAIT",
        formula: "sense + -ible (Wise & practical)",
        usageFocus: "Making wise, practical decisions based on good judgment and common sense",
        mk: "разумен, трезвен, практичен",
        def: "Chosen or acting in accordance with wisdom, prudence, or common sense; practical.",
        example: "It was sensible of Mia to wear a warm winter coat during the mountain excursion.",
        category: "Positive Traits"
      },
      {
        word: "bossy",
        type: "NEGATIVE BEHAVIORAL TRAIT",
        formula: "boss + -y (Commanding others)",
        usageFocus: "Always telling other people what to do in an unpleasant or domineering way",
        mk: "командантски, сака да наредува",
        def: "Always telling people what to do; domineering and demanding in an irritating way.",
        example: "Nobody enjoys working on group projects with someone who is constantly bossy.",
        category: "Negative Traits"
      },
      {
        word: "impulsive",
        type: "NEGATIVE BEHAVIORAL TRAIT",
        formula: "impulse + -ive (Acting on a whim)",
        usageFocus: "Acting suddenly and abruptly on a sudden desire without thinking through the consequences",
        mk: "импулсивен, непромислен",
        def: "Acting or done suddenly and without careful thought or consideration of consequences.",
        example: "Buying that expensive electric scooter was an impulsive choice he quickly regretted.",
        category: "Negative Traits"
      },
      {
        word: "moody",
        type: "NEGATIVE TEMPERAMENT",
        formula: "mood + -y (Unpredictable swings)",
        usageFocus: "Having unpredictable shifts in emotional state, often becoming gloomy or irritable",
        mk: "со променливо расположение, намуртен",
        def: "Giving to unpredictable changes of mood, especially becoming sullen, sullenly glum, or irritable.",
        example: "Lack of sleep makes some teenagers moody and irritable in morning classes.",
        category: "Negative Traits"
      },
      {
        word: "persistent",
        type: "POSITIVE PERSONALITY TRAIT",
        formula: "persist + -ent (Unwavering tenacity)",
        usageFocus: "Continuing determinedly despite difficulty, fatigue, or obstacles; refusing to quit",
        mk: "упорен, истраен, не се откажува",
        def: "Continuing firmly or obstinately in a course of action in spite of difficulty or opposition.",
        example: "Thanks to his persistent dedication to grammar drills, his written English scored top marks.",
        category: "Positive Traits"
      },
      {
        word: "shoulder-length",
        type: "COMPOUND ADJECTIVE",
        formula: "shoulder + length (Physical Appearance)",
        usageFocus: "Hair that extends down as far as the shoulders",
        mk: "со коса до раменици",
        def: "Used to describe hair that reaches down to a person's shoulders.",
        example: "She has wavy, shoulder-length hair tied back neatly with a velvet ribbon.",
        category: "Compound Adjectives"
      },
      {
        word: "eight-year-old",
        type: "COMPOUND ADJECTIVE",
        formula: "number + noun + adjective (Hyphenated modifier)",
        usageFocus: "Describing age before a noun: 'an eight-year-old child' (singular 'year')",
        mk: "осумгодишен",
        def: "Aged eight years. Note: When used as an adjective before a noun, it must be hyphenated.",
        example: "Her eight-year-old brother is already showing outstanding promise in piano recitals.",
        category: "Compound Adjectives"
      },
      {
        word: "two-faced (twofaced)",
        type: "COMPOUND ADJECTIVE",
        formula: "two + face + -ed (Deceitful trait)",
        usageFocus: "Deceitful and hypocritical; being polite in person but malicious behind someone's back",
        mk: "дволичен, лицемерен",
        def: "Hypocritical and insincere; saying nice things to someone's face but nasty things behind their back.",
        example: "Never trust a two-faced acquaintance with your most private confessions.",
        category: "Negative Traits"
      },
      {
        word: "a people person",
        type: "IDIOMATIC EXPRESSION",
        formula: "a + people + person (Warm extravert)",
        usageFocus: "Someone who enjoys being with others, is friendly, and communicates easily with warmth",
        mk: "друштвена личност која сака луѓе и комуникација",
        def: "A person who has great communication skills, empathy, and genuinely enjoys being around other people.",
        example: "Elena is such a people person that she made friends with every exchange student at the conference.",
        category: "Positive Traits"
      },
      {
        word: "sensible vs. sensitive",
        type: "LANGUAGE DILEMMA",
        formula: "Sensible = Practical wisdom  |  Sensitive = Emotional vulnerability/empathy",
        usageFocus: "Gateway dilemma: Do not confuse common sense with emotional sensitivity!",
        contrastPair: {
          sentenceA: "Carrying an umbrella when dark clouds appear is sensible. (Practical wisdom)",
          labelA: "Sensible -> Practical / Good Judgment",
          sentenceB: "Getting upset easily by playful teasing means you are sensitive. (Emotional responsiveness)",
          labelB: "Sensitive -> Emotionally Vulnerable / Empathetic"
        },
        mk: "sensible (разумен, практичен) наспроти sensitive (чувствителен, емотивен)",
        def: "'Sensible' means exhibiting good practical judgment. 'Sensitive' means easily hurt by remarks or possessing deep empathy.",
        example: "It was sensible to budget carefully, though he remained sensitive to criticism about his frugality.",
        category: "Language Dilemmas"
      },
      {
        word: "confident vs. overconfident",
        type: "LANGUAGE DILEMMA",
        formula: "Confident = Healthy self-belief  |  Overconfident = Arrogant carelessness",
        usageFocus: "Healthy self-belief vs. arrogant overestimation that leads to failure",
        contrastPair: {
          sentenceA: "She felt confident after revising every grammar rule. (Healthy assurance)",
          labelA: "Confident -> Positive Assurance",
          sentenceB: "He was so overconfident that he did not study and failed the test. (Arrogant carelessness)",
          labelB: "Overconfident -> Reckless Arrogance"
        },
        mk: "confident (самоуверен) наспроти overconfident (претерано самоуверен, препотентен)",
        def: "'Confident' is healthy trust in one's ability. 'Overconfident' is arrogant overestimation resulting in careless mistakes.",
        example: "Remain confident in your vocabulary recall, but avoid being overconfident with tricky irregular verbs.",
        category: "Language Dilemmas"
      }
    ],
    sorting: {
      title: "Personality & Compound Sorting",
      instructions: "Classify traits into positive, negative, and physical compound categories.",
      categories: [
        { id: "positive", label: "Positive Traits" },
        { id: "negative", label: "Negative Traits" },
        { id: "physical", label: "Physical Appearance" }
      ],
      words: []
    },
    reading: {
      heading: "Describing a Person",
      subheading: "Personality & Appearance",
      options: [],
      paragraphs: []
    },
    lesson7CompoundSort: {
      title: "Vocabulary Classification & Compound Adjective Builder",
      instructions: "Part 1: Sort all 29 target personality traits and compound adjectives into Positive Traits, Negative Traits, and Physical / Style Compounds. Part 2: Connect prefixes and suffixes to construct authentic compound adjectives.",
      words: [
        {
          id: "cs-1",
          word: "wide-eyed",
          category: "physical",
          mkTranslation: "со широко отворени очи (зачуден / наивен)",
          explanation: "Having eyes wide open in amazement, innocence, or surprise.",
          isCompound: true
        },
        {
          id: "cs-2",
          word: "green-eyed",
          category: "physical",
          mkTranslation: "зеленоок / завидлив",
          explanation: "Having green eyes (physical) or intensely envious (the green-eyed monster).",
          isCompound: true
        },
        {
          id: "cs-3",
          word: "open-minded",
          category: "positive",
          mkTranslation: "со отворен ум, толерантен",
          explanation: "Willing to listen to new ideas and respect differences without prejudice.",
          isCompound: true
        },
        {
          id: "cs-4",
          word: "narrow-minded",
          category: "negative",
          mkTranslation: "тесноград, ограничен",
          explanation: "Unwilling to consider new ideas or accept viewpoints different from one's own.",
          isCompound: true
        },
        {
          id: "cs-5",
          word: "greedy",
          category: "negative",
          mkTranslation: "лаком, алчен",
          explanation: "Wanting more food, money, or power than is fair or necessary.",
          isCompound: false
        },
        {
          id: "cs-6",
          word: "prejudiced",
          category: "negative",
          mkTranslation: "со предрасуди, пристрасен",
          explanation: "Holding unreasonable and unfair biases against certain people or ideas.",
          isCompound: false
        },
        {
          id: "cs-7",
          word: "old-fashioned",
          category: "physical",
          mkTranslation: "старомоден (изглед / стил)",
          explanation: "Belonging to past eras; traditional in dress, customs, or beliefs.",
          isCompound: true
        },
        {
          id: "cs-8",
          word: "positive",
          category: "positive",
          mkTranslation: "позитивен, оптимистичен",
          explanation: "Full of hope and confidence; constructive and optimistic.",
          isCompound: false
        },
        {
          id: "cs-9",
          word: "sociable",
          category: "positive",
          mkTranslation: "друштвен, сака друштво",
          explanation: "Enjoys spending time with others and making friends easily.",
          isCompound: false
        },
        {
          id: "cs-10",
          word: "outgoing",
          category: "positive",
          mkTranslation: "отворен кон луѓе, комуникативен",
          explanation: "Confident, extraverted, and socially proactive when meeting people.",
          isCompound: false
        },
        {
          id: "cs-11",
          word: "talkative",
          category: "positive",
          mkTranslation: "зборлив, разговорлив",
          explanation: "Fond of talking and engaging freely in conversation.",
          isCompound: false
        },
        {
          id: "cs-12",
          word: "shy",
          category: "negative",
          mkTranslation: "срамежлив, плашлив во друштво",
          explanation: "Feeling nervous and uncomfortable when speaking with new or unfamiliar people.",
          isCompound: false
        },
        {
          id: "cs-13",
          word: "reserved",
          category: "negative",
          mkTranslation: "воздржан, повлечен",
          explanation: "Tending to keep feelings and opinions to oneself; slow to open up.",
          isCompound: false
        },
        {
          id: "cs-14",
          word: "lively",
          category: "positive",
          mkTranslation: "жив, темпераментен, полн со енергија",
          explanation: "Full of vitality, enthusiasm, and animated energy.",
          isCompound: false
        },
        {
          id: "cs-15",
          word: "cheerful",
          category: "positive",
          mkTranslation: "весел, расположен, насмеан",
          explanation: "Noticeably happy, optimistic, and smiling frequently.",
          isCompound: false
        },
        {
          id: "cs-16",
          word: "serious",
          category: "negative",
          mkTranslation: "сериозен, строг, ретко се смее",
          explanation: "Earnest and solemn; not laughing easily or taking things lightly.",
          isCompound: false
        },
        {
          id: "cs-17",
          word: "sensitive",
          category: "negative",
          mkTranslation: "пречувствителен, лесно навредлив",
          explanation: "Easily hurt emotionally by remarks or criticism.",
          isCompound: false
        },
        {
          id: "cs-18",
          word: "confident",
          category: "positive",
          mkTranslation: "самоуверен, со здрава самодоверба",
          explanation: "Believing in one's own capabilities and judgment in a healthy way.",
          isCompound: false
        },
        {
          id: "cs-19",
          word: "overconfident",
          category: "negative",
          mkTranslation: "претерано самоуверен, препотентен",
          explanation: "Excessively proud or careless due to exaggerated self-assurance.",
          isCompound: false
        },
        {
          id: "cs-20",
          word: "forgetful",
          category: "negative",
          mkTranslation: "расеан, лесно заборава",
          explanation: "Having poor memory or frequently slipping up on daily tasks.",
          isCompound: false
        },
        {
          id: "cs-21",
          word: "sensible",
          category: "positive",
          mkTranslation: "разумен, трезвен, со здрав разум",
          explanation: "Showing practical wisdom, good judgment, and common sense.",
          isCompound: false
        },
        {
          id: "cs-22",
          word: "bossy",
          category: "negative",
          mkTranslation: "командантски, сака да наредува",
          explanation: "Always telling people what to do in a domineering, irritating way.",
          isCompound: false
        },
        {
          id: "cs-23",
          word: "impulsive",
          category: "negative",
          mkTranslation: "импулсивен, непромислен",
          explanation: "Acting suddenly on a whim without considering the consequences.",
          isCompound: false
        },
        {
          id: "cs-24",
          word: "moody",
          category: "negative",
          mkTranslation: "со променливо расположение, намуртен",
          explanation: "Subject to sudden, unpredictable shifts into gloom or irritation.",
          isCompound: false
        },
        {
          id: "cs-25",
          word: "persistent",
          category: "positive",
          mkTranslation: "упорен, истраен, не се откажува",
          explanation: "Continuing determinedly despite difficulty, fatigue, or obstacles.",
          isCompound: false
        },
        {
          id: "cs-26",
          word: "shoulder-length",
          category: "physical",
          mkTranslation: "коса до раменици",
          explanation: "Hair that extends down as far as the shoulders.",
          isCompound: true
        },
        {
          id: "cs-27",
          word: "eight-year-old",
          category: "physical",
          mkTranslation: "осумгодишен",
          explanation: "Describing a child aged eight years (hyphenated before a noun).",
          isCompound: true
        },
        {
          id: "cs-28",
          word: "two-faced (twofaced)",
          category: "negative",
          mkTranslation: "дволичен, лицемерен",
          explanation: "Insincere and deceitful; friendly to faces but malicious behind backs.",
          isCompound: true
        },
        {
          id: "cs-29",
          word: "a people person",
          category: "positive",
          mkTranslation: "комуникативна личност која сака друштво",
          explanation: "Someone who enjoys being with others, is friendly, and communicates with warm charisma.",
          isCompound: false
        }
      ],
      compounds: [
        {
          id: "cb-1",
          prefix: "open",
          suffix: "-minded",
          fullWord: "open-minded",
          definition: "Tolerant, willing to consider ideas and cultures without prejudice.",
          mkTranslation: "со отворен ум",
          exampleSentence: "He is a very open-minded person who respects every point of view."
        },
        {
          id: "cb-2",
          prefix: "narrow",
          suffix: "-minded",
          fullWord: "narrow-minded",
          definition: "Intolerant and not willing to accept opinions different from one's own.",
          mkTranslation: "тесноград, ограничен",
          exampleSentence: "It is narrow-minded to refuse to listen to new scientific theories."
        },
        {
          id: "cb-3",
          prefix: "wide",
          suffix: "-eyed",
          fullWord: "wide-eyed",
          definition: "Having eyes wide open in amazement, innocence, or curiosity.",
          mkTranslation: "со широко отворени очи / наивен",
          exampleSentence: "The children watched the fireworks display with wide-eyed excitement."
        },
        {
          id: "cb-4",
          prefix: "green",
          suffix: "-eyed",
          fullWord: "green-eyed",
          definition: "Having green eyes, or consumed by jealousy (the green-eyed monster).",
          mkTranslation: "зеленоок / љубоморен",
          exampleSentence: "The green-eyed girl gazed at the artwork with great fascination."
        },
        {
          id: "cb-5",
          prefix: "shoulder",
          suffix: "-length",
          fullWord: "shoulder-length",
          definition: "Hair that extends down to the shoulders.",
          mkTranslation: "коса до раменици",
          exampleSentence: "She has straight, shoulder-length hair tied back in a ponytail."
        },
        {
          id: "cb-6",
          prefix: "two",
          suffix: "-faced",
          fullWord: "two-faced",
          definition: "Hypocritical and untrustworthy; pleasant in person but deceitful behind backs.",
          mkTranslation: "дволичен, лицемерен",
          exampleSentence: "A two-faced friend cannot be trusted with personal secrets."
        },
        {
          id: "cb-7",
          prefix: "old",
          suffix: "-fashioned",
          fullWord: "old-fashioned",
          definition: "Belonging to the past; traditional in appearance, style, or outlook.",
          mkTranslation: "старомоден",
          exampleSentence: "My grandfather wears old-fashioned suits but has a modern spirit."
        },
        {
          id: "cb-8",
          prefix: "eight-year",
          suffix: "-old",
          fullWord: "eight-year-old",
          definition: "Describing a child aged eight years (hyphenated before a noun).",
          mkTranslation: "осумгодишен",
          exampleSentence: "Her eight-year-old brother won first prize in the young artist competition."
        }
      ]
    },
    lesson7Nuances: {
      title: "Language Nuance Dilemmas & Contextual Application",
      instructions: "Part 1: Resolve the dilemma scenarios by selecting the precise word. Part 2: Complete sentences describing classmates and public figures with target B1+ vocabulary.",
      dilemmas: [
        {
          id: "nd-1",
          wordA: "sensible",
          wordB: "sensitive",
          question: "What is the difference between being 'sensible' and 'sensitive'?",
          scenario: "Mark noticed the weather forecast predicted a heavy thunderstorm. He packed an umbrella and a waterproof jacket before leaving for school. Mark made a very __________ decision.",
          correctAnswer: "sensible",
          explanation: "'Sensible' means practical, wise, and showing good judgment. 'Sensitive' means easily hurt emotionally or deeply empathetic.",
          mkContrast: "Sensible = практичен/разумен. Sensitive = чувствителен/емотивен."
        },
        {
          id: "nd-2",
          wordA: "sensible",
          wordB: "sensitive",
          question: "Handling criticism with tears or deep emotion:",
          scenario: "Elena cried when the director gave her honest feedback on her article. She is deeply caring, but she is very __________ to criticism.",
          correctAnswer: "sensitive",
          explanation: "When someone is easily upset or emotionally hurt by words, they are 'sensitive', not 'sensible'.",
          mkContrast: "Sensitive опишува емоционална ранливост или силна емпатија."
        },
        {
          id: "nd-3",
          wordA: "confident",
          wordB: "overconfident",
          question: "What is the difference between being 'confident' and 'overconfident'?",
          scenario: "Luka was so sure he would win the chess tournament that he stayed up all night playing video games and didn't review his openings. His __________ attitude caused him to lose in round one.",
          correctAnswer: "overconfident",
          explanation: "'Overconfident' is an exaggerated, arrogant self-belief that ignores preparation and risk, leading to failure.",
          mkContrast: "Confident е здрава самодоверба; overconfident е препотентност што води кон грешки."
        },
        {
          id: "nd-4",
          wordA: "a people person",
          wordB: "two-faced",
          question: "Warm charisma versus deceitful behavior:",
          scenario: "Sara greets everyone in the hallway, listens to their worries, and brings the whole class together. She is definitely a true __________.",
          correctAnswer: "a people person",
          explanation: "A 'people person' is someone naturally friendly, outgoing, and communicative who loves being around others.",
          mkContrast: "A people person е друштвена личност; two-faced е лицемерен човек."
        }
      ],
      contextSentences: [
        {
          id: "cs-sent-1",
          sentenceBefore: "He is a very",
          targetWord: "open-minded",
          sentenceAfter: "person who listens patiently to everyone's opinions and never judges anyone for their background.",
          options: ["open-minded", "narrow-minded", "greedy", "bossy"],
          explanation: "Listening patiently to everyone without prejudice is the definition of 'open-minded'.",
          mkHint: "Лице со отворен ум кое не суди."
        },
        {
          id: "cs-sent-2",
          sentenceBefore: "She has straight,",
          targetWord: "shoulder-length",
          sentenceAfter: "hair that she usually ties back neatly in a ponytail when studying.",
          options: ["shoulder-length", "old-fashioned", "green-eyed", "two-faced"],
          explanation: "Hair length extending to the shoulders is described as 'shoulder-length'.",
          mkHint: "Коса до раменици врзана во опавче."
        },
        {
          id: "cs-sent-3",
          sentenceBefore: "Never tell Goran your private secrets; he is completely",
          targetWord: "two-faced",
          sentenceAfter: "and will pretend to care, but gossip about you the second you walk away.",
          options: ["two-faced", "open-minded", "sensible", "persistent"],
          explanation: "Pretending to be nice while gossiping behind someone's back is 'two-faced'.",
          mkHint: "Дволичен и лицемерен пријател."
        },
        {
          id: "cs-sent-4",
          sentenceBefore: "Maya never gave up on the difficult chemistry problem; she stayed in the lab until she solved it because she is so",
          targetWord: "persistent",
          sentenceAfter: "and determined.",
          options: ["persistent", "moody", "impulsive", "forgetful"],
          explanation: "Refusing to give up and persevering until successful is being 'persistent'.",
          mkHint: "Упорна и истрајна во работата."
        },
        {
          id: "cs-sent-5",
          sentenceBefore: "He didn't save any pocket money for his sister's birthday present because he spent it all on video games in an",
          targetWord: "impulsive",
          sentenceAfter: "moment of excitement without thinking about the consequences.",
          options: ["impulsive", "sensible", "persistent", "reserved"],
          explanation: "Acting suddenly on a whim without considering consequences is 'impulsive'.",
          mkHint: "Дејствува нагло и без размислување."
        },
        {
          id: "cs-sent-6",
          sentenceBefore: "The",
          targetWord: "eight-year-old",
          sentenceAfter: "boy stared with wide-eyed wonder at the giant rocket at the science museum.",
          options: ["eight-year-old", "old-fashioned", "narrow-minded", "two-faced"],
          explanation: "Describing an eight-year-old child before a noun requires hyphens: 'eight-year-old'.",
          mkHint: "Осумгодишно момче (со цртички пред именка)."
        }
      ]
    },
    lesson7Portrait: {
      title: "Describing a Person: Personality Portrait Workshop & Essay",
      instructions: "Create a descriptive personality portrait of a classmate, best friend, or family member. Integrate 2 compound adjectives for physical appearance and 3 character traits. You can write your essay here or snap a photo of your handwritten notebook work!",
      appearanceOptions: [
        "shoulder-length hair",
        "dark-haired",
        "green-eyed",
        "wide-eyed",
        "old-fashioned style",
        "eight-year-old"
      ],
      characterOptions: [
        "open-minded",
        "a people person",
        "persistent",
        "sensible",
        "cheerful & lively",
        "sociable & outgoing",
        "sensitive & caring",
        "confident"
      ],
      modelEssay: {
        title: "Portrait of My Best Friend: Filip",
        text: "Filip is a tall, dark-haired boy with lively green eyes and a cheerful smile that brightens the room. He usually wears casual clothes, though his grandfather gave him an old-fashioned leather watch he cherishes. What makes Filip truly unique is his character: he is remarkably open-minded and always eager to learn about other cultures. Moreover, he is a genuine people person who can strike up a conversation with anyone on the bus. When studying for exams, Filip is extremely persistent; even when calculus seems impossible, his sensible mindset keeps him focused until he masters every formula.",
        highlightedAppearance: ["dark-haired", "green eyes", "old-fashioned"],
        highlightedCharacter: ["open-minded", "people person", "persistent", "sensible", "cheerful"]
      },
      rubricCriteria: [
        {
          id: "crit-1",
          label: "Compound Adjectives for Appearance",
          description: "Includes at least 2 accurately hyphenated compound adjectives describing physical appearance (e.g. shoulder-length, dark-haired, green-eyed)."
        },
        {
          id: "crit-2",
          label: "Character & Personality Depth",
          description: "Includes at least 3 distinct character adjectives or idiomatic terms (e.g. open-minded, persistent, a people person, sensible)."
        },
        {
          id: "crit-3",
          label: "Language Nuances & Examples",
          description: "Provides realistic situational examples illustrating why the person exhibits these traits (e.g. sensible decisions or persistence in challenges)."
        },
        {
          id: "crit-4",
          label: "Structure & Cohesion",
          description: "Well-organized portrait with an engaging introduction, balanced appearance/character body, and positive concluding reflection."
        }
      ]
    },
    googleFormConfig: {
      formId: "1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ",
      unitTitle: "Lesson 7&8: Personality Portraits & Compound Adjectives",
      formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ/viewform?usp=publish-editor",
      entries: {
        task1Score: "entry.366340186",
        task2Score: "entry.1940158650",
        task3Score: "entry.1710722833",
        compoundSort: "entry.366340186",
        nuances: "entry.1940158650",
        portrait: "entry.1710722833",
        productionText: "entry.1710722833"
      }
    }
  },
  unit9: {
    id: "unit9",
    title: "Unit 1 Lesson 9: Formal & Informal Invitations",
    subtitle: "Social register, event classification & invitation writing (Gateway to the World B1+, p. 53)",
    level: "Intermediate (B1+)",
    flashcards: [
      {
        word: "cordially invited",
        type: "adj phrase (formal)",
        mk: "срдечно поканети",
        def: "Warmly, formally, and respectfully invited to an official event or ceremony.",
        example: "You are cordially invited to our school's annual graduation ceremony."
      },
      {
        word: "request the honour of your presence",
        type: "phrase (high formal)",
        mk: "ја бараме честа на вашето присуство",
        def: "A solemn, high-register phrase used on formal invitations such as weddings and academic convocations.",
        example: "The Faculty and Students request the honour of your presence at the ceremony."
      },
      {
        word: "RSVP",
        type: "abbr / verb",
        mk: "потврдете присуство (répondez s'il vous plaît)",
        def: "From the French 'répondez s'il vous plaît' – please reply to confirm whether you will attend.",
        example: "Kindly RSVP by Friday, May 20th, to confirm your attendance."
      },
      {
        word: "annual graduation ceremony",
        type: "noun (formal)",
        mk: "годишна свеченост на дипломирање",
        def: "An official academic ceremony celebrating students graduating and receiving diplomas.",
        example: "The annual graduation ceremony will commence at 6:00 PM in the auditorium."
      },
      {
        word: "reception",
        type: "noun",
        mk: "свечен прием / коктел",
        def: "A formal social occasion held to welcome guests or celebrate an achievement.",
        example: "A welcome reception with refreshments will follow the main speeches."
      },
      {
        word: "black-tie",
        type: "adj (dress code)",
        mk: "строго формален (смокинг и вечерни тоалети)",
        def: "A formal dress code requiring tuxedos for men and long evening gowns for women.",
        example: "Guests are reminded that Saturday's charity gala is a black-tie event."
      },
      {
        word: "casual gathering",
        type: "noun (informal)",
        mk: "неформално собиранка / дружење",
        def: "A relaxed, informal meeting of friends without strict dress codes or etiquette.",
        example: "We are holding a casual gathering in the park to celebrate the end of exams."
      },
      {
        word: "host / hostess",
        type: "noun",
        mk: "домаќин / домаќинка",
        def: "A person or organization who invites and entertains guests at an event.",
        example: "The host warmly greeted each guest as they entered the reception hall."
      },
      {
        word: "attendee",
        type: "noun",
        mk: "учесник / гостин",
        def: "A person who attends an event, ceremony, or celebration.",
        example: "Over three hundred attendees gathered for the youth leadership summit."
      },
      {
        word: "accept with pleasure",
        type: "phrase (formal response)",
        mk: "со задоволство прифаќам",
        def: "A polite, standard formal formula used to confirm attendance on an RSVP.",
        example: "I accept with pleasure your kind invitation to attend the anniversary dinner."
      },
      {
        word: "decline with regret",
        type: "phrase (formal response)",
        mk: "со жалење одбивам",
        def: "A polite, formal way to say you are unable to attend an event.",
        example: "Due to a prior business commitment, I must decline with regret."
      },
      {
        word: "venue",
        type: "noun",
        mk: "место на одржување",
        def: "The specific place or building where an event, concert, or gathering takes place.",
        example: "The central amphitheater is the chosen venue for the school festival."
      },
      {
        word: "hang out",
        type: "phrasal verb (informal)",
        mk: "се дружи / излегува (неформално)",
        def: "To spend time relaxing together informally with friends.",
        example: "Do you want to hang out at the mall this Friday afternoon?"
      },
      {
        word: "hope you can make it",
        type: "phrase (informal)",
        mk: "се надевам дека ќе успееш да дојдеш",
        def: "A friendly, conversational way to express hope that a peer or friend will attend.",
        example: "I am having a birthday party this Saturday – hope you can make it!"
      },
      {
        word: "will you be able to come?",
        type: "phrase (polite / semi-formal)",
        mk: "дали ќе можеш да дојдеш?",
        def: "A polite, courteous question inquiring whether someone is free to attend.",
        example: "We are holding a small dinner party; will you be able to come?"
      },
      {
        word: "can you come?",
        type: "phrase (informal)",
        mk: "можеш ли да дојдеш? (неформално)",
        def: "A direct, casual question inviting a close friend to an event.",
        example: "Hey Tom, having a party on Friday! Can you come?"
      },
      {
        word: "it'd be great to see you",
        type: "phrase (informal closing)",
        mk: "би било супер да се видиме",
        def: "A warm, informal sign-off expressing personal eagerness to meet up.",
        example: "Let me know soon – it'd be great to see you!"
      },
      {
        word: "together with great pride and joy",
        type: "phrase (formal opening)",
        mk: "заедно со голема гордост и радост",
        def: "A formal, elevated opening used by families or institutions for major milestones.",
        example: "Together with great pride and joy, we invite you to celebrate our daughter's graduation."
      },
      {
        word: "dress code",
        type: "noun",
        mk: "правило за облекување",
        def: "Rules regarding what style of clothing is expected for an event.",
        example: "The invitation states the dress code is smart casual."
      },
      {
        word: "polite regret",
        type: "noun",
        mk: "учтиво извинување / одбивање",
        def: "A courteous statement apologizing for being unable to attend an occasion.",
        example: "She sent her polite regrets because she was traveling out of town."
      }
    ],
    sorting: {
      title: "Register Sorting",
      instructions: "Sort expressions and events into appropriate registers.",
      categories: [
        { id: "formal", label: "Formal Register", description: "Official, polite, elevated language" },
        { id: "informal", label: "Informal Register", description: "Casual, friendly, everyday language" }
      ],
      words: []
    },
    reading: {
      heading: "Invitations in English",
      subheading: "Social registers and event communication",
      options: [],
      paragraphs: []
    },
    lesson9RegisterSort: {
      title: "Expression & Event Register Classification",
      instructions: "Teacher Marina's Board Comparison & Matrix: Classify invitation expressions into Formal, Informal, and RSVP Logistics. Then categorize celebrations into Official Formal Events vs. Informal Social Gatherings.",
      warmupInvitations: {
        informal: {
          title: "Board Example 1: Informal Friday Party Invitation",
          text: "Hey Tom, having a party on Friday! Can you come? It'd be great to see you! Let me know by Thursday so I can order enough pizza. Cheers, Maya",
          sender: "Maya (Classmate & Friend)",
          features: [
            "Casual, direct greeting ('Hey Tom')",
            "Conversational omission & contractions ('having a party', 'It'd be')",
            "Informal invitation question ('Can you come?')",
            "Casual RSVP deadline ('Let me know by Thursday')",
            "Informal sign-off ('Cheers')"
          ]
        },
        formal: {
          title: "Board Example 2: Formal Graduation Ceremony Invitation",
          text: "The Principal and Faculty of St. George Academy request the honour of your presence at the annual graduation ceremony of the Class of 2026. The ceremony will commence at 6:00 PM on Friday, June 12th, in the Grand Assembly Hall. Dress code: Formal attire. Please RSVP to the Secretariat by June 1st.",
          sender: "The Principal & Faculty (School Administration)",
          features: [
            "Third-person dignified address ('request the honour of your presence')",
            "No contractions used anywhere ('will commence')",
            "Elevated academic vocabulary ('annual ceremony', 'commence', 'formal attire')",
            "Structured administrative RSVP ('Please RSVP to the Secretariat')",
            "Dignified, respectful tone suitable for official milestones"
          ]
        }
      },
      expressions: [
        {
          id: "exp-1",
          phrase: "We request the honour of your presence at...",
          register: "formal",
          mkTranslation: "Ја бараме честа на вашето присуство на...",
          contextNote: "High formal register; used on official ceremony invitations and diplomatic galas.",
          isSpokenOrWritten: "written"
        },
        {
          id: "exp-2",
          phrase: "Can you come?",
          register: "informal",
          mkTranslation: "Можеш ли да дојдеш?",
          contextNote: "Direct, casual question used among classmates and close friends.",
          isSpokenOrWritten: "both"
        },
        {
          id: "exp-3",
          phrase: "You are cordially invited to...",
          register: "formal",
          mkTranslation: "Срдечно сте поканети на...",
          contextNote: "Standard formal opening for weddings, academic events, and banquets.",
          isSpokenOrWritten: "written"
        },
        {
          id: "exp-4",
          phrase: "Hope you can make it!",
          register: "informal",
          mkTranslation: "Се надевам дека ќе успееш да дојдеш!",
          contextNote: "Friendly sign-off expressing personal warmth on casual invitations.",
          isSpokenOrWritten: "both"
        },
        {
          id: "exp-5",
          phrase: "It'd be great to see you!",
          register: "informal",
          mkTranslation: "Би било супер да се видиме!",
          contextNote: "Casual expression highlighting personal enthusiasm to meet up.",
          isSpokenOrWritten: "both"
        },
        {
          id: "exp-6",
          phrase: "Together with great pride and joy, we invite you to...",
          register: "formal",
          mkTranslation: "Заедно со голема гордост и радост, ве покануваме на...",
          contextNote: "Elevated, warm formal phrasing often used by families for graduations and weddings.",
          isSpokenOrWritten: "written"
        },
        {
          id: "exp-7",
          phrase: "Will you be able to attend?",
          register: "formal",
          mkTranslation: "Дали ќе бидете во можност да присуствувате?",
          contextNote: "Polite, formal question inquiring about availability without being overly blunt.",
          isSpokenOrWritten: "both"
        },
        {
          id: "exp-8",
          phrase: "Why don't you join us?",
          register: "informal",
          mkTranslation: "Зошто не ни се придружиш?",
          contextNote: "Casual, friendly invitation to an ongoing or planned gathering.",
          isSpokenOrWritten: "spoken"
        },
        {
          id: "exp-9",
          phrase: "Please RSVP by Friday, May 15th.",
          register: "rsvp_logistics",
          mkTranslation: "Ве молиме потврдете присуство до петок, 15 мај.",
          contextNote: "Formal attendance confirmation request with an explicit deadline.",
          isSpokenOrWritten: "written"
        },
        {
          id: "exp-10",
          phrase: "Let me know if you can make it by tomorrow.",
          register: "rsvp_logistics",
          mkTranslation: "Јави ми до утре дали можеш да дојдеш.",
          contextNote: "Informal, conversational RSVP deadline sent via text or chat.",
          isSpokenOrWritten: "both"
        },
        {
          id: "exp-11",
          phrase: "Dress code: Formal black-tie attire.",
          register: "rsvp_logistics",
          mkTranslation: "Дрес-код: Строго формална облека (смокинг / вечерна тоалета).",
          contextNote: "Logistics instruction specifying required clothing for a gala or banquet.",
          isSpokenOrWritten: "written"
        },
        {
          id: "exp-12",
          phrase: "Bring your favorite snacks and wear comfortable sneakers!",
          register: "rsvp_logistics",
          mkTranslation: "Понесете омилени грицки и облечете удобни патики!",
          contextNote: "Informal logistics note for a casual picnic or game night.",
          isSpokenOrWritten: "both"
        },
        {
          id: "exp-13",
          phrase: "The pleasure of your company is requested at...",
          register: "formal",
          mkTranslation: "Честа од вашето друштво е побарана на...",
          contextNote: "Traditional, elegant British formal invitation phrasing.",
          isSpokenOrWritten: "written"
        },
        {
          id: "exp-14",
          phrase: "Hey guys, having a movie night this Saturday!",
          register: "informal",
          mkTranslation: "Еј луѓе, правам филмска вечер оваа сабота!",
          contextNote: "Very casual opening used in peer group chats or text messages.",
          isSpokenOrWritten: "both"
        }
      ],
      events: [
        {
          id: "ev-1",
          eventName: "Annual High School Graduation Ceremony",
          category: "formal_event",
          mkTranslation: "Годишна свеченост за матура / дипломирање",
          typicalInviter: "School Principal, Faculty & Board",
          recommendedRegister: "formal",
          typicalPhrases: ["request the honour of your presence", "annual graduation ceremony", "Please RSVP by..."]
        },
        {
          id: "ev-2",
          eventName: "16th Birthday Pizza & Bowling Party",
          category: "informal_event",
          mkTranslation: "Роденденска пица и куглање за 16-ти роденден",
          typicalInviter: "Classmate / Best friend",
          recommendedRegister: "informal",
          typicalPhrases: ["Can you come?", "Hope you can make it!", "Let me know by Thursday!"]
        },
        {
          id: "ev-3",
          eventName: "Formal Wedding & Grand Reception",
          category: "formal_event",
          mkTranslation: "Свадбена прослава и свечен прием",
          typicalInviter: "Bride and Groom / Families",
          recommendedRegister: "formal",
          typicalPhrases: ["cordially invited", "pleasure of your company", "RSVP with meal choice"]
        },
        {
          id: "ev-4",
          eventName: "Saturday Afternoon Picnic in City Park",
          category: "informal_event",
          mkTranslation: "Саботен пикник во градскиот парк",
          typicalInviter: "Study group / Neighborhood friends",
          recommendedRegister: "informal",
          typicalPhrases: ["Why don't you join us?", "Bring snacks!", "It'd be great to see you!"]
        },
        {
          id: "ev-5",
          eventName: "Diplomatic Reception at the French Embassy",
          category: "formal_event",
          mkTranslation: "Дипломатски прием во амбасада",
          typicalInviter: "Ambassador & Cultural Attaché",
          recommendedRegister: "formal",
          typicalPhrases: ["request the honour of your presence", "Black-tie attire", "Strict RSVP"]
        },
        {
          id: "ev-6",
          eventName: "Casual Gaming & Board Game Night",
          category: "informal_event",
          mkTranslation: "Дружба со видео и друштвени игри",
          typicalInviter: "Gaming club buddy",
          recommendedRegister: "informal",
          typicalPhrases: ["Are you free tonight?", "Having pizza and games!", "Drop by whenever!"]
        },
        {
          id: "ev-7",
          eventName: "National Science Olympiad Awards Gala",
          category: "formal_event",
          mkTranslation: "Свечено доделување награди на државен натпревар по природни науки",
          typicalInviter: "Ministry of Education & Olympiad Committee",
          recommendedRegister: "formal",
          typicalPhrases: ["You are cordially invited", "celebrate academic excellence", "Formal dress code"]
        },
        {
          id: "ev-8",
          eventName: "Spontaneous Weekend Movie & Popcorn Hangout",
          category: "informal_event",
          mkTranslation: "Спонтан филмски викенд со пуканки",
          typicalInviter: "Close friend",
          recommendedRegister: "informal",
          typicalPhrases: ["Wanna hang out?", "Can you come over?", "See ya soon!"]
        },
        {
          id: "ev-9",
          eventName: "Charity Foundation Benefit Dinner & Auction",
          category: "formal_event",
          mkTranslation: "Донаторска добротворна вечера и аукција",
          typicalInviter: "Hospital Foundation Trustees",
          recommendedRegister: "formal",
          typicalPhrases: ["Together with great pride and joy", "cordially invited", "RSVP card enclosed"]
        },
        {
          id: "ev-10",
          eventName: "Neighborhood Summer Backyard Barbecue (BBQ)",
          category: "informal_event",
          mkTranslation: "Летно барбекју во дворот во маало",
          typicalInviter: "Neighbor / Family friend",
          recommendedRegister: "informal",
          typicalPhrases: ["Come on over!", "Burgers on the grill!", "Hope you can make it!"]
        }
      ]
    },
    lesson9Nuances: {
      title: "Language Nuances, Social Register Dilemmas & Context Dialogues",
      instructions: "Part 1: Resolve 6 social register dilemmas by selecting the appropriate expression for each context. Part 2: Complete 4 authentic invitation dialogues from Gateway to the World B1+ page 53.",
      dilemmas: [
        {
          id: "dil-1",
          situation: "You are drafting an invitation on behalf of the Student Council inviting the School Principal and Mayor to the annual arts festival.",
          recipient: "The School Principal & City Mayor (High Formal Authority)",
          registerRequired: "formal",
          mkHint: "Официјално обраќање кон директор и градоначалник бара највисок степен на формалност.",
          options: [
            {
              id: "opt-1a",
              text: "Hey, having an arts festival next Tuesday! Can you come? It'll be super fun!",
              isCorrect: false,
              register: "informal",
              explanation: "Too casual, uses slang and contractions unsuitable for school administrators and civic leaders."
            },
            {
              id: "opt-1b",
              text: "The Student Council cordially invites you to attend our Annual Arts & Culture Showcase on Tuesday, May 19th.",
              isCorrect: true,
              register: "formal",
              explanation: "Perfect formal register: respectful third-person address, polite formula 'cordially invites', and clear details."
            },
            {
              id: "opt-1c",
              text: "Why don't you join our art fest? Let me know if you can make it.",
              isCorrect: false,
              register: "informal",
              explanation: "Conversational peer phrasing; inappropriate for an official institutional invitation."
            }
          ]
        },
        {
          id: "dil-2",
          situation: "You are texting your classmate Filip to invite him to play basketball and eat pizza after school on Friday.",
          recipient: "Filip (Classmate & Friend)",
          registerRequired: "informal",
          mkHint: "Разговор со другар бара природен, неформален говор без крути фрази.",
          options: [
            {
              id: "opt-2a",
              text: "We request the honour of your presence at the municipal basketball court this Friday at 4:30 PM.",
              isCorrect: false,
              register: "formal",
              explanation: "Comically overly formal; 'request the honour of your presence' is reserved for weddings or state ceremonies."
            },
            {
              id: "opt-2b",
              text: "Hey Filip, shooting hoops and grabbing pizza this Friday! Can you come? Hope you can make it!",
              isCorrect: true,
              register: "informal",
              explanation: "Natural, engaging informal register appropriate for close classmates."
            },
            {
              id: "opt-2c",
              text: "You are hereby cordially invited to participate in athletic recreation.",
              isCorrect: false,
              register: "formal",
              explanation: "Stiff and unnatural for a simple sports afternoon with a peer."
            }
          ]
        },
        {
          id: "dil-3",
          situation: "Your parents are hosting their 25th Silver Wedding Anniversary dinner at a historic restaurant.",
          recipient: "Extended Family, Colleagues & Lifelong Friends",
          registerRequired: "formal",
          mkHint: "Сребрена свадба е значаен јубилеј што бара елегантен и топол формален стил.",
          options: [
            {
              id: "opt-3a",
              text: "Together with great pride and joy, we invite you to celebrate our 25th Wedding Anniversary.",
              isCorrect: true,
              register: "formal",
              explanation: "Elevated, warm, and dignified phrasing reflecting the significance of a milestone anniversary."
            },
            {
              id: "opt-3b",
              text: "Yo everyone, parents are celebrating 25 years married. Drop by for some food!",
              isCorrect: false,
              register: "informal",
              explanation: "Overly colloquial and disrespectful of a major milestone."
            },
            {
              id: "opt-3c",
              text: "Are you free this weekend? We might have cake.",
              isCorrect: false,
              register: "informal",
              explanation: "Lacks the celebration's significance and necessary RSVP clarity."
            }
          ]
        },
        {
          id: "dil-4",
          situation: "Specifying a deadline for attendees to confirm their attendance for an academic gala dinner.",
          recipient: "Honored Academic Guests",
          registerRequired: "formal",
          mkHint: "Барањето потврда за официјална вечера користи акроним RSVP и прецизен рок.",
          options: [
            {
              id: "opt-4a",
              text: "Shoot me a text before the weekend if you're coming.",
              isCorrect: false,
              register: "informal",
              explanation: "'Shoot me a text' is informal slang inappropriate for an academic conference."
            },
            {
              id: "opt-4b",
              text: "Please RSVP to the Event Coordinator by Friday, April 24th, with dietary preferences.",
              isCorrect: true,
              register: "formal",
              explanation: "Standard formal protocol with professional contact person, date, and dietary details."
            },
            {
              id: "opt-4c",
              text: "Let us know whenever you feel like it.",
              isCorrect: false,
              register: "informal",
              explanation: "Vague and unprofessional for event catering logistics."
            }
          ]
        },
        {
          id: "dil-5",
          situation: "Closing an informal birthday invitation note sent to classmates.",
          recipient: "Classmates & Peers",
          registerRequired: "informal",
          mkHint: "Завршување на неформална покана за роденден.",
          options: [
            {
              id: "opt-5a",
              text: "Respectfully submitted, Yours in academic excellence,",
              isCorrect: false,
              register: "formal",
              explanation: "Bizarrely stiff and bureaucratic for a birthday party."
            },
            {
              id: "opt-5b",
              text: "Can't wait to celebrate with you! Cheers, Elena",
              isCorrect: true,
              register: "informal",
              explanation: "Enthusiastic, personal, and friendly sign-off matching an 11th grade birthday."
            },
            {
              id: "opt-5c",
              text: "We remain your obedient servants,",
              isCorrect: false,
              register: "formal",
              explanation: "Archaic 18th-century court formula; completely unnatural."
            }
          ]
        },
        {
          id: "dil-6",
          situation: "Replying politely to decline an invitation to a high school awards banquet due to an unavoidable medical exam.",
          recipient: "Awards Committee / Organizing Teacher",
          registerRequired: "formal",
          mkHint: "Учтиво официјално одбивање покана со извинување.",
          options: [
            {
              id: "opt-6a",
              text: "Can't make it, gotta go to the doctor lol.",
              isCorrect: false,
              register: "informal",
              explanation: "Inappropriate tone with text abbreviations ('lol') sent to school organizers."
            },
            {
              id: "opt-6b",
              text: "Thank you for the kind invitation. Due to an unavoidable medical appointment, I must decline with sincere regret.",
              isCorrect: true,
              register: "formal",
              explanation: "Exemplary formal etiquette: expresses gratitude, cites legitimate conflict, and uses 'decline with sincere regret'."
            },
            {
              id: "opt-6c",
              text: "No thanks, not really interested in awards.",
              isCorrect: false,
              register: "informal",
              explanation: "Rude and discourteous."
            }
          ]
        }
      ],
      dialogues: [
        {
          id: "dial-1",
          title: "Gateway B1+ Dialogue 1: Informal Weekend Meetup",
          context: "Mia runs into Liam in the school courtyard on Thursday afternoon.",
          register: "informal",
          speakerA: "Mia",
          speakerB: "Liam",
          dialogueLines: [
            {
              speaker: "Mia",
              textBefore: "Hey Liam, we are organizing a beach volleyball match this Saturday afternoon.",
              gapKey: "g1",
              correctAnswer: "Can you come?",
              options: ["Can you come?", "We request the honour of your presence", "You are cordially invited"],
              textAfter: "The weather forecast looks fantastic!"
            },
            {
              speaker: "Liam",
              textBefore: "That sounds awesome! What time are you guys starting?",
              gapKey: "g2",
              correctAnswer: "It'd be great to see you",
              options: ["It'd be great to see you", "Dress code is black-tie", "We decline with regret"],
              textAfter: "there – Filip and Sara are bringing snacks."
            },
            {
              speaker: "Mia",
              textBefore: "Around 3:00 PM by the south pier.",
              gapKey: "g3",
              correctAnswer: "Hope you can make it!",
              options: ["Hope you can make it!", "Please RSVP to the Secretariat", "Respectfully yours"],
              textAfter: "Let me know by tomorrow morning so we have enough balls."
            },
            {
              speaker: "Liam",
              textBefore: "Count me in! I will definitely be there. See ya Saturday!",
              gapKey: "g4",
              correctAnswer: "Cheers!",
              options: ["Cheers!", "Yours faithfully,", "With solemn regards,"],
              textAfter: ""
            }
          ]
        },
        {
          id: "dial-2",
          title: "Gateway B1+ Dialogue 2: Formal Ceremony Phone Inquiry",
          context: "Parent calling the school office about the upcoming graduation ceremony.",
          register: "formal",
          speakerA: "School Secretary (Mrs. Vance)",
          speakerB: "Mr. Petrov (Parent)",
          dialogueLines: [
            {
              speaker: "Mrs. Vance",
              textBefore: "Good morning, St. George Academy office. How may I assist you today?",
              gapKey: "g5",
              correctAnswer: "annual graduation ceremony",
              options: ["annual graduation ceremony", "hangout session", "casual pizza party"],
              textAfter: "invitation we received in the mail."
            },
            {
              speaker: "Mr. Petrov",
              textBefore: "Good morning. We received a letter stating that our family is",
              gapKey: "g6",
              correctAnswer: "cordially invited",
              options: ["cordially invited", "invited to chill out", "dropping by"],
              textAfter: "to attend the celebration on June 15th."
            },
            {
              speaker: "Mrs. Vance",
              textBefore: "Yes indeed, Mr. Petrov. We would be delighted to welcome your family. To secure your reserved seating,",
              gapKey: "g7",
              correctAnswer: "please RSVP by",
              options: ["please RSVP by", "shoot us a message whenever", "just show up late"],
              textAfter: "next Friday so the committee can prepare the commemorative program."
            },
            {
              speaker: "Mr. Petrov",
              textBefore: "Understood. Our family will gladly attend and confirm our attendance online today.",
              gapKey: "g8",
              correctAnswer: "Thank you for your assistance.",
              options: ["Thank you for your assistance.", "Catch ya later!", "Cheers mate!"],
              textAfter: "Have a wonderful day."
            }
          ]
        }
      ]
    },
    lesson9Invitation: {
      title: "Invitation Writing Studio & Register Checklist",
      instructions: "Draft 2 complete invitations: (1) An informal birthday invitation to your classmates, and (2) A formal school ceremony or graduation invitation. Use Teacher Marina's register checklist to self-evaluate before submitting!",
      informalModel: {
        title: "Model 1: Informal Birthday Party Invitation",
        register: "informal",
        recipient: "Classmates & Friends",
        occasion: "17th Birthday Celebration",
        content: "Hey everyone! I'm turning 17 next week, and I'm having a birthday party at my house on Saturday, October 10th, starting at 6:00 PM. We'll have pizza, board games, and great music in the garden. Can you come? It'd be great to see you all! Please let me know by Thursday so I can order enough food. Hope you can make it! Cheers, Luka",
        salutation: "Hey everyone!",
        openingPhrase: "I'm having a birthday party at my house on Saturday...",
        eventDetails: "Saturday, October 10th at 6:00 PM • Pizza, music & board games in the garden",
        closingSignOff: "Hope you can make it! Cheers, Luka",
        rsvpInstruction: "Please let me know by Thursday so I can order enough food.",
        keyVocabulary: ["having a party", "Can you come?", "It'd be great to see you", "Hope you can make it", "Cheers"]
      },
      formalModel: {
        title: "Model 2: Formal School Ceremony Invitation",
        register: "formal",
        recipient: "Parents, Faculty & Distinguished Guests",
        occasion: "Annual School Excellence & Graduation Ceremony",
        content: "The Principal and Faculty of Gymnasium 'Goce Delčev' request the honour of your presence at the Annual Academic Excellence and Graduation Ceremony of the Class of 2026. The ceremony will take place on Friday, June 19th, at 7:00 PM in the Central City Philharmonic Hall. A celebratory reception with refreshments will follow. Dress code: Formal evening attire. Please RSVP to the School Secretariat by June 5th.",
        salutation: "Dear Honored Guests and Parents,",
        openingPhrase: "The Principal and Faculty request the honour of your presence at...",
        eventDetails: "Friday, June 19th at 7:00 PM • Central City Philharmonic Hall • Reception to follow",
        closingSignOff: "Yours sincerely, The Graduation Organizing Committee",
        rsvpInstruction: "Please RSVP to the School Secretariat by June 5th.",
        keyVocabulary: ["request the honour of your presence", "annual ceremony", "reception", "dress code: formal attire", "Please RSVP"]
      },
      registerChecklistCriteria: [
        {
          id: "chk-1",
          label: "Appropriate Greeting / Salutation",
          description: "Informal uses casual greeting ('Hey guys', 'Hi Filip'); Formal uses dignified address ('Dear Parents and Guests', 'Dear Mr. / Ms.').",
          register: "both"
        },
        {
          id: "chk-2",
          label: "Target Opening Phrase for Register",
          description: "Informal uses conversational openings ('having a party', 'wanna celebrate'); Formal uses established formulas ('cordially invited', 'request the honour of your presence').",
          register: "both"
        },
        {
          id: "chk-3",
          label: "Clear Event Details (Time, Date, Venue)",
          description: "Both invitations explicitly state the date, start time, and location / venue.",
          register: "both"
        },
        {
          id: "chk-4",
          label: "Contraction Consistency",
          description: "Informal freely utilizes contractions (I'm, we'll, can't); Formal strictly avoids contractions (will commence, cannot attend).",
          register: "both"
        },
        {
          id: "chk-5",
          label: "RSVP & Logistics Instruction",
          description: "Informal gives casual deadline ('Let me know by Friday'); Formal provides structured RSVP instructions ('Please RSVP by [date] to [contact]').",
          register: "both"
        },
        {
          id: "chk-6",
          label: "Register-Consistent Closing Sign-Off",
          description: "Informal signs off with 'Cheers', 'See ya', 'Best'; Formal signs off with 'Yours sincerely', 'With kindest regards'.",
          register: "both"
        }
      ]
    },
    googleFormConfig: {
      formId: "1FAIpQLSe2x5BpdBnAsMKT-9C0-VkvSJq5KfP68f5ErfZSa0QL7Cp0Jg",
      unitTitle: "Lesson 9: The Art of Invitation (Register, Etiquette & Writing)",
      formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe2x5BpdBnAsMKT-9C0-VkvSJq5KfP68f5ErfZSa0QL7Cp0Jg/viewform",
      responsesEditUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe2x5BpdBnAsMKT-9C0-VkvSJq5KfP68f5ErfZSa0QL7Cp0Jg/edit#responses",
      entries: {
        studentName: "entry.366340186",
        task1Score: "entry.366340186",
        task2Score: "entry.1851707856",
        task3Score: "entry.1026324155",
        registerSort: "entry.366340186",
        nuances: "entry.1851707856",
        invitation: "entry.1026324155",
        productionText: "entry.1026324155"
      }
    },
    revisionBreak: REVISION_QUIZ_CONFIG
  },
  unit11: UNIT_11_CURRICULUM,
  unit13: UNIT_13_CURRICULUM,
  unit15: UNIT_15_CURRICULUM,
  unit16: UNIT_16_CURRICULUM,
  unit17: UNIT_17_CURRICULUM,
  unit20: UNIT_20_CURRICULUM,
  unit26: UNIT_26_CURRICULUM,
  unitHalloween: UNIT_HALLOWEEN_CURRICULUM,
  unitKahoot: UNIT_KAHOOT_CURRICULUM,
  unitRevision: {
    id: "unitRevision",
    title: "Complete Revision: Lessons 1–17 Test & Study Guide",
    subtitle: "Comprehensive review material, interactive revision exercises & 40-question milestone exam covering all 17 lessons",
    level: "Intermediate (B1+) • Full Curriculum Mastery",
    flashcards: REVISION_40_FLASHCARDS.map((c) => ({
      word: c.title,
      type: `${c.lessonTag} • ${c.category}`,
      mk: c.mkTitle,
      def: c.ruleOrConceptSummary,
      example: c.sentences.map((s, idx) => `[Sentence ${idx + 1}] ${s.sentenceWithBlank} -> (Answer: ${s.blankAnswer})`).join(' | '),
      category: c.category,
    })),
    sorting: {
      title: "Mid-Curriculum Core Concept Sorter",
      instructions: "Sort vocabulary and expressions into their respective curriculum categories.",
      categories: [
        { id: "grammar-rules", label: "Grammar & Aspect", description: "Stative verbs, Present Perfect duration, hyphenation" },
        { id: "idioms-relations", label: "Idioms & Friendship", description: "Break the ice, see eye to eye, confide in, drift apart" },
        { id: "compounds-nuances", label: "Compounds & Nuances", description: "Down-to-earth, open-minded, sensible vs sensitive" },
        { id: "register-invitations", label: "Formal & Informal Register", description: "Cordially invited, RSVP by, fancy coming along" }
      ],
      words: [
        { id: "w1", word: "stative verbs (no -ing)", category: "grammar-rules" },
        { id: "w2", word: "for vs. since time markers", category: "grammar-rules" },
        { id: "w3", word: "hyphen before noun (well-dressed)", category: "grammar-rules" },
        { id: "w4", word: "break the ice", category: "idioms-relations" },
        { id: "w5", word: "see eye to eye", category: "idioms-relations" },
        { id: "w6", word: "confide in a soulmate", category: "idioms-relations" },
        { id: "w7", word: "get on like a house on fire", category: "idioms-relations" },
        { id: "w8", word: "down-to-earth", category: "compounds-nuances" },
        { id: "w9", word: "open-minded", category: "compounds-nuances" },
        { id: "w10", word: "sensible (practical) vs. sensitive", category: "compounds-nuances" },
        { id: "w11", word: "cordially invited to attend", category: "register-invitations" },
        { id: "w12", word: "Please RSVP by [date]", category: "register-invitations" },
        { id: "w13", word: "Fancy coming over for pizza?", category: "register-invitations" },
        { id: "w14", word: "Yours sincerely vs. Yours faithfully", category: "register-invitations" }
      ]
    },
    reading: {
      heading: "Milestone Reading: The Architecture of Fluency",
      subheading: "Reflecting on your linguistic journey from character traits to diplomatic invitations",
      options: ["Grammatical Precision", "Idiomatic Fluency", "Register Versatility", "Interpersonal Communication"],
      paragraphs: [
        {
          id: "p1",
          colorName: "Blue",
          badgeBg: "bg-blue-600 text-white",
          badgeText: "Language Core",
          gapKey: "g1",
          textBefore: "Over the course of the first nine lessons, our English curriculum has moved deliberately from personal identity to sophisticated social communication. In Units 1 and 2, students developed",
          targetAnswer: "Grammatical Precision",
          textAfter: "by distinguishing permanent character traits from temporary states, mastering stative verbs, and contrasting completed results with ongoing durations in the Present Perfect."
        },
        {
          id: "p2",
          colorName: "Amber",
          badgeBg: "bg-amber-600 text-white",
          badgeText: "Social Nuance",
          gapKey: "g2",
          textBefore: "Next, exploring the landscape of human relationships in Lessons 3 and 4 unlocked",
          targetAnswer: "Idiomatic Fluency",
          textAfter: "through authentic phrases like 'breaking the ice', 'seeing eye to eye', and knowing when someone might 'turn a blind eye' to harmless mistakes."
        },
        {
          id: "p3",
          colorName: "Emerald",
          badgeBg: "bg-emerald-600 text-white",
          badgeText: "Register Craft",
          gapKey: "g3",
          textBefore: "Advancing through compound adjectives, personality portraits, and invitation letters nurtured",
          targetAnswer: "Register Versatility",
          textAfter: "empowering learners to move seamlessly between casual banter with classmates and dignified, ceremonial discourse suited for gala invitations."
        }
      ]
    },
    revisionBreak: REVISION_QUIZ_CONFIG,
    googleFormConfig: {
      formId: "1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg",
      unitTitle: "Revision Break: Lessons 1–9 Comprehensive Quiz",
      formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg/viewform?usp=publish-editor",
      responsesEditUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg/edit#responses",
      entries: {
        studentName: "entry.366340186",
        task1Score: "entry.366340186",
        task2Score: "entry.1851707856",
        task3Score: "entry.1026324155",
        registerSort: "entry.366340186",
        nuances: "entry.1851707856",
        invitation: "entry.1026324155",
        productionText: "entry.1026324155"
      }
    }
  }
};
