export interface RevisionSortingItem {
  id: string;
  word: string;
  category: 'grammar-aspects' | 'friendship-idioms' | 'nuances-suffixes' | 'register-debate';
  hintMk: string;
  lessonTag: string;
}

export interface RevisionSortingCategory {
  id: 'grammar-aspects' | 'friendship-idioms' | 'nuances-suffixes' | 'register-debate';
  label: string;
  labelMk: string;
  description: string;
  colorClass: string;
}

export interface RevisionTransformationItem {
  id: number;
  lessonTag: string;
  incorrectSentence: string;
  errorWordOrPhrase: string;
  targetCorrection: string;
  multipleChoiceOptions: string[];
  correctOptionIndex: number;
  ruleExplanation: string;
  hintMk: string;
  points: number;
}

export interface RevisionSpeedMatchItem {
  id: string;
  term: string;
  lessonTag: string;
  category: string;
  mkMeaning: string;
  definition: string;
}

export interface RevisionClozeParagraph {
  id: string;
  colorName: string;
  badgeBg: string;
  badgeText: string;
  gapKey: string;
  textBefore: string;
  targetAnswer: string;
  textAfter: string;
  explanation: string;
}

export const REVISION_SORTING_CATEGORIES: RevisionSortingCategory[] = [
  {
    id: 'grammar-aspects',
    label: 'Grammar & Aspects',
    labelMk: 'Граматика и глаголски аспекти',
    description: 'Stative verbs (no -ing), for vs since, gerund CVC doubling, compound hyphens before nouns',
    colorClass: 'border-blue-500 bg-blue-50 text-blue-950',
  },
  {
    id: 'friendship-idioms',
    label: 'Friendship & Idioms',
    labelMk: 'Пријателства и социјални идиоми',
    description: 'Break the ice, see eye to eye, confide in, drift apart, get on like a house on fire',
    colorClass: 'border-emerald-500 bg-emerald-50 text-emerald-950',
  },
  {
    id: 'nuances-suffixes',
    label: 'Suffixes & Nuances',
    labelMk: 'Суфикси и јазични нијанси',
    description: 'Sensible vs sensitive, suffix -ness/-ment, extreme adjectives with absolutely, travel lexis',
    colorClass: 'border-amber-500 bg-amber-50 text-amber-950',
  },
  {
    id: 'register-debate',
    label: 'Register & Debate',
    labelMk: 'Регистар, преференции и дебата',
    description: 'Yours faithfully, RSVP protocol, preference scale (loathe/adore), P.E.E. formula, on the flip side',
    colorClass: 'border-purple-500 bg-purple-50 text-purple-950',
  },
];

export const REVISION_SORTING_ITEMS: RevisionSortingItem[] = [
  {
    id: 's1',
    word: 'stative verbs (no -ing form)',
    category: 'grammar-aspects',
    hintMk: 'Глаголи на состојба: know, believe, understand, have',
    lessonTag: 'Lesson 2',
  },
  {
    id: 's2',
    word: 'for (duration) vs since (starting point)',
    category: 'grammar-aspects',
    hintMk: 'for 5 years наспроти since Monday',
    lessonTag: 'Lesson 5',
  },
  {
    id: 's3',
    word: 'CVC doubling rule (get -> getting)',
    category: 'grammar-aspects',
    hintMk: 'Удвојување крајна согласка кај едносложни глаголи',
    lessonTag: 'Lesson 16',
  },
  {
    id: 's4',
    word: 'hyphen before noun (open-minded student)',
    category: 'grammar-aspects',
    hintMk: 'Цртичка кај сложени придавки пред именка',
    lessonTag: 'Lesson 7',
  },
  {
    id: 's5',
    word: 'break the ice with strangers',
    category: 'friendship-idioms',
    hintMk: 'Крши мраз / релаксира социјална напнатост',
    lessonTag: 'Lesson 4',
  },
  {
    id: 's6',
    word: 'see eye to eye (agree completely)',
    category: 'friendship-idioms',
    hintMk: 'Се согласува со некого за нешто',
    lessonTag: 'Lesson 4',
  },
  {
    id: 's7',
    word: 'confide in a soulmate',
    category: 'friendship-idioms',
    hintMk: 'Доверува тајни на сродна душа',
    lessonTag: 'Lesson 3',
  },
  {
    id: 's8',
    word: 'drift apart over the years',
    category: 'friendship-idioms',
    hintMk: 'Постепено се оддалечува од пријател',
    lessonTag: 'Lesson 3',
  },
  {
    id: 's9',
    word: 'get on like a house on fire',
    category: 'friendship-idioms',
    hintMk: 'Веднаш се спријателува со огромен ентузијазам',
    lessonTag: 'Lesson 3',
  },
  {
    id: 's10',
    word: 'sensible (practical) vs sensitive',
    category: 'nuances-suffixes',
    hintMk: 'Разумен/практичен наспроти чувствителен',
    lessonTag: 'Lesson 8',
  },
  {
    id: 's11',
    word: 'noun suffixes (-ness, -ment, -tion)',
    category: 'nuances-suffixes',
    hintMk: 'Суфикси за именки: happiness, achievement',
    lessonTag: 'Lesson 15',
  },
  {
    id: 's12',
    word: 'absolutely freezing / exhausted',
    category: 'nuances-suffixes',
    hintMk: 'Екстремни придавки со засилувач absolutely (не very)',
    lessonTag: 'Lesson 11',
  },
  {
    id: 's13',
    word: 'jet lag after long-haul flights',
    category: 'nuances-suffixes',
    hintMk: 'Замор од промена на временски зони при летење',
    lessonTag: 'Lesson 6',
  },
  {
    id: 's14',
    word: 'Yours faithfully (Dear Sir or Madam)',
    category: 'register-debate',
    hintMk: 'Формален завршеток кога не го знаеш презимето',
    lessonTag: 'Lesson 9',
  },
  {
    id: 's15',
    word: 'RSVP by the deadline',
    category: 'register-debate',
    hintMk: 'Потврди присуство на покана (Répondez s\'il vous plaît)',
    lessonTag: 'Lesson 9',
  },
  {
    id: 's16',
    word: 'can\'t stand / loathe doing chores',
    category: 'register-debate',
    hintMk: 'Скала на интензивна одбивност проследена со герунд',
    lessonTag: 'Lesson 16',
  },
  {
    id: 's17',
    word: 'P.E.E. formula (Point, Explanation, Example)',
    category: 'register-debate',
    hintMk: 'Структура за усна аргументација и дебата',
    lessonTag: 'Lesson 17',
  },
  {
    id: 's18',
    word: 'on the flip side (conceding bridge)',
    category: 'register-debate',
    hintMk: 'Дипломатска фраза: Од друга страна / спротивниот аспект',
    lessonTag: 'Lesson 17',
  },
  {
    id: 's19',
    word: 'down-to-earth & stocky build',
    category: 'friendship-idioms',
    hintMk: 'Приземен карактер и набиена телесна градба',
    lessonTag: 'Lesson 1 & 7',
  },
  {
    id: 's20',
    word: 'cordially invited to the gala',
    category: 'register-debate',
    hintMk: 'Срдечно поканети (церемонијална формула)',
    lessonTag: 'Lesson 9',
  },
];

export const REVISION_TRANSFORMATION_ITEMS: RevisionTransformationItem[] = [
  {
    id: 1,
    lessonTag: 'Lesson 2: Stative Verbs',
    incorrectSentence: 'Right now, I am understanding the grammar lesson perfectly.',
    errorWordOrPhrase: 'am understanding',
    targetCorrection: 'understand',
    multipleChoiceOptions: ['understand', 'am understanding', 'was understanding', 'have understood'],
    correctOptionIndex: 0,
    ruleExplanation: 'Understand is a stative verb of mental condition and cannot be used in continuous aspect (-ing). Use the Present Simple.',
    hintMk: 'Глаголот understand е глагол на состојба и никогаш нема -ing форма.',
    points: 2.5,
  },
  {
    id: 2,
    lessonTag: 'Lesson 5: Present Perfect Time Markers',
    incorrectSentence: 'She has been living in London since four months.',
    errorWordOrPhrase: 'since four months',
    targetCorrection: 'for four months',
    multipleChoiceOptions: ['for four months', 'since four months', 'during four months', 'from four months'],
    correctOptionIndex: 0,
    ruleExplanation: 'Four months is a duration/period of time, which requires the preposition FOR, not since.',
    hintMk: 'За времетраење се користи FOR (for 4 months), а SINCE само за почетна точка.',
    points: 2.5,
  },
  {
    id: 3,
    lessonTag: 'Lesson 11: Extreme Adjectives',
    incorrectSentence: 'It was very freezing in the mountains yesterday.',
    errorWordOrPhrase: 'very freezing',
    targetCorrection: 'absolutely freezing',
    multipleChoiceOptions: ['very freezing', 'absolutely freezing', 'more freezing', 'so much freezing'],
    correctOptionIndex: 1,
    ruleExplanation: 'Freezing is an extreme adjective that already means "very cold". It must be modified by non-gradable intensifiers like ABSOLUTELY, not very.',
    hintMk: 'Екстремните придавки бараат absolutely, никогаш very.',
    points: 2.5,
  },
  {
    id: 4,
    lessonTag: 'Lesson 8: Sensible vs. Sensitive',
    incorrectSentence: 'It was sensitive of him to pack an extra jacket in case it rained.',
    errorWordOrPhrase: 'sensitive',
    targetCorrection: 'sensible',
    multipleChoiceOptions: ['sensible', 'sensitive', 'sensibility', 'sensational'],
    correctOptionIndex: 0,
    ruleExplanation: 'Sensible means practical and showing good judgement (разумен). Sensitive means easily hurt emotionally (чувствителен). Packing an umbrella or jacket is sensible.',
    hintMk: 'Sensible = разумен и практичен, додека sensitive = чувствителен.',
    points: 2.5,
  },
  {
    id: 5,
    lessonTag: 'Lesson 16: Gerund Spelling Rules',
    incorrectSentence: 'He is geting tired of makeing the same mistakes.',
    errorWordOrPhrase: 'geting / makeing',
    targetCorrection: 'getting / making',
    multipleChoiceOptions: ['getting / making', 'geting / makeing', 'getting / makeing', 'geting / making'],
    correctOptionIndex: 0,
    ruleExplanation: 'Get is a CVC single-syllable verb so it doubles the final t (getting). Make ends in silent -e, which drops before -ing (making).',
    hintMk: 'Get ја удвојува согласката (getting), а make го губи тивкото -e (making).',
    points: 2.5,
  },
  {
    id: 6,
    lessonTag: 'Lesson 7: Compound Adjective Hyphenation',
    incorrectSentence: 'She is a very open minded person who respects differing views.',
    errorWordOrPhrase: 'open minded person',
    targetCorrection: 'open-minded person',
    multipleChoiceOptions: ['open-minded person', 'open minded person', 'openly minded person', 'opened-mind person'],
    correctOptionIndex: 0,
    ruleExplanation: 'When compound adjectives appear before the noun they modify, they must be hyphenated: "an open-minded person".',
    hintMk: 'Сложените придавки пред именка се пишуваат со цртичка (open-minded).',
    points: 2.5,
  },
  {
    id: 7,
    lessonTag: 'Lesson 9: Formal Letter Closings',
    incorrectSentence: 'Dear Sir or Madam, ... Yours sincerely, Elena Peterson',
    errorWordOrPhrase: 'Yours sincerely',
    targetCorrection: 'Yours faithfully',
    multipleChoiceOptions: ['Yours faithfully', 'Yours sincerely', 'Yours friendly', 'Best regards'],
    correctOptionIndex: 0,
    ruleExplanation: 'When addressing someone without their name (Dear Sir or Madam), the correct formal British letter closing is "Yours faithfully".',
    hintMk: 'Dear Sir or Madam секогаш завршува со Yours faithfully.',
    points: 2.5,
  },
  {
    id: 8,
    lessonTag: 'Lesson 17: Diplomatic Disagreement',
    incorrectSentence: 'During the debate he yelled: "You are completely wrong and stupid!"',
    errorWordOrPhrase: 'You are completely wrong',
    targetCorrection: 'I see what you mean, but on the flip side...',
    multipleChoiceOptions: [
      'I see what you mean, but on the flip side...',
      'You are completely wrong and stupid!',
      'I don’t care about your argument at all.',
      'Stop speaking right now.',
    ],
    correctOptionIndex: 0,
    ruleExplanation: 'In civilized B1+ debate, speakers use diplomatic bridges that acknowledge the other point before offering a polite counter-argument.',
    hintMk: 'Дипломатска дебата: прво потврди ја поентата на соговорникот пред да дадеш против-аргумент.',
    points: 2.5,
  },
  {
    id: 9,
    lessonTag: 'Lesson 15: Noun Suffix Formation',
    incorrectSentence: 'Their great achieveation in science brought them global fame.',
    errorWordOrPhrase: 'achieveation',
    targetCorrection: 'achievement',
    multipleChoiceOptions: ['achievement', 'achieveation', 'achieveness', 'achievity'],
    correctOptionIndex: 0,
    ruleExplanation: 'The verb achieve takes the suffix -ment to form the noun achievement.',
    hintMk: 'Именката од глаголот achieve е achievement (со суфикс -ment).',
    points: 2.5,
  },
  {
    id: 10,
    lessonTag: 'Lesson 4: Social Idioms',
    incorrectSentence: 'The two diplomats do not see an eye to an eye on the treaty.',
    errorWordOrPhrase: 'see an eye to an eye',
    targetCorrection: 'see eye to eye',
    multipleChoiceOptions: ['see eye to eye', 'see an eye to an eye', 'see eyes to eyes', 'look eye in eye'],
    correctOptionIndex: 0,
    ruleExplanation: 'The exact idiom is "see eye to eye" without articles or plural forms.',
    hintMk: 'Точниот идиом гласи "see eye to eye" без членови.',
    points: 2.5,
  },
  {
    id: 11,
    lessonTag: 'Lesson 16: Preference Verb Followers',
    incorrectSentence: 'I can’t stand to listen to loud construction noise every morning.',
    errorWordOrPhrase: 'can’t stand to listen',
    targetCorrection: 'can’t stand listening',
    multipleChoiceOptions: ['can’t stand listening', 'can’t stand to listen', 'can’t stand listen', 'don’t stand to listening'],
    correctOptionIndex: 0,
    ruleExplanation: 'The preference idiom "can\'t stand" is regularly followed by a gerund (-ing): "can\'t stand listening".',
    hintMk: 'Фразата can\'t stand стандардно се следи со герунд: can\'t stand listening.',
    points: 2.5,
  },
  {
    id: 12,
    lessonTag: 'Lesson 3: Phrasal Verbs of Friendship',
    incorrectSentence: 'She needed a soulmate she could confide with during hard times.',
    errorWordOrPhrase: 'confide with',
    targetCorrection: 'confide in',
    multipleChoiceOptions: ['confide in', 'confide with', 'confide to', 'confide at'],
    correctOptionIndex: 0,
    ruleExplanation: 'Confide requires the dependent preposition IN: to confide IN someone.',
    hintMk: 'Глаголот confide секогаш бара предлог IN (confide in someone).',
    points: 2.5,
  },
];

export const REVISION_SPEED_MATCH_ITEMS: RevisionSpeedMatchItem[] = [
  {
    id: 'm1',
    term: 'stative verb',
    lessonTag: 'Lesson 2',
    category: 'Grammar',
    mkMeaning: 'глагол на состојба',
    definition: 'Describes a mental state, emotion, or possession; never takes -ing in standard usage.',
  },
  {
    id: 'm2',
    term: 'break the ice',
    lessonTag: 'Lesson 4',
    category: 'Idiom',
    mkMeaning: 'крши мраз / опушта атмосфера',
    definition: 'Relieve social tension and help strangers feel comfortable talking.',
  },
  {
    id: 'm3',
    term: 'see eye to eye',
    lessonTag: 'Lesson 4',
    category: 'Idiom',
    mkMeaning: 'се согласува целосно',
    definition: 'To be in full agreement with someone on a topic.',
  },
  {
    id: 'm4',
    term: 'down-to-earth',
    lessonTag: 'Lesson 7',
    category: 'Compound Adj',
    mkMeaning: 'приземен / скромен',
    definition: 'Practical, realistic, unpretentious, and sensible.',
  },
  {
    id: 'm5',
    term: 'open-minded',
    lessonTag: 'Lesson 7',
    category: 'Compound Adj',
    mkMeaning: 'со отворен ум / толерантен',
    definition: 'Willing to consider and respect new ideas and differing opinions.',
  },
  {
    id: 'm6',
    term: 'sensible',
    lessonTag: 'Lesson 8',
    category: 'Nuance Pair',
    mkMeaning: 'разумен / практичен',
    definition: 'Possessing good practical judgement and common sense.',
  },
  {
    id: 'm7',
    term: 'sensitive',
    lessonTag: 'Lesson 8',
    category: 'Nuance Pair',
    mkMeaning: 'чувствителен',
    definition: 'Easily hurt emotionally or having deep empathetic awareness.',
  },
  {
    id: 'm8',
    term: 'RSVP',
    lessonTag: 'Lesson 9',
    category: 'Register & Etiquette',
    mkMeaning: 'потврдете присуство',
    definition: 'Abbreviation from French "Répondez s\'il vous plaît" (Please reply).',
  },
  {
    id: 'm9',
    term: 'Yours faithfully',
    lessonTag: 'Lesson 9',
    category: 'Register & Etiquette',
    mkMeaning: 'формален завршеток (Dear Sir/Madam)',
    definition: 'British formal letter closing used when the recipient is not addressed by name.',
  },
  {
    id: 'm10',
    term: 'loathe',
    lessonTag: 'Lesson 16',
    category: 'Preference Scale',
    mkMeaning: 'презира / гади му се',
    definition: 'Extreme dislike or disgust; lowest point on the preference spectrum.',
  },
  {
    id: 'm11',
    term: 'P.E.E. structure',
    lessonTag: 'Lesson 17',
    category: 'Debate Strategy',
    mkMeaning: 'Поента + Објаснување + Пример',
    definition: 'Speaking formula: Point (claim), Explanation (reasons), Example (evidence).',
  },
  {
    id: 'm12',
    term: 'on the flip side',
    lessonTag: 'Lesson 17',
    category: 'Debate Signpost',
    mkMeaning: 'од друга страна / спротивен аспект',
    definition: 'Diplomatic phrase introducing a counter-perspective in discussion.',
  },
];

export const REVISION_CLOZE_PARAGRAPHS: RevisionClozeParagraph[] = [
  {
    id: 'cloze-p1',
    colorName: 'Blue',
    badgeBg: 'bg-blue-600 text-white',
    badgeText: 'Part 1: Linguistic Core',
    gapKey: 'g1',
    textBefore:
      'Across the seventeen lessons of Gateway B1+, our study began with personal identity and character descriptions. In Lessons 1 and 2, learners established fundamental accuracy through',
    targetAnswer: 'Grammatical Precision with Stative Verbs',
    textAfter:
      'by distinguishing permanent character traits from temporary states and recognizing that verbs of thought, sensation, and possession never take continuous aspect.',
    explanation: 'Lessons 1 & 2 prioritize core grammatical distinctions and stative verb rules.',
  },
  {
    id: 'cloze-p2',
    colorName: 'Emerald',
    badgeBg: 'bg-emerald-600 text-white',
    badgeText: 'Part 2: Social Dynamics',
    gapKey: 'g2',
    textBefore:
      'Advancing into human relationships and communication in Lessons 3 and 4 introduced',
    targetAnswer: 'Idiomatic Fluency & Phrasal Prepositions',
    textAfter:
      'unlocking natural everyday expressions such as "breaking the ice", "seeing eye to eye", and knowing that we confide in true soulmates while steering clear of friendship red flags.',
    explanation: 'Lessons 3 & 4 focus on authentic friendship idioms and phrasal verb prepositions.',
  },
  {
    id: 'cloze-p3',
    colorName: 'Amber',
    badgeBg: 'bg-amber-600 text-white',
    badgeText: 'Part 3: Temporal & Lexical Nuance',
    gapKey: 'g3',
    textBefore:
      'Journeying through the Present Perfect with for and since, compound adjectives, and false friends fostered',
    targetAnswer: 'Contextual Nuance & Structural Hyphenation',
    textAfter:
      'enabling students to separate sensible practical choices from sensitive emotional reactions, and to hyphenate compound descriptors like down-to-earth and open-minded before nouns.',
    explanation: 'Lessons 5 through 8 deepen temporal accuracy and eliminate lexical false friends.',
  },
  {
    id: 'cloze-p4',
    colorName: 'Rose',
    badgeBg: 'bg-rose-600 text-white',
    badgeText: 'Part 4: Diplomatic Mastery',
    gapKey: 'g4',
    textBefore:
      'Finally, navigating invitations, extreme adjectives, suffix morphology, gerund preference scales, and civilized debates solidified',
    targetAnswer: 'Diplomatic Discourse & The P.E.E. Formula',
    textAfter:
      'culminating in the ability to construct persuasive arguments with Points, Explanations, and Examples, and to bridge disagreements with graceful signposts like "on the flip side".',
    explanation: 'Lessons 9 through 17 culminate in advanced register versatility and spoken debating.',
  },
];

export const REVISION_CLOZE_OPTIONS = [
  'Grammatical Precision with Stative Verbs',
  'Idiomatic Fluency & Phrasal Prepositions',
  'Contextual Nuance & Structural Hyphenation',
  'Diplomatic Discourse & The P.E.E. Formula',
];
