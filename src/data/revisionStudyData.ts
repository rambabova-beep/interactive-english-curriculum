export interface RevisionStudyTerm {
  id: string;
  word: string;
  type: string;
  lessonNumber: number;
  lessonName: string;
  mk: string;
  phonetic?: string;
  definition: string;
  example: string;
  examTrap?: string;
}

export interface RevisionGrammarRule {
  id: string;
  lessonNumber: number;
  lessonName: string;
  title: string;
  titleMk: string;
  ruleExplanation: string;
  formulaOrPattern?: string;
  comparisonTable?: {
    headerA: string;
    headerB: string;
    rows: { itemA: string; itemB: string; note: string }[];
  };
  examTrap: string;
  examples: { correct: string; incorrect: string; reason: string }[];
}

export interface RevisionModule {
  id: string;
  moduleNumber: number;
  title: string;
  titleMk: string;
  subtitle: string;
  coveredLessons: string;
  lessonsList: number[];
  color: {
    badgeBg: string;
    accentBorder: string;
    headerBg: string;
    pillBg: string;
  };
  summary: string;
  summaryMk: string;
  grammarRules: RevisionGrammarRule[];
  vocabulary: RevisionStudyTerm[];
  quickExamTips: string[];
}

export const REVISION_MODULES: RevisionModule[] = [
  // =========================================================================
  // MODULE 1: LESSONS 1 & 2
  // =========================================================================
  {
    id: 'mod-1',
    moduleNumber: 1,
    title: 'Part 1: Personality, Physical Traits & Stative Grammar',
    titleMk: 'Дел 1: Личност, физички изглед и глаголи на состојба',
    subtitle: 'Character traits, body builds, Present Simple vs Continuous, and stative verb rules without continuous aspect.',
    coveredLessons: 'Lessons 1 & 2',
    lessonsList: [1, 2],
    color: {
      badgeBg: 'bg-blue-600 text-white',
      accentBorder: 'border-blue-500',
      headerBg: 'bg-blue-50/80 border-blue-200',
      pillBg: 'bg-blue-100 text-blue-800',
    },
    summary:
      'Master the distinction between permanent character attributes and temporary states, build descriptions (stocky, slender, spiky hair), and memorize verbs that cannot take -ing aspect (stative verbs of thinking, feeling, senses, and possession).',
    summaryMk:
      'Разликувај трајни карактерни особини од привремени состојби, описи на физичка градба и глаголи на состојба кои никогаш не се користат во континуирана форма.',
    grammarRules: [
      {
        id: 'rule-stative-verbs',
        lessonNumber: 2,
        lessonName: 'Lesson 2: Present Simple vs Continuous & Stative Verbs',
        title: 'Stative Verbs (No Continuous / -ing Aspect)',
        titleMk: 'Глаголи на состојба (немаат -ing форма)',
        ruleExplanation:
          'Stative verbs describe a condition, state of mind, emotion, mental process, sense, or possession rather than a dynamic action. Because states do not have an active beginning and end in progress, they are used in the Present Simple even when referring to right now.',
        formulaOrPattern: 'Subject + Stative Verb (Present Simple, e.g., "I know", NOT "I am knowing")',
        comparisonTable: {
          headerA: 'Stative Category',
          headerB: 'Examples (Never used in -ing for state)',
          rows: [
            { itemA: 'Thoughts & Beliefs', itemB: 'know, believe, understand, recognize, remember, doubt', note: 'I understand the rule (NOT: I am understanding)' },
            { itemA: 'Feelings & Emotions', itemB: 'like, love, hate, adore, loathe, prefer, desire', note: 'She adores classical music (NOT: She is adoring)' },
            { itemA: 'Senses & Perception', itemB: 'see, hear, smell, taste, sound, seem, appear', note: 'The soup smells delicious (NOT: is smelling)' },
            { itemA: 'Possession & Relation', itemB: 'have (own), belong to, own, possess, contain, consist of', note: 'This book belongs to me (NOT: is belonging)' },
          ],
        },
        examTrap:
          'Dual-meaning verbs: "have" (possession = stative: "I have a car") vs dynamic ("I am having lunch / having a shower"). "Think" (opinion = stative: "I think it is great") vs dynamic mental effort ("I am thinking about the test").',
        examples: [
          {
            correct: 'I understand what you mean.',
            incorrect: 'I am understanding what you mean.',
            reason: 'Understand is a mental state verb, so it must stay in the Present Simple.',
          },
          {
            correct: 'He has three brothers.',
            incorrect: 'He is having three brothers.',
            reason: 'Have indicates possession or family relation here; only dynamic activities take -ing.',
          },
        ],
      },
      {
        id: 'rule-simple-vs-continuous',
        lessonNumber: 2,
        lessonName: 'Lesson 2: Habitual vs Temporary Aspect',
        title: 'Present Simple (Habits & Facts) vs Present Continuous (Temporary & Happening Now)',
        titleMk: 'Сегашно просто (навики и факти) наспроти Сегашно трајно (привремени дејства)',
        ruleExplanation:
          'Present Simple expresses routines, habits, general truths, and permanent situations. Present Continuous expresses actions happening at the exact moment of speaking, or temporary situations happening around this period.',
        formulaOrPattern: 'Present Simple: S + V(s) | Present Continuous: S + am/is/are + V-ing',
        examTrap:
          'Watch the time adverbs! "Always, usually, often, every day" trigger Present Simple. "Right now, at the moment, currently, this week" trigger Present Continuous.',
        examples: [
          {
            correct: 'She usually walks to school, but this week she is taking the bus.',
            incorrect: 'She usually is walking to school, but this week she takes the bus.',
            reason: 'Walk is a habitual routine (Simple); taking the bus is a temporary deviation (Continuous).',
          },
        ],
      },
    ],
    vocabulary: [
      {
        id: 'voc-bossy',
        word: 'bossy',
        type: 'adjective',
        lessonNumber: 1,
        lessonName: 'Lesson 1: Personality Traits',
        mk: 'авторитарен / сака да командува',
        phonetic: '/ˈbɒsi/',
        definition: 'Always telling other people what to do in an unpleasant and domineering manner.',
        example: 'Stop being so bossy and let others share their opinions.',
        examTrap: 'Often confused with "authoritative" (positive leadership). Bossy is always negative.',
      },
      {
        id: 'voc-affectionate',
        word: 'affectionate',
        type: 'adjective',
        lessonNumber: 1,
        lessonName: 'Lesson 1: Personality Traits',
        mk: 'нежен / полн со љубов и топлина',
        phonetic: '/əˈfekʃənət/',
        definition: 'Readily showing affection, warmth, and care through physical hugs or tender words.',
        example: 'Our puppy is extremely affectionate with children.',
      },
      {
        id: 'voc-stocky',
        word: 'stocky',
        type: 'adjective',
        lessonNumber: 1,
        lessonName: 'Lesson 1: Physical Appearance',
        mk: 'набиен / цврсто граден',
        phonetic: '/ˈstɒki/',
        definition: 'Broad, sturdy, short, and solidly built body frame.',
        example: 'He is a stocky rugby player with broad shoulders.',
        examTrap: 'Do not confuse with "overweight". Stocky refers to a solid, muscular bone structure.',
      },
      {
        id: 'voc-eccentric',
        word: 'eccentric',
        type: 'adjective',
        lessonNumber: 1,
        lessonName: 'Lesson 1: Personality Traits',
        mk: 'ексцентричен / чуден и оригинален',
        phonetic: '/ɪkˈsentrɪk/',
        definition: 'Unconventional, slightly strange, but often charmingly original in behavior.',
        example: 'The eccentric professor always wore mismatched brightly colored socks.',
      },
      {
        id: 'voc-spiky',
        word: 'spiky hair',
        type: 'noun phrase',
        lessonNumber: 1,
        lessonName: 'Lesson 1: Physical Appearance',
        mk: 'боцкава коса',
        phonetic: '/ˈspaɪki heə/',
        definition: 'Hair styled with gel into sharp, pointing spikes.',
        example: 'He styled his hair into spiky points for the rock concert.',
      },
    ],
    quickExamTips: [
      'Remember the 4 stative categories: Thoughts (know), Feelings (love), Senses (hear), Possession (have). None of them take -ing in standard exams!',
      'Watch for "think": "I think it is right" (opinion = simple) vs "I am thinking about it" (mental activity right now = continuous).',
      'Pay attention to physical appearance vs personality traits: "stocky" is physical build, "modest" is personality.',
    ],
  },

  // =========================================================================
  // MODULE 2: LESSONS 3 & 4
  // =========================================================================
  {
    id: 'mod-2',
    moduleNumber: 2,
    title: 'Part 2: Friendship Dynamics, Phrasal Verbs & Social Idioms',
    titleMk: 'Дел 2: Пријателства, фразни глаголи и социјални идиоми',
    subtitle: 'Relationship phrasal verbs, green/red flags in friendship, and authentic B1+ collocations & idioms.',
    coveredLessons: 'Lessons 3 & 4',
    lessonsList: [3, 4],
    color: {
      badgeBg: 'bg-emerald-600 text-white',
      accentBorder: 'border-emerald-500',
      headerBg: 'bg-emerald-50/80 border-emerald-200',
      pillBg: 'bg-emerald-100 text-emerald-800',
    },
    summary:
      'Learn how to describe bonds between people: drifting apart, confiding secrets, falling out and making up, and express harmony or conflict using idioms like "break the ice" and "see eye to eye".',
    summaryMk:
      'Научи како се опишуваат релации меѓу луѓе: оддалечување, споделување тајни, караници и помирувања, и идиоми како "крши мраз" и "се согласува целосно".',
    grammarRules: [
      {
        id: 'rule-phrasal-verbs-friendship',
        lessonNumber: 3,
        lessonName: 'Lesson 3: Phrasal Verbs of Relationships',
        title: 'Relationship Phrasal Verbs & Prepositions',
        titleMk: 'Фразни глаголи за меѓучовечки односи',
        ruleExplanation:
          'Phrasal verbs combine a verb with a particle (preposition or adverb) creating an idiomatic meaning. In friendships, dependent prepositions are crucial: confide IN, fall out WITH, make up WITH, drift APART.',
        formulaOrPattern: 'Verb + Preposition (e.g., confide in + person, fall out with + person)',
        comparisonTable: {
          headerA: 'Phrasal Verb',
          headerB: 'Meaning & Dependent Preposition',
          rows: [
            { itemA: 'confide in someone', itemB: 'Trust someone with your deepest secrets and personal vulnerabilities', note: 'I always confide IN my closest friend.' },
            { itemA: 'drift apart from', itemB: 'Gradually become less close over time as lives take different paths', note: 'After graduation, we slowly drifted APART.' },
            { itemA: 'fall out with someone', itemB: 'Have an intense quarrel or disagreement and stop talking', note: 'They fell OUT over a stupid rumor.' },
            { itemA: 'make up with someone', itemB: 'Forgive each other and restore peace after an argument', note: 'They finally made UP and apologized.' },
            { itemA: 'get on like a house on fire', itemB: 'Immediately become fantastic, enthusiastic friends', note: 'From their very first meeting, they got on like a house on fire.' },
          ],
        },
        examTrap:
          'Preposition mix-up: "confide to" is INCORRECT in English; you confide IN a person. "Fall off" means physically dropping; you fall OUT with a person.',
        examples: [
          {
            correct: 'She needed someone she could confide in.',
            incorrect: 'She needed someone she could confide with.',
            reason: 'Confide requires the dependent preposition IN.',
          },
        ],
      },
    ],
    vocabulary: [
      {
        id: 'voc-break-the-ice',
        word: 'break the ice',
        type: 'idiom',
        lessonNumber: 4,
        lessonName: 'Lesson 4: Social Idioms',
        mk: 'крши мраз / опушта атмосфера меѓу странци',
        phonetic: '/breɪk ði aɪs/',
        definition: 'To relieve social tension and make strangers feel relaxed and comfortable speaking.',
        example: 'A quick name game helped everyone break the ice at the summer camp.',
      },
      {
        id: 'voc-see-eye-to-eye',
        word: 'see eye to eye (with someone)',
        type: 'idiom',
        lessonNumber: 4,
        lessonName: 'Lesson 4: Social Idioms',
        mk: 'се согласува целосно со некого',
        phonetic: '/siː aɪ tuː aɪ/',
        definition: 'To agree completely with someone on a subject or worldview.',
        example: 'My brother and I rarely see eye to eye when discussing football tactics.',
        examTrap: 'Notice the exact wording: "see eye to eye" — do NOT say "see eye with eye" or "see an eye to an eye".',
      },
      {
        id: 'voc-clear-the-air',
        word: 'clear the air',
        type: 'idiom',
        lessonNumber: 4,
        lessonName: 'Lesson 4: Social Idioms',
        mk: 'расчистува недоразбирање / отстранува тензија',
        phonetic: '/klɪər ði eə/',
        definition: 'To discuss a problem openly so that bad feelings or unspoken misunderstandings disappear.',
        example: 'We had an honest conversation over tea to clear the air.',
      },
      {
        id: 'voc-speak-your-mind',
        word: 'speak your mind',
        type: 'idiom',
        lessonNumber: 4,
        lessonName: 'Lesson 4: Social Idioms',
        mk: 'кажува директно што мисли / искрен став',
        phonetic: '/spiːk jɔː maɪnd/',
        definition: 'To state your honest opinion frankly and openly without fear.',
        example: 'A true friend will always speak their mind rather than flatter you falsely.',
      },
      {
        id: 'voc-soulmate',
        word: 'soulmate',
        type: 'noun',
        lessonNumber: 3,
        lessonName: 'Lesson 3: Friendship Dynamics',
        mk: 'сродна душа',
        phonetic: '/ˈsəʊlmeɪt/',
        definition: 'A person ideally suited to another by affinity, mutual understanding, and deep emotional bond.',
        example: 'They have been soulmates since primary school.',
      },
    ],
    quickExamTips: [
      'In multiple choice questions on idioms, check prepositions closely: "confide IN", "see eye TO eye", "house ON fire".',
      'A "green flag" in friendship means healthy behavior (listening, celebrating success); a "red flag" is toxic behavior (gossiping behind backs, jealousy).',
    ],
  },

  // =========================================================================
  // MODULE 3: LESSONS 5, 6, 7 & 8
  // =========================================================================
  {
    id: 'mod-3',
    moduleNumber: 3,
    title: 'Part 3: Present Perfect Aspects, City Travel & Compound Nuances',
    titleMk: 'Дел 3: Перфектни времиња, патувања и сложени придавки',
    subtitle: 'For vs. since, simple vs. continuous duration, aerial transit lexis, compound adjectives, and sensible vs. sensitive.',
    coveredLessons: 'Lessons 5, 6, 7 & 8',
    lessonsList: [5, 6, 7, 8],
    color: {
      badgeBg: 'bg-amber-600 text-white',
      accentBorder: 'border-amber-500',
      headerBg: 'bg-amber-50/80 border-amber-200',
      pillBg: 'bg-amber-100 text-amber-800',
    },
    summary:
      'Master the rules of the Present Perfect: for (duration) vs. since (starting point), completed results vs. ongoing continuous actions, compound adjective hyphenation before nouns, and distinguishing confusing false friends like sensible and sensitive.',
    summaryMk:
      'Совладај Present Perfect (for наспроти since), сложени придавки со цртичка (down-to-earth) и разликувај зборови што лесно се мешаат (sensible наспроти sensitive).',
    grammarRules: [
      {
        id: 'rule-for-vs-since',
        lessonNumber: 5,
        lessonName: 'Lesson 5: Time Markers in the Present Perfect',
        title: 'FOR (Duration of Time) vs. SINCE (Specific Starting Point)',
        titleMk: 'FOR (времетраење) наспроти SINCE (почетна точка во времето)',
        ruleExplanation:
          'In the Present Perfect, "FOR" is used with a period or duration of time (counting hours, days, years). "SINCE" is used with a specific starting date, year, time, or past event point.',
        formulaOrPattern: 'FOR + Period (for 3 years, for 2 hours) | SINCE + Starting Point (since 2021, since Monday, since 9 AM)',
        comparisonTable: {
          headerA: 'FOR (Duration / Quantity)',
          headerB: 'SINCE (Starting Point / Moment)',
          rows: [
            { itemA: 'for ten minutes', itemB: 'since 10:15 AM', note: 'Minutes = duration vs clock time = point' },
            { itemA: 'for five days', itemB: 'since last Wednesday', note: 'Days counted vs specific weekday' },
            { itemA: 'for two centuries', itemB: 'since 1800', note: 'Duration span vs landmark year' },
            { itemA: 'for a long time / for ages', itemB: 'since childhood / since we met', note: 'Idiomatic duration vs milestone event' },
          ],
        },
        examTrap:
          'NEVER say "since three years". In English, if it is a number of years, you MUST use "FOR three years"!',
        examples: [
          {
            correct: 'She has lived in Skopje for six years.',
            incorrect: 'She has lived in Skopje since six years.',
            reason: 'Six years is a duration of time, requiring FOR.',
          },
          {
            correct: 'He has worked here since October.',
            incorrect: 'He has worked here for October.',
            reason: 'October is a specific starting month, requiring SINCE.',
          },
        ],
      },
      {
        id: 'rule-compound-hyphen',
        lessonNumber: 7,
        lessonName: 'Lesson 7: Compound Adjectives',
        title: 'Compound Adjectives & Hyphenation Rule Before Nouns',
        titleMk: 'Сложени придавки и правило за цртичка пред именка',
        ruleExplanation:
          'When two or more words act together as a single adjective before a noun, connect them with a hyphen to avoid confusion. If the compound comes after the noun (as a predicate), the hyphen is usually omitted.',
        formulaOrPattern: 'Hyphenated before noun: "a down-to-earth person" | No hyphen after: "His attitude is down to earth"',
        examTrap:
          'In test gap-fills, check if the noun follows: "well-dressed gentleman" (with hyphen) vs "The gentleman was well dressed" (no hyphen).',
        examples: [
          {
            correct: 'He is an open-minded student.',
            incorrect: 'He is an open minded student.',
            reason: 'Compound adjective directly modifying noun "student" requires a hyphen.',
          },
        ],
      },
      {
        id: 'rule-sensible-sensitive',
        lessonNumber: 8,
        lessonName: 'Lesson 8: Tricky Nuance Pairs',
        title: 'Sensible (Practical Judgement) vs. Sensitive (Easily Hurt / Perceptive)',
        titleMk: 'Sensible (разумен, практичен) наспроти Sensitive (чувствителен)',
        ruleExplanation:
          'This is the most notorious false friend for Macedonian speakers! Sensible means having common sense, practical wisdom, and sound judgement (разумен). Sensitive means easily hurt by criticism or having deep emotional empathy (чувствителен).',
        examTrap:
          'Macedonian "сензитивен / чувствителен" translates to SENSITIVE, NOT sensible! A person who takes an umbrella because of rain is SENSIBLE.',
        examples: [
          {
            correct: 'It was sensible to save money for an emergency.',
            incorrect: 'It was sensitive to save money for an emergency.',
            reason: 'Saving money shows practical good sense (sensible).',
          },
          {
            correct: 'He is very sensitive to criticism and cries easily.',
            incorrect: 'He is very sensible to criticism and cries easily.',
            reason: 'Being easily hurt emotionally is sensitive.',
          },
        ],
      },
    ],
    vocabulary: [
      {
        id: 'voc-down-to-earth',
        word: 'down-to-earth',
        type: 'compound adjective',
        lessonNumber: 7,
        lessonName: 'Lesson 7: Personality Compounds',
        mk: 'приземен / скромен и практичен',
        phonetic: '/ˌdaʊn tuː ˈɜːθ/',
        definition: 'Practical, realistic, unpretentious, and sensible without bragging.',
        example: 'Despite earning millions, the musician remains completely down-to-earth.',
      },
      {
        id: 'voc-open-minded',
        word: 'open-minded',
        type: 'compound adjective',
        lessonNumber: 7,
        lessonName: 'Lesson 7: Personality Compounds',
        mk: 'со отворен ум / толерантен кон нови идеи',
        phonetic: '/ˌəʊpən ˈmaɪndɪd/',
        definition: 'Willing to consider, respect, and welcome new ideas and different opinions.',
        example: 'An open-minded traveler enjoys learning local customs without judgement.',
      },
      {
        id: 'voc-jet-lag',
        word: 'jet lag',
        type: 'noun',
        lessonNumber: 6,
        lessonName: 'Lesson 6: Airport & Travel Lexis',
        mk: 'замор од промена на временски зони',
        phonetic: '/ˈdʒet læɡ/',
        definition: 'Extreme fatigue and confusion caused by traveling rapidly across several time zones.',
        example: 'After a 12-hour flight from Tokyo to London, I suffered from severe jet lag.',
      },
      {
        id: 'voc-cold-hearted',
        word: 'cold-hearted',
        type: 'compound adjective',
        lessonNumber: 7,
        lessonName: 'Lesson 7: Personality Compounds',
        mk: 'ладнокрвен / без сочувство и топлина',
        phonetic: '/ˌkəʊld ˈhɑːtɪd/',
        definition: 'Lacking warmth, kindness, or sympathy towards others.',
        example: 'Only a cold-hearted person would ignore an abandoned kitten in the rain.',
      },
    ],
    quickExamTips: [
      'FOR = duration ("for 10 years", "for 2 days"). SINCE = starting point ("since Monday", "since 2018").',
      'Remember: Sensible = Common sense (разумен). Sensitive = Feelings (чувствителен).',
      'Hyphens in compound adjectives: Use a hyphen when placed BEFORE the noun ("a good-looking actor"), but omit when after ("the actor is good looking").',
    ],
  },

  // =========================================================================
  // MODULE 4: LESSONS 9, 10, 11, 12, 13 & 14
  // =========================================================================
  {
    id: 'mod-4',
    moduleNumber: 4,
    title: 'Part 4: Register Etiquette, Extreme Adjectives & Cultural Heritage',
    titleMk: 'Дел 4: Регистар на писма, екстремни придавки и културно наследство',
    subtitle: 'Formal vs. informal invitations, RSVP protocol, gradable vs. extreme adjectives with intensifiers, and UK/Wales heritage.',
    coveredLessons: 'Lessons 9, 11 & 13',
    lessonsList: [9, 10, 11, 12, 13, 14],
    color: {
      badgeBg: 'bg-purple-600 text-white',
      accentBorder: 'border-purple-500',
      headerBg: 'bg-purple-50/80 border-purple-200',
      pillBg: 'bg-purple-100 text-purple-800',
    },
    summary:
      'Learn the protocol of written invitations (formal formulas, RSVP, letter closings), master the pairing of extreme adjectives with non-gradable intensifiers (absolutely furious, NOT very furious), and recognize cultural emblems of the UK and Wales.',
    summaryMk:
      'Научи етикета за покани (формални/неформални формули, RSVP, завршетоци Yours sincerely/faithfully), екстремни придавки (absolutely freezing) и културни симболи на Британија и Велс.',
    grammarRules: [
      {
        id: 'rule-letter-closings',
        lessonNumber: 9,
        lessonName: 'Lesson 9: The Art of Invitation & Register',
        title: 'Formal Letter Closings: Yours sincerely vs. Yours faithfully',
        titleMk: 'Формални завршетоци: Yours sincerely наспроти Yours faithfully',
        ruleExplanation:
          'In British English formal correspondence, the closing depends strictly on whether you know the recipient\'s name in the salutation. If you open with the person\'s name (Dear Mr. Smith / Dear Dr. Watson), you close with "Yours sincerely". If you open without a name (Dear Sir or Madam / Dear Sirs), you close with "Yours faithfully".',
        formulaOrPattern: 'Named (Dear Ms. Davis) -> Yours sincerely | Unnamed (Dear Sir/Madam) -> Yours faithfully',
        comparisonTable: {
          headerA: 'Salutation Opening',
          headerB: 'Required Formal Closing',
          rows: [
            { itemA: 'Dear Mr. Jones / Dear Mrs. Davis', itemB: 'Yours sincerely,', note: 'Name known = sincerely' },
            { itemA: 'Dear Sir or Madam', itemB: 'Yours faithfully,', note: 'Name unknown = faithfully' },
            { itemA: 'Hi Mark / Dear Emma (Informal)', itemB: 'Best wishes / Warm regards / All the best,', note: 'Casual friendship register' },
          ],
        },
        examTrap:
          'Memory hook: "S" does NOT go with "S" (Sir does NOT take sincerely!). Dear Sir = Yours faithfully.',
        examples: [
          {
            correct: 'Dear Sir or Madam, ... Yours faithfully,',
            incorrect: 'Dear Sir or Madam, ... Yours sincerely,',
            reason: 'When the recipient is addressed by title without a name, British etiquette requires Yours faithfully.',
          },
        ],
      },
      {
        id: 'rule-extreme-adjectives',
        lessonNumber: 11,
        lessonName: 'Lesson 11: Extreme Adjectives & Intensifiers',
        title: 'Gradable vs. Extreme (Non-Gradable) Adjectives & Intensifiers',
        titleMk: 'Степенувани наспроти Екстремни придавки и засилувачи',
        ruleExplanation:
          'Standard (gradable) adjectives can be intensified with "very, quite, extremely" (very cold, very angry, very big). Extreme (non-gradable) adjectives already contain the meaning of "very" in themselves (freezing = very cold, furious = very angry, huge = very big). Therefore, they CANNOT be modified by "very"; they must take "absolutely, completely, totally".',
        formulaOrPattern: 'VERY + Base Adjective (very tired) | ABSOLUTELY + Extreme Adjective (absolutely exhausted)',
        comparisonTable: {
          headerA: 'Base Adjective (+ very / quite)',
          headerB: 'Extreme Adjective (+ absolutely / totally)',
          rows: [
            { itemA: 'cold', itemB: 'freezing', note: 'absolutely freezing (NOT: very freezing)' },
            { itemA: 'hot', itemB: 'boiling', note: 'absolutely boiling (NOT: very boiling)' },
            { itemA: 'tired', itemB: 'exhausted', note: 'absolutely exhausted (NOT: very exhausted)' },
            { itemA: 'angry', itemB: 'furious', note: 'absolutely furious (NOT: very furious)' },
            { itemA: 'small', itemB: 'tiny', note: 'absolutely tiny (NOT: very tiny)' },
            { itemA: 'funny', itemB: 'hilarious', note: 'absolutely hilarious (NOT: very hilarious)' },
          ],
        },
        examTrap:
          'Common test trap: "The room was *very freezing*." -> WRONG! Correct: "The room was *absolutely freezing*" or "very cold".',
        examples: [
          {
            correct: 'I was absolutely exhausted after the exam.',
            incorrect: 'I was very exhausted after the exam.',
            reason: 'Exhausted is an extreme adjective; it takes absolutely, not very.',
          },
        ],
      },
    ],
    vocabulary: [
      {
        id: 'voc-rsvp',
        word: 'RSVP',
        type: 'abbreviation',
        lessonNumber: 9,
        lessonName: 'Lesson 9: Invitations & Register',
        mk: 'потврдете присуство',
        phonetic: '/ˌɑːr es viː ˈpiː/',
        definition: 'Acronym for French "Répondez s\'il vous plaît" (Please reply), used on invitations requesting attendance confirmation.',
        example: 'Please RSVP by October 15th so we can finalize the catering numbers.',
      },
      {
        id: 'voc-cordially-invited',
        word: 'cordially invited',
        type: 'formal phrase',
        lessonNumber: 9,
        lessonName: 'Lesson 9: Invitations & Register',
        mk: 'срдечно поканети (церемонијален тон)',
        phonetic: '/ˈkɔːdiəli ɪnˈvaɪtɪd/',
        definition: 'A ceremonial formal formula used on official gala, wedding, or graduation invitations.',
        example: 'You are cordially invited to the annual university awards ceremony.',
      },
      {
        id: 'voc-daffodil',
        word: 'daffodil & red dragon',
        type: 'cultural symbols',
        lessonNumber: 13,
        lessonName: 'Lesson 13: Cultural Heritage & Wales',
        mk: 'жолт нарцис и црвен змеј (симболи на Велс)',
        phonetic: '/ˈdæfədɪl/',
        definition: 'The official national floral and heraldic symbols of Wales (Cymru).',
        example: 'The yellow daffodil is proudly worn on St David\'s Day in Wales.',
      },
    ],
    quickExamTips: [
      'Extreme adjectives rule: Never use "very" with freezing, furious, exhausted, boiling, tiny, or hilarious. Use ABSOLUTELY!',
      'Letter closing rule: Dear Mr. Jones -> Yours sincerely. Dear Sir/Madam -> Yours faithfully.',
      'RSVP stands for "Répondez s\'il vous plaît" and means reply to confirm attendance.',
    ],
  },

  // =========================================================================
  // MODULE 5: LESSONS 15, 16 & 17
  // =========================================================================
  {
    id: 'mod-5',
    moduleNumber: 5,
    title: 'Part 5: Suffix Morphology, Preference Gerunds & Spoken Debate',
    titleMk: 'Дел 5: Суфикси, герунди за преференции и дипломатска дебата',
    subtitle: 'Noun/adjective suffixes, preference intensity scale, gerund spelling transformations, and diplomatic debate strategies.',
    coveredLessons: 'Lessons 15, 16 & 17',
    lessonsList: [15, 16, 17],
    color: {
      badgeBg: 'bg-rose-600 text-white',
      accentBorder: 'border-rose-500',
      headerBg: 'bg-rose-50/80 border-rose-200',
      pillBg: 'bg-rose-100 text-rose-800',
    },
    summary:
      'Learn how word forms transform via derivational suffixes (-ment, -tion, -ness), express exact preference nuances using gerunds (-ing) across the intensity spectrum (adore -> don\'t mind -> loathe), apply CVC consonant doubling spelling rules, and construct diplomatic spoken arguments using the P.E.E. formula.',
    summaryMk:
      'Трансформација на зборови преку суфикси, скала на преференции со герунди (adore, don\'t mind, can\'t stand), правописни правила за -ing и структура за дебата P.E.E.',
    grammarRules: [
      {
        id: 'rule-suffix-formation',
        lessonNumber: 15,
        lessonName: 'Lesson 15: Suffix Morphology & Word Formation',
        title: 'Suffix Morphology for Nouns and Adjectives',
        titleMk: 'Творба на именки и придавки со суфикси',
        ruleExplanation:
          'Derivational suffixes change the part of speech of base words. Common noun suffixes include -ment (govern -> government), -tion (inform -> information), -ness (happy -> happiness), and -ity (active -> activity). Adjective suffixes include -ful (hope -> hopeful), -less (hope -> hopeless), and -able (rely -> reliable).',
        formulaOrPattern: 'Verb/Adj + Suffix = New Part of Speech (e.g., develop + ment = development)',
        comparisonTable: {
          headerA: 'Suffix & Type',
          headerB: 'Base Word -> Transformed Word (with spelling change)',
          rows: [
            { itemA: '-ness (Adj -> Noun)', itemB: 'happy -> happiness (y changes to i)', note: 'lonely -> loneliness' },
            { itemA: '-ment (Verb -> Noun)', itemB: 'achieve -> achievement, disappoint -> disappointment', note: 'Creates abstract noun of action' },
            { itemA: '-tion / -sion (Verb -> Noun)', itemB: 'celebrate -> celebration (drop final -e)', note: 'pollute -> pollution' },
            { itemA: '-ity (Adj -> Noun)', itemB: 'generous -> generosity, creative -> creativity', note: 'Stresses preceding syllable' },
          ],
        },
        examTrap:
          'Spelling trap: Words ending in consonant + y change "y" to "i" before adding -ness (happy -> happiness, NOT happyness).',
        examples: [
          {
            correct: 'Her kindness and happiness touched everyone.',
            incorrect: 'Her kindity and happyness touched everyone.',
            reason: 'Kind takes -ness (kindness); happy changes y to i before -ness (happiness).',
          },
        ],
      },
      {
        id: 'rule-gerund-spelling-cvc',
        lessonNumber: 16,
        lessonName: 'Lesson 16: Preference Gerunds & Spelling Rules',
        title: 'Gerund (-ing) Spelling Transformations & CVC Doubling Rule',
        titleMk: 'Правописни правила за герунд (-ing) и CVC удвојување',
        ruleExplanation:
          'When forming gerunds: 1. Single-syllable verbs ending in Consonant-Vowel-Consonant (CVC) with a short vowel double the final consonant (get -> getting, run -> running, swim -> swimming). 2. Verbs ending in silent -e drop the -e before -ing (make -> making, ride -> riding). 3. Verbs ending in -ie change -ie to -y (lie -> lying, die -> dying).',
        formulaOrPattern: 'CVC: double consonant (swim -> swimming) | Silent -e: drop e (write -> writing) | -ie -> -ying (tie -> tying)',
        comparisonTable: {
          headerA: 'Base Verb',
          headerB: 'Gerund Spelling',
          rows: [
            { itemA: 'get (CVC)', itemB: 'getting (double t)', note: 'Short vowel + single consonant' },
            { itemA: 'make (silent e)', itemB: 'making (drop e)', note: 'Never keep silent e' },
            { itemA: 'lie (ends in ie)', itemB: 'lying (-ie changes to -y)', note: 'lie -> lying, die -> dying' },
            { itemA: 'study (consonant + y)', itemB: 'studying (keep y)', note: 'Never drop y before -ing' },
          ],
        },
        examTrap:
          'Do NOT double consonants for two vowels: "clean" -> "cleaning" (ea is two vowels). Do NOT double w, x, y: "snow" -> "snowing".',
        examples: [
          {
            correct: 'She is getting used to studying online.',
            incorrect: 'She is geting used to studing online.',
            reason: 'Get doubles t (getting); study keeps the y (studying).',
          },
        ],
      },
      {
        id: 'rule-pee-debate-structure',
        lessonNumber: 17,
        lessonName: 'Lesson 17: Speaking, Debating & Expressing Opinions',
        title: 'The P.E.E. Argument Structure & Diplomatic Debate Bridges',
        titleMk: 'P.E.E. структура за аргументација и дипломатски мостови',
        ruleExplanation:
          'Effective B1+ speakers organize arguments using the P.E.E. structure: P = Point (state your claim clearly), E = Explanation (explain the logical reasons why), E = Example (provide a real-life instance or evidence). In civil debate, never bluntly dismiss others ("You are wrong!"); instead, use diplomatic concessions ("I see your point, but on the flip side...") before presenting your rebuttal.',
        formulaOrPattern: 'P (Point) + E (Explanation) + E (Example) | Concede: "I see your point, but on the flip side..."',
        examTrap:
          'Blunt vs Diplomatic: In exam speaking and writing, blunt statements like "That is totally stupid" lose points. Diplomatic counters like "While that may be true in some cases, we must also consider..." score top marks.',
        examples: [
          {
            correct: 'I take your point, but on the other hand, we must weigh the environmental costs.',
            incorrect: 'You are completely wrong about the environment.',
            reason: 'Diplomatic acknowledgment followed by a counter-argument demonstrates mature B1+ proficiency.',
          },
        ],
      },
    ],
    vocabulary: [
      {
        id: 'voc-loathe',
        word: 'loathe',
        type: 'verb (strong preference)',
        lessonNumber: 16,
        lessonName: 'Lesson 16: Preference Intensity Scale',
        mk: 'презира / мрази со гадење',
        phonetic: '/ləʊð/',
        definition: 'To feel intense dislike, disgust, or hatred towards something.',
        example: 'I absolutely loathe doing the dishes after large dinner parties.',
        examTrap: 'Ranked at the extreme negative end of the preference scale (below "hate" and "can\'t stand").',
      },
      {
        id: 'voc-dont-mind',
        word: "don't mind",
        type: 'phrase (neutral preference)',
        lessonNumber: 16,
        lessonName: 'Lesson 16: Preference Intensity Scale',
        mk: 'не ми пречи / неутрален став',
        phonetic: '/dəʊnt maɪnd/',
        definition: 'To feel neutral about something; it causes no objection or annoyance.',
        example: 'I don\'t mind walking to work when the weather is crisp and sunny.',
      },
      {
        id: 'voc-flip-side',
        word: 'on the flip side',
        type: 'debate signpost',
        lessonNumber: 17,
        lessonName: 'Lesson 17: Spoken Debate & Opinions',
        mk: 'од друга страна / од спротивниот аспект',
        phonetic: '/ɒn ðə flɪp saɪd/',
        definition: 'Looking at the alternative, contrasting perspective of an argument.',
        example: 'Online learning is flexible, but on the flip side, it requires strict self-discipline.',
      },
      {
        id: 'voc-firmly-convinced',
        word: "I'm firmly convinced that...",
        type: 'opinion formula',
        lessonNumber: 17,
        lessonName: 'Lesson 17: Expressing Opinions',
        mk: 'цврсто сум убеден дека...',
        phonetic: '/aɪm ˈfɜːmli kənˈvɪnst ðæt/',
        definition: 'A confident, assertive phrase used to introduce a strongly held belief or stance.',
        example: 'I am firmly convinced that reading fiction enhances emotional empathy.',
      },
    ],
    quickExamTips: [
      'P.E.E. formula stands for Point, Explanation, Example. Use it whenever asked to justify an opinion!',
      'CVC doubling rule applies to single-syllable verbs with a short vowel: get -> getting, run -> running, stop -> stopping.',
      'Preference verbs like adore, love, like, don\'t mind, can\'t stand, hate, and loathe are followed by either a noun or a gerund (-ing).',
    ],
  },
];

export const HIGH_YIELD_CHEAT_SHEET = [
  {
    category: 'Stative Verbs (No -ing)',
    rule: 'Never use in continuous aspect',
    examples: 'know, believe, understand, love, hate, smell, have (possession)',
    trap: 'Say "I understand", NOT "I am understanding". Say "He has a dog", NOT "is having".',
  },
  {
    category: 'Present Perfect Time Markers',
    rule: 'FOR = duration of time | SINCE = specific starting point',
    examples: 'for 5 years, for 3 hours | since Monday, since 2020, since 9:00 AM',
    trap: 'Never say "since three years". Use "for three years".',
  },
  {
    category: 'Compound Adjective Hyphens',
    rule: 'Hyphenate when placed BEFORE a noun',
    examples: 'an open-minded person, a down-to-earth friend, well-dressed guest',
    trap: 'No hyphen when used after the verb: "The student is open minded."',
  },
  {
    category: 'Sensible vs. Sensitive',
    rule: 'Sensible = practical judgement (разумен) | Sensitive = easily hurt feelings (чувствителен)',
    examples: 'Sensible shoes / sensible choice | Sensitive skin / sensitive to criticism',
    trap: 'Macedonian "сензитивен" translates to sensitive, NOT sensible!',
  },
  {
    category: 'Extreme Adjectives & Intensifiers',
    rule: 'Base adjectives take VERY; extreme adjectives take ABSOLUTELY',
    examples: 'very cold / absolutely freezing, very tired / absolutely exhausted',
    trap: 'Never say "very freezing" or "very furious".',
  },
  {
    category: 'Letter Closings Protocol',
    rule: 'Name known -> Yours sincerely | Name unknown (Dear Sir/Madam) -> Yours faithfully',
    examples: 'Dear Mr. Green -> Yours sincerely | Dear Sir or Madam -> Yours faithfully',
    trap: '"Sir" does NOT match "sincerely". Dear Sir = faithfully.',
  },
  {
    category: 'Gerund Spelling (CVC Doubling)',
    rule: 'One syllable + short vowel + consonant = double the letter before -ing',
    examples: 'get -> getting, swim -> swimming, run -> running, stop -> stopping',
    trap: 'Silent e drops: make -> making. ie becomes y: lie -> lying.',
  },
  {
    category: 'The P.E.E. Debate Formula',
    rule: 'Point (State claim) + Explanation (Why) + Example (Evidence)',
    examples: 'P: Homework should be limited. E: Because sleep is vital. E: For instance, students with 8 hours sleep score 15% higher.',
    trap: 'Do not just state an opinion without giving the explanation and example.',
  },
];
