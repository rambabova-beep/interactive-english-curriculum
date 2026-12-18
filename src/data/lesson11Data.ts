import { CurriculumUnit, Lesson11AdjectiveSortConfig, Lesson11NuancesConfig, Lesson11WorkshopConfig } from '../types';

export const LESSON_11_ADJECTIVE_SORT: Lesson11AdjectiveSortConfig = {
  title: "Adjective & Intensifier Matrix",
  instructions: "Drag or select adjectives to classify them into Gradable (Base) vs. Extreme (Non-gradable) categories, and master the collocation rules of intensifiers (very, extremely vs. absolutely, completely vs. really).",
  adjectives: [
    {
      id: "adj-1",
      word: "tired",
      type: "gradable",
      pairedWord: "exhausted",
      mkTranslation: "уморен",
      definition: "In need of rest or sleep; feeling fatigue.",
      exampleSentence: "After basketball practice, Elena was very tired."
    },
    {
      id: "adj-2",
      word: "exhausted",
      type: "extreme",
      pairedWord: "tired",
      mkTranslation: "исцрпен / преморен",
      definition: "Completely drained of all physical or mental energy.",
      exampleSentence: "After studying until 3 AM, Marko was absolutely exhausted."
    },
    {
      id: "adj-3",
      word: "cold",
      type: "gradable",
      pairedWord: "freezing",
      mkTranslation: "ладен",
      definition: "Having a low temperature; not warm.",
      exampleSentence: "The autumn morning breeze was quite cold."
    },
    {
      id: "adj-4",
      word: "freezing",
      type: "extreme",
      pairedWord: "cold",
      mkTranslation: "леден / смрзнувачки",
      definition: "Extremely cold; below the freezing point of water.",
      exampleSentence: "The mountain summit at Pelister was absolutely freezing."
    },
    {
      id: "adj-5",
      word: "angry",
      type: "gradable",
      pairedWord: "furious",
      mkTranslation: "лут / разгневан",
      definition: "Feeling or showing strong displeasure.",
      exampleSentence: "The teacher was slightly angry because of the noise."
    },
    {
      id: "adj-6",
      word: "furious",
      type: "extreme",
      pairedWord: "angry",
      mkTranslation: "бесен / гневен",
      definition: "Full of uncontrollable, intense anger and fury.",
      exampleSentence: "The coach was absolutely furious with the unfair call."
    },
    {
      id: "adj-7",
      word: "hot",
      type: "gradable",
      pairedWord: "boiling",
      mkTranslation: "жежок / топол",
      definition: "Having a high degree of heat.",
      exampleSentence: "Skopje is usually very hot in July."
    },
    {
      id: "adj-8",
      word: "boiling",
      type: "extreme",
      pairedWord: "hot",
      mkTranslation: "врие / неподносливо жешко",
      definition: "Extremely hot; scorching.",
      exampleSentence: "Without air conditioning, our classroom felt absolutely boiling."
    },
    {
      id: "adj-9",
      word: "dirty",
      type: "gradable",
      pairedWord: "filthy",
      mkTranslation: "валкан",
      definition: "Not clean; marked with dirt or dust.",
      exampleSentence: "My bicycle was pretty dirty after the rainy ride."
    },
    {
      id: "adj-10",
      word: "filthy",
      type: "extreme",
      pairedWord: "dirty",
      mkTranslation: "крајно валкан / запуштен",
      definition: "Disgustingly and repulsively dirty.",
      exampleSentence: "The mountain boots were completely filthy with thick mud."
    },
    {
      id: "adj-11",
      word: "big",
      type: "gradable",
      pairedWord: "enormous",
      mkTranslation: "голем",
      definition: "Of considerable size or extent.",
      exampleSentence: "They live in a fairly big apartment in the center."
    },
    {
      id: "adj-12",
      word: "enormous",
      type: "extreme",
      pairedWord: "big",
      mkTranslation: "огромен / колосален",
      definition: "Extremely large in size, scale, or volume.",
      exampleSentence: "The new sports arena in the capital is absolutely enormous."
    },
    {
      id: "adj-13",
      word: "small",
      type: "gradable",
      pairedWord: "tiny",
      mkTranslation: "мал",
      definition: "Of limited size or dimensions.",
      exampleSentence: "We stayed in a small guesthouse near Lake Ohrid."
    },
    {
      id: "adj-14",
      word: "tiny",
      type: "extreme",
      pairedWord: "small",
      mkTranslation: "ситен / минутен",
      definition: "Extremely small in size; minute.",
      exampleSentence: "The kitten was absolutely tiny, fitting inside a teacup."
    },
    {
      id: "adj-15",
      word: "funny",
      type: "gradable",
      pairedWord: "hilarious",
      mkTranslation: "смешен",
      definition: "Causing laughter or amusement.",
      exampleSentence: "His comedy routine was very funny and cheerful."
    },
    {
      id: "adj-16",
      word: "hilarious",
      type: "extreme",
      pairedWord: "funny",
      mkTranslation: "урнебесен",
      definition: "Extremely funny; provoking uncontrollable laughter.",
      exampleSentence: "The parody video was absolutely hilarious – we couldn't stop laughing!"
    },
    {
      id: "adj-17",
      word: "interesting",
      type: "gradable",
      pairedWord: "fascinating",
      mkTranslation: "интересен",
      definition: "Holding or catching attention.",
      exampleSentence: "The history lecture was quite interesting."
    },
    {
      id: "adj-18",
      word: "fascinating",
      type: "extreme",
      pairedWord: "interesting",
      mkTranslation: "фасцинантен / волшебен",
      definition: "Extremely interesting, magnetic, and captivating.",
      exampleSentence: "The museum exhibition of ancient gold masks was utterly fascinating."
    },
    {
      id: "adj-19",
      word: "bad",
      type: "gradable",
      pairedWord: "terrible",
      mkTranslation: "лош",
      definition: "Poor in quality; unsatisfactory.",
      exampleSentence: "The weather yesterday was rather bad."
    },
    {
      id: "adj-20",
      word: "terrible",
      type: "extreme",
      pairedWord: "bad",
      mkTranslation: "ужасен / грозен",
      definition: "Extremely bad, distressing, or unpleasant.",
      exampleSentence: "The traffic jam after the storm was absolutely terrible."
    },
    {
      id: "adj-21",
      word: "good",
      type: "gradable",
      pairedWord: "fantastic",
      mkTranslation: "добар",
      definition: "Possessing positive qualities; satisfactory.",
      exampleSentence: "The concert was very good and enjoyable."
    },
    {
      id: "adj-22",
      word: "fantastic",
      type: "extreme",
      pairedWord: "good",
      mkTranslation: "фантастичен / извонреден",
      definition: "Extraordinarily good; superb, magnificent.",
      exampleSentence: "The festival fireworks display was completely fantastic."
    },
    {
      id: "adj-23",
      word: "crowded",
      type: "gradable",
      pairedWord: "packed",
      mkTranslation: "полн со луѓе",
      definition: "Full of people; busy.",
      exampleSentence: "The high street was quite crowded on Saturday."
    },
    {
      id: "adj-24",
      word: "packed",
      type: "extreme",
      pairedWord: "crowded",
      mkTranslation: "начичкан / преполн",
      definition: "Filled to capacity; completely crammed.",
      exampleSentence: "The music hall was absolutely packed with thousands of fans."
    }
  ],
  intensifiers: [
    {
      id: "int-1",
      modifier: "very",
      compatibility: "gradable_only",
      explanation: "Scales gradable adjectives (e.g. very cold, very tired). NEVER say 'very freezing' or 'very exhausted'!",
      exampleGradable: "She was very tired after class.",
      exampleExtreme: "INCORRECT: *very exhausted"
    },
    {
      id: "int-2",
      modifier: "extremely",
      compatibility: "gradable_only",
      explanation: "High-degree intensifier for gradable adjectives (e.g. extremely hot, extremely difficult).",
      exampleGradable: "The math exam was extremely difficult.",
      exampleExtreme: "INCORRECT: *extremely furious"
    },
    {
      id: "int-3",
      modifier: "slightly / a bit",
      compatibility: "gradable_only",
      explanation: "Low-degree modifiers used to soften gradable adjectives or comparatives. Extreme adjectives cannot be 'slightly'.",
      exampleGradable: "He felt a bit cold in the morning.",
      exampleExtreme: "INCORRECT: *slightly freezing"
    },
    {
      id: "int-4",
      modifier: "absolutely",
      compatibility: "extreme_only",
      explanation: "The quintessential intensifier for extreme adjectives (absolutely boiling, absolutely tiny). Cannot modify base adjectives!",
      exampleGradable: "INCORRECT: *absolutely cold",
      exampleExtreme: "The summit was absolutely freezing."
    },
    {
      id: "int-5",
      modifier: "completely / totally",
      compatibility: "extreme_only",
      explanation: "Used with extreme adjectives indicating 100% totality (completely exhausted, totally filthy).",
      exampleGradable: "INCORRECT: *completely small",
      exampleExtreme: "His room was totally filthy."
    },
    {
      id: "int-6",
      modifier: "utterly",
      compatibility: "extreme_only",
      explanation: "Elevated formal intensifier reserved for extreme adjectives (utterly fascinating, utterly devastated).",
      exampleGradable: "INCORRECT: *utterly good",
      exampleExtreme: "The documentary was utterly fascinating."
    },
    {
      id: "int-7",
      modifier: "really",
      compatibility: "both",
      explanation: "The UNIVERSAL BRIDGE: 'really' naturally and correctly modifies BOTH gradable AND extreme adjectives!",
      exampleGradable: "It was really cold outside. (Gradable)",
      exampleExtreme: "It was really freezing outside! (Extreme)"
    }
  ],
  ruleSummary: {
    gradableRule: "Gradable adjectives exist on a scale (a bit cold -> cold -> very cold -> extremely cold). They pair with: very, extremely, quite, fairly, rather, slightly, a bit.",
    extremeRule: "Extreme adjectives already represent the peak limit or absolute extreme of a quality. They cannot be graded (*more freezing). They pair with: absolutely, completely, totally, utterly.",
    bridgeRule: "'Really' is the versatile bridge that functions grammatically and idiomatically with BOTH gradable and extreme adjectives (really tired / really exhausted)."
  }
};

export const LESSON_11_NUANCES: Lesson11NuancesConfig = {
  title: "Language Nuances, Modifier Dilemmas & Context Dialogues",
  instructions: "Analyze common grammatical errors with intensifiers and comparatives, then complete authentic Gateway B1+ conversational dialogues with the precise modifier.",
  dilemmas: [
    {
      id: "nd-1",
      context: "A student writing an essay about an exhausting hike in Mavrovo wrote: 'When we reached the hut, I was very exhausted.'",
      question: "What is the grammatical error and how should it be corrected?",
      options: [
        {
          id: "opt-1a",
          text: "'Very exhausted' is incorrect because 'exhausted' is an extreme adjective. Use 'absolutely exhausted' or 'very tired'.",
          isCorrect: true,
          explanation: "Correct! 'Very' only modifies gradable adjectives (tired). Extreme adjectives require absolute modifiers (absolutely, completely, utterly) or the versatile 'really'."
        },
        {
          id: "opt-1b",
          text: "'Exhausted' requires 'slightly' to make it sound natural in British English.",
          isCorrect: false,
          explanation: "'Slightly exhausted' is unnatural because extreme adjectives already describe the absolute maximum."
        },
        {
          id: "opt-1c",
          text: "'Very exhausted' is perfectly correct in modern spoken English.",
          isCorrect: false,
          explanation: "In formal and standard B1+ grammar, pairing 'very' with an extreme adjective is a penalized error."
        }
      ],
      mkHint: "Extreme adjectives (како exhausted, freezing) никогаш не одат со 'very'. Велиме 'very tired' или 'absolutely exhausted'.",
      grammaticalFocus: "Gradable vs. Extreme Adjective Collocation"
    },
    {
      id: "nd-2",
      context: "Comparing prices between two laptops in an electronic store: Model A costs €400, while Model B costs €1,800.",
      question: "Which comparative structure best emphasizes this massive price difference?",
      options: [
        {
          id: "opt-2a",
          text: "Model B is slightly more expensive than Model A.",
          isCorrect: false,
          explanation: "'Slightly' denotes a minute or negligible difference, not a €1,400 gap."
        },
        {
          id: "opt-2b",
          text: "Model B is far / much more expensive than Model A.",
          isCorrect: true,
          explanation: "Spot on! 'Far more', 'much more', and 'a lot more' correctly emphasize a large difference in comparatives."
        },
        {
          id: "opt-2c",
          text: "Model B is absolutely more expensive than Model A.",
          isCorrect: false,
          explanation: "'Absolutely' does not modify standard comparative adjectives (*absolutely more expensive is incorrect)."
        }
      ],
      mkHint: "За голема разлика во компаратив користиме 'far / much / a lot' + comparative.",
      grammaticalFocus: "Modifiers for Large Comparative Differences"
    },
    {
      id: "nd-3",
      context: "Elena wants to express that today's summer temperature in Skopje is slightly higher than yesterday (34°C vs 33°C).",
      question: "Which modifier correctly conveys this subtle difference?",
      options: [
        {
          id: "opt-3a",
          text: "Today is slightly / a bit warmer than yesterday.",
          isCorrect: true,
          explanation: "Exactly! 'Slightly' and 'a bit' are used before comparative forms to indicate small differences."
        },
        {
          id: "opt-3b",
          text: "Today is very warmer than yesterday.",
          isCorrect: false,
          explanation: "'Very' can NEVER modify a comparative adjective (*very warmer is ungrammatical; say 'much warmer')."
        },
        {
          id: "opt-3c",
          text: "Today is utterly warmer than yesterday.",
          isCorrect: false,
          explanation: "'Utterly' modifies extreme base adjectives, never comparative structures."
        }
      ],
      mkHint: "За мала разлика во компаратив користиме 'slightly / a bit' + comparative. Никако 'very warmer'!",
      grammaticalFocus: "Modifiers for Small Differences (slightly / a bit)"
    },
    {
      id: "nd-4",
      context: "Someone says: 'The sequel film was nowhere near as funny as the original.'",
      question: "What does 'nowhere near as... as' mean in this context?",
      options: [
        {
          id: "opt-4a",
          text: "The sequel was almost equally funny, with just minor flaws.",
          isCorrect: false,
          explanation: "'Nowhere near as... as' means far less, not almost equal."
        },
        {
          id: "opt-4b",
          text: "The sequel was vastly inferior in humor; the original was far funnier.",
          isCorrect: true,
          explanation: "Correct! 'Nowhere near as... as' is a powerful equative modifier emphasizing that something is far below the benchmark."
        },
        {
          id: "opt-4c",
          text: "The films took place in different physical locations.",
          isCorrect: false,
          explanation: "'Nowhere near' here is an idiom of degree, not geographical distance."
        }
      ],
      mkHint: "'Nowhere near as... as' значи 'ни оддалеку толку добар/смешен како', односно огромна разлика во квалитет.",
      grammaticalFocus: "Equative Degree Modifiers (nowhere near as... as)"
    },
    {
      id: "nd-5",
      context: "A student asks: 'Can I say: He is really tired, and his brother is really exhausted?'",
      question: "Is 'really' acceptable with both gradable and extreme adjectives?",
      options: [
        {
          id: "opt-5a",
          text: "Yes, 'really' is a flexible bridge intensifier that works naturally with both gradable and extreme adjectives.",
          isCorrect: true,
          explanation: "Spot on! 'Really' is unique in being widely accepted and idiomatic with both gradable (really tired) and extreme (really exhausted) adjectives."
        },
        {
          id: "opt-5b",
          text: "No, 'really' is only used in informal texting and is considered grammatically wrong in essays.",
          isCorrect: false,
          explanation: "'Really' is widely recognized in standard English, though in high-register formal essays 'extremely' or 'utterly' can be preferred."
        },
        {
          id: "opt-5c",
          text: "No, 'really' can only modify verbs, not adjectives.",
          isCorrect: false,
          explanation: "'Really' frequently and correctly functions as an adverb of degree modifying adjectives."
        }
      ],
      mkHint: "'Really' е универзален интензификатор кој може да оди и со градациски и со екстремни придавки.",
      grammaticalFocus: "Versatile Intensifiers (really)"
    },
    {
      id: "nd-6",
      context: "Which sentence correctly uses a superlative modifier to describe the top athlete in the school?",
      question: "Select the sentence with the correct superlative modifier structure:",
      options: [
        {
          id: "opt-6a",
          text: "Filip is by far the fastest sprinter in our second-year class.",
          isCorrect: true,
          explanation: "Excellent! 'By far the + superlative' is the correct formulation to stress undisputed superiority."
        },
        {
          id: "opt-6b",
          text: "Filip is very the fastest sprinter in our second-year class.",
          isCorrect: false,
          explanation: "'Very the fastest' is ungrammatical (must be 'by far the fastest' or 'easily the fastest')."
        },
        {
          id: "opt-6c",
          text: "Filip is slightly the fastest sprinter in our class.",
          isCorrect: false,
          explanation: "'Slightly' modifies comparatives (slightly faster), not superlatives directly."
        }
      ],
      mkHint: "За суперлатив со нагласување се користи 'by far the...' или 'easily the...'.",
      grammaticalFocus: "Superlative Modifiers (by far the / easily the)"
    }
  ],
  dialogues: [
    {
      id: "dial-1",
      title: "Gateway B1+ Dialogue 1: Winter Hiking in Mavrovo",
      setting: "David and Elena are recounting their weekend school hike up Mount Bistra.",
      speakerA: "David",
      speakerB: "Elena",
      dialogueLines: [
        {
          speaker: "David",
          textBefore: "Elena, I still cannot feel my toes! That high ridge near the peak was (a)",
          gapKey: "a",
          correctAnswer: "absolutely freezing",
          options: ["very freezing", "absolutely freezing", "slightly freezing", "more freezing"],
          textAfter: ", especially when that sudden blizzard hit.",
          explanation: "'Freezing' is an extreme adjective and requires 'absolutely'."
        },
        {
          speaker: "Elena",
          textBefore: "I know! The wind made it feel (b)",
          gapKey: "b",
          correctAnswer: "far colder",
          options: ["very colder", "far colder", "absolutely colder", "too colder"],
          textAfter: " than the weather forecast on my phone said.",
          explanation: "Before comparative 'colder', use 'far' to express a big difference."
        },
        {
          speaker: "David",
          textBefore: "By the time we got back down to the mountain shelter, I was (c)",
          gapKey: "c",
          correctAnswer: "completely exhausted",
          options: ["completely exhausted", "fairly exhausted", "slightly exhausted", "very exhausted"],
          textAfter: ". I slept for ten solid hours without moving!",
          explanation: "'Exhausted' is an extreme adjective, matching 'completely'."
        },
        {
          speaker: "Elena",
          textBefore: "Still, that panoramic view over the snow-covered valley was (d)",
          gapKey: "d",
          correctAnswer: "utterly fascinating",
          options: ["utterly fascinating", "very fascinating", "slightly fascinating", "a bit fascinating"],
          textAfter: ". It was easily the most memorable day of the month!",
          explanation: "'Fascinating' pairs with the extreme modifier 'utterly'."
        }
      ]
    },
    {
      id: "dial-2",
      title: "Gateway B1+ Dialogue 2: Food & Film Festival Review",
      setting: "Maya and Luka are sharing opinions outside the cinema after visiting the international street food fair.",
      speakerA: "Maya",
      speakerB: "Luka",
      dialogueLines: [
        {
          speaker: "Maya",
          textBefore: "That comedy film we watched was (a)",
          gapKey: "a",
          correctAnswer: "absolutely hilarious",
          options: ["very hilarious", "absolutely hilarious", "slightly hilarious", "pretty hilarious"],
          textAfter: "! I haven't laughed that hard since the school play.",
          explanation: "'Hilarious' is an extreme adjective meaning extremely funny."
        },
        {
          speaker: "Luka",
          textBefore: "It was great, though the plot was (b)",
          gapKey: "b",
          correctAnswer: "slightly more predictable",
          options: ["absolutely more predictable", "slightly more predictable", "very more predictable", "completely more predictable"],
          textAfter: " than the director's debut movie.",
          explanation: "'Slightly' modifies the comparative 'more predictable' for a small difference."
        },
        {
          speaker: "Maya",
          textBefore: "And the food festival outside was (c)",
          gapKey: "c",
          correctAnswer: "absolutely packed",
          options: ["very packed", "fairly packed", "absolutely packed", "slightly packed"],
          textAfter: " with people; we could barely get near the taco stand!",
          explanation: "'Packed' is an extreme adjective meaning crammed with people."
        },
        {
          speaker: "Luka",
          textBefore: "True, but those hot artisan waffles were (d)",
          gapKey: "d",
          correctAnswer: "by far the best",
          options: ["far the best", "by far the best", "very best", "slightly the best"],
          textAfter: " dessert I've tasted in months. Worth every minute in the queue!",
          explanation: "'By far the best' is the standard superlative modifier idiom."
        }
      ]
    }
  ]
};

export const LESSON_11_WORKSHOP: Lesson11WorkshopConfig = {
  title: "Communicative Experience Studio & Sentence Transformation",
  instructions: "Practice upgrading everyday descriptions into vivid, expressive statements with extreme adjectives and comparative modifiers, then write your personal experience review.",
  transformSentences: [
    {
      id: "ts-1",
      original: "The weather was very cold during our hike in Mavrovo.",
      baseAdjective: "cold",
      extremeAdjective: "freezing",
      acceptableIntensifiers: ["absolutely", "completely", "totally", "really"],
      targetSentencePattern: "The weather was [intensifier] freezing during our hike in Mavrovo.",
      options: {
        intensifierOptions: ["absolutely", "very", "fairly", "slightly"],
        adjectiveOptions: ["freezing", "cold", "colder", "cool"]
      },
      correctIntensifier: "absolutely",
      correctAdjective: "freezing",
      explanation: "Upgrade 'very cold' to 'absolutely freezing'. Extreme adjectives take 'absolutely' rather than 'very'.",
      mkTranslation: "Времето беше апсолутно ледено за време на нашето пешачење во Маврово."
    },
    {
      id: "ts-2",
      original: "After studying all night for the chemistry test, Stefan was very tired.",
      baseAdjective: "tired",
      extremeAdjective: "exhausted",
      acceptableIntensifiers: ["completely", "absolutely", "utterly", "really"],
      targetSentencePattern: "After studying all night for the chemistry test, Stefan was [intensifier] exhausted.",
      options: {
        intensifierOptions: ["completely", "very", "a bit", "pretty"],
        adjectiveOptions: ["exhausted", "tired", "sleepy", "dull"]
      },
      correctIntensifier: "completely",
      correctAdjective: "exhausted",
      explanation: "'Completely exhausted' elevates 'very tired' to an extreme physical state.",
      mkTranslation: "По учењето цела ноќ за тестот по хемија, Стефан беше потполно исцрпен."
    },
    {
      id: "ts-3",
      original: "The comedy movie was very funny from beginning to end.",
      baseAdjective: "funny",
      extremeAdjective: "hilarious",
      acceptableIntensifiers: ["absolutely", "totally", "really"],
      targetSentencePattern: "The comedy movie was [intensifier] hilarious from beginning to end.",
      options: {
        intensifierOptions: ["absolutely", "very", "slightly", "fairly"],
        adjectiveOptions: ["hilarious", "funny", "amusing", "humorous"]
      },
      correctIntensifier: "absolutely",
      correctAdjective: "hilarious",
      explanation: "'Hilarious' replaces 'very funny', intensified by 'absolutely'.",
      mkTranslation: "Комедијата беше апсолутно урнебесна од почеток до крај."
    },
    {
      id: "ts-4",
      original: "The old abandoned house at the end of the village was very scary.",
      baseAdjective: "scary",
      extremeAdjective: "terrifying",
      acceptableIntensifiers: ["absolutely", "utterly", "totally", "really"],
      targetSentencePattern: "The old abandoned house at the end of the village was [intensifier] terrifying.",
      options: {
        intensifierOptions: ["utterly", "very", "quite", "rather"],
        adjectiveOptions: ["terrifying", "scary", "frightening", "dark"]
      },
      correctIntensifier: "utterly",
      correctAdjective: "terrifying",
      explanation: "'Utterly terrifying' conveys maximum fear and dread in place of 'very scary'.",
      mkTranslation: "Старата напуштена куќа на крајот од селото беше крајно застрашувачка."
    },
    {
      id: "ts-5",
      original: "The music hall was very crowded with high school students.",
      baseAdjective: "crowded",
      extremeAdjective: "packed",
      acceptableIntensifiers: ["absolutely", "completely", "totally", "really"],
      targetSentencePattern: "The music hall was [intensifier] packed with high school students.",
      options: {
        intensifierOptions: ["absolutely", "very", "slightly", "somewhat"],
        adjectiveOptions: ["packed", "crowded", "full", "occupied"]
      },
      correctIntensifier: "absolutely",
      correctAdjective: "packed",
      explanation: "'Packed' expresses that the room was filled to capacity, paired with 'absolutely'.",
      mkTranslation: "Музичката сала беше апсолутно преполна со средношколци."
    }
  ],
  comparativeItems: [
    {
      id: "comp-1",
      prompt: "Large difference: Travelling by high-speed train vs. ordinary regional bus.",
      sentenceBefore: "Travelling by high-speed express train is",
      gapId: "c1",
      sentenceAfter: "than taking the slow regional bus.",
      options: ["far more comfortable", "slightly more comfortable", "very more comfortable", "absolutely comfortable"],
      correctAnswer: "far more comfortable",
      differenceType: "big_difference",
      explanation: "'Far more comfortable' marks a substantial contrast in quality and convenience.",
      mkHint: "Користи 'far more' за значајна предност во комфор."
    },
    {
      id: "comp-2",
      prompt: "Small difference: Two textbooks priced at €14.50 and €15.00.",
      sentenceBefore: "The revised grammar guide is",
      gapId: "c2",
      sentenceAfter: "than the older edition.",
      options: ["slightly more expensive", "far more expensive", "very more expensive", "by far more expensive"],
      correctAnswer: "slightly more expensive",
      differenceType: "small_difference",
      explanation: "A 50-cent difference is small, so 'slightly more expensive' is accurate.",
      mkHint: "Користи 'slightly' за минимална разлика во цена."
    },
    {
      id: "comp-3",
      prompt: "Equative with negative emphasis: Quality of homemade pizza vs. school cafeteria snack.",
      sentenceBefore: "The frozen pizza from the canteen is",
      gapId: "c3",
      sentenceAfter: "the authentic pizza baked at my grandmother's house.",
      options: ["nowhere near as delicious as", "just as delicious as", "almost as delicious as", "slightly delicious as"],
      correctAnswer: "nowhere near as delicious as",
      differenceType: "equative",
      explanation: "'Nowhere near as delicious as' highlights that the cafeteria pizza cannot compare.",
      mkHint: "'Nowhere near as... as' изразува 'ни оддалеку толку вкусно како'."
    },
    {
      id: "comp-4",
      prompt: "Superlative emphasis: The undisputed highlight of the summer holidays.",
      sentenceBefore: "Kayaking across Lake Ohrid at sunrise was",
      gapId: "c4",
      sentenceAfter: "experience of my entire summer vacation.",
      options: ["by far the most thrilling", "far the most thrilling", "slightly the most thrilling", "very the most thrilling"],
      correctAnswer: "by far the most thrilling",
      differenceType: "superlative",
      explanation: "'By far the most thrilling' is the correct emphatic superlative structure.",
      mkHint: "'By far the most...' се користи за нагласување на врвно искуство."
    }
  ],
  reflectionPrompts: [
    {
      id: "prompt-1",
      title: "An Unforgettable Trip or Outdoor Adventure",
      description: "Describe a hiking trip, camping night, or visit to a lake or city where the weather, landscape, or physical fatigue was memorable.",
      guidingQuestions: [
        "Where did you go and what was the weather like? (e.g., absolutely freezing / boiling)",
        "How did you feel at the end of the day? (e.g., completely exhausted)",
        "How did this trip compare to previous trips? (e.g., far more challenging / nowhere near as dull)"
      ],
      requiredAdjectiveCount: 3,
      requiredModifierCount: 2
    },
    {
      id: "prompt-2",
      title: "A Memorable Film, Concert, or Cultural Event",
      description: "Review a movie, concert, or festival you attended with friends. Contrast different parts of the event.",
      guidingQuestions: [
        "What was the event and the atmosphere? (e.g., absolutely packed / totally thrilling)",
        "What was the performance or acting like? (e.g., absolutely hilarious / utterly fascinating)",
        "How did it compare to your expectations? (e.g., by far the best / slightly more predictable)"
      ],
      requiredAdjectiveCount: 3,
      requiredModifierCount: 2
    },
    {
      id: "prompt-3",
      title: "A Disastrous Day or Unlucky Experience",
      description: "Recount a day where everything seemed to go wrong (lost keys, bad weather, ruined plans). Use dramatic adjectives!",
      guidingQuestions: [
        "What unexpected problem happened first? (e.g., absolutely terrible / completely filthy)",
        "How did you or others react? (e.g., absolutely furious)",
        "How did you eventually resolve the situation?"
      ],
      requiredAdjectiveCount: 3,
      requiredModifierCount: 2
    }
  ]
};

export const UNIT_11_CURRICULUM: CurriculumUnit = {
  id: "unit11",
  title: "Unit 1 Lesson 11: Gradable & Extreme Adjectives and Intensifiers",
  subtitle: "Personal experiences, emotions, opinions, and comparative nuances (Gateway to the World B1+, p. 14 & 18)",
  level: "Intermediate (B1+)",
  flashcards: [
    {
      word: "angry / furious",
      type: "gradable vs. extreme adj",
      mk: "лут / бесен (крајно разгневан)",
      def: "Angry is gradable (very angry). Furious is extreme (absolutely furious / completely furious).",
      example: "He was slightly angry when delayed, but furious when his luggage was lost."
    },
    {
      word: "tired / exhausted",
      type: "gradable vs. extreme adj",
      mk: "уморен / преморен (исцрпен)",
      def: "Tired is gradable (very tired). Exhausted means completely worn out (absolutely exhausted).",
      example: "After the 20km hike across Pelister, we were utterly exhausted."
    },
    {
      word: "cold / freezing",
      type: "gradable vs. extreme adj",
      mk: "ладен / леден (смрзнувачки)",
      def: "Cold is gradable (quite cold). Freezing is extreme (absolutely freezing). Never say 'very freezing'!",
      example: "The wind was chilly, but at the mountain peak it was absolutely freezing."
    },
    {
      word: "hot / boiling",
      type: "gradable vs. extreme adj",
      mk: "жежок / врие (неподносливо топол)",
      def: "Hot is gradable (extremely hot). Boiling is extreme (absolutely boiling / really boiling).",
      example: "In mid-August, the asphalt in the city center felt absolutely boiling."
    },
    {
      word: "dirty / filthy",
      type: "gradable vs. extreme adj",
      mk: "валкан / крајно валкан (запуштен)",
      def: "Dirty is gradable (fairly dirty). Filthy is extreme (disgustingly dirty).",
      example: "After riding bikes in the mud, our sportswear was completely filthy."
    },
    {
      word: "big / enormous",
      type: "gradable vs. extreme adj",
      mk: "голем / огромен (колосален)",
      def: "Big is gradable (very big). Enormous / Huge is extreme (absolutely enormous).",
      example: "The stadium has an enormous screen visible from every seat."
    },
    {
      word: "small / tiny",
      type: "gradable vs. extreme adj",
      mk: "мал / ситен (минутен)",
      def: "Small is gradable (quite small). Tiny means extremely small (absolutely tiny).",
      example: "The hummingbird's eggs are absolutely tiny."
    },
    {
      word: "funny / hilarious",
      type: "gradable vs. extreme adj",
      mk: "смешен / урнебесен",
      def: "Funny is gradable (very funny). Hilarious means extremely funny (absolutely hilarious).",
      example: "The comedy show was hilarious – the audience laughed non-stop."
    },
    {
      word: "interesting / fascinating",
      type: "gradable vs. extreme adj",
      mk: "интересен / фасцинантен",
      def: "Interesting is gradable (very interesting). Fascinating is extreme (utterly fascinating).",
      example: "The documentary on ancient Balkan mosaics was utterly fascinating."
    },
    {
      word: "bad / terrible",
      type: "gradable vs. extreme adj",
      mk: "лош / ужасен (грозен)",
      def: "Bad is gradable (rather bad). Terrible / Awful is extreme (absolutely terrible).",
      example: "The food poisoning was terrible; I had to stay in bed for three days."
    },
    {
      word: "good / fantastic",
      type: "gradable vs. extreme adj",
      mk: "добар / фантастичен (извонреден)",
      def: "Good is gradable (very good). Fantastic / Brilliant is extreme (absolutely fantastic).",
      example: "The live acoustics in the theatre were completely fantastic."
    },
    {
      word: "crowded / packed",
      type: "gradable vs. extreme adj",
      mk: "полн со луѓе / начичкан (преполн)",
      def: "Crowded is gradable (very crowded). Packed means filled to capacity (absolutely packed).",
      example: "The square was packed with thousands of music enthusiasts."
    },
    {
      word: "scared / terrified",
      type: "gradable vs. extreme adj",
      mk: "исплашен / преплашен (уплашен до смрт)",
      def: "Scared is gradable (a bit scared). Terrified is extreme (absolutely terrified).",
      example: "She was terrified of spiders and screamed when one ran across the wall."
    },
    {
      word: "surprised / astonished",
      type: "gradable vs. extreme adj",
      mk: "изненаден / запрепастен",
      def: "Surprised is gradable (quite surprised). Astonished is extreme (utterly astonished).",
      example: "The teachers were astonished by her flawless score in the olympiad."
    },
    {
      word: "tasty / delicious",
      type: "gradable vs. extreme adj",
      mk: "вкусен / превкусен (деликатесен)",
      def: "Tasty is gradable (very tasty). Delicious is extreme (absolutely delicious).",
      example: "The traditional homemade pita was absolutely delicious."
    },
    {
      word: "absolutely / completely",
      type: "intensifier (extreme only)",
      mk: "апсолутно / потполно",
      def: "Intensifiers used EXCLUSIVELY with non-gradable / extreme adjectives. Never say 'very freezing'!",
      example: "It was absolutely freezing at the bus stop this morning."
    },
    {
      word: "very / extremely",
      type: "intensifier (gradable only)",
      mk: "многу / крајно",
      def: "Degree adverbs used to scale gradable adjectives (very cold, extremely tired).",
      example: "I am very tired, but not yet exhausted."
    },
    {
      word: "really",
      type: "universal intensifier",
      mk: "навистина",
      def: "The flexible bridge intensifier: works naturally with BOTH gradable and extreme adjectives.",
      example: "The test was really hard (gradable) and the students were really exhausted (extreme)."
    },
    {
      word: "far / much / a lot",
      type: "comparative modifier (big diff)",
      mk: "далеку / многу повеќе",
      def: "Placed before comparative adjectives to indicate a large, substantial difference.",
      example: "The high-speed rail is far faster and much more comfortable than the coach."
    },
    {
      word: "slightly / a bit",
      type: "comparative modifier (small diff)",
      mk: "малку / незабележливо",
      def: "Placed before comparative adjectives to indicate a subtle, minor difference.",
      example: "Today is slightly warmer than yesterday, but you still need a sweater."
    },
    {
      word: "nowhere near as... as",
      type: "equative modifier",
      mk: "ни оддалеку толку... како",
      def: "Strong negative equative emphasizing that one person or thing has far less of a quality.",
      example: "The local cinema is nowhere near as modern as the new multiplex."
    },
    {
      word: "by far the...",
      type: "superlative modifier",
      mk: "далеку нај...",
      def: "Used before superlative adjectives to stress decisive superiority without competition.",
      example: "Lake Ohrid is by far the most famous tourist destination in our country."
    }
  ],
  sorting: {
    title: "Adjective & Intensifier Matrix",
    instructions: "Sort adjectives into Gradable vs Extreme categories and pair intensifiers correctly.",
    categories: [
      { id: "gradable", label: "Gradable (Base) Adjectives", description: "Can be scaled with very, extremely, slightly (cold, tired, big, funny)" },
      { id: "extreme", label: "Extreme (Non-gradable) Adjectives", description: "Already at the limit; modified with absolutely, completely (freezing, exhausted, tiny)" }
    ],
    words: []
  },
  reading: {
    heading: "Expressing Personal Experiences & Opinions",
    subheading: "Gradable vs Extreme Adjectives, Intensifiers & Comparative Modifiers",
    options: [],
    paragraphs: []
  },
  lesson11AdjectiveSort: LESSON_11_ADJECTIVE_SORT,
  lesson11Nuances: LESSON_11_NUANCES,
  lesson11Workshop: LESSON_11_WORKSHOP,
  googleFormConfig: {
    formId: "1FAIpQLSfHD-Lkw3lXGFMwzsK34RT6ulbcVVfxLEOTXV05z5USYJvOEA",
    unitTitle: "Unit 1 Lesson 11: Gradable & Extreme Adjectives and Intensifiers",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfHD-Lkw3lXGFMwzsK34RT6ulbcVVfxLEOTXV05z5USYJvOEA/viewform?usp=publish-editor",
    responsesEditUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfHD-Lkw3lXGFMwzsK34RT6ulbcVVfxLEOTXV05z5USYJvOEA/edit#responses",
    entries: {
      studentName: "entry.366340186",
      task1Score: "entry.366340186",
      task2Score: "entry.1806156544",
      task3Score: "entry.1313122432",
      productionText: "entry.1313122432"
    }
  }
};
