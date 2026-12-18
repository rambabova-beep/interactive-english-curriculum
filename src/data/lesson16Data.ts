import {
  CurriculumUnit,
  Lesson16PreferenceScaleConfig,
  Lesson16GerundConsolidationConfig,
  Lesson16InterviewStudioConfig,
  Lesson16PreferenceVerbItem,
  Lesson16ScaleSortingCard,
  Lesson16StructureClassifierItem,
  Lesson16GerundSentenceItem,
  Lesson16InterviewQuestionPrompt
} from '../types';

export const LESSON_16_PREFERENCE_VERBS: Lesson16PreferenceVerbItem[] = [
  {
    id: 'pv-love',
    verbPhrase: 'love',
    tier: 'love',
    symbol: '++++',
    mkTranslation: 'обожава / страсно сака',
    intensityDescription: 'Extreme positive affection or high enthusiasm for an activity or thing.',
    exampleNoun: 'I love Italian food and Mediterranean pizza.',
    exampleGerund: 'I love traveling to historic Mediterranean coastal towns.',
    usageNote: 'Followed by either a direct noun or a gerund (-ing). Much stronger than "like".'
  },
  {
    id: 'pv-adore',
    verbPhrase: 'adore / be crazy about',
    tier: 'love',
    symbol: '++++',
    mkTranslation: 'лудува по / обожава',
    intensityDescription: 'Very strong personal passion or devotion.',
    exampleNoun: 'She is crazy about vintage rock vinyl records.',
    exampleGerund: 'My brother adores skiing down snowy slopes in Mavrovo.',
    usageNote: '"Be crazy about" is an informal prepositional expression always followed by a noun or gerund.'
  },
  {
    id: 'pv-like',
    verbPhrase: 'like',
    tier: 'like',
    symbol: '+++',
    mkTranslation: 'сака / му се допаѓа',
    intensityDescription: 'Moderate positive preference and pleasant feeling.',
    exampleNoun: 'We like modern architecture and green parks.',
    exampleGerund: 'I like reading historical mystery novels before sleeping.',
    usageNote: 'Standard positive verb. Can take nouns or gerunds.'
  },
  {
    id: 'pv-enjoy',
    verbPhrase: 'enjoy',
    tier: 'like',
    symbol: '+++',
    mkTranslation: 'ужива во / наоѓа задоволство во',
    intensityDescription: 'Taking active pleasure or delight in an experience or action.',
    exampleNoun: 'They enjoy peaceful walks along Lake Ohrid.',
    exampleGerund: 'I really enjoy playing volleyball with my classmates after school.',
    usageNote: 'CRITICAL RULE: "Enjoy" is NEVER followed by an infinitive with to; always use -ing or a noun!'
  },
  {
    id: 'pv-prefer',
    verbPhrase: 'prefer',
    tier: 'like',
    symbol: '+++',
    mkTranslation: 'претпочита / повеќе сака',
    intensityDescription: 'Choosing one alternative over another in comparison.',
    exampleNoun: 'I prefer hot herbal tea to cold iced coffee.',
    exampleGerund: 'She prefers studying in the quiet library rather than at home.',
    usageNote: 'Use: prefer [X] to [Y], with both X and Y in noun or gerund (-ing) form.'
  },
  {
    id: 'pv-keen-on',
    verbPhrase: 'be keen on / be fond of',
    tier: 'like',
    symbol: '+++',
    mkTranslation: 'сака / загреан е за',
    intensityDescription: 'Being interested in or having a strong liking for something.',
    exampleNoun: 'He is very keen on photography and visual arts.',
    exampleGerund: 'We are fond of cooking traditional Macedonian ajvar in autumn.',
    usageNote: 'Adjective + preposition combinations (keen on, fond of) always take nouns or gerunds.'
  },
  {
    id: 'pv-dont-mind',
    verbPhrase: "don't mind",
    tier: 'dont_mind',
    symbol: '++',
    mkTranslation: 'не му пречи / толерира / нема ништо против',
    intensityDescription: 'Neutral tolerance; willing to do it because it causes no displeasure.',
    exampleNoun: 'I do not mind rainy weather when I am indoors.',
    exampleGerund: "I don't mind doing housework and washing the dishes for my family.",
    usageNote: 'Signifies: "It does not bother me / It is okay for me". Followed by gerund or noun.'
  },
  {
    id: 'pv-tolerate',
    verbPhrase: 'tolerate / be fine with',
    tier: 'dont_mind',
    symbol: '++',
    mkTranslation: 'толерира / му одговара',
    intensityDescription: 'Acceptance without genuine enthusiasm or strong aversion.',
    exampleNoun: 'I am totally fine with cold water after training.',
    exampleGerund: 'The teacher tolerates students using tablets for class research.',
    usageNote: 'Neutral middle point on the preference scale.'
  },
  {
    id: 'pv-dislike',
    verbPhrase: 'dislike / don’t like',
    tier: 'dislike',
    symbol: '+',
    mkTranslation: 'не сака / не му се допаѓа',
    intensityDescription: 'Mild or clear negative aversion without violent hatred.',
    exampleNoun: 'I dislike loud traffic noise in the city centre.',
    exampleGerund: 'She dislikes waking up before seven o’clock on dark winter mornings.',
    usageNote: '"Dislike" is slightly more formal than "do not like". Both take gerund or noun.'
  },
  {
    id: 'pv-not-keen',
    verbPhrase: "not be keen on / not be into",
    tier: 'dislike',
    symbol: '+',
    mkTranslation: 'не е загреан за / не го привлекува',
    intensityDescription: 'Lack of enthusiasm or mild disinterest.',
    exampleNoun: 'I am not really into superhero movies.',
    exampleGerund: 'My best friend is not keen on waking up early for jogging.',
    usageNote: 'Common conversational British English idiom.'
  },
  {
    id: 'pv-cant-stand',
    verbPhrase: "can't stand",
    tier: 'cant_stand',
    symbol: '---',
    mkTranslation: 'не може да поднесе / органски не поднесува',
    intensityDescription: 'Intense irritation, strong intolerance, or extreme dislike.',
    exampleNoun: 'I cannot stand selfish and dishonest behaviour.',
    exampleGerund: "I can't stand waiting in long queues at the supermarket checkout.",
    usageNote: 'Synonymous with "hate deeply" / "find unbearable". Always takes noun or -ing.'
  },
  {
    id: 'pv-hate',
    verbPhrase: 'hate / detest',
    tier: 'cant_stand',
    symbol: '---',
    mkTranslation: 'мрази / презира',
    intensityDescription: 'Strongest negative animosity and revulsion.',
    exampleNoun: 'He detests cold wet socks.',
    exampleGerund: 'I hate tidying my bedroom when I have exams tomorrow.',
    usageNote: '"Detest" is formal; "hate" is standard. Can take nouns or gerunds.'
  }
];

export const LESSON_16_PREFERENCE_SCALE_CONFIG: Lesson16PreferenceScaleConfig = {
  title: 'Preference Scale & Grammatical Matrix (20 Pts)',
  instructions: 'Classify preference expressions into their correct tier on the 5-point scale (Section A) and distinguish whether the verb is followed by a Noun or a Gerund (-ing) (Section B).',
  preferenceVerbs: LESSON_16_PREFERENCE_VERBS,
  scaleSortingItems: [
    {
      id: 'sc-1',
      expression: 'adore / be crazy about',
      correctTier: 'love',
      mkTranslation: 'обожава / лудува по',
      contextSentence: 'She is crazy about snowboarding in Mavrovo every winter.',
      explanation: 'Level ++++: Indicates highest degree of passion and delight.'
    },
    {
      id: 'sc-2',
      expression: 'love',
      correctTier: 'love',
      mkTranslation: 'обожава / многу сака',
      contextSentence: 'I love trying homemade traditional pastries.',
      explanation: 'Level ++++: High positive enthusiasm and affection.'
    },
    {
      id: 'sc-3',
      expression: 'enjoy',
      correctTier: 'like',
      mkTranslation: 'ужива во',
      contextSentence: 'We thoroughly enjoy walking beside the Vardar river at dusk.',
      explanation: 'Level +++: Moderate positive experience of pleasure.'
    },
    {
      id: 'sc-4',
      expression: 'be keen on',
      correctTier: 'like',
      mkTranslation: 'загреан е за / сака',
      contextSentence: 'Mark is keen on learning acoustic guitar chords.',
      explanation: 'Level +++: Positive enthusiasm and interest.'
    },
    {
      id: 'sc-5',
      expression: 'prefer',
      correctTier: 'like',
      mkTranslation: 'претпочита',
      contextSentence: 'I prefer cycling to school rather than catching the bus.',
      explanation: 'Level +++: Favorable comparative choice.'
    },
    {
      id: 'sc-6',
      expression: "don't mind",
      correctTier: 'dont_mind',
      mkTranslation: 'не му пречи / нема ништо против',
      contextSentence: "I don't mind helping my grandmother with grocery shopping.",
      explanation: 'Level ++: Neutral tolerance; does not bother the speaker.'
    },
    {
      id: 'sc-7',
      expression: 'tolerate / be fine with',
      correctTier: 'dont_mind',
      mkTranslation: 'толерира / во ред му е',
      contextSentence: 'I am fine with eating vegetables if they are grilled.',
      explanation: 'Level ++: Acceptance without strong positive or negative emotion.'
    },
    {
      id: 'sc-8',
      expression: 'dislike / not like',
      correctTier: 'dislike',
      mkTranslation: 'не сака / не му се допаѓа',
      contextSentence: 'I dislike crowded and noisy shopping malls.',
      explanation: 'Level +: Mild to moderate negative aversion.'
    },
    {
      id: 'sc-9',
      expression: "can't stand",
      correctTier: 'cant_stand',
      mkTranslation: 'не може да поднесе',
      contextSentence: "I can't stand waiting in queues for more than twenty minutes.",
      explanation: 'Level ---: Extreme intolerance and strong negative irritation.'
    },
    {
      id: 'sc-10',
      expression: 'hate / detest',
      correctTier: 'cant_stand',
      mkTranslation: 'мрази / презира',
      contextSentence: 'He detests getting up early when it is freezing outside.',
      explanation: 'Level ---: Maximum negative aversion.'
    }
  ],
  structureClassifierItems: [
    {
      id: 'st-1',
      sentence: 'I love Italian food and fresh pasta.',
      targetPhrase: 'love Italian food',
      followerType: 'noun',
      followedElement: 'Italian food (Noun Phrase)',
      mkTranslation: 'Обожавам италијанска храна и свежи тестенини.',
      ruleExplanation: 'Preference verb "love" is followed directly by the noun phrase "Italian food".'
    },
    {
      id: 'st-2',
      sentence: "I can't stand waiting in long supermarket queues.",
      targetPhrase: "can't stand waiting",
      followerType: 'gerund',
      followedElement: 'waiting (Gerund -ing)',
      mkTranslation: 'Не можам да поднесам чекање во долги редици во супермаркет.',
      ruleExplanation: 'Preference expression "can\'t stand" is followed by the gerund "waiting" (-ing form of verb wait).'
    },
    {
      id: 'st-3',
      sentence: "She doesn't mind doing housework on Saturday mornings.",
      targetPhrase: "doesn't mind doing",
      followerType: 'gerund',
      followedElement: 'doing (Gerund -ing)',
      mkTranslation: 'Не ѝ пречи вршење домашни работи во саботни утра.',
      ruleExplanation: 'Expression "doesn\'t mind" is followed by the gerund "doing" (-ing of do).'
    },
    {
      id: 'st-4',
      sentence: 'My uncle really enjoys classical jazz concerts.',
      targetPhrase: 'enjoys classical jazz concerts',
      followerType: 'noun',
      followedElement: 'classical jazz concerts (Noun Phrase)',
      mkTranslation: 'Вујко ми навистина ужива во концерти на класичен џез.',
      ruleExplanation: 'Verb "enjoys" is followed by a direct plural noun phrase.'
    },
    {
      id: 'st-5',
      sentence: 'We prefer traveling by train rather than driving.',
      targetPhrase: 'prefer traveling',
      followerType: 'gerund',
      followedElement: 'traveling (Gerund -ing)',
      mkTranslation: 'Претпочитаме патување со воз отколку возење со автомобил.',
      ruleExplanation: 'Verb "prefer" is followed by the gerund "traveling" (-ing of travel).'
    },
    {
      id: 'st-6',
      sentence: 'He dislikes cold rainy days in late November.',
      targetPhrase: 'dislikes cold rainy days',
      followerType: 'noun',
      followedElement: 'cold rainy days (Noun Phrase)',
      mkTranslation: 'Не сака студени врнежливи денови во доцен ноември.',
      ruleExplanation: '"Dislikes" is followed directly by an adjective + noun group.'
    },
    {
      id: 'st-7',
      sentence: 'Teenagers enjoy playing online multiplayer video games.',
      targetPhrase: 'enjoy playing',
      followerType: 'gerund',
      followedElement: 'playing (Gerund -ing)',
      mkTranslation: 'Тинејџерите уживаат во играње онлајн видео игри.',
      ruleExplanation: 'Verb "enjoy" is followed by the gerund "playing".'
    },
    {
      id: 'st-8',
      sentence: 'Elena hates waking up at six o’clock for school.',
      targetPhrase: 'hates waking up',
      followerType: 'gerund',
      followedElement: 'waking up (Phrasal Gerund -ing)',
      mkTranslation: 'Елена мрази будење во шест часот за училиште.',
      ruleExplanation: '"Hates" is followed by the gerund "waking up" (drop silent -e before -ing).'
    },
    {
      id: 'st-9',
      sentence: 'I am really keen on modern Macedonian literature.',
      targetPhrase: 'keen on modern Macedonian literature',
      followerType: 'noun',
      followedElement: 'modern Macedonian literature (Noun Phrase)',
      mkTranslation: 'Навистина сум загреан за современа македонска литература.',
      ruleExplanation: 'Prepositional phrase "keen on" is followed directly by a noun phrase.'
    },
    {
      id: 'st-10',
      sentence: 'They cannot bear listening to false excuses.',
      targetPhrase: 'cannot bear listening',
      followerType: 'gerund',
      followedElement: 'listening (Gerund -ing)',
      mkTranslation: 'Не можат да поднесат слушање лажни изговори.',
      ruleExplanation: '"Cannot bear" functions like "can\'t stand" and is followed by the gerund "listening".'
    }
  ],
  nuanceCheckItems: [
    {
      id: 'nc-1',
      question: 'Which of the following sentences is grammatically INCORRECT in English?',
      options: [
        'I really enjoy playing chess with my grandfather.',
        'I really enjoy to play chess with my grandfather.',
        'I really enjoy chess with my grandfather.'
      ],
      correctIndex: 1,
      explanation: 'The verb "enjoy" NEVER takes an infinitive with "to". It can only be followed by a gerund (-ing) or a noun.',
      mkTip: 'Глаголот "enjoy" НИКОГАШ не оди со "to + глагол"; секогаш бара герунд (-ing) или именка!'
    },
    {
      id: 'nc-2',
      question: 'What is the true pragmatic meaning of "I don’t mind doing the dishes"?',
      options: [
        'I love doing the dishes with huge passion and joy.',
        'I absolutely hate doing the dishes and refuse to do them.',
        'It is okay with me; doing the dishes does not bother or upset me.'
      ],
      correctIndex: 2,
      explanation: '"Don\'t mind" represents neutral tolerance (degree ++). It means you do not object, but it is not a thrilling passion.',
      mkTip: '"Don\'t mind" означува неутрална толеранција: не ми пречи, немам ништо против.'
    },
    {
      id: 'nc-3',
      question: 'Choose the correct comparison pattern with the verb "prefer":',
      options: [
        'I prefer swimming to running.',
        'I prefer swimming than running.',
        'I prefer swimming more than running.'
      ],
      correctIndex: 0,
      explanation: 'In standard English grammar, the pattern is: prefer [doing X] TO [doing Y].',
      mkTip: 'Стандардната англиска конструкција е: prefer [X] TO [Y].'
    }
  ]
};

export const LESSON_16_GERUND_CONSOLIDATION_CONFIG: Lesson16GerundConsolidationConfig = {
  title: 'Gerund Consolidation Workshop (Gateway B1+ p. 77 Ex. 6d & 8)',
  subtitle: 'Complete 15 authentic curriculum sentences with correct gerund forms after preference verbs',
  instructions: 'Transform the bracketed base verbs into correct gerund (-ing) forms. Pay special attention to spelling rules: dropping silent -e, doubling final consonants in short CVC verbs, and keeping final -y.',
  sentences: [
    {
      id: 'g-1',
      sentenceNumber: 1,
      preferenceVerb: "can't stand",
      baseVerb: 'wait',
      correctGerund: 'waiting',
      spellingRule: 'Regular addition of -ing to root ending in two consonants (-it)',
      sentencePrefix: "During the busy holiday shopping season, I can't stand",
      sentenceSuffix: 'in long queues at the supermarket checkout.',
      options: ['waiting', 'wait', 'to wait', 'waitting'],
      mkTranslation: 'За време на празниците, не можам да поднесам чекање во долги редици.',
      explanation: 'After "can\'t stand", use the gerund "waiting". Regular addition without doubling because "wait" has two vowels (ai).',
      bookSource: 'Gateway B1+ p. 77 Ex. 6d'
    },
    {
      id: 'g-2',
      sentenceNumber: 2,
      preferenceVerb: "don't mind",
      baseVerb: 'do',
      correctGerund: 'doing',
      spellingRule: 'Regular addition of -ing (do ➔ doing)',
      sentencePrefix: 'My elder brother and I',
      sentenceSuffix: 'housework and cleaning our rooms on weekends.',
      options: ['doing', 'do', 'to do', 'done'],
      mkTranslation: 'Јас и брат ми немаме ништо против вршење домашни работи.',
      explanation: 'Expression "don\'t mind" is followed by the gerund "doing".',
      bookSource: 'Gateway B1+ p. 77 Ex. 6d'
    },
    {
      id: 'g-3',
      sentenceNumber: 3,
      preferenceVerb: 'enjoy',
      baseVerb: 'listen',
      correctGerund: 'listening',
      spellingRule: 'Regular addition of -ing (listen ➔ listening; stress is on first syllable so no doubling)',
      sentencePrefix: 'After studying hard for history tests, students enjoy',
      sentenceSuffix: 'to relaxing acoustic music in the afternoon.',
      options: ['listening', 'listen', 'to listen', 'listning'],
      mkTranslation: 'По учењето, учениците уживаат во слушање релаксирачка музика.',
      explanation: '"Enjoy" takes the gerund "listening". Remember: listen + to + music.',
      bookSource: 'Gateway B1+ p. 77 Ex. 6d'
    },
    {
      id: 'g-4',
      sentenceNumber: 4,
      preferenceVerb: 'hate',
      baseVerb: 'get up',
      correctGerund: 'getting up',
      spellingRule: 'Double final consonant -t- in short single-syllable CVC verb: get ➔ getting',
      sentencePrefix: 'On freezing winter mornings, most teenagers hate',
      sentenceSuffix: 'at six in the morning while it is pitch dark.',
      options: ['getting up', 'geting up', 'to get up', 'getting'],
      mkTranslation: 'Во студени зимски утра, повеќето тинејџери мразат станување во шест наутро.',
      explanation: '"Get" is a single syllable verb with consonant-vowel-consonant (g-e-t), so double the -t-: "getting up".',
      bookSource: 'Gateway B1+ p. 77 Ex. 8'
    },
    {
      id: 'g-5',
      sentenceNumber: 5,
      preferenceVerb: 'dislike',
      baseVerb: 'tidy',
      correctGerund: 'tidying',
      spellingRule: 'Keep final -y when adding -ing: tidy ➔ tidying (do NOT change to -i-)',
      sentencePrefix: 'My younger sister strongly dislikes',
      sentenceSuffix: 'her bedroom desk after completing school art projects.',
      options: ['tidying', 'tiding', 'tidy', 'to tidy'],
      mkTranslation: 'Помалата сестра не сака расчистување на нејзиното биро.',
      explanation: 'With -ing forms, final -y is ALWAYS kept (tidy ➔ tidying, carry ➔ carrying).',
      bookSource: 'Gateway B1+ p. 77 Ex. 8'
    },
    {
      id: 'g-6',
      sentenceNumber: 6,
      preferenceVerb: 'love',
      baseVerb: 'cook',
      correctGerund: 'cooking',
      spellingRule: 'Regular addition of -ing (cook has two vowels before consonant: no doubling)',
      sentencePrefix: 'Whenever we celebrate family birthdays, our parents love',
      sentenceSuffix: 'traditional Macedonian tavche gravche and homemade pies.',
      options: ['cooking', 'cook', 'to cooking', 'cookking'],
      mkTranslation: 'Нашите родители обожаваат готвење традиционално тавче гравче.',
      explanation: '"Love" takes the gerund "cooking". "Cook" has double vowel (oo), so no consonant doubling.',
      bookSource: 'Gateway B1+ p. 77 Ex. 6d'
    },
    {
      id: 'g-7',
      sentenceNumber: 7,
      preferenceVerb: 'prefer',
      baseVerb: 'ride',
      correctGerund: 'riding',
      spellingRule: 'Drop silent -e before adding vowel suffix -ing: ride ➔ riding',
      sentencePrefix: 'During sunny spring weekends, I prefer',
      sentenceSuffix: 'my bicycle through the city park rather than taking the bus.',
      options: ['riding', 'rideing', 'ride', 'to ride'],
      mkTranslation: 'Претпочитам возење велосипед низ градскиот парк.',
      explanation: 'Drop the silent final -e: ride ➔ riding.',
      bookSource: 'Gateway B1+ p. 77 Ex. 8'
    },
    {
      id: 'g-8',
      sentenceNumber: 8,
      preferenceVerb: "can't stand",
      baseVerb: 'eat',
      correctGerund: 'eating',
      spellingRule: 'Regular addition of -ing (eat ➔ eating; two vowels ea, no doubling)',
      sentencePrefix: 'Because of sensitive allergies, Maria cannot stand',
      sentenceSuffix: 'extremely spicy chili pepper dishes.',
      options: ['eating', 'eat', 'eatting', 'to eat'],
      mkTranslation: 'Марија не може да поднесе јадење крајно лути јадења со чили.',
      explanation: '"Cannot stand" + gerund "eating". "Eat" has two vowels (e+a), so no doubling.',
      bookSource: 'Gateway B1+ p. 77 Ex. 6d'
    },
    {
      id: 'g-9',
      sentenceNumber: 9,
      preferenceVerb: 'be keen on',
      baseVerb: 'swim',
      correctGerund: 'swimming',
      spellingRule: 'Double final consonant -m- in short single-syllable CVC verb: swim ➔ swimming',
      sentencePrefix: 'During hot summer afternoons in Ohrid, we are very keen on',
      sentenceSuffix: 'across the clear water to the stone pier.',
      options: ['swimming', 'swiming', 'swim', 'to swim'],
      mkTranslation: 'Во топли летни попладниња, загреани сме за пливање преку чистата вода.',
      explanation: '"Keen on" (preposition on) + gerund "swimming". CVC pattern doubles final -m-.',
      bookSource: 'Gateway B1+ p. 77 Ex. 8'
    },
    {
      id: 'g-10',
      sentenceNumber: 10,
      preferenceVerb: 'enjoy',
      baseVerb: 'travel',
      correctGerund: 'travelling',
      spellingRule: 'British English doubles final -l- in verbs: travel ➔ travelling (or US: traveling)',
      sentencePrefix: 'The adventurous foreign exchange students genuinely enjoy',
      sentenceSuffix: 'by scenic mountain train through national parks.',
      options: ['travelling', 'travel', 'to travel', 'traveled'],
      mkTranslation: 'Учениците искрено уживаат во патување со живописен планински воз.',
      explanation: '"Enjoy" requires gerund. In British curriculum English (Gateway), travel doubles -l-: "travelling".',
      bookSource: 'Gateway B1+ p. 77 Ex. 6d'
    },
    {
      id: 'g-11',
      sentenceNumber: 11,
      preferenceVerb: "don't mind",
      baseVerb: 'lie',
      correctGerund: 'lying',
      spellingRule: 'Change -ie to -y before adding -ing: lie ➔ lying',
      sentencePrefix: 'When vacation starts, exhausted high school students',
      sentenceSuffix: 'on the sunny beach and resting without an alarm clock.',
      options: ['lying', 'lieing', 'laying', 'to lie'],
      mkTranslation: 'Учениците немаат против лежење на сончевата плажа.',
      explanation: 'Verbs ending in -ie change to -y- before -ing: lie ➔ lying, tie ➔ tying, die ➔ dying.',
      bookSource: 'Gateway B1+ p. 77 Ex. 8'
    },
    {
      id: 'g-12',
      sentenceNumber: 12,
      preferenceVerb: 'be fond of',
      baseVerb: 'take',
      correctGerund: 'taking',
      spellingRule: 'Drop silent -e before adding -ing: take ➔ taking',
      sentencePrefix: 'Elena is exceptionally fond of',
      sentenceSuffix: 'nature photographs of mountain sunsets and eagles.',
      options: ['taking', 'takeing', 'take', 'to take'],
      mkTranslation: 'Елена особено сака сликање фотографии од природата.',
      explanation: 'Drop silent -e: take ➔ taking.',
      bookSource: 'Gateway B1+ p. 77 Ex. 8'
    },
    {
      id: 'g-13',
      sentenceNumber: 13,
      preferenceVerb: 'detest',
      baseVerb: 'revise',
      correctGerund: 'revising',
      spellingRule: 'Drop silent -e before vowel suffix: revise ➔ revising',
      sentencePrefix: 'The stressed candidates absolutely detest',
      sentenceSuffix: 'dense grammar rules the night before final exams.',
      options: ['revising', 'reviseing', 'revise', 'to revise'],
      mkTranslation: 'Кандидатите презираат повторување граматички правила ноќта пред испит.',
      explanation: '"Detest" + gerund. Drop silent -e: revise ➔ revising.',
      bookSource: 'Gateway B1+ p. 77 Ex. 8'
    },
    {
      id: 'g-14',
      sentenceNumber: 14,
      preferenceVerb: 'like',
      baseVerb: 'play',
      correctGerund: 'playing',
      spellingRule: 'Keep -y after vowel: play ➔ playing (regular addition)',
      sentencePrefix: 'Children in our neighborhood like',
      sentenceSuffix: 'football on the outdoor grass pitch until sunset.',
      options: ['playing', 'plaing', 'play', 'to playing'],
      mkTranslation: 'Децата од нашето маало сакаат играње фудбал.',
      explanation: 'Keep final -y after vowel: play ➔ playing.',
      bookSource: 'Gateway B1+ p. 77 Ex. 6d'
    },
    {
      id: 'g-15',
      sentenceNumber: 15,
      preferenceVerb: "can't bear",
      baseVerb: 'stop',
      correctGerund: 'stopping',
      spellingRule: 'Double final consonant -p- in single syllable CVC verb: stop ➔ stopping',
      sentencePrefix: 'When we are on a fast highway journey, my father cannot bear',
      sentenceSuffix: 'at every roadside petrol station.',
      options: ['stopping', 'stoping', 'stop', 'to stop'],
      mkTranslation: 'Татко ми не може да поднесе застанување на секоја бензинска пумпа.',
      explanation: '"Cannot bear" + gerund. Short CVC verb doubles consonant: stop ➔ stopping.',
      bookSource: 'Gateway B1+ p. 77 Ex. 8'
    }
  ],
  spellingRulesSummary: [
    {
      ruleName: '1. General Regular Rule',
      ruleDescription: 'Simply add -ing to the base form of the verb.',
      examples: ['wait ➔ waiting', 'do ➔ doing', 'listen ➔ listening', 'cook ➔ cooking', 'eat ➔ eating'],
      mkExplanation: 'Кај повеќето глаголи едноставно се додава -ing без никакви промени во коренот.'
    },
    {
      ruleName: '2. Drop Silent -e',
      ruleDescription: 'When a verb ends in a silent -e, drop the -e before adding -ing.',
      examples: ['ride ➔ riding', 'take ➔ taking', 'revise ➔ revising', 'make ➔ making', 'dance ➔ dancing'],
      mkExplanation: 'Ако глаголот завршува на тивко -e, тоа отпаѓа пред додавањето на -ing.'
    },
    {
      ruleName: '3. Double Final Consonant (CVC)',
      ruleDescription: 'Single syllable verbs ending in Consonant + Vowel + Consonant double the final consonant.',
      examples: ['get ➔ getting', 'swim ➔ swimming', 'stop ➔ stopping', 'run ➔ running', 'shop ➔ shopping'],
      mkExplanation: 'Едносложни глаголи со структура согласка-самогласка-согласка ја удвојуваат крајната согласка.'
    },
    {
      ruleName: '4. Verbs Ending in -y',
      ruleDescription: 'Keep the final -y regardless of whether it is preceded by a vowel or a consonant.',
      examples: ['tidy ➔ tidying', 'play ➔ playing', 'study ➔ studying', 'carry ➔ carrying', 'buy ➔ buying'],
      mkExplanation: 'Крајната буква -y СЕКОГАШ останува кога се гради герунд (не се менува во -i-!).'
    },
    {
      ruleName: '5. Verbs Ending in -ie',
      ruleDescription: 'Change -ie to -y before adding -ing.',
      examples: ['lie ➔ lying', 'tie ➔ tying', 'die ➔ dying'],
      mkExplanation: 'Глаголите што завршуваат на -ie се менуваат во -y пред наставката -ing.'
    }
  ],
  comprehensionQuiz: [
    {
      id: 'cq-1',
      question: 'Which spelling is correct for the gerund of "lie"?',
      options: ['lieing', 'lying', 'laying'],
      correctIndex: 1,
      explanation: 'Verbs ending in -ie change -ie to -y before -ing: lie ➔ lying.'
    },
    {
      id: 'cq-2',
      question: 'Which spelling is correct for the gerund of "tidy"?',
      options: ['tiding', 'tidyng', 'tidying'],
      correctIndex: 2,
      explanation: 'In -ing forms, final -y is kept: tidy ➔ tidying.'
    },
    {
      id: 'cq-3',
      question: 'Why does "get" become "getting" with double -t-?',
      options: [
        'Because it ends in CVC (consonant-vowel-consonant) in a stressed single syllable.',
        'Because it is an irregular verb.',
        'Because all verbs ending in -t double the consonant.'
      ],
      correctIndex: 0,
      explanation: 'Single-syllable CVC words with a short vowel double the final consonant (get ➔ getting).'
    }
  ]
};

export const LESSON_16_INTERVIEW_STUDIO_CONFIG: Lesson16InterviewStudioConfig = {
  title: 'Pair Interview & Tastes Portfolio – "What Are Your Preferences?" (15 Pts)',
  instructions: 'Conduct a communicative interview covering 5 core life categories (Sport, Music, Food, Travel, School). Formulate complete answers using the preference scale and gerunds (-ing). Conclude with a comparative summary comparing your tastes with a classmate.',
  categories: [
    {
      id: 'int-sport',
      category: 'sport',
      categoryLabel: 'Sports & Physical Activities',
      iconEmoji: '⚽',
      questionEn: 'What are your preferences when it comes to playing or watching sports?',
      questionMk: 'Какви се твоите преференции за спортување или гледање спорт?',
      suggestedPreferenceVerbs: ['love (++++)', 'really enjoy (+++)', 'prefer (+++)', "don't mind (++)", "can't stand (---)"],
      suggestedActivities: [
        { en: 'playing basketball with friends', mk: 'играње кошарка со другари' },
        { en: 'swimming in the lake', mk: 'пливање во езеро' },
        { en: 'jogging early in the morning', mk: 'трчање рано наутро' },
        { en: 'watching football matches on television', mk: 'гледање фудбалски натпревари на телевизија' },
        { en: 'cycling up steep mountain hills', mk: 'возење велосипед по стрмни ридови' }
      ],
      modelAnswerA: 'I really enjoy playing volleyball on the school court, but I can’t stand jogging when the weather is rainy.',
      modelAnswerB: 'I prefer cycling along the quay to lifting heavy weights at the gym.'
    },
    {
      id: 'int-music',
      category: 'music',
      categoryLabel: 'Music & Concerts',
      iconEmoji: '🎵',
      questionEn: 'How do you feel about different music genres and attending concerts?',
      questionMk: 'Како се чувствуваш во однос на различни музички жанрови и одење на концерти?',
      suggestedPreferenceVerbs: ['adore (++++)', 'be keen on (+++)', 'like (+++)', 'dislike (+)', 'hate (---)'],
      suggestedActivities: [
        { en: 'listening to live acoustic music', mk: 'слушање музика во живо' },
        { en: 'going to noisy crowded music festivals', mk: 'одење на гласни фестивали' },
        { en: 'singing along to favorite pop songs', mk: 'пеење на омилени поп песни' },
        { en: 'practising a musical instrument', mk: 'вежбање музички инструмент' },
        { en: 'wearing noise-cancelling headphones', mk: 'носење слушалки со изолација на шум' }
      ],
      modelAnswerA: 'I adore listening to rock and indie bands, but I dislike standing in overcrowded concert halls for three hours.',
      modelAnswerB: 'My friend is very keen on playing the piano, while I prefer listening to digital music.'
    },
    {
      id: 'int-food',
      category: 'food',
      categoryLabel: 'Food & Cooking',
      iconEmoji: '🍕',
      questionEn: 'What are your tastes and habits regarding food and cooking?',
      questionMk: 'Кои се твоите вкусови и навики во однос на храна и готвење?',
      suggestedPreferenceVerbs: ['love (++++)', 'enjoy (+++)', "don't mind (++)", 'be not into (+)', "can't stand (---)"],
      suggestedActivities: [
        { en: 'cooking dinner for my family', mk: 'готвење вечера за семејството' },
        { en: 'eating spicy international food', mk: 'јадење лута интернационална храна' },
        { en: 'washing greasy dishes after dinner', mk: 'миење мрсни чинии по вечерата' },
        { en: 'trying exotic street food', mk: 'пробување егзотична улична храна' },
        { en: 'baking homemade chocolate cookies', mk: 'печење домашни чоколадни колачиња' }
      ],
      modelAnswerA: 'I love baking chocolate muffins on Sunday mornings, but I can’t stand washing greasy frying pans afterwards.',
      modelAnswerB: 'I don’t mind eating green salads, but I strongly prefer having warm grilled pizza.'
    },
    {
      id: 'int-travel',
      category: 'travel',
      categoryLabel: 'Travel & Holidays',
      iconEmoji: '✈️',
      questionEn: 'What do you enjoy or avoid most when going on holiday or traveling?',
      questionMk: 'Во што уживаш или што избегнуваш најмногу при патување или одмор?',
      suggestedPreferenceVerbs: ['be crazy about (++++)', 'really enjoy (+++)', 'prefer (+++)', 'dislike (+)', "can't bear (---)"],
      suggestedActivities: [
        { en: 'exploring ancient historical ruins', mk: 'истражување антички рушевини' },
        { en: 'waiting at busy airport gates', mk: 'чекање на аеродромски порти' },
        { en: 'traveling by night train with friends', mk: 'патување со ноќен воз' },
        { en: 'packing heavy suitcases', mk: 'пакување тешки куфери' },
        { en: 'hiking in pine mountain forests', mk: 'планинарење во борови шуми' }
      ],
      modelAnswerA: 'I am crazy about hiking in peaceful national parks, but I detest packing and unpacking heavy suitcases.',
      modelAnswerB: 'My travel partner prefers relaxing on the beach, whereas I love walking through museum exhibitions.'
    },
    {
      id: 'int-school',
      category: 'school',
      categoryLabel: 'School Subjects & Daily Routine',
      iconEmoji: '📚',
      questionEn: 'How do you feel about daily school tasks, studying, and homework?',
      questionMk: 'Како се чувствуваш во однос на училишните задачи, учењето и домашните?',
      suggestedPreferenceVerbs: ['enjoy (+++)', 'like (+++)', "don't mind (++)", "can't stand (---)", 'hate (---)'],
      suggestedActivities: [
        { en: 'working on interactive group projects', mk: 'работа на интерактивни групни проекти' },
        { en: 'waking up at 6:30 AM on dark winter mornings', mk: 'станување во 6:30 часот во зима' },
        { en: 'solving challenging mathematics puzzles', mk: 'решавање математички задачи' },
        { en: 'memorising long vocabulary lists', mk: 'меморирање долги листи на зборови' },
        { en: 'giving spoken presentations in English', mk: 'држење презентации на англиски' }
      ],
      modelAnswerA: 'I don’t mind doing homework in the afternoon, but I can’t stand waking up at dawn on freezing Mondays.',
      modelAnswerB: 'I really enjoy speaking English in class, but my friend prefers reading grammar books quietly.'
    }
  ],
  sentenceStarters: [
    {
      tier: 'love',
      starter: 'I absolutely love / adore ...',
      tone: 'Maximum positive passion (++++)'
    },
    {
      tier: 'like',
      starter: 'I really enjoy / am keen on ...',
      tone: 'Pleasurable active engagement (+++)'
    },
    {
      tier: 'dont_mind',
      starter: "I don't really mind ... (it doesn't bother me)",
      tone: 'Neutral tolerance (++)'
    },
    {
      tier: 'dislike',
      starter: "I dislike / am not really into ...",
      tone: 'Mild negative feeling (+)'
    },
    {
      tier: 'cant_stand',
      starter: "I can't stand / detest ... because ...",
      tone: 'Intense intolerance and aversion (---)'
    }
  ],
  formativeChecklist: [
    {
      id: 'fc-1',
      criterionMk: 'Точна употреба на скалата на преференции (love, enjoy, don’t mind, dislike, can’t stand)',
      criterionEn: 'Accurate selection of verbs across the 5-point preference scale',
      example: 'I enjoy playing football, but I can\'t stand waiting in lines.'
    },
    {
      id: 'fc-2',
      criterionMk: 'Точна герундна форма (-ing) по сите глаголи за преференции',
      criterionEn: 'Correct gerund (-ing) structure following every preference verb',
      example: 'enjoy + playing (NOT "enjoy to play")'
    },
    {
      id: 'fc-3',
      criterionMk: 'Почитување на правописните правила (испуштање тивко -e, удвојување согласка)',
      criterionEn: 'Orthographic accuracy for -ing (drop silent -e, double CVC)',
      example: 'get ➔ getting, ride ➔ riding, tidy ➔ tidying'
    },
    {
      id: 'fc-4',
      criterionMk: 'Споредбен пасус: споредување на сопствениот вкус со оној на пријателот (напредно)',
      criterionEn: 'Comparative reflection contrasting own tastes with a partner (Advanced tier)',
      example: 'Whereas I prefer cycling, my classmate loves swimming.'
    }
  ]
};

export const UNIT_16_CURRICULUM: CurriculumUnit = {
  id: 'unit16',
  title: 'Unit 1 Lesson 16: Verbs of Preference & Gerunds (-ing)',
  subtitle: 'Глаголи за искажување преференции и герунд (Gateway to the World B1+, стр. 12, 77, 80)',
  level: 'B1+ Intermediate',
  sorting: {
    title: 'Preference Scale Sorter',
    instructions: 'Sort preference expressions into positive, neutral, and negative tiers.',
    categories: [
      { id: 'pos_pref', label: 'Positive (++ / ++++)', description: 'Love, adore, enjoy, like, prefer' },
      { id: 'neutral_pref', label: 'Neutral (++)', description: "Don't mind, tolerate, be fine with" },
      { id: 'neg_pref', label: 'Negative (+ / ---)', description: "Dislike, hate, can't stand, detest" }
    ],
    words: []
  },
  reading: {
    heading: 'Expressing Personal Tastes & Habits',
    subheading: 'Gateway to the World B1+ preference scale and gerund consolidation (pages 12, 77, 80)',
    options: [],
    paragraphs: []
  },
  flashcards: [
    {
      word: 'love',
      bareWord: 'love (+ noun / -ing)',
      rootType: 'verb of preference (++++)',
      suffix: '+ gerund / noun',
      spellingRule: 'followed by noun (love pizza) or gerund (love traveling)',
      type: 'strong positive preference',
      mk: 'обожава / страсно сака (степен ++++)',
      def: 'To have an intense affection or great enthusiasm for an activity or object.',
      example: 'I love waking up early on sunny summer mornings in the mountains.',
      category: 'strong positive (++++)'
    },
    {
      word: 'adore',
      bareWord: 'adore (+ gerund / noun)',
      rootType: 'verb of preference (++++)',
      suffix: '+ gerund / noun',
      spellingRule: 'adore + noun OR adore + -ing',
      type: 'strong positive preference',
      mk: 'обожава / лудува по (степен ++++)',
      def: 'To love someone or something deeply and passionately.',
      example: 'Elena adores listening to classical violin concertos in quiet evenings.',
      category: 'strong positive (++++)'
    },
    {
      word: 'be crazy about',
      bareWord: 'be crazy about (+ noun / -ing)',
      rootType: 'idiomatic adjective phrase (++++)',
      suffix: '+ gerund / noun',
      spellingRule: 'preposition "about" always requires a noun or gerund (-ing)',
      type: 'strong positive preference',
      mk: 'лудува по нешто (степен ++++)',
      def: 'To be extremely enthusiastic and passionate about something.',
      example: 'My younger brother is crazy about playing online video games with classmates.',
      category: 'strong positive (++++)'
    },
    {
      word: 'enjoy',
      bareWord: 'enjoy (+ gerund / noun)',
      rootType: 'verb of preference (+++)',
      suffix: '+ gerund / noun ONLY',
      spellingRule: 'CRITICAL: NEVER takes "to + infinitive"; ALWAYS gerund or noun!',
      type: 'moderate positive preference',
      mk: 'ужива во (степен +++)',
      def: 'To take pleasure and delight in an action or experience.',
      example: 'We enjoy walking along the Vardar river quayside when sunset arrives.',
      category: 'moderate positive (+++)'
    },
    {
      word: 'like',
      bareWord: 'like (+ noun / -ing)',
      rootType: 'verb of preference (+++)',
      suffix: '+ gerund / noun',
      spellingRule: 'can take noun or gerund; standard positive expression',
      type: 'moderate positive preference',
      mk: 'сака / му се допаѓа (степен +++)',
      def: 'To find something agreeable, enjoyable, or satisfactory.',
      example: 'Students like solving challenging logic puzzles in math class.',
      category: 'moderate positive (+++)'
    },
    {
      word: 'prefer',
      bareWord: 'prefer [X] to [Y]',
      rootType: 'comparative verb (+++)',
      suffix: '+ gerund TO gerund',
      spellingRule: 'prefer doing X to doing Y (use preposition "to", not "than")',
      type: 'comparative preference',
      mk: 'претпочита (степен +++)',
      def: 'To choose or like one thing better than another.',
      example: 'I prefer cycling to school to catching the crowded city bus.',
      category: 'moderate positive (+++)'
    },
    {
      word: 'be keen on',
      bareWord: 'be keen on (+ noun / -ing)',
      rootType: 'adjective phrase (+++)',
      suffix: '+ gerund / noun',
      spellingRule: 'preposition "on" requires a noun or -ing gerund',
      type: 'moderate positive preference',
      mk: 'загреан е за нешто / сака (степен +++)',
      def: 'To be very interested in or enthusiastic about doing something.',
      example: 'Mark is very keen on learning acoustic guitar chords after school.',
      category: 'moderate positive (+++)'
    },
    {
      word: 'be fond of',
      bareWord: 'be fond of (+ noun / -ing)',
      rootType: 'adjective phrase (+++)',
      suffix: '+ gerund / noun',
      spellingRule: 'preposition "of" requires a noun or -ing gerund',
      type: 'moderate positive preference',
      mk: 'има љубов/наклонетост кон (степен +++)',
      def: 'Having a warm liking, affection, or fondness for something.',
      example: 'Grandmother is particularly fond of baking apple pies for her grandchildren.',
      category: 'moderate positive (+++)'
    },
    {
      word: "don't mind",
      bareWord: "don't mind (+ noun / -ing)",
      rootType: 'verb phrase (++)',
      suffix: '+ gerund / noun',
      spellingRule: "indicates neutral tolerance: doesn't bother me",
      type: 'neutral / tolerant',
      mk: 'не му пречи / нема ништо против (степен ++)',
      def: 'To be willing to do something without displeasure or complaint; not bothered by it.',
      example: "I don't mind doing housework and washing dishes on weekend afternoons.",
      category: 'neutral (++)'
    },
    {
      word: 'tolerate',
      bareWord: 'tolerate (+ noun / -ing)',
      rootType: 'verb (++)',
      suffix: '+ gerund / noun',
      spellingRule: 'drop silent -e before -ing (tolerating)',
      type: 'neutral / tolerant',
      mk: 'толерира / поднесува (степен ++)',
      def: 'To accept the existence or practice of something unpleasant without interfering.',
      example: 'The teacher tolerates quiet group discussions during class projects.',
      category: 'neutral (++)'
    },
    {
      word: 'be fine with',
      bareWord: 'be fine with (+ noun / -ing)',
      rootType: 'informal idiom (++)',
      suffix: '+ gerund / noun',
      spellingRule: 'preposition "with" takes noun or -ing',
      type: 'neutral / tolerant',
      mk: 'во ред му е / нема проблем (степен ++)',
      def: 'To be satisfied or content with an arrangement or condition.',
      example: 'I am totally fine with studying in the library until five o’clock.',
      category: 'neutral (++)'
    },
    {
      word: 'dislike',
      bareWord: 'dislike (+ noun / -ing)',
      rootType: 'verb (+)',
      suffix: '+ gerund / noun',
      spellingRule: 'slightly more formal than "do not like"',
      type: 'mild negative',
      mk: 'не сака / не му се допаѓа (степен +)',
      def: 'To feel mild distaste or a clear aversion towards something.',
      example: 'She dislikes waiting in the cold at the bus stop.',
      category: 'mild negative (+)'
    },
    {
      word: "not be into",
      bareWord: "not be into (+ noun / -ing)",
      rootType: 'conversational idiom (+)',
      suffix: '+ gerund / noun',
      spellingRule: 'informal expression of disinterest',
      type: 'mild negative',
      mk: 'не го интересира / не е негов фах (степен +)',
      def: 'To not be interested in or enthusiastic about a subject or hobby.',
      example: 'I am not really into watching violent action movies.',
      category: 'mild negative (+)'
    },
    {
      word: "can't stand",
      bareWord: "can't stand (+ noun / -ing)",
      rootType: 'modal verb phrase (---)',
      suffix: '+ gerund / noun',
      spellingRule: 'always followed by noun or gerund; strong negative',
      type: 'extreme negative',
      mk: 'органски не поднесува / не може да поднесе (степен ---)',
      def: 'To find someone or something completely unbearable, intolerable, or extremely annoying.',
      example: "I can't stand waiting in long supermarket queues after a tiring day.",
      category: 'extreme negative (---)'
    },
    {
      word: 'hate',
      bareWord: 'hate (+ noun / -ing)',
      rootType: 'verb (---)',
      suffix: '+ gerund / noun',
      spellingRule: 'drop silent -e before -ing (hating)',
      type: 'extreme negative',
      mk: 'мрази (степен ---)',
      def: 'To feel intense animosity or extreme dislike towards something.',
      example: 'Teenagers hate getting up at six o’clock on dark freezing winter mornings.',
      category: 'extreme negative (---)'
    },
    {
      word: 'detest',
      bareWord: 'detest (+ noun / -ing)',
      rootType: 'formal verb (---)',
      suffix: '+ gerund / noun',
      spellingRule: 'formal synonym of hate and can’t stand',
      type: 'extreme negative',
      mk: 'презира / гади му се од (степен ---)',
      def: 'To dislike intensely and vehemently; to loathe.',
      example: 'The experienced researcher detests listening to false and unproven rumors.',
      category: 'extreme negative (---)'
    },
    {
      word: "can't bear",
      bareWord: "can't bear (+ noun / -ing)",
      rootType: 'verb phrase (---)',
      suffix: '+ gerund / noun',
      spellingRule: 'synonymous with can’t stand',
      type: 'extreme negative',
      mk: 'не може да истрпи (степен ---)',
      def: 'To be unable to tolerate pain, annoyance, or emotional suffering caused by something.',
      example: 'She cannot bear seeing stray animals suffering in the winter cold.',
      category: 'extreme negative (---)'
    },
    {
      word: 'getting up',
      bareWord: 'get up (CVC double -t-)',
      rootType: 'phrasal gerund',
      suffix: '+ -ting up',
      spellingRule: 'short CVC monosyllabic root doubles consonant: get ➔ getting',
      type: 'gerund formation',
      mk: 'станување од спиење',
      def: 'The act of rising from bed after sleeping.',
      example: 'Getting up early requires self-discipline and good sleep habits.',
      category: 'gerund spelling'
    },
    {
      word: 'tidying',
      bareWord: 'tidy (keep final -y)',
      rootType: 'gerund form',
      suffix: '+ -ing',
      spellingRule: 'keep final -y with -ing: tidy ➔ tidying (never change to -i-)',
      type: 'gerund formation',
      mk: 'расчистување / средување',
      def: 'The activity of making a room or place neat and orderly.',
      example: 'Tidying your desk creates a calm atmosphere for evening revision.',
      category: 'gerund spelling'
    },
    {
      word: 'travelling',
      bareWord: 'travel (British double -l-)',
      rootType: 'gerund form',
      suffix: '+ -ling',
      spellingRule: 'in British English, final -l- doubles: travel ➔ travelling',
      type: 'gerund formation',
      mk: 'патување',
      def: 'The activity of visiting distant places and journeys.',
      example: 'Travelling by train through European cities broadens young minds.',
      category: 'gerund spelling'
    }
  ],
  lesson16PreferenceScale: LESSON_16_PREFERENCE_SCALE_CONFIG,
  lesson16GerundConsolidation: LESSON_16_GERUND_CONSOLIDATION_CONFIG,
  lesson16InterviewStudio: LESSON_16_INTERVIEW_STUDIO_CONFIG,
  googleFormConfig: {
    formId: "1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA",
    unitTitle: "Unit 1 Lesson 16: Verbs of Preference & Gerunds (-ing)",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA/viewform?usp=publish-editor",
    responsesEditUrl: "https://docs.google.com/forms/d/e/1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA/edit#responses",
    entries: {
      studentName: "entry.366340186",
      task1Score: "entry.366340186",
      task2Score: "entry.176277934",
      task3Score: "entry.1035053681",
      productionText: "entry.1035053681"
    }
  }
};
