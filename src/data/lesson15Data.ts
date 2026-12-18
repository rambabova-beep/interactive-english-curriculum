import {
  CurriculumUnit,
  Lesson15SuffixMatrixConfig,
  Lesson15TreasureHuntConfig,
  Lesson15CreativeStudioConfig,
  Lesson15WarmupBoardItem,
  Lesson15SuffixRuleItem,
  Lesson15SuffixMatrixItem,
  Lesson15SuffixNuanceCard,
  Lesson15TreasureParagraph,
  Lesson15TreasureGapItem,
  Lesson15ComprehensionQuestion,
  Lesson15MultiDerivationItem,
  Lesson15HobbiesPrompt,
  Lesson15FormativeChecklistItem
} from '../types';

export const LESSON_15_WARMUP_BOARD: Lesson15WarmupBoardItem[] = [
  {
    id: 'warmup-happy',
    rootWord: 'happy',
    rootPartOfSpeech: 'adjective',
    mkTranslation: 'среќен',
    derivations: [
      {
        derivedWord: 'happiness',
        suffix: '-ness',
        targetPartOfSpeech: 'noun',
        transformationType: 'adjective_to_noun',
        spellingRule: 'Consonant + -y changes to -i- before adding -ness (happy -> happiness).',
        mkMeaning: 'среќа (именка: состојба на радост)',
        exampleSentence: 'True happiness comes from doing things you love with people who care about you.'
      }
    ]
  },
  {
    id: 'warmup-care',
    rootWord: 'care',
    rootPartOfSpeech: 'noun',
    mkTranslation: 'грижа / внимание',
    derivations: [
      {
        derivedWord: 'careful',
        suffix: '-ful',
        targetPartOfSpeech: 'adjective',
        transformationType: 'noun_to_adjective',
        spellingRule: 'Keep silent -e when adding the consonant suffix -ful (care + ful = careful).',
        mkMeaning: 'внимателен (придавка: полн со внимание)',
        exampleSentence: 'Be careful when cleaning old coins so you do not damage their historical engravings.'
      },
      {
        derivedWord: 'careless',
        suffix: '-less',
        targetPartOfSpeech: 'adjective',
        transformationType: 'noun_to_adjective',
        spellingRule: 'Keep silent -e when adding the consonant suffix -less (care + less = careless).',
        mkMeaning: 'невнимателен (придавка: без внимание / невнимателен)',
        exampleSentence: 'A careless diver might accidentally lose valuable equipment in murky water.'
      }
    ]
  },
  {
    id: 'warmup-fame',
    rootWord: 'fame',
    rootPartOfSpeech: 'noun',
    mkTranslation: 'слава',
    derivations: [
      {
        derivedWord: 'famous',
        suffix: '-ous',
        targetPartOfSpeech: 'adjective',
        transformationType: 'noun_to_adjective',
        spellingRule: 'Drop the silent -e before the vowel suffix -ous (fame -> famous).',
        mkMeaning: 'познат / славен (придавка: кој ужива слава)',
        exampleSentence: 'The explorer became world famous after discovering the sunken pirate galleon.'
      }
    ]
  },
  {
    id: 'warmup-help',
    rootWord: 'help',
    rootPartOfSpeech: 'noun',
    mkTranslation: 'помош',
    derivations: [
      {
        derivedWord: 'helpful',
        suffix: '-ful',
        targetPartOfSpeech: 'adjective',
        transformationType: 'noun_to_adjective',
        spellingRule: 'Directly attach suffix -ful to the base root (help + ful = helpful).',
        mkMeaning: 'корисен / услужлив (придавка: подготвен да помогне)',
        exampleSentence: 'Modern metal detectors are very helpful when scanning sandy beaches.'
      },
      {
        derivedWord: 'helpless',
        suffix: '-less',
        targetPartOfSpeech: 'adjective',
        transformationType: 'noun_to_adjective',
        spellingRule: 'Directly attach suffix -less to the base root (help + less = helpless).',
        mkMeaning: 'беспомошен (придавка: без моќ или помош)',
        exampleSentence: 'Without satellite GPS, sailors felt completely helpless during heavy ocean storms.'
      }
    ]
  },
  {
    id: 'warmup-starve',
    rootWord: 'starve',
    rootPartOfSpeech: 'verb',
    mkTranslation: 'гладува',
    derivations: [
      {
        derivedWord: 'starving',
        suffix: '-ing',
        targetPartOfSpeech: 'adjective',
        transformationType: 'verb_to_adjective',
        spellingRule: 'Drop the final silent -e before the vowel suffix -ing (starve -> starving).',
        mkMeaning: 'изгладнет / многу гладен (придавка за состојба)',
        exampleSentence: 'After eight hours of underwater searching, the divers were absolutely starving.'
      }
    ]
  }
];

export const LESSON_15_RULES_REFERENCE: Lesson15SuffixRuleItem[] = [
  {
    suffix: '-ful',
    type: 'adjective_suffix',
    meaning: 'Full of / having the quality of (полн со одредена особина)',
    mkMeaning: 'Придавка: означува присуство на карактеристика (внимателен, корисен)',
    spellingNote: 'Consonant suffix: keep silent -e on base words (hope -> hopeful, peace -> peaceful).',
    examples: ['careful', 'helpful', 'hopeful', 'painful', 'peaceful', 'wonderful']
  },
  {
    suffix: '-less',
    type: 'adjective_suffix',
    meaning: 'Without / lacking the quality of (без / лишен од одредена особина)',
    mkMeaning: 'Придавка: означува отсуство или спротивност (невнимателен, беспомошен)',
    spellingNote: 'Consonant suffix: keep silent -e on base words (care -> careless, home -> homeless).',
    examples: ['careless', 'helpless', 'hopeless', 'painless', 'homeless', 'endless']
  },
  {
    suffix: '-ous',
    type: 'adjective_suffix',
    meaning: 'Characterized by / having the nature of (кој се одликува со)',
    mkMeaning: 'Придавка: претвора именка во придавка (славен, амбициозен, опасен)',
    spellingNote: 'Vowel suffix: drop silent -e (fame -> famous) or alter root (ambition -> ambitious).',
    examples: ['ambitious', 'famous', 'dangerous', 'adventurous', 'poisonous', 'mysterious']
  },
  {
    suffix: '-ing',
    type: 'adjective_suffix',
    meaning: 'Causing a feeling or effect / in an active condition (предизвикува состојба)',
    mkMeaning: 'Партиципна придавка: опишува впечаток (шокантен, изгладнет, возбудлив)',
    spellingNote: 'Drop silent -e (starve -> starving); double consonant after single short vowel (shock -> shocking).',
    examples: ['starving', 'shocking', 'exciting', 'interesting', 'surprising', 'challenging']
  },
  {
    suffix: '-able / -ible',
    type: 'adjective_suffix',
    meaning: 'Capable of being / worthy of / suitable (способен за / соодветен за)',
    mkMeaning: 'Придавка: можност за дејство (удобен, разумен, достапен)',
    spellingNote: 'Drop silent -e before -able (comfort -> comfortable, sense -> sensible).',
    examples: ['comfortable', 'sensible', 'enjoyable', 'reliable', 'accessible', 'visible']
  },
  {
    suffix: '-al',
    type: 'adjective_suffix',
    meaning: 'Relating to / connected with (поврзан со / кој се однесува на)',
    mkMeaning: 'Придавка од именка: национален, традиционален, музички',
    spellingNote: 'Attach directly to nouns; drop final -e if needed (nation -> national, music -> musical).',
    examples: ['national', 'traditional', 'musical', 'personal', 'magical', 'historical']
  },
  {
    suffix: '-ic',
    type: 'adjective_suffix',
    meaning: 'Having the characteristic of / resembling (карактеристичен за / херојски)',
    mkMeaning: 'Придавка: изразува херојски, енергичен или фантастичен квалитет',
    spellingNote: 'Drop final consonant or letter if irregular (hero -> heroic, energy -> energetic).',
    examples: ['heroic', 'energetic', 'fantastic', 'romantic', 'scientific', 'optimistic']
  },
  {
    suffix: '-ness',
    type: 'noun_suffix',
    meaning: 'State, condition, or quality derived from an adjective (состојба или особина)',
    mkMeaning: 'Апстрактна именка од придавка: среќа, благосостојба, добрина',
    spellingNote: 'Consonant + -y changes to -i- (happy -> happiness, well -> wellness, kind -> kindness).',
    examples: ['happiness', 'wellness', 'kindness', 'darkness', 'sadness', 'madness']
  },
  {
    suffix: '-ion / -tion / -ation',
    type: 'noun_suffix',
    meaning: 'Action, process, or result of an action (дејство, процес или резултат)',
    mkMeaning: 'Именка од глагол: прослава, акција, истражување',
    spellingNote: 'Drop silent -e on verbs (celebrate -> celebration, explore -> exploration, invite -> invitation).',
    examples: ['celebration', 'action', 'collection', 'exploration', 'invitation', 'direction']
  },
  {
    suffix: '-ment',
    type: 'noun_suffix',
    meaning: 'State of being / concrete result of action (состојба или резултат на дејство)',
    mkMeaning: 'Именка од глагол: несогласување, возбуда, подобрување, опрема',
    spellingNote: 'Attach directly to verb stem (disagree -> disagreement, excite -> excitement, equip -> equipment).',
    examples: ['disagreement', 'excitement', 'agreement', 'movement', 'improvement', 'equipment']
  }
];

export const LESSON_15_SORTING_ITEMS: Lesson15SuffixMatrixItem[] = [
  {
    id: 'sort-1',
    baseWord: 'happy',
    basePartOfSpeech: 'adjective',
    suffix: '-ness',
    derivedWord: 'happiness',
    derivedPartOfSpeech: 'noun',
    derivationType: 'adjective_to_noun',
    spellingChange: 'Change -y to -i- before -ness',
    mkTranslation: 'среќа (состојба на задоволство)',
    exampleSentence: 'Discovering ancient Roman coins brought the archaeologist pure happiness.'
  },
  {
    id: 'sort-2',
    baseWord: 'well',
    basePartOfSpeech: 'adjective',
    suffix: '-ness',
    derivedWord: 'wellness',
    derivedPartOfSpeech: 'noun',
    derivationType: 'adjective_to_noun',
    spellingChange: 'Add -ness directly to root',
    mkTranslation: 'благосостојба / физичко здравје',
    exampleSentence: 'Physical wellness and mental stamina are essential for deep-sea diving expeditions.'
  },
  {
    id: 'sort-3',
    baseWord: 'care',
    basePartOfSpeech: 'noun',
    suffix: '-ful',
    derivedWord: 'careful',
    derivedPartOfSpeech: 'adjective',
    derivationType: 'noun_to_adjective',
    spellingChange: 'Keep silent -e, add -ful',
    mkTranslation: 'внимателен (полн со грижа)',
    exampleSentence: 'You must be extremely careful when handling centuries-old pottery.'
  },
  {
    id: 'sort-4',
    baseWord: 'care',
    basePartOfSpeech: 'noun',
    suffix: '-less',
    derivedWord: 'careless',
    derivedPartOfSpeech: 'adjective',
    derivationType: 'noun_to_adjective',
    spellingChange: 'Keep silent -e, add -less',
    mkTranslation: 'невнимателен (без претпазливост)',
    exampleSentence: 'A careless mistake during a mountain climb can have serious consequences.'
  },
  {
    id: 'sort-5',
    baseWord: 'starve',
    basePartOfSpeech: 'verb',
    suffix: '-ing',
    derivedWord: 'starving',
    derivedPartOfSpeech: 'adjective',
    derivationType: 'verb_to_adjective',
    spellingChange: 'Drop silent -e, add -ing',
    mkTranslation: 'изгладнет / многу гладен',
    exampleSentence: 'The shipwreck survivors were starving by the time the rescue team arrived.'
  },
  {
    id: 'sort-6',
    baseWord: 'ambition',
    basePartOfSpeech: 'noun',
    suffix: '-ous',
    derivedWord: 'ambitious',
    derivedPartOfSpeech: 'adjective',
    derivationType: 'noun_to_adjective',
    spellingChange: 'Change -on to -ous',
    mkTranslation: 'амбициозен (полн со желба за успех)',
    exampleSentence: 'She has ambitious plans to map out all ancient shipwrecks in the Mediterranean.'
  },
  {
    id: 'sort-7',
    baseWord: 'fame',
    basePartOfSpeech: 'noun',
    suffix: '-ous',
    derivedWord: 'famous',
    derivedPartOfSpeech: 'adjective',
    derivationType: 'noun_to_adjective',
    spellingChange: 'Drop silent -e, add -ous',
    mkTranslation: 'познат / славен',
    exampleSentence: 'Captain Kidd is one of the most famous pirates in seafaring history.'
  },
  {
    id: 'sort-8',
    baseWord: 'shock',
    basePartOfSpeech: 'noun/verb',
    suffix: '-ing',
    derivedWord: 'shocking',
    derivedPartOfSpeech: 'adjective',
    derivationType: 'verb_to_adjective',
    spellingChange: 'Add -ing to root',
    mkTranslation: 'шокантен / изненадувачки',
    exampleSentence: 'It was shocking to see how much gold was hidden beneath the coral reef.'
  },
  {
    id: 'sort-9',
    baseWord: 'sense',
    basePartOfSpeech: 'noun',
    suffix: '-ible',
    derivedWord: 'sensible',
    derivedPartOfSpeech: 'adjective',
    derivationType: 'noun_to_adjective',
    spellingChange: 'Drop silent -e, add -ible',
    mkTranslation: 'разумен / практичен',
    exampleSentence: 'It is sensible to check weather forecasts before sailing into open ocean waters.'
  },
  {
    id: 'sort-10',
    baseWord: 'comfort',
    basePartOfSpeech: 'noun',
    suffix: '-able',
    derivedWord: 'comfortable',
    derivedPartOfSpeech: 'adjective',
    derivationType: 'noun_to_adjective',
    spellingChange: 'Add -able to root',
    mkTranslation: 'удобен / пријатен',
    exampleSentence: 'Modern research vessels provide warm, comfortable cabins for scientific crews.'
  },
  {
    id: 'sort-11',
    baseWord: 'celebrate',
    basePartOfSpeech: 'verb',
    suffix: '-ion',
    derivedWord: 'celebration',
    derivedPartOfSpeech: 'noun',
    derivationType: 'verb_to_noun',
    spellingChange: 'Drop silent -e, add -ion',
    mkTranslation: 'прослава / свеченост',
    exampleSentence: 'The coastal village held a joyful celebration when the sunken bell was recovered.'
  },
  {
    id: 'sort-12',
    baseWord: 'disagree',
    basePartOfSpeech: 'verb',
    suffix: '-ment',
    derivedWord: 'disagreement',
    derivedPartOfSpeech: 'noun',
    derivationType: 'verb_to_noun',
    spellingChange: 'Add -ment to root',
    mkTranslation: 'несогласување / спор',
    exampleSentence: 'A legal disagreement arose between governments over ownership of the sunken galleon.'
  }
];

export const LESSON_15_NUANCE_CARDS: Lesson15SuffixNuanceCard[] = [
  {
    id: 'nuance-1',
    question: 'Choose the correct adjective: careful vs. careless',
    context: 'The archaeologist touched the crumbling parchment with great delicacy because she did not want to tear it.',
    baseWord: 'care',
    options: [
      {
        word: 'careful',
        suffix: '-ful',
        partOfSpeech: 'adjective',
        explanation: 'Meaning "giving attention to detail to avoid harm or error" (внимателен).',
        mkMeaning: 'внимателен'
      },
      {
        word: 'careless',
        suffix: '-less',
        partOfSpeech: 'adjective',
        explanation: 'Meaning "not giving sufficient attention or thought" (невнимателен).',
        mkMeaning: 'невнимателен'
      }
    ],
    correctAnswer: 'careful',
    whyCorrect: 'The context emphasizes being gentle and protective to avoid damage, requiring the positive suffix -ful (careful).',
    mkTip: 'Наставката -ful значи „полн со внимание“, додека -less означува „без внимание“.'
  },
  {
    id: 'nuance-2',
    question: 'Distinguish between sensible vs. sensitive',
    context: 'It is ________ to pack an emergency radio and a compass before venturing into unexplored jungle ruins.',
    baseWord: 'sense',
    options: [
      {
        word: 'sensible',
        suffix: '-ible',
        partOfSpeech: 'adjective',
        explanation: 'Meaning "having or showing good sense or judgment; practical" (разумен, трезвен).',
        mkMeaning: 'разумен / практичен'
      },
      {
        word: 'sensitive',
        suffix: '-itive',
        partOfSpeech: 'adjective',
        explanation: 'Meaning "easily hurt, offended, or reacting quickly to stimuli" (чувствителен).',
        mkMeaning: 'чувствителен'
      }
    ],
    correctAnswer: 'sensible',
    whyCorrect: 'Packing safety equipment is a practical, logical decision, which describes "sensible" behavior (from Latin sensus + -ible).',
    mkTip: 'Запомнете: "sensible" = разумен/паметен, а "sensitive" = чувствителен/емотивен.'
  },
  {
    id: 'nuance-3',
    question: 'Choose the correct suffix: helpful vs. helpless',
    context: 'Without diving flippers or an oxygen tank, the swimmer felt completely ________ in deep ocean currents.',
    baseWord: 'help',
    options: [
      {
        word: 'helpful',
        suffix: '-ful',
        partOfSpeech: 'adjective',
        explanation: 'Meaning "giving aid or assistance" (корисен, услужлив).',
        mkMeaning: 'корисен'
      },
      {
        word: 'helpless',
        suffix: '-less',
        partOfSpeech: 'adjective',
        explanation: 'Meaning "unable to defend oneself or act effectively; powerlessly dependent" (беспомошен).',
        mkMeaning: 'беспомошен'
      }
    ],
    correctAnswer: 'helpless',
    whyCorrect: 'The sentence highlights the total lack of power and equipment in the current, calling for -less (helpless).',
    mkTip: '-less се користи за лишување од моќ/помош (helpless = беспомошен).'
  },
  {
    id: 'nuance-4',
    question: 'Form the noun: happy -> happiness vs. happiment',
    context: 'Finding the ancient golden chalice filled the treasure hunter with indescribable ________.',
    baseWord: 'happy',
    options: [
      {
        word: 'happiness',
        suffix: '-ness',
        partOfSpeech: 'noun',
        explanation: 'The standard suffix for converting adjectives of quality into abstract nouns is -ness (happy -> happiness).',
        mkMeaning: 'среќа'
      },
      {
        word: 'happiment',
        suffix: '-ment',
        partOfSpeech: 'invalid',
        explanation: '-ment is added to verbs (e.g. agree -> agreement), never to adjectives like happy.',
        mkMeaning: 'непостоечки збор'
      }
    ],
    correctAnswer: 'happiness',
    whyCorrect: 'Adjectives ending in consonant + y change to -iness to form abstract state nouns (happy -> happiness).',
    mkTip: 'Придавки за состојба примаат -ness (sadness, madness, happiness).'
  },
  {
    id: 'nuance-5',
    question: 'Form the adjective: starve -> starving vs. starvous',
    context: 'After spending fourteen hours searching the desert dunes without food, the travelers were ________.',
    baseWord: 'starve',
    options: [
      {
        word: 'starving',
        suffix: '-ing',
        partOfSpeech: 'adjective',
        explanation: 'Participle adjective derived from verb starve by dropping silent -e and adding -ing (starving = extremely hungry).',
        mkMeaning: 'изгладнет / умира од глад'
      },
      {
        word: 'starvous',
        suffix: '-ous',
        partOfSpeech: 'invalid',
        explanation: '-ous is attached to nouns (fame -> famous, danger -> dangerous), not directly to this verb root.',
        mkMeaning: 'непостоечки збор'
      }
    ],
    correctAnswer: 'starving',
    whyCorrect: 'The extreme condition of hunger is expressed by the participle adjective "starving" (starve + ing).',
    mkTip: 'Глаголот starve го губи крајното -e пред наставката -ing (starving).'
  },
  {
    id: 'nuance-6',
    question: 'Select the adjective from fame: famous vs. fameless',
    context: 'Blackbeard is perhaps the most ________ pirate who ever sailed the Caribbean waters.',
    baseWord: 'fame',
    options: [
      {
        word: 'famous',
        suffix: '-ous',
        partOfSpeech: 'adjective',
        explanation: 'Meaning "widely known and recognized" (познат / славен).',
        mkMeaning: 'славен / познат'
      },
      {
        word: 'fameless',
        suffix: '-less',
        partOfSpeech: 'adjective',
        explanation: 'Rarely used; denotes obscure/unknown, which contradicts Blackbeard’s status.',
        mkMeaning: 'непознат'
      }
    ],
    correctAnswer: 'famous',
    whyCorrect: 'The sentence highlights Blackbeard’s global renown; fame drops silent -e before -ous (famous).',
    mkTip: 'fame + ous = famous (крајното -e отпаѓа пред наставка на самогласка).'
  },
  {
    id: 'nuance-7',
    question: 'Select the noun form: celebrate -> celebration vs. celebrateness',
    context: 'The university hosted an official ________ to honor the archaeological discovery.',
    baseWord: 'celebrate',
    options: [
      {
        word: 'celebration',
        suffix: '-ion',
        partOfSpeech: 'noun',
        explanation: 'Verbs ending in -ate regularly form nouns of event or action with -ion (celebrate -> celebration).',
        mkMeaning: 'прослава'
      },
      {
        word: 'celebrateness',
        suffix: '-ness',
        partOfSpeech: 'invalid',
        explanation: '-ness is for adjectives (kind -> kindness), not for verbs ending in -ate.',
        mkMeaning: 'непостоечки збор'
      }
    ],
    correctAnswer: 'celebration',
    whyCorrect: 'Verbs of action like celebrate take -ion to denote the gathering or ceremony (celebrate -> celebration).',
    mkTip: 'Глаголите на -ate се претвораат во именки со -ation/-ion (celebration, exploration).'
  },
  {
    id: 'nuance-8',
    question: 'Form the adjective from nation: national vs. nationous',
    context: 'Preserving antique shipwrecks is a matter of ________ pride and historical significance.',
    baseWord: 'nation',
    options: [
      {
        word: 'national',
        suffix: '-al',
        partOfSpeech: 'adjective',
        explanation: 'Meaning "relating to a whole country or nation" (национален).',
        mkMeaning: 'национален'
      },
      {
        word: 'nationous',
        suffix: '-ous',
        partOfSpeech: 'invalid',
        explanation: '-al is the legitimate suffix for geographical and civic nouns (nation -> national, tradition -> traditional).',
        mkMeaning: 'непостоечки збор'
      }
    ],
    correctAnswer: 'national',
    whyCorrect: 'The relationship to a state or nation uses the relational suffix -al (nation + al = national).',
    mkTip: 'Именката nation добива наставка -al за да стане придавка: national.'
  }
];

export const LESSON_15_SUFFIX_MATRIX: Lesson15SuffixMatrixConfig = {
  title: 'Word Formation: Noun & Adjective Suffix Matrix',
  instructions: 'Master the core mechanisms of word building: explore the board warmup, examine suffix rules, and complete the sorting and nuance challenges.',
  warmupBoard: LESSON_15_WARMUP_BOARD,
  rulesReference: LESSON_15_RULES_REFERENCE,
  sortingItems: LESSON_15_SORTING_ITEMS,
  nuanceCards: LESSON_15_NUANCE_CARDS
};

// ==================== LESSON 15: TREASURE HUNTERS READING & GAP-FILL ====================

export const LESSON_15_TREASURE_GAPS: Record<string, Lesson15TreasureGapItem> = {
  'gap-1': {
    id: 'gap-1',
    gapNumber: 1,
    baseWord: 'CARE',
    basePartOfSpeech: 'noun',
    correctWord: 'careful',
    suffixUsed: '-ful',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Keep silent -e on root when attaching consonant suffix -ful (care -> careful).',
    mkTranslation: 'внимателен',
    options: ['careful', 'careless', 'caring', 'carefulness'],
    explanation: 'Treasure hunters must work slowly and with great care so they do not break fragile pottery or glass.',
    contextSentence: 'Modern marine explorers need to be extremely ________ [CARE] when excavating wooden ship hulls.'
  },
  'gap-2': {
    id: 'gap-2',
    gapNumber: 2,
    baseWord: 'AMBITION',
    basePartOfSpeech: 'noun',
    correctWord: 'ambitious',
    suffixUsed: '-ous',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Replace noun ending -on with adjective suffix -ous (ambition -> ambitious).',
    mkTranslation: 'амбициозен',
    options: ['ambitious', 'ambitionful', 'ambitioning', 'ambitionable'],
    explanation: 'They set up challenging projects to find lost fleets, which reflects their determined and ambitious character.',
    contextSentence: 'Deep-water search missions are highly ________ [AMBITION] operations that require millions in funding.'
  },
  'gap-3': {
    id: 'gap-3',
    gapNumber: 3,
    baseWord: 'FAME',
    basePartOfSpeech: 'noun',
    correctWord: 'famous',
    suffixUsed: '-ous',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Drop silent -e before the vowel suffix -ous (fame -> famous).',
    mkTranslation: 'познат / славен',
    options: ['famous', 'fameless', 'faming', 'famable'],
    explanation: 'They search for legendary sunken vessels belonging to famous historical captains like Blackbeard or Drake.',
    contextSentence: 'Finding the Nuestra Señora de Atocha made Mel Fisher one of the most ________ [FAME] treasure hunters in modern history.'
  },
  'gap-4': {
    id: 'gap-4',
    gapNumber: 4,
    baseWord: 'DANGER',
    basePartOfSpeech: 'noun',
    correctWord: 'dangerous',
    suffixUsed: '-ous',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Directly attach suffix -ous to noun root (danger -> dangerous).',
    mkTranslation: 'опасен',
    options: ['dangerous', 'dangerful', 'dangerless', 'dangering'],
    explanation: 'Working in crushing water pressure with sharks and freezing temperatures is inherently dangerous.',
    contextSentence: 'Diving 3,000 meters beneath ocean swells is undeniably ________ [DANGER] even for seasoned divers.'
  },
  'gap-5': {
    id: 'gap-5',
    gapNumber: 5,
    baseWord: 'STARVE',
    basePartOfSpeech: 'verb',
    correctWord: 'starving',
    suffixUsed: '-ing',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Drop final silent -e before vowel suffix -ing (starve -> starving).',
    mkTranslation: 'изгладнет',
    options: ['starving', 'starveful', 'starvedness', 'starvous'],
    explanation: 'Historical sailors were often starving due to spoiled sea rations, which caused scurvy and sickness.',
    contextSentence: 'Old logs reveal that pirate crews were frequently ________ [STARVE] before reaching supply ports.'
  },
  'gap-6': {
    id: 'gap-6',
    gapNumber: 6,
    baseWord: 'EXCITE',
    basePartOfSpeech: 'verb',
    correctWord: 'excitement',
    suffixUsed: '-ment',
    targetPartOfSpeech: 'noun',
    spellingRuleApplied: 'Attach noun suffix -ment to verb stem (excite -> excitement).',
    mkTranslation: 'возбуда',
    options: ['excitement', 'exciting', 'excitedness', 'excitable'],
    explanation: 'The thrilling emotion experienced upon spotting golden doubloons is pure excitement.',
    contextSentence: 'The captain could hardly conceal his ________ [EXCITE] as the underwater robot relayed images of a treasure chest.'
  },
  'gap-7': {
    id: 'gap-7',
    gapNumber: 7,
    baseWord: 'SENSE',
    basePartOfSpeech: 'noun',
    correctWord: 'sensible',
    suffixUsed: '-ible',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Drop final silent -e before adding -ible (sense -> sensible).',
    mkTranslation: 'разумен / практичен',
    options: ['sensible', 'sensitive', 'senseless', 'sensful'],
    explanation: 'A sensible expedition team avoids taking reckless risks in stormy weather.',
    contextSentence: 'Experienced explorers follow ________ [SENSE] safety protocols rather than rushing into uncharted depths.'
  },
  'gap-8': {
    id: 'gap-8',
    gapNumber: 8,
    baseWord: 'EQUIP',
    basePartOfSpeech: 'verb',
    correctWord: 'equipment',
    suffixUsed: '-ment',
    targetPartOfSpeech: 'noun',
    spellingRuleApplied: 'Attach noun suffix -ment to verb stem (equip -> equipment).',
    mkTranslation: 'опрема',
    options: ['equipment', 'equipping', 'equipness', 'equiptation'],
    explanation: 'Specialized sonar sensors, submersibles, and diving suits are crucial pieces of equipment.',
    contextSentence: 'Modern salvage companies invest millions in cutting-edge underwater ________ [EQUIP].'
  },
  'gap-9': {
    id: 'gap-9',
    gapNumber: 9,
    baseWord: 'COMFORT',
    basePartOfSpeech: 'noun',
    correctWord: 'comfortable',
    suffixUsed: '-able',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Directly attach adjective suffix -able to noun stem (comfort -> comfortable).',
    mkTranslation: 'удобен',
    options: ['comfortable', 'comfortful', 'comforting', 'comfortive'],
    explanation: 'Living on board a ship for months requires comfortable living quarters to keep morale high.',
    contextSentence: 'The research vessel was outfitted with ________ [COMFORT] berths and warm mess halls for the crew.'
  },
  'gap-10': {
    id: 'gap-10',
    gapNumber: 10,
    baseWord: 'NATION',
    basePartOfSpeech: 'noun',
    correctWord: 'national',
    suffixUsed: '-al',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Attach relational suffix -al to noun stem (nation -> national).',
    mkTranslation: 'национален',
    options: ['national', 'nationous', 'nationic', 'nationful'],
    explanation: 'Relics found in territorial waters are protected by national heritage laws.',
    contextSentence: 'Sunken artifacts are considered priceless treasures of ________ [NATION] heritage and identity.'
  },
  'gap-11': {
    id: 'gap-11',
    gapNumber: 11,
    baseWord: 'CELEBRATE',
    basePartOfSpeech: 'verb',
    correctWord: 'celebration',
    suffixUsed: '-ion',
    targetPartOfSpeech: 'noun',
    spellingRuleApplied: 'Drop silent -e before adding noun suffix -ion (celebrate -> celebration).',
    mkTranslation: 'прослава',
    options: ['celebration', 'celebrateness', 'celebrating', 'celebratement'],
    explanation: 'When historical treasures are safely placed in museum archives, public celebrations are organized.',
    contextSentence: 'The discovery of the 17th-century warship inspired a nationwide ________ [CELEBRATE] in the capital.'
  },
  'gap-12': {
    id: 'gap-12',
    gapNumber: 12,
    baseWord: 'HERO',
    basePartOfSpeech: 'noun',
    correctWord: 'heroic',
    suffixUsed: '-ic',
    targetPartOfSpeech: 'adjective',
    spellingRuleApplied: 'Attach adjective suffix -ic to noun root (hero -> heroic).',
    mkTranslation: 'херојски',
    options: ['heroic', 'heroful', 'herous', 'heroless'],
    explanation: 'Saving historical antiquities from destruction is viewed as a brave and heroic endeavor.',
    contextSentence: 'Divers who risked their lives to preserve the historical relics were praised for their ________ [HERO] dedication.'
  }
};

export const LESSON_15_TREASURE_PARAGRAPHS: Lesson15TreasureParagraph[] = [
  {
    id: 'para-1',
    paragraphNumber: 1,
    title: 'The Lure of Sunken Fortunes',
    textParts: [
      { text: 'Across centuries, tales of pirate plunder and Spanish fleets have inspired generations of adventurers. Modern marine explorers need to be extremely ' },
      { text: '', gapId: 'gap-1' },
      { text: ' [CARE] when excavating wooden ship hulls buried under ocean sand. These deep-water search missions are highly ' },
      { text: '', gapId: 'gap-2' },
      { text: ' [AMBITION] operations that require millions in funding, driven by the dream of locating ' },
      { text: '', gapId: 'gap-3' },
      { text: ' [FAME] galleons that sank during turbulent Caribbean hurricanes.' }
    ],
    didYouKnow: 'The San José galleon, which sank off Colombia in 1708, carried an estimated $20 billion worth of emeralds, gold coins, and silver ingots!',
    spellingTip: 'Rule: When adding -ous to "fame", the silent final -e is dropped (fame -> famous). When adding -ful to "care", keep the -e (care -> careful).'
  },
  {
    id: 'para-2',
    paragraphNumber: 2,
    title: 'Peril in the Deep Blue',
    textParts: [
      { text: 'Yet beneath the romance of gold lies harsh reality. Diving thousands of meters into cold ocean trenches is undeniably ' },
      { text: '', gapId: 'gap-4' },
      { text: ' [DANGER] even for seasoned professionals. Historical logs reveal that original shipwreck crews were frequently ' },
      { text: '', gapId: 'gap-5' },
      { text: ' [STARVE] and exhausted before maritime disasters struck. Despite perils, the captain could hardly conceal his ' },
      { text: '', gapId: 'gap-6' },
      { text: ' [EXCITE] as deep-sea cameras transmitted the first glimpses of bronze cannons.' }
    ],
    didYouKnow: 'At 3,000 meters depth, the water pressure is 300 times greater than at surface level—equivalent to an elephant standing on your thumb!',
    spellingTip: 'Rule: Verbs ending in silent -e drop the -e before adding -ing (starve -> starving). The verb excite adds -ment directly (excite -> excitement).'
  },
  {
    id: 'para-3',
    paragraphNumber: 3,
    title: 'Precision Tools & Sensible Navigation',
    textParts: [
      { text: 'Success in underwater archaeology depends upon discipline. Experienced explorers follow ' },
      { text: '', gapId: 'gap-7' },
      { text: ' [SENSE] safety protocols rather than rushing impulsively into treacherous currents. Modern salvage companies invest heavily in cutting-edge underwater ' },
      { text: '', gapId: 'gap-8' },
      { text: ' [EQUIP] such as multi-beam sonar scanners and robotic arms. Additionally, research ships feature ' },
      { text: '', gapId: 'gap-9' },
      { text: ' [COMFORT] living spaces to keep scientists alert during month-long deployments.' }
    ],
    didYouKnow: 'Autonomous Underwater Vehicles (AUVs) can map the seafloor with acoustic lasers, finding coins as small as 2 centimeters under meters of mud!',
    spellingTip: 'Rule: "sense" drops the silent -e before -ible (sensible = practical). Note the difference between "sensible" (разумен) and "sensitive" (чувствителен).'
  },
  {
    id: 'para-4',
    paragraphNumber: 4,
    title: 'Preserving Heritage for Humanity',
    textParts: [
      { text: 'Today, ethical treasure hunting is focused on history rather than personal greed. Sunken artifacts are treated as priceless treasures of ' },
      { text: '', gapId: 'gap-10' },
      { text: ' [NATION] heritage and identity. The safe restoration of ancient astrolabes and ceremonial swords recently prompted an official ' },
      { text: '', gapId: 'gap-11' },
      { text: ' [CELEBRATE] at the maritime museum. Divers who risked life and limb to conserve these treasures were commended for their ' },
      { text: '', gapId: 'gap-12' },
      { text: ' [HERO] dedication to cultural preservation.' }
    ],
    didYouKnow: 'Under the UNESCO 2001 Underwater Cultural Heritage Convention, shipwrecks older than 100 years are protected from commercial exploitation!',
    spellingTip: 'Rule: Verbs ending in -ate drop -e to form -ation nouns (celebrate -> celebration). Hero adds -ic to form the adjective (hero -> heroic).'
  }
];

export const LESSON_15_COMPREHENSION_QUESTIONS: Lesson15ComprehensionQuestion[] = [
  {
    id: 'comp-1',
    question: 'Why do modern marine archaeologists need to be "careful" when excavating wooden ships?',
    options: [
      'To prevent the ancient, fragile timber and relics from disintegrating or suffering damage.',
      'Because they are afraid of encountering alive pirates on the ocean floor.',
      'To finish the entire project in less than twenty-four hours.',
      'Because modern robotic arms are unable to lift heavy gold coins.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Paragraph 1 explains that wood submerged for centuries is fragile and easily destroyed unless handled with delicate care.',
    mkHint: 'Погледнете во првиот пасус: внимателноста е неопходна за зачувување на кревките дрвени трупови.'
  },
  {
    id: 'comp-2',
    question: 'What is the key difference highlighted between modern ethical explorers and historical treasure seekers?',
    options: [
      'Modern ethical teams protect relics for national heritage and museums rather than melting gold for personal greed.',
      'Modern explorers refuse to use any electronic sonar or diving submersibles.',
      'Historical treasure seekers only searched for books and maps, never for gold.',
      'Modern teams keep all the sunken galleon relics hidden in private villas.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Paragraph 4 emphasizes that ethical recovery centers on national heritage, museums, and historical education rather than private profiteering.',
    mkHint: 'Пасус 4 нагласува: денешните истражувачи ги сметаат артефактите за национално богатство за музеите.'
  },
  {
    id: 'comp-3',
    question: 'Which suffix rule is exemplified by the word "sensible" in paragraph 3?',
    options: [
      'The silent final -e is dropped from "sense" before adding the adjective suffix -ible.',
      'A consonant is doubled because the vowel is short.',
      'The word changes from an adjective into an adverb.',
      'The prefix un- is added to create the opposite meaning.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Base word "sense" drops its silent -e to combine with the adjective suffix -ible (sense -> sensible).',
    mkHint: 'Коренот "sense" го брише крајното нема -e пред наставката -ible.'
  }
];

export const LESSON_15_TREASURE_HUNT: Lesson15TreasureHuntConfig = {
  title: 'Gateway to the World B1+ Reading: Treasure Hunters (p. 113, Ex. 2)',
  instructions: 'Read the authentic text about deep-sea treasure hunters. Derive the correct noun or adjective form for each bracketed root word.',
  paragraphs: LESSON_15_TREASURE_PARAGRAPHS,
  gaps: LESSON_15_TREASURE_GAPS,
  comprehensionQuestions: LESSON_15_COMPREHENSION_QUESTIONS,
  vocabularyGlossary: [
    { word: 'careful', base: 'care', suffix: '-ful', pos: 'adjective', definition: 'exercising caution and precision', mkTranslation: 'внимателен' },
    { word: 'ambitious', base: 'ambition', suffix: '-ous', pos: 'adjective', definition: 'having a strong determination to succeed', mkTranslation: 'амбициозен' },
    { word: 'famous', base: 'fame', suffix: '-ous', pos: 'adjective', definition: 'widely celebrated and known', mkTranslation: 'славен / познат' },
    { word: 'starving', base: 'starve', suffix: '-ing', pos: 'adjective', definition: 'suffering or dying from severe hunger', mkTranslation: 'изгладнет' },
    { word: 'sensible', base: 'sense', suffix: '-ible', pos: 'adjective', definition: 'exhibiting good practical judgment', mkTranslation: 'разумен / практичен' },
    { word: 'celebration', base: 'celebrate', suffix: '-ion', pos: 'noun', definition: 'a social gathering to mark a notable event', mkTranslation: 'прослава' }
  ]
};

// ==================== LESSON 15: CREATIVE STUDIO & MULTI-DERIVATION QUIZ ====================

export const LESSON_15_MULTI_DERIVATION_ITEMS: Lesson15MultiDerivationItem[] = [
  {
    id: 'multi-act',
    rootWord: 'act',
    rootPartOfSpeech: 'verb',
    promptText: 'Derive two distinct word forms from the root ACT:',
    slot1: {
      prompt: '1. Noun for a person who performs in theatre or cinema:',
      correctAnswer: 'actor',
      partOfSpeech: 'noun (person)',
      suffix: '-or',
      options: ['actor', 'action', 'active', 'actful'],
      explanation: 'The agent noun suffix -or creates the person who performs (act -> actor).'
    },
    slot2: {
      prompt: '2. Adjective describing someone full of energy and movement:',
      correctAnswer: 'active',
      partOfSpeech: 'adjective',
      suffix: '-ive',
      options: ['active', 'actionable', 'actorly', 'actless'],
      explanation: 'The suffix -ive forms the adjective describing continuous energy (act -> active).'
    }
  },
  {
    id: 'multi-help',
    rootWord: 'help',
    rootPartOfSpeech: 'noun / verb',
    promptText: 'Derive two opposite adjective forms from the root HELP:',
    slot1: {
      prompt: '1. Adjective meaning "providing useful assistance or support":',
      correctAnswer: 'helpful',
      partOfSpeech: 'adjective',
      suffix: '-ful',
      options: ['helpful', 'helpless', 'helpable', 'helping'],
      explanation: 'The suffix -ful means "full of help" (helpful = корисен/услужлив).'
    },
    slot2: {
      prompt: '2. Adjective meaning "powerless or unable to manage alone":',
      correctAnswer: 'helpless',
      partOfSpeech: 'adjective',
      suffix: '-less',
      options: ['helpless', 'helpful', 'helplessly', 'helplessness'],
      explanation: 'The suffix -less denotes the total lack of help or power (helpless = беспомошен).'
    }
  },
  {
    id: 'multi-create',
    rootWord: 'create',
    rootPartOfSpeech: 'verb',
    promptText: 'Derive an adjective and a noun from the root CREATE:',
    slot1: {
      prompt: '1. Adjective describing someone with imagination and originality:',
      correctAnswer: 'creative',
      partOfSpeech: 'adjective',
      suffix: '-ive',
      options: ['creative', 'creation', 'creator', 'creatable'],
      explanation: 'Drop silent -e and add -ive to create the adjective (create -> creative).'
    },
    slot2: {
      prompt: '2. Noun for something that has been brought into existence:',
      correctAnswer: 'creation',
      partOfSpeech: 'noun',
      suffix: '-ion',
      options: ['creation', 'creativeness', 'creator', 'creatment'],
      explanation: 'Verbs ending in -ate take -ion to form abstract or concrete nouns (create -> creation).'
    }
  },
  {
    id: 'multi-danger',
    rootWord: 'danger',
    rootPartOfSpeech: 'noun',
    promptText: 'Derive an adjective and an opposite from the root DANGER:',
    slot1: {
      prompt: '1. Adjective meaning "likely to cause injury or damage":',
      correctAnswer: 'dangerous',
      partOfSpeech: 'adjective',
      suffix: '-ous',
      options: ['dangerous', 'dangerful', 'dangering', 'dangerless'],
      explanation: 'Add -ous directly to noun danger to form dangerous (опасен).'
    },
    slot2: {
      prompt: '2. Verb meaning "to put someone or something at risk of harm":',
      correctAnswer: 'endanger',
      partOfSpeech: 'verb (prefix)',
      suffix: 'en- (prefix)',
      options: ['endanger', 'dangerize', 'dangerate', 'indanger'],
      explanation: 'The prefix en- turns the noun danger into the transitive verb endanger (загрозува).'
    }
  },
  {
    id: 'multi-comfort',
    rootWord: 'comfort',
    rootPartOfSpeech: 'noun / verb',
    promptText: 'Derive two distinct adjective forms from the root COMFORT:',
    slot1: {
      prompt: '1. Adjective meaning "giving physical ease and relaxation":',
      correctAnswer: 'comfortable',
      partOfSpeech: 'adjective',
      suffix: '-able',
      options: ['comfortable', 'comforting', 'comfortless', 'comfortive'],
      explanation: 'Suffix -able indicates capability of providing physical ease (comfortable = удобен).'
    },
    slot2: {
      prompt: '2. Adjective meaning "causing one to feel less sad or worried":',
      correctAnswer: 'comforting',
      partOfSpeech: 'adjective (participle)',
      suffix: '-ing',
      options: ['comforting', 'comfortable', 'comfortness', 'comfortful'],
      explanation: 'The participle adjective comforting describes soothing words or warmth (утешителен).'
    }
  },
  {
    id: 'multi-fame',
    rootWord: 'fame',
    rootPartOfSpeech: 'noun',
    promptText: 'Derive two adjective forms from the root FAME:',
    slot1: {
      prompt: '1. Adjective meaning "widely known and celebrated":',
      correctAnswer: 'famous',
      partOfSpeech: 'adjective',
      suffix: '-ous',
      options: ['famous', 'infamous', 'faming', 'fameful'],
      explanation: 'Drop silent -e and add -ous (fame -> famous = славен).'
    },
    slot2: {
      prompt: '2. Adjective meaning "well-known for some bad deed or evil quality":',
      correctAnswer: 'infamous',
      partOfSpeech: 'adjective (prefix + suffix)',
      suffix: 'in- + -ous',
      options: ['infamous', 'unfamous', 'fameless', 'disfamous'],
      explanation: 'The prefix in- with suffix -ous creates infamous (злогласен).'
    }
  }
];

export const LESSON_15_HOBBIES_PROMPTS: Lesson15HobbiesPrompt[] = [
  {
    id: 'hobby-gaming',
    hobby: 'Video Gaming & Esports',
    suggestedRoots: ['excite', 'challenge', 'create', 'happy', 'sense'],
    suggestedDerivations: ['exciting / excitement', 'challenging', 'creative', 'happiness', 'sensible'],
    starterTemplate: 'Gaming is an extremely ________ (excite) hobby that allows me to build ________ (create) strategies with teammates. It brings me great ________ (happy) after a hard week.',
    exampleResponse: 'Gaming is an extremely exciting hobby that allows me to build creative strategies with my teammates. It brings me great happiness after a tiring school week, though it is sensible to limit screen time.'
  },
  {
    id: 'hobby-photography',
    hobby: 'Nature & Travel Photography',
    suggestedRoots: ['care', 'fame', 'nation', 'patient', 'wonder'],
    suggestedDerivations: ['careful', 'famous', 'national', 'patience', 'wonderful'],
    starterTemplate: 'When taking pictures of wildlife in ________ (nation) parks, you have to be very ________ (care) and wait with immense ________ (patient) for the perfect shot.',
    exampleResponse: 'When taking pictures of wildlife in national parks, you have to be very careful and wait with immense patience for the perfect lighting. Visiting famous landmarks with my camera is always a wonderful adventure.'
  },
  {
    id: 'hobby-hiking',
    hobby: 'Mountain Hiking & Trekking',
    suggestedRoots: ['danger', 'sense', 'equip', 'comfort', 'hero'],
    suggestedDerivations: ['dangerous', 'sensible', 'equipment', 'comfortable', 'heroic'],
    starterTemplate: 'Scaling steep peaks can be ________ (danger) during stormy weather, so packing ________ (sense) safety ________ (equip) and wearing ________ (comfort) boots is crucial.',
    exampleResponse: 'Scaling steep peaks can be dangerous during stormy weather, so packing sensible safety equipment and wearing comfortable waterproof boots is crucial. Reaching the summit feels almost heroic!'
  },
  {
    id: 'hobby-cooking',
    hobby: 'Baking & Culinary Arts',
    suggestedRoots: ['enjoy', 'care', 'improve', 'happy', 'create'],
    suggestedDerivations: ['enjoyable', 'careful', 'improvement', 'happiness', 'creative'],
    starterTemplate: 'Baking artisanal bread is a remarkably ________ (enjoy) process. You must be ________ (care) with yeast proportions, and seeing your technical ________ (improve) brings pure ________ (happy).',
    exampleResponse: 'Baking artisanal bread is a remarkably enjoyable process. You must be careful with ingredient measurements, and seeing your technical improvement over time brings genuine happiness to everyone at the table.'
  }
];

export const LESSON_15_FORMATIVE_CHECKLIST: Lesson15FormativeChecklistItem[] = [
  {
    id: 'crit-1',
    criterionMk: 'Разликувам механизми на зборообразување: глагол во придавка, придавка во именка, именка во придавка.',
    criterionEn: 'I can identify word formation mechanisms (verb to adj, adj to noun, noun to adj).',
    example: 'starve (v) -> starving (adj); happy (adj) -> happiness (n); care (n) -> careful (adj)'
  },
  {
    id: 'crit-2',
    criterionMk: 'Препознавам промени во значењето на зборот по додавањето на суфиксот (пр. -ful = полн со, -less = без).',
    criterionEn: 'I understand how suffixes alter meaning (e.g. -ful = with quality, -less = without quality).',
    example: 'careful (внимателен) vs. careless (невнимателен); helpful vs. helpless'
  },
  {
    id: 'crit-3',
    criterionMk: 'Точно ги применувам правописните правила (промена на -y во -i, бришење на крајно нема -e).',
    criterionEn: 'I accurately apply spelling rules (y -> i before -ness, dropping silent -e before vowel suffixes).',
    example: 'happy -> happiness; fame -> famous; sense -> sensible; starve -> starving'
  },
  {
    id: 'crit-4',
    criterionMk: 'Можам да изведам најмалку 2 збора од еден коренски збор (пр. act -> actor, action, active).',
    criterionEn: 'I can derive at least two distinct word forms from a single base root.',
    example: 'create -> creative, creation, creator; danger -> dangerous, endanger'
  },
  {
    id: 'crit-5',
    criterionMk: 'Умеам да употребам новоизведени придавки и именки во реченици за опис на хоби и секојдневни искуства.',
    criterionEn: 'I can produce original sentences describing hobbies using derived adjectives and nouns.',
    example: 'Use it ... don’t lose it! prompt: "Mountain hiking requires sensible equipment and brings great happiness."'
  }
];

export const LESSON_15_CREATIVE_STUDIO: Lesson15CreativeStudioConfig = {
  title: 'Use It ... Don\'t Lose It! & Multi-Derivation Studio (p. 113, Ex. 3)',
  instructions: 'Apply your morphological competence: complete the multi-derivation word challenge, describe your favorite hobby using target suffixes, and review your formative checklist.',
  multiDerivationItems: LESSON_15_MULTI_DERIVATION_ITEMS,
  hobbiesPrompts: LESSON_15_HOBBIES_PROMPTS,
  wordBank: [
    { word: 'happiness', suffix: '-ness', pos: 'noun', mk: 'среќа' },
    { word: 'wellness', suffix: '-ness', pos: 'noun', mk: 'благосостојба' },
    { word: 'careful', suffix: '-ful', pos: 'adjective', mk: 'внимателен' },
    { word: 'careless', suffix: '-less', pos: 'adjective', mk: 'невнимателен' },
    { word: 'famous', suffix: '-ous', pos: 'adjective', mk: 'познат / славен' },
    { word: 'ambitious', suffix: '-ous', pos: 'adjective', mk: 'амбициозен' },
    { word: 'dangerous', suffix: '-ous', pos: 'adjective', mk: 'опасен' },
    { word: 'starving', suffix: '-ing', pos: 'adjective', mk: 'изгладнет' },
    { word: 'shocking', suffix: '-ing', pos: 'adjective', mk: 'шокантен' },
    { word: 'sensible', suffix: '-ible', pos: 'adjective', mk: 'разумен' },
    { word: 'comfortable', suffix: '-able', pos: 'adjective', mk: 'удобен' },
    { word: 'national', suffix: '-al', pos: 'adjective', mk: 'национален' },
    { word: 'celebration', suffix: '-ion', pos: 'noun', mk: 'прослава' },
    { word: 'disagreement', suffix: '-ment', pos: 'noun', mk: 'несогласување' },
    { word: 'equipment', suffix: '-ment', pos: 'noun', mk: 'опрема' },
    { word: 'excitement', suffix: '-ment', pos: 'noun', mk: 'возбуда' },
    { word: 'heroic', suffix: '-ic', pos: 'adjective', mk: 'херојски' },
    { word: 'creative', suffix: '-ive', pos: 'adjective', mk: 'креативен' }
  ],
  formativeChecklist: LESSON_15_FORMATIVE_CHECKLIST
};

// ==================== UNIT 15 CURRICULUM OBJECT ====================

export const UNIT_15_CURRICULUM: CurriculumUnit = {
  id: 'unit15',
  title: 'Unit 1 Lesson 15: Word Formation (Noun & Adjective Suffixes)',
  subtitle: 'Зборообразување: наставки за придавки и именки (Gateway to the World B1+, стр. 113, 120)',
  level: 'B1+ Intermediate',
  sorting: {
    title: 'Word Formation: Suffix Category Matrix',
    instructions: 'Classify derived words into Adjectives and Nouns according to their morphological suffixes.',
    categories: [
      { id: 'adj_suffix', label: 'Adjective Suffixes (-ful, -less, -ous, -ing, -able, -al, -ic)', description: 'Words describing qualities, states, or impacts' },
      { id: 'noun_suffix', label: 'Noun Suffixes (-ness, -ion, -ment)', description: 'Abstract nouns, processes, emotions, and results' }
    ],
    words: []
  },
  reading: {
    heading: 'Treasure Hunters: Archaeology, Peril & History',
    subheading: 'Authentic Gateway to the World B1+ reading text and word derivation exercise (page 113, Ex. 2)',
    options: [],
    paragraphs: []
  },
  flashcards: [
    {
      word: 'happiness',
      bareWord: 'happy',
      rootType: 'adjective',
      suffix: '-ness',
      spellingRule: 'final -y changes to -i- before adding -ness (happy ➔ happi + ness)',
      type: 'noun',
      mk: 'среќа (состојба на задоволство и радост)',
      def: 'The state or feeling of being happy, joyful, or satisfied with life.',
      example: 'Finding their lost puppy brought immense happiness to the entire family.',
      category: 'adjective to noun (-ness)'
    },
    {
      word: 'wellness',
      bareWord: 'well',
      rootType: 'adjective / adverb',
      suffix: '-ness',
      spellingRule: 'regular suffix addition without root change',
      type: 'noun',
      mk: 'добросостојба / телесно и душевно здравје',
      def: 'The state of being in good health, especially as an actively pursued goal.',
      example: 'Yoga, healthy nutrition, and sufficient sleep are vital components of physical wellness.',
      category: 'adjective to noun (-ness)'
    },
    {
      word: 'darkness',
      bareWord: 'dark',
      rootType: 'adjective',
      suffix: '-ness',
      spellingRule: 'regular suffix addition without root change',
      type: 'noun',
      mk: 'темнина / мрак',
      def: 'The partial or total absence of light.',
      example: 'The explorers lit torches as complete darkness descended upon the ancient cave.',
      category: 'adjective to noun (-ness)'
    },
    {
      word: 'peaceful',
      bareWord: 'peace',
      rootType: 'noun',
      suffix: '-ful',
      spellingRule: 'root retains silent -e before adding -ful',
      type: 'adjective',
      mk: 'мирен / спокоен / тивок',
      def: 'Free from disturbance, noise, or violence; calm and tranquil.',
      example: 'The monastery garden at sunrise was peaceful and completely silent.',
      category: 'noun to adjective (-ful)'
    },
    {
      word: 'successful',
      bareWord: 'success',
      rootType: 'noun',
      suffix: '-ful',
      spellingRule: 'regular suffix addition to root noun',
      type: 'adjective',
      mk: 'успешен / плоден / постигнат',
      def: 'Accomplishing an aim, objective, or desired favorable outcome.',
      example: 'Their archaeological mission was highly successful in recovering Roman bronze coins.',
      category: 'noun to adjective (-ful)'
    },
    {
      word: 'careful',
      bareWord: 'care',
      rootType: 'noun / verb',
      suffix: '-ful',
      spellingRule: 'root retains final -e before -ful (care + ful = careful)',
      type: 'adjective',
      mk: 'внимателен / претпазлив',
      def: 'Taking care or paying close attention to prevent mistakes, harm, or damage.',
      example: 'You must be careful when handling delicate antique porcelain cups.',
      category: 'noun to adjective (-ful)'
    },
    {
      word: 'careless',
      bareWord: 'care',
      rootType: 'noun / verb',
      suffix: '-less',
      spellingRule: 'root retains final -e before -less (care + less = careless)',
      type: 'adjective',
      mk: 'невнимателен / површен',
      def: 'Not giving sufficient attention or thought to avoiding harm or errors.',
      example: 'He made several careless mistakes on the math test because he rushed through the questions.',
      category: 'noun to adjective (-less)'
    },
    {
      word: 'harmless',
      bareWord: 'harm',
      rootType: 'noun / verb',
      suffix: '-less',
      spellingRule: 'regular suffix addition without root change',
      type: 'adjective',
      mk: 'безопасен / нештетен',
      def: 'Not able or not likely to cause harm, injury, or damage.',
      example: 'The small garden snake was completely harmless to humans.',
      category: 'noun to adjective (-less)'
    },
    {
      word: 'helpful',
      bareWord: 'help',
      rootType: 'noun / verb',
      suffix: '-ful',
      spellingRule: 'regular suffix addition without root change',
      type: 'adjective',
      mk: 'корисен / услужлив / од помош',
      def: 'Giving or ready to give help; useful, cooperative, or beneficial.',
      example: 'The tour guide was extremely helpful, providing detailed maps and historical tips.',
      category: 'noun to adjective (-ful)'
    },
    {
      word: 'helpless',
      bareWord: 'help',
      rootType: 'noun / verb',
      suffix: '-less',
      spellingRule: 'regular suffix addition without root change',
      type: 'adjective',
      mk: 'беспомошен / немоќен',
      def: 'Unable to defend oneself, act effectively, or manage without assistance.',
      example: 'The sailors felt completely helpless when their rudder snapped in the roaring tempest.',
      category: 'noun to adjective (-less)'
    },
    {
      word: 'starving',
      bareWord: 'starve',
      rootType: 'verb',
      suffix: '-ing',
      spellingRule: 'drop silent -e before vowel suffix -ing (starve ➔ starv + ing)',
      type: 'adjective',
      mk: 'изгладнет / прегладнет (кој умира од глад)',
      def: 'Extremely hungry; suffering or dying from lack of nourishment.',
      example: 'After a four-hour mountain bike ride, we were absolutely starving and ordered two large pizzas.',
      category: 'verb to adjective (-ing)'
    },
    {
      word: 'shocking',
      bareWord: 'shock',
      rootType: 'verb / noun',
      suffix: '-ing',
      spellingRule: 'regular suffix addition of -ing to root consonant',
      type: 'adjective',
      mk: 'шокантен / изненадувачки / потресен',
      def: 'Causing intense surprise, disbelief, disgust, or outrage.',
      example: 'It was shocking to discover that the ancient chest was filled with Roman gold coins.',
      category: 'verb to adjective (-ing)'
    },
    {
      word: 'sensible',
      bareWord: 'sense',
      rootType: 'noun / verb',
      suffix: '-ible',
      spellingRule: 'drop silent -e before vowel suffix -ible (sense ➔ sens + ible)',
      type: 'adjective',
      mk: 'разумен / трезвен / практичен',
      def: 'Chosen in accordance with wisdom, prudence, or practical reality; reasonable.',
      example: 'It is sensible to carry a waterproof jacket and emergency flashlight when trekking.',
      category: 'noun to adjective (-ible)'
    },
    {
      word: 'comfortable',
      bareWord: 'comfort',
      rootType: 'noun / verb',
      suffix: '-able',
      spellingRule: 'regular suffix addition of -able to root',
      type: 'adjective',
      mk: 'удобен / пријатен',
      def: 'Providing physical ease and relaxation; free from discomfort.',
      example: 'After a ten-mile march through freezing mud, resting in a comfortable armchair felt heavenly.',
      category: 'noun to adjective (-able)'
    },
    {
      word: 'national',
      bareWord: 'nation',
      rootType: 'noun',
      suffix: '-al',
      spellingRule: 'regular suffix addition of -al to root noun',
      type: 'adjective',
      mk: 'национален / државен',
      def: 'Relating to a nation as a whole; maintained or owned by the central government.',
      example: 'Macedonian folk embroidery is celebrated as an essential element of our national heritage.',
      category: 'noun to adjective (-al)'
    },
    {
      word: 'heroic',
      bareWord: 'hero',
      rootType: 'noun',
      suffix: '-ic',
      spellingRule: 'regular suffix addition of -ic to root noun',
      type: 'adjective',
      mk: 'херојски / јуначки / храбар',
      def: 'Having the characteristics of a hero; remarkably brave, noble, or courageous.',
      example: 'The volunteer divers made a heroic effort to rescue the stranded marine biologists in freezing waters.',
      category: 'noun to adjective (-ic)'
    },
    {
      word: 'famous',
      bareWord: 'fame',
      rootType: 'noun',
      suffix: '-ous',
      spellingRule: 'drop silent -e before vowel suffix -ous (fame ➔ fam + ous)',
      type: 'adjective',
      mk: 'славен / познат / прочуен',
      def: 'Widely known, recognized, or talked about by many people.',
      example: 'Ohrid is famous for its crystal-clear lake, ancient stone monasteries, and unique pearls.',
      category: 'noun to adjective (-ous)'
    },
    {
      word: 'ambitious',
      bareWord: 'ambition',
      rootType: 'noun',
      suffix: '-ous',
      spellingRule: 'root ending -on is dropped before -ous (ambition ➔ ambiti + ous)',
      type: 'adjective',
      mk: 'амбициозен (кој има големи цели и желба за успех)',
      def: 'Having or showing a strong desire and determination to succeed, achieve, or excel.',
      example: 'The ambitious young software engineer hopes to establish her own tech company within three years.',
      category: 'noun to adjective (-ous)'
    },
    {
      word: 'celebration',
      bareWord: 'celebrate',
      rootType: 'verb',
      suffix: '-ion',
      spellingRule: 'drop silent -e before vowel suffix -ion (celebrate ➔ celebrat + ion)',
      type: 'noun',
      mk: 'прослава / свеченост',
      def: 'The action of celebrating an important event; a joyful social gathering or ceremony.',
      example: 'The historical society held a public celebration to unveil the restored medieval bell.',
      category: 'verb to noun (-ion)'
    },
    {
      word: 'creation',
      bareWord: 'create',
      rootType: 'verb',
      suffix: '-ion',
      spellingRule: 'drop silent -e before vowel suffix -ion (create ➔ creat + ion)',
      type: 'noun',
      mk: 'креација / творештво / создавање',
      def: 'The action or process of bringing something into existence.',
      example: 'The creation of the national park protected hundreds of rare bird species.',
      category: 'verb to noun (-ion)'
    },
    {
      word: 'disagreement',
      bareWord: 'disagree',
      rootType: 'verb',
      suffix: '-ment',
      spellingRule: 'regular suffix addition of -ment without modifying base',
      type: 'noun',
      mk: 'несогласување / спор / недоразбирање',
      def: 'A lack of consensus or approval; an argument or dispute between parties.',
      example: 'A polite disagreement arose among the researchers regarding the date of the sunken shipwreck.',
      category: 'verb to noun (-ment)'
    },
    {
      word: 'enjoyment',
      bareWord: 'enjoy',
      rootType: 'verb',
      suffix: '-ment',
      spellingRule: 'regular suffix addition of -ment to verb (root final -y remains before consonants)',
      type: 'noun',
      mk: 'уживање / задоволство',
      def: 'The state or process of taking pleasure in something.',
      example: 'Reading historical adventure novels brought great enjoyment during long winter evenings.',
      category: 'verb to noun (-ment)'
    }
  ],
  lesson15SuffixMatrix: LESSON_15_SUFFIX_MATRIX,
  lesson15TreasureHunt: LESSON_15_TREASURE_HUNT,
  lesson15CreativeStudio: LESSON_15_CREATIVE_STUDIO,
  googleFormConfig: {
    formId: "1FAIpQLSe9QkoS9SF3Qp2sfM8D-7dxXaPDZIDICar7dc732iulAGyB7A",
    unitTitle: "Unit 1 Lesson 15: Word Formation (Noun & Adjective Suffixes)",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe9QkoS9SF3Qp2sfM8D-7dxXaPDZIDICar7dc732iulAGyB7A/viewform?usp=publish-editor",
    responsesEditUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe9QkoS9SF3Qp2sfM8D-7dxXaPDZIDICar7dc732iulAGyB7A/edit#responses",
    entries: {
      studentName: "entry.366340186",
      task1Score: "entry.366340186",
      task2Score: "entry.1565711914",
      task3Score: "entry.1891195411",
      productionText: "entry.1891195411"
    }
  }
};
