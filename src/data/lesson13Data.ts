import {
  CurriculumUnit,
  Lesson13SymbolsConfig,
  Lesson13ReadingConfig,
  Lesson13VennStudioConfig,
  Lesson13SymbolMatchItem,
  Lesson13GovernmentItem,
  Lesson13CivicTermItem,
  Lesson13FlagInfo,
  Lesson13ReadingParagraph,
  Lesson13ReadingQuestion,
  Lesson13VocabularyInContextItem,
  Lesson13VennItem,
  Lesson13ComparisonPhrase,
  Lesson13ReflectionPrompt,
} from '../types';

export const LESSON_13_WALES_ITEMS: Lesson13SymbolMatchItem[] = [
  {
    id: "wales-1",
    category: "currency",
    categoryLabel: "Currency",
    walesExample: "the pound (£)",
    walesDetails: "The official legal tender used across Wales, England, Scotland, and Northern Ireland.",
    mkTranslation: "валута / парична единица",
    mkEquivalent: "Македонски денар (ден. / MKD)",
    ukEquivalent: "Pound sterling (£ / GBP)",
    usEquivalent: "United States dollar ($ / USD)",
  },
  {
    id: "wales-2",
    category: "royal_family",
    categoryLabel: "Royal Family",
    walesExample: "Elizabeth II and her family (as in the rest of the United Kingdom)",
    walesDetails: "The British monarchy (House of Windsor); King Charles III and the Prince and Princess of Wales.",
    mkTranslation: "кралско семејство",
    mkEquivalent: "Нема кралско семејство; претседателска парламентарна република",
    ukEquivalent: "The British Royal Family (House of Windsor)",
    usEquivalent: "No monarchy; executive branch headed by the President",
  },
  {
    id: "wales-3",
    category: "capital_city",
    categoryLabel: "Capital City",
    walesExample: "Cardiff",
    walesDetails: "The largest city and official administrative capital of Wales (Caerdydd in Welsh).",
    mkTranslation: "главен град",
    mkEquivalent: "Скопје (Skopje)",
    ukEquivalent: "London",
    usEquivalent: "Washington, D.C.",
  },
  {
    id: "wales-4",
    category: "flag",
    categoryLabel: "Flag",
    walesExample: "green and white with a red dragon in the centre",
    walesDetails: "Known as 'Y Ddraig Goch' (The Red Dragon), granted official royal status in 1959.",
    mkTranslation: "државно знаме",
    mkEquivalent: "Црвено поле со златно-жолто сонце со осум дивергентни зраци",
    ukEquivalent: "The Union Jack (Union Flag combining England, Scotland, and Ireland)",
    usEquivalent: "The Stars and Stripes (50 white stars, 13 red and white stripes)",
  },
  {
    id: "wales-5",
    category: "national_symbol",
    categoryLabel: "National Symbol / Emblem",
    walesExample: "a red dragon, a yellow flower called a daffodil, three white feathers",
    walesDetails: "Heraldic emblems associated with Saint David, Celtic mythology, and the Prince of Wales.",
    mkTranslation: "национален симбол / амблем / грб",
    mkEquivalent: "Шарпланинец, рис, златен сончев венец, историски македонски лав",
    ukEquivalent: "Royal Arms (Lion & Unicorn), Tudor Rose, Thistle, Shamrock",
    usEquivalent: "Bald Eagle, Great Seal, Liberty Bell, Uncle Sam",
  },
  {
    id: "wales-6",
    category: "official_language",
    categoryLabel: "Official Language",
    walesExample: "English and Welsh",
    walesDetails: "Both languages possess equal legal validity across government, road signs, and schools.",
    mkTranslation: "службен / официјален јазик",
    mkEquivalent: "Македонски јазик (со кирилско писмо)",
    ukEquivalent: "English (de facto national language)",
    usEquivalent: "English (predominant national language without constitutional mandate)",
  },
  {
    id: "wales-7",
    category: "national_anthem",
    categoryLabel: "National Anthem",
    walesExample: "a song called Land of My Fathers",
    walesDetails: "'Hen Wlad Fy Nhadau', passionately sung by thousands before international rugby and football matches.",
    mkTranslation: "државна химна",
    mkEquivalent: "„Денес над Македонија“ (Denes nad Makedonija)",
    ukEquivalent: "'God Save the King'",
    usEquivalent: "'The Star-Spangled Banner'",
  },
  {
    id: "wales-8",
    category: "population",
    categoryLabel: "Population",
    walesExample: "just over three million",
    walesDetails: "Approximately 3.1 million people inhabit the mountainous principality.",
    mkTranslation: "население / број на жители",
    mkEquivalent: "Околу 1.83 милиони жители (Попис 2021)",
    ukEquivalent: "Approximately 67 million residents",
    usEquivalent: "Approximately 335 million residents",
  },
];

export const LESSON_13_GOVERNMENT_TYPES: Lesson13GovernmentItem[] = [
  {
    id: "gov-1",
    type: "republic",
    term: "Republic",
    mkTranslation: "Република",
    definition: "A country that is ruled by a president or other leader, not by a king or queen.",
    features: [
      "Head of state is an elected or nominated President.",
      "No hereditary succession or royal titles.",
      "Constitution guarantees fundamental civil liberties and separation of powers."
    ],
    exampleCountries: ["North Macedonia", "United States", "France", "Germany", "Italy"],
    explanation: "In a republic, public office belongs to the citizens rather than a monarch's dynasty."
  },
  {
    id: "gov-2",
    type: "democracy",
    term: "Democracy",
    mkTranslation: "Демократија",
    definition: "A system of government where people vote in elections to choose the people who will govern them.",
    features: [
      "Rule by the people (from Greek 'demos' = people, 'kratos' = power).",
      "Regular, free, and competitive multi-party elections.",
      "Universal suffrage allowing all adult citizens to vote."
    ],
    exampleCountries: ["North Macedonia", "United Kingdom", "Canada", "Australia", "Japan"],
    explanation: "A democracy can be either a republic (like North Macedonia) or a constitutional monarchy (like the UK)."
  },
  {
    id: "gov-3",
    type: "monarchy",
    term: "Monarchy",
    mkTranslation: "Монархија",
    definition: "A type of government where a country is ruled by a king or queen.",
    features: [
      "Sovereign power is held by a hereditary monarch (king, queen, emperor, sultan).",
      "Power is passed down along bloodlines from generation to generation.",
      "Historically absolute, though modern European monarchies are constitutional."
    ],
    exampleCountries: ["Saudi Arabia", "Brunei", "Eswatini", "Historical kingdoms"],
    explanation: "In an absolute monarchy, the ruler has unrestricted authority, while in constitutional monarchies powers are regulated."
  },
  {
    id: "gov-4",
    type: "constitutional_monarchy",
    term: "Constitutional Monarchy",
    mkTranslation: "Уставна монархија",
    definition: "A type of government where a king or queen whose powers are limited by a set of basic laws.",
    features: [
      "The monarch serves as non-partisan ceremonial Head of State.",
      "Real legislative and executive powers rest with an elected Parliament and Prime Minister.",
      "Laws and government actions must conform to constitutional statutes."
    ],
    exampleCountries: ["United Kingdom", "Spain", "Norway", "Sweden", "Netherlands", "Japan"],
    explanation: "The UK is famous for its constitutional monarchy: 'The King reigns, but Parliament rules'."
  },
];

export const LESSON_13_CIVIC_TERMS: Lesson13CivicTermItem[] = [
  {
    id: "civic-1",
    key: "general_election",
    term: "general election",
    partOfSpeech: "noun",
    definition: "An occasion when citizens nationwide can vote to elect representatives and form a government.",
    mkTranslation: "општи парламентарни избори",
    exampleSentence: "The UK holds a general election at least once every five years to choose members of Parliament.",
  },
  {
    id: "civic-2",
    key: "member",
    term: "member (MP)",
    partOfSpeech: "noun",
    definition: "A person who belongs to an organization or parliament, representing local constituents.",
    mkTranslation: "пратеник / член на парламент",
    exampleSentence: "If people in your constituency vote for you, you become an MP (Member of Parliament).",
  },
  {
    id: "civic-3",
    key: "political_party",
    term: "political party",
    partOfSpeech: "noun",
    definition: "An organized group of people with shared political ideologies and policies who seek election.",
    mkTranslation: "политичка партија",
    exampleSentence: "Historically, the three largest political parties in the UK have been Conservative, Labour, and Liberal Democrats.",
  },
  {
    id: "civic-4",
    key: "run",
    term: "run (v.)",
    partOfSpeech: "verb",
    definition: "To manage, control, or organise (also 'to run for office' = to compete in an election).",
    mkTranslation: "управува / организира (или се кандидира за функција)",
    exampleSentence: "The elected government runs the country and oversees public services like healthcare and education.",
  },
  {
    id: "civic-5",
    key: "laws",
    term: "laws",
    partOfSpeech: "noun (plural)",
    definition: "Official rules and legal statutes enacted by parliament that all citizens must obey.",
    mkTranslation: "закони / правни правила",
    exampleSentence: "Members of Parliament debate and vote on new laws before they are formally enacted.",
  },
  {
    id: "civic-6",
    key: "politician",
    term: "politician",
    partOfSpeech: "noun",
    definition: "A person whose profession is active engagement in party politics and governmental leadership.",
    mkTranslation: "политичар",
    exampleSentence: "An honest politician strives to represent the best interests of their community.",
  },
  {
    id: "civic-7",
    key: "vote",
    term: "vote (v.)",
    partOfSpeech: "verb",
    definition: "To formally express a preference or ballot choice between candidates, parties, or referendum options.",
    mkTranslation: "гласа / остварува право на глас",
    exampleSentence: "Citizens must be at least 18 years old to vote in national parliamentary elections.",
  },
  {
    id: "civic-8",
    key: "campaign",
    term: "campaign",
    partOfSpeech: "noun",
    definition: "A planned series of public events, speeches, and debates by a political party to win voter support.",
    mkTranslation: "изборна кампања",
    exampleSentence: "Parties organize energetic election campaigns to present their manifestos to the public.",
  },
];

export const LESSON_13_SYMBOLS: Lesson13SymbolsConfig = {
  title: "National Identity, Symbols & Government Systems",
  instructions: "Explore the national symbols of Wales, compare systems of government (Republic vs. Constitutional Monarchy), master civic terms, and complete the UK Government culture exchange passage.",
  walesItems: LESSON_13_WALES_ITEMS,
  governmentTypes: LESSON_13_GOVERNMENT_TYPES,
  civicTerms: LESSON_13_CIVIC_TERMS,
  clozePassage: {
    title: "Culture Exchange: An Introduction to UK Government",
    intro: "Complete the passage with the correct forms of civic vocabulary (general election, vote, political parties, campaigns, member, runs, laws).",
    textParts: [
      { text: "The United Kingdom is a constitutional monarchy. They have a " },
      { text: "", gapKey: "a" },
      { text: " to choose the Prime Minister at least every five years. You have to be 18 to participate and be able to " },
      { text: "", gapKey: "b" },
      { text: ". Historically, the three biggest " },
      { text: "", gapKey: "c" },
      { text: " are the Conservative Party, the Labour Party and the Liberal Democrat Party. They organise " },
      { text: "", gapKey: "d" },
      { text: " before the elections to convince people to choose them. If people choose you to represent them in parliament you become an MP, or " },
      { text: "", gapKey: "e" },
      { text: " of Parliament. The government " },
      { text: "", gapKey: "f" },
      { text: " the country. For example, they suggest new rules and " },
      { text: "", gapKey: "g" },
      { text: "." },
    ],
    gaps: {
      a: {
        gapKey: "a",
        correctAnswer: "general election",
        options: ["general election", "campaign", "referendum", "parliament"],
        hint: "National nationwide voting event held at least every 5 years.",
        mkHint: "Општи парламентарни избори.",
      },
      b: {
        gapKey: "b",
        correctAnswer: "vote",
        options: ["vote", "run", "rule", "campaign"],
        hint: "Action of casting a ballot at 18.",
        mkHint: "Да гласаш.",
      },
      c: {
        gapKey: "c",
        correctAnswer: "political parties",
        options: ["political parties", "politicians", "campaigns", "monarchies"],
        hint: "Organized political groups like Conservative and Labour.",
        mkHint: "Политички партии.",
      },
      d: {
        gapKey: "d",
        correctAnswer: "campaigns",
        options: ["campaigns", "laws", "elections", "emblems"],
        hint: "Organized public activities before elections to persuade voters.",
        mkHint: "Изборни кампањи.",
      },
      e: {
        gapKey: "e",
        correctAnswer: "member",
        options: ["member", "leader", "voter", "minister"],
        hint: "MP stands for Member of Parliament.",
        mkHint: "Член / пратеник.",
      },
      f: {
        gapKey: "f",
        correctAnswer: "runs",
        options: ["runs", "votes", "campaigns", "elects"],
        hint: "Third-person singular verb meaning manages and controls.",
        mkHint: "Ја води / управува државата.",
      },
      g: {
        gapKey: "g",
        correctAnswer: "laws",
        options: ["laws", "campaigns", "parties", "elections"],
        hint: "Official legal rules that citizens must obey.",
        mkHint: "Закони.",
      },
    },
  },
};

export const LESSON_13_FLAGS: Lesson13FlagInfo[] = [
  {
    id: "flag-uk",
    country: "United Kingdom",
    flagName: "The Union Jack (Union Flag)",
    flagEmoji: "🇬🇧",
    colors: ["Red", "White", "Deep Blue"],
    heraldicSymbols: [
      "Red Cross of St. George (England)",
      "White Saltire of St. Andrew (Scotland)",
      "Red Saltire of St. Patrick (Ireland)"
    ],
    historicalMeaning: "Symbolizes the historical personal and legislative unions between England, Scotland, and Ireland.",
    trivia: "Wales is not represented on the Union Jack because Wales had already been united with England when the flag was first designed!",
    mkSummary: "Знамето на Обединетото Кралство ги комбинира крстовите на Св. Ѓорѓи (Англија), Св. Андреј (Шкотска) и Св. Патрик (Ирска). Велс не е вклучен бидејќи веќе бил обединет со Англија."
  },
  {
    id: "flag-nz",
    country: "New Zealand (Aotearoa)",
    flagName: "New Zealand Ensign",
    flagEmoji: "🇳🇿",
    colors: ["Royal Blue", "Red", "White"],
    heraldicSymbols: [
      "Union Jack in the canton (British colonial origins)",
      "Four red stars with white borders (The Southern Cross constellation)"
    ],
    historicalMeaning: "The Southern Cross constellation highlights the country's geographical location in the South Pacific Ocean.",
    trivia: "In 2016, New Zealanders held a nationwide referendum to potentially replace the flag with a Silver Fern design; 57% voted to retain the historic flag.",
    mkSummary: "Го содржи 'Јужниот Крст' (ѕвездено соѕвездие) и Унион Џек. Во 2016 година, на референдум граѓаните со 57% одлучија да го задржат постојното знаме наместо сребрениот папрат."
  },
  {
    id: "flag-us",
    country: "United States of America",
    flagName: "The Stars and Stripes (Old Glory)",
    flagEmoji: "🇺🇸",
    colors: ["Red", "White", "Blue"],
    heraldicSymbols: [
      "50 five-pointed white stars (representing 50 current states)",
      "13 alternating red and white stripes (representing the 13 original colonies that declared independence in 1776)"
    ],
    historicalMeaning: "Reflects the birth of the nation through independence and the union of its constituent federal states.",
    trivia: "Some people erroneously think there are 52 states because they mistakenly count Washington, D.C. (a federal district) and Puerto Rico (a territory).",
    mkSummary: "Знамето има 13 ленти за првите 13 колонии од 1776 година и 50 ѕвезди за 50-те држави. Вашингтон Д.Ц. и Порторико не се држави, па затоа нема 52 ѕвезди."
  },
  {
    id: "flag-mexico",
    country: "Mexico",
    flagName: "Bandera de México",
    flagEmoji: "🇲🇽",
    colors: ["Green", "White", "Red"],
    heraldicSymbols: [
      "Golden eagle perched upon a prickly pear nopal cactus devouring a rattlesnake",
      "Lake Texcoco islet wreath"
    ],
    historicalMeaning: "Commemorates the sacred Aztec vision: the Mexica people were promised by their god Huitzilopochtli that they would find their promised home where an eagle devours a serpent on a cactus. In 1325, they founded Tenochtitlan (modern Mexico City).",
    trivia: "Mexico holds the world record for the largest flag ever flown from a flagpole—spanning an astonishing 60 metres in width!",
    mkSummary: "Го прикажува ацтечкиот орел со змија на кактус од 1325 година на езерото Тешкоко (денес Мексико Сити). Мексико го држи рекордот за најголемо развиорено знаме од 60 метри!"
  },
  {
    id: "flag-pirate",
    country: "High Seas Maritime History",
    flagName: "The Jolly Roger",
    flagEmoji: "🏴‍☠️",
    colors: ["Black", "Blood-Red", "Bone-White"],
    heraldicSymbols: [
      "Human skull and crossed femurs (bones)",
      "Hourglasses, pierced hearts, cutlasses, skeletons"
    ],
    historicalMeaning: "Used at sea as psychological warfare and rapid maritime communication to demand immediate surrender.",
    trivia: "The name 'Jolly Roger' likely originated from the French 'joli rouge' (pretty red). A blood-red flag meant no quarter—pirates would take no prisoners!",
    mkSummary: "Пиратите ги користеле знамињата за морска комуникација. Името 'Џоли Роџер' потекнува од француското 'joli rouge' (убаво црвено). Крваво-црвеното знаме значело дека нема заробеници!"
  },
  {
    id: "flag-mk",
    country: "North Macedonia",
    flagName: "The Golden Sun of Liberty",
    flagEmoji: "🇲🇰",
    colors: ["Bright Red", "Golden Yellow"],
    heraldicSymbols: [
      "Central golden disc representing the warm sun of liberty",
      "Eight divergent broadening rays extending to the borders"
    ],
    historicalMeaning: "Echoes the national anthem: 'Today over Macedonia a new sun of liberty is born', symbolizing peace, warmth, freedom, and national awakening.",
    trivia: "Designed by Miroslav Grčev and officially adopted by the Assembly of North Macedonia on October 5, 1995.",
    mkSummary: "Златното сонце на слободата со осум зраци го симболизира раѓањето на новото сонце на слободата, опеано во македонската химна."
  },
];

export const LESSON_13_READING_PARAGRAPHS: Lesson13ReadingParagraph[] = [
  {
    id: "para-1",
    paragraphNumber: 1,
    title: "The Union Jack: Three Nations, One Flag",
    flagKey: "flag-uk",
    text: "The flag of the United Kingdom is usually known as the Union Jack. The name 'Jack' might have come from an old sailing term for the flag that was placed at the front of a ship. The Union Jack is made up of the crosses of St. George (representing England), St. Andrew (representing Scotland), and St. Patrick (representing Ireland). Many people wonder why it doesn't include anything to represent Wales. That's because when the Union Jack was first designed, Wales was at that time already united with England. It may have been difficult to incorporate the Welsh flag anyway because of the big, red dragon.",
    didYouKnow: "A flag flown on the bowsprit of a warship was traditionally called a 'jack', which is likely how the Union Flag gained its iconic nickname."
  },
  {
    id: "para-2",
    paragraphNumber: 2,
    title: "New Zealand: The Southern Cross and the 2016 Referendum",
    flagKey: "flag-nz",
    text: "In 1902, New Zealand designed their flag with the Union Jack in the top left corner to reflect their origins as a British colony. The flag also contains the stars of the Southern Cross, to emphasise the country's location in the Southern Pacific Ocean. Some people in New Zealand must have been unhappy with their flag, because they decided to have an official competition to design a new one. The winner of this historic competition was a black, silver and blue flag with an artistic picture of a fern leaf, a national symbol of New Zealand. There was then a referendum in 2016 to choose between the old flag and the new one. It can't have been an easy choice. A relatively small majority of 57% chose to keep the old one.",
    didYouKnow: "Over 10,000 alternative flag designs were submitted by the public during the New Zealand flag referendum competition!"
  },
  {
    id: "para-3",
    paragraphNumber: 3,
    title: "The Stars and Stripes: 13 Colonies to 50 States",
    flagKey: "flag-us",
    text: "People usually call the US flag the 'stars and stripes'. There is a legend that a woman called Betsy Ross might have been the first person to make the American flag, but experts say it can't be true because there's no real evidence for this. Early versions of the flag, from around 1777, had 13 stars and 13 stripes. That number was significant. There were 13 British colonies on the Atlantic coast of America. These declared independence from Great Britain in 1776 and formed the United States of America. Today the flag has 50 stars to represent the 50 states of the USA. Some people think there are 52, but that could be because they wrongly think Washington DC and Puerto Rico are states.",
    didYouKnow: "Washington, D.C. is a designated federal district under the direct jurisdiction of the US Congress, while Puerto Rico is an unincorporated US commonwealth territory."
  },
  {
    id: "para-4",
    paragraphNumber: 4,
    title: "Mexico: The Sacred Aztec Legend on Lake Texcoco",
    flagKey: "flag-mexico",
    text: "Mexico has the record for the biggest flag ever flown from a flagpole. It was 60 metres wide. It must be hard to miss a flag that's so big! In the middle of the Mexican flag is an eagle on a cactus with a snake in its mouth. This represents an important legend. The Mexica people were looking for a place to build a home and believed that if they saw an eagle sitting on a cactus with a snake in its mouth, that would signal the ideal place to settle. One day the vision came true on a small island in the middle of a lake. At first sight, it didn't seem the ideal place for a city, but they built their city, Tenochtitlan, exactly on that spot in 1325. This is where Mexico City stands today.",
    didYouKnow: "Tenochtitlan was built on intricate artificial floating chinampa islands in Lake Texcoco, connected by massive causeways and canals."
  },
  {
    id: "para-5",
    paragraphNumber: 5,
    title: "Pirate Flags: Maritime Signals and the Jolly Roger",
    flagKey: "flag-pirate",
    text: "It isn't only countries that use flags. They're associated with ships, too, because they were an efficient means of communication at sea. That's why pirates used them! They had many different and dramatic flag designs – with skeletons, hearts, swords or even just completely black or red. The stereotyped pirate flag, which is black with a white skull and crossbones, is known as the Jolly Roger. Some people think that the name Jolly Roger might have come from the French 'joli rouge', the 'pretty red'. It couldn't have been a pretty sight to see a pirate ship flying a blood-red flag, though. It meant that the pirates would take no prisoners!",
    didYouKnow: "While Hollywood popularised the black skull flag, in 18th-century piracy, flying a red banner was terrifying because it signaled that total merciless violence was guaranteed."
  },
];

export const LESSON_13_READING_QUESTIONS: Lesson13ReadingQuestion[] = [
  {
    id: "q-1",
    questionNumber: 1,
    question: "What is the basis for the design of the Union Jack?",
    options: [
      "The combined royal family coats of arms of Western Europe",
      "The heraldic crosses of St. George (England), St. Andrew (Scotland), and St. Patrick (Ireland)",
      "Three separate banners representing ancient British sailing fleets",
      "A symbol created during Queen Victoria's golden jubilee"
    ],
    correctAnswerIndex: 1,
    explanation: "The text explicitly states: 'The Union Jack is made up of the crosses of St. George (representing England), St. Andrew (representing Scotland), and St. Patrick (representing Ireland).'",
    quoteFromText: "The Union Jack is made up of the crosses of St. George (representing England), St. Andrew (representing Scotland), and St. Patrick (representing Ireland).",
    mkHint: "Крстовите на светителите-заштитници на Англија, Шкотска и Ирска."
  },
  {
    id: "q-2",
    questionNumber: 2,
    question: "Why is Wales not represented in the Union Jack?",
    options: [
      "Because Welsh citizens voted against being included in a referendum",
      "Because when the flag was first designed, Wales was already united with England, and the red dragon would have been difficult to incorporate",
      "Because Wales had its own navy and refused to participate in the British fleet",
      "Because King George disliked the green and white colors of Wales"
    ],
    correctAnswerIndex: 1,
    explanation: "The text explains: 'That's because when the Union Jack was first designed, Wales was at that time already united with England. It may have been difficult to incorporate the Welsh flag anyway because of the big, red dragon.'",
    quoteFromText: "Wales was at that time already united with England. It may have been difficult to incorporate the Welsh flag anyway because of the big, red dragon.",
    mkHint: "Велс веќе бил административно обединет со Англија, а црвениот змеј тешко се вклопувал во крстовите."
  },
  {
    id: "q-3",
    questionNumber: 3,
    question: "What different New Zealand flags does the text mention?",
    options: [
      "A golden kiwi flag and a green Māori maritime flag",
      "The current flag (with the Union Jack and Southern Cross stars) and an alternative flag with a silver fern leaf",
      "A blue flag with seven Pacific stars and a British naval ensign",
      "A red flag representing Polynesian navigators and a blue colonial flag"
    ],
    correctAnswerIndex: 1,
    explanation: "The text contrasts the traditional flag (Union Jack + Southern Cross) with the referendum competition winner: 'a black, silver and blue flag with an artistic picture of a fern leaf, a national symbol of New Zealand.'",
    quoteFromText: "The winner of this historic competition was a black, silver and blue flag with an artistic picture of a fern leaf... There was then a referendum in 2016 to choose between the old flag and the new one.",
    mkHint: "Традиционалното знаме со ѕвезди и Унион Џек наспроти алтернативното знаме со сребрен папрат."
  },
  {
    id: "q-4",
    questionNumber: 4,
    question: "Which flag is the official New Zealand flag today, and why?",
    options: [
      "The silver fern leaf flag, because parliament unanimously passed a law in 2016",
      "The old flag with the Union Jack and Southern Cross, because a majority of 57% voted to keep it in a 2016 referendum",
      "A newly merged design combining the fern with the Southern Cross",
      "Neither; New Zealand currently uses an interim Olympic committee banner"
    ],
    correctAnswerIndex: 1,
    explanation: "The text notes: 'There was then a referendum in 2016 to choose between the old flag and the new one... A relatively small majority of 57% chose to keep the old one.'",
    quoteFromText: "A relatively small majority of 57% chose to keep the old one.",
    mkHint: "На референдумот во 2016 година, 57% од граѓаните гласаа да го задржат старото знаме."
  },
  {
    id: "q-5",
    questionNumber: 5,
    question: "Why did the US flag originally have 13 stars and 13 stripes?",
    options: [
      "It represented the 13 signatories of the Betsy Ross embroidery guild",
      "It symbolized the 13 original British colonies on the Atlantic coast that declared independence in 1776",
      "It was based on the 13 founding fathers who drafted the US Constitution",
      "It honored the 13 major rivers that sustained early American settlements"
    ],
    correctAnswerIndex: 1,
    explanation: "The text explains: 'There were 13 British colonies on the Atlantic coast of America. These declared independence from Great Britain in 1776 and formed the United States of America.'",
    quoteFromText: "Early versions of the flag, from around 1777, had 13 stars and 13 stripes. That number was significant. There were 13 British colonies on the Atlantic coast of America.",
    mkHint: "Тринаесетте британски колонии што прогласија независност во 1776 година."
  },
  {
    id: "q-6",
    questionNumber: 6,
    question: "Why does the US flag have 50 stars today instead of 52?",
    options: [
      "Two stars were removed during the Civil War and never restored",
      "There are 50 states; people mistakenly think there are 52 because they wrongly assume Washington, D.C. and Puerto Rico are states",
      "Congress has not yet approved the design for Alaska and Hawaii",
      "Two states surrendered their statehood status in 1959"
    ],
    correctAnswerIndex: 1,
    explanation: "The text clarifies: 'Today the flag has 50 stars to represent the 50 states of the USA. Some people think there are 52, but that could be because they wrongly think Washington DC and Puerto Rico are states.'",
    quoteFromText: "Some people think there are 52, but that could be because they wrongly think Washington DC and Puerto Rico are states.",
    mkHint: "САД имаат 50 сојузни држави; Вашингтон Д.Ц. и Порторико не се држави."
  },
  {
    id: "q-7",
    questionNumber: 7,
    question: "On the Mexican flag, what legend does the central emblem represent?",
    options: [
      "A Mayan solar eclipse witnessed by ancient astronomical observers",
      "The Aztec legend that an eagle sitting on a cactus eating a snake would signal the exact spot to build their permanent homeland",
      "A Spanish conquistador victory over naval marauders in Veracruz",
      "The peaceful treaty between Mexican indigenous leaders and European missionaries"
    ],
    correctAnswerIndex: 1,
    explanation: "The text recounts: 'The Mexica people were looking for a place to build a home and believed that if they saw an eagle sitting on a cactus with a snake in its mouth, that would signal the ideal place to settle... they built their city, Tenochtitlan, exactly on that spot in 1325.'",
    quoteFromText: "The Mexica people... believed that if they saw an eagle sitting on a cactus with a snake in its mouth, that would signal the ideal place to settle.",
    mkHint: "Ацтечкото предание: орел на кактус со змија во клунот го означил местото каде што бил изграден Теночтитлан."
  },
  {
    id: "q-8",
    questionNumber: 8,
    question: "In what ways were real pirate flags different from the stereotyped one we usually associate with them?",
    options: [
      "Real pirates never flew flags because they preferred stealth night attacks",
      "They had varied dramatic designs (skeletons, swords, hearts, plain red or black); a blood-red flag was especially feared because it meant no prisoners would be taken",
      "Pirate flags exclusively depicted anchors and compass needles",
      "They were always identical to the royal navy flags of France and Spain"
    ],
    correctAnswerIndex: 1,
    explanation: "The text notes: 'They had many different and dramatic flag designs – with skeletons, hearts, swords or even just completely black or red... It couldn't have been a pretty sight to see a pirate ship flying a blood-red flag, though. It meant that the pirates would take no prisoners!'",
    quoteFromText: "They had many different and dramatic flag designs – with skeletons, hearts, swords or even just completely black or red... It meant that the pirates would take no prisoners!",
    mkHint: "Пиратите користеле различни дизајни (скелети, мечеви, црвени знамиња), а крваво-црвеното значело дека нема да поштедат никого."
  },
];

export const LESSON_13_VOCABULARY_ITEMS: Lesson13VocabularyInContextItem[] = [
  {
    id: "vocab-1",
    word: "incorporate",
    sentenceFromText: "It may have been difficult to incorporate the Welsh flag anyway because of the big, red dragon.",
    definition: "To include or combine something into an already existing whole or structure.",
    mkTranslation: "вклучува / интегрира / вградува во целина",
    options: ["exclude completely", "include as part of something", "destroy quickly", "imitate loosely"],
    correctOption: "include as part of something"
  },
  {
    id: "vocab-2",
    word: "origins",
    sentenceFromText: "New Zealand designed their flag with the Union Jack... to reflect their origins as a British colony.",
    definition: "The beginning, starting point, or historical background from which something develops.",
    mkTranslation: "потекло / историски корени",
    options: ["future aspirations", "starting points or historical ancestry", "financial debts", "military conquests"],
    correctOption: "starting points or historical ancestry"
  },
  {
    id: "vocab-3",
    word: "referendum",
    sentenceFromText: "There was then a referendum in 2016 to choose between the old flag and the new one.",
    definition: "A direct general vote by the electorate on a single political or constitutional question.",
    mkTranslation: "референдум / директно народно гласање",
    options: ["parliamentary speech", "direct public vote on a specific proposal", "private court trial", "presidential decree"],
    correctOption: "direct public vote on a specific proposal"
  },
  {
    id: "vocab-4",
    word: "significant",
    sentenceFromText: "Early versions of the flag had 13 stars and 13 stripes. That number was significant.",
    definition: "Sufficiently great, meaningful, or important to be worthy of attention.",
    mkTranslation: "значаен / важен / со длабока смисла",
    options: ["accidental", "meaningful and important", "unfortunate", "random"],
    correctOption: "meaningful and important"
  },
  {
    id: "vocab-5",
    word: "legend",
    sentenceFromText: "In the middle of the Mexican flag is an eagle on a cactus with a snake... This represents an important legend.",
    definition: "A traditional story or myth passed down through generations, often regarded as historical.",
    mkTranslation: "легенда / митско предание",
    options: ["scientific statistic", "traditional story handed down from the past", "legal contract", "newspaper editorial"],
    correctOption: "traditional story handed down from the past"
  },
  {
    id: "vocab-6",
    word: "signal",
    sentenceFromText: "They believed that if they saw an eagle on a cactus with a snake, that would signal the ideal place to settle.",
    definition: "To act as a sign, indication, or herald of an event or decision.",
    mkTranslation: "сигнализира / најавува / дава знак",
    options: ["prevent or forbid", "indicate or be a sign of", "cancel abruptly", "forget easily"],
    correctOption: "indicate or be a sign of"
  },
  {
    id: "vocab-7",
    word: "efficient",
    sentenceFromText: "Flags were associated with ships, too, because they were an efficient means of communication at sea.",
    definition: "Achieving maximum productivity with minimum wasted effort, time, or expense.",
    mkTranslation: "ефикасен / успешен / делотворен",
    options: ["dangerous and chaotic", "effective with minimal wasted effort", "expensive and complicated", "secret and hidden"],
    correctOption: "effective with minimal wasted effort"
  },
];

export const LESSON_13_READING: Lesson13ReadingConfig = {
  title: "Reading & Cultural Analysis: Flying the Flag",
  instructions: "Read the authentic article from Gateway to the World B1+ (p. 111), explore the national flag dossiers, answer the 8 comprehension questions, and master vocabulary in context.",
  readingHeading: "FLYING THE FLAG",
  readingSubheading: "National symbols, historical origins, legends, and maritime communication",
  paragraphs: LESSON_13_READING_PARAGRAPHS,
  flags: LESSON_13_FLAGS,
  questions: LESSON_13_READING_QUESTIONS,
  vocabularyItems: LESSON_13_VOCABULARY_ITEMS,
};

export const LESSON_13_VENN_ITEMS: Lesson13VennItem[] = [
  {
    id: "venn-1",
    text: "Baking traditional pogača or pita with a hidden lucky coin (паричка) on Christmas Eve",
    correctCategory: "mk_only",
    holidayCategory: "new_year_winter",
    holidayName: "Бадник (Christmas Eve)",
    mkExplanation: "Традиционална погача со паричка – оној што ќе ја најде се верува дека ќе го следи среќа и бериќет цела година.",
    culturalNote: "An essential Macedonian Orthodox Christmas Eve (Badnik) ritual shared by the whole family."
  },
  {
    id: "venn-2",
    text: "Singing 'Auld Lang Syne' with cross-linked hands at midnight as Big Ben chimes 12",
    correctCategory: "uk_only",
    holidayCategory: "new_year_winter",
    holidayName: "New Year's Eve (Hogmanay)",
    mkExplanation: "Традиционална шкотска песна на Роберт Барнс за пријателство што се пее на полноќ ширум Велика Британија.",
    culturalNote: "A quintessential British and Scottish New Year custom symbolizing unity and remembrance."
  },
  {
    id: "venn-3",
    text: "Gathering with multi-generational extended family around an abundant festive feast",
    correctCategory: "shared",
    holidayCategory: "new_year_winter",
    holidayName: "Winter Holidays & New Year",
    mkExplanation: "Заеднички семеен ручек/вечера со најблиските е сржта на празниците во двете култури.",
    culturalNote: "Both cultures place supreme value on warmth, family connection, and generous hospitality."
  },
  {
    id: "venn-4",
    text: "Pulling holiday crackers at the dining table with paper crowns, festive jokes, and party snaps",
    correctCategory: "uk_only",
    holidayCategory: "new_year_winter",
    holidayName: "British Christmas Dinner",
    mkExplanation: "Британски божиќни пукалки (Christmas crackers) со хартиени круни што сите ги носат на ручекот.",
    culturalNote: "Invented by London confectioner Tom Smith in 1847; universal at British Christmas tables."
  },
  {
    id: "venn-5",
    text: "Kindling neighborhood bonfires (коледарски огнови) with folk songs and warm tea on the eve of Christmas",
    correctCategory: "mk_only",
    holidayCategory: "new_year_winter",
    holidayName: "Коледе / Бадник",
    mkExplanation: "Коледарски огнови каде што соседите се собираат пред зори, пеат коледарски песни и пијат греана ракија/чај.",
    culturalNote: "A deep-rooted community tradition that fosters neighborhood warmth in Macedonian towns and villages."
  },
  {
    id: "venn-6",
    text: "Counting down the final seconds to midnight and watching spectacular fireworks displays",
    correctCategory: "shared",
    holidayCategory: "new_year_winter",
    holidayName: "New Year's Eve (Дочек на Нова Година)",
    mkExplanation: "Одбројување до полноќ и огномет на плоштадите во Скопје, Битола, Лондон и Единбург.",
    culturalNote: "Universal celebration welcoming a fresh beginning with jubilation, music, and illumination."
  },
  {
    id: "venn-7",
    text: "Dyeing hard-boiled eggs deep red before sunrise on Holy Thursday to symbolise the renewal of life",
    correctCategory: "mk_only",
    holidayCategory: "easter_spring",
    holidayName: "Велигден (Macedonian Easter)",
    mkExplanation: "Фарбање први три црвени јајца на Велики Четврток пред изгрејсонце (првото јајце е чуваркуќа).",
    culturalNote: "The first dyed red egg ('чуваркуќа') is kept next to the family icon for health and protection."
  },
  {
    id: "venn-8",
    text: "Organizing an Easter Egg Hunt in backyards and parks where children search for hidden chocolate eggs",
    correctCategory: "uk_only",
    holidayCategory: "easter_spring",
    holidayName: "British Easter",
    mkExplanation: "Потрага по скриени чоколадни јајца во градината што ги оставил велигденскиот зајак.",
    culturalNote: "Popularized in Victorian Britain; children follow clues to fill baskets with foil-wrapped chocolates."
  },
  {
    id: "venn-9",
    text: "Tapping dyed hard-boiled eggs together ('кршење јајца') to test whose shell is strongest",
    correctCategory: "mk_only",
    holidayCategory: "easter_spring",
    holidayName: "Велигденско кршење јајца",
    mkExplanation: "Велигденски поздрав „Христос воскресе – Навистина воскресе“ со кршење јајца меѓу семејството и пријателите.",
    culturalNote: "The person whose egg remains uncracked is proclaimed champion and blessed with vitality."
  },
  {
    id: "venn-10",
    text: "Baking and enjoying spiced sweet Hot Cross Buns marked with an icing cross on Good Friday",
    correctCategory: "uk_only",
    holidayCategory: "easter_spring",
    holidayName: "Good Friday (Велипеток во Велика Британија)",
    mkExplanation: "Традиционални слатки лепчиња со суво грозје и бел крст што се јадат топло премачкани со путер.",
    culturalNote: "A centuries-old English pastry tradition dating back to medieval Christian monastic bakers."
  },
  {
    id: "venn-11",
    text: "Commemorating historical struggle and statehood with wreath-laying, solemn anthems, and parades",
    correctCategory: "shared",
    holidayCategory: "national_patriotic",
    holidayName: "National Remembrance & Independence",
    mkExplanation: "Оддавање почит на националните херои и државноста (Илинден / Remembrance Day / Ден на независноста).",
    culturalNote: "Both nations demonstrate patriotic gratitude toward historical sacrifices for freedom."
  },
  {
    id: "venn-12",
    text: "Burning effigies of Guy Fawkes on Bonfire Night (November 5th) with sparklers and jacket potatoes",
    correctCategory: "uk_only",
    holidayCategory: "national_patriotic",
    holidayName: "Bonfire Night (Guy Fawkes Day)",
    mkExplanation: "Британски празник на 5 ноември со огнови и палење кукла од Гај Фокс по повод неуспешниот Барутен заговор од 1605.",
    culturalNote: "Commemorates the failure of the 1605 Gunpowder Plot against the Houses of Parliament."
  },
];

export const LESSON_13_COMPARISON_PHRASES: Lesson13ComparisonPhrase[] = [
  {
    id: "phrase-1",
    prompt: "Combine customs using the scaffold: 'In both cultures...'",
    stem: "In both cultures...",
    sentenceBefore: "In both cultures, ",
    gapId: "gap-1",
    sentenceAfter: " when celebrating milestone winter holidays.",
    options: [
      "families gather around a festive dinner table and exchange warm wishes",
      "people only eat cold sandwiches without speaking",
      "shops remain open 24 hours without family celebrations",
      "children are prohibited from participating in festivals"
    ],
    correctAnswer: "families gather around a festive dinner table and exchange warm wishes",
    explanation: "'In both cultures' is used to emphasize shared values, hospitable customs, and festive commonalities.",
    mkHint: "Во двете култури, семејствата се собираат околу празнична трпеза."
  },
  {
    id: "phrase-2",
    prompt: "Highlight contrast using: 'Unlike in our country...'",
    stem: "Unlike in our country...",
    sentenceBefore: "Unlike in our country where Easter eggs are dyed deep red, in the UK children ",
    gapId: "gap-2",
    sentenceAfter: " on Easter Sunday morning.",
    options: [
      "search gardens for hidden chocolate eggs during an egg hunt",
      "bake pogača with a silver coin inside",
      "stay at school all day doing chemistry exams",
      "wear winter snow coats and build snowmen"
    ],
    correctAnswer: "search gardens for hidden chocolate eggs during an egg hunt",
    explanation: "'Unlike in our country' introduces a distinctive cultural contrast specific to the foreign tradition.",
    mkHint: "За разлика од кај нас, децата во Британија бараат чоколадни јајца во градините."
  },
  {
    id: "phrase-3",
    prompt: "Express parallel contrasting actions using: 'While in the UK..., in North Macedonia we...'",
    stem: "While in the UK..., in North Macedonia we...",
    sentenceBefore: "While in the UK people celebrate Bonfire Night on November 5th, in North Macedonia we ",
    gapId: "gap-3",
    sentenceAfter: " with neighborhood gatherings, tea, and warm hospitality.",
    options: [
      "kindle traditional коледарски огнови on the eve of Christmas",
      "never light any fires or cook outside",
      "celebrate Thanksgiving with roasted pumpkin pies",
      "stay inside with all the house lights turned off"
    ],
    correctAnswer: "kindle traditional коледарски огнови on the eve of Christmas",
    explanation: "'While [culture A] does X, in [culture B] we do Y' highlights nuanced cultural parallels.",
    mkHint: "Додека во Британија палат огнови на 5 ноември, кај нас палиме коледарски огнови."
  },
  {
    id: "phrase-4",
    prompt: "Express common significance using: 'Both traditions place great importance on...'",
    stem: "Both traditions place great importance on...",
    sentenceBefore: "Both traditions place great importance on ",
    gapId: "gap-4",
    sentenceAfter: " and fostering a feeling of community belonging.",
    options: [
      "preserving cultural heritage across generations",
      "forgetting historical ancestors as quickly as possible",
      "spending money on useless commercial gimmicks",
      "isolating citizens from their extended family members"
    ],
    correctAnswer: "preserving cultural heritage across generations",
    explanation: "This advanced structure synthesizes intercultural respect and mutual appreciation.",
    mkHint: "Двете традиции му придаваат големо значење на зачувувањето на културното наследство."
  },
];

export const LESSON_13_REFLECTION_PROMPTS: Lesson13ReflectionPrompt[] = [
  {
    id: "prompt-1",
    title: "A Foreign Custom I Would Love to Experience in Person",
    mkTitle: "Обичај што би сакал да го доживеам во друга земја (Завршна активност)",
    description: "Describe one authentic custom or cultural festival from an Anglophone or foreign country (e.g. Hogmanay in Scotland, St. Patrick's Day in Ireland, Bonfire Night in England, the Māori Haka in New Zealand, or 4th of July in the USA). Explain why it fascinates you and compare it to a tradition in our country.",
    guidingQuestions: [
      "Which specific custom or holiday would you love to experience, and in which country?",
      "What are the central symbols, traditional foods, or community rituals of this celebration?",
      "How does it compare to our Macedonian traditions? What are the similarities and differences?",
      "Which comparison phrases can you use? (e.g. 'In both cultures...', 'Unlike in our country...', 'While in the UK...')"
    ],
    requiredWordCount: 50,
    suggestedPhrases: [
      "In both cultures...",
      "Unlike in our country...",
      "While in the UK they celebrate...",
      "One custom I would love to experience is...",
      "This tradition is significant because...",
      "Both celebrations feature..."
    ]
  },
  {
    id: "prompt-2",
    title: "Explaining a North Macedonian Custom to an International Friend",
    mkTitle: "Претставување на македонски обичај пред пријател од странство",
    description: "Imagine welcoming a foreign student to your hometown. Explain an authentic Macedonian tradition (such as Badnik with the lucky coin, Easter egg cracking, or the historic Ilinden celebration). Use comparative scaffolding to help them relate it to their own culture.",
    guidingQuestions: [
      "What is the name and historical origin of our tradition?",
      "What traditional foods and family rituals make it memorable?",
      "How can you explain our customs using respectful comparative phrases?",
      "Why is this custom a cherished piece of our cultural heritage?"
    ],
    requiredWordCount: 50,
    suggestedPhrases: [
      "In our culture, we have a cherished custom of...",
      "Similar to celebrations in your country, we...",
      "Unlike western traditions where...",
      "The symbol behind this practice is...",
      "I believe you would be fascinated by..."
    ]
  }
];

export const LESSON_13_VENN_STUDIO: Lesson13VennStudioConfig = {
  title: "Intercultural Venn Studio & Traditions Workshop",
  instructions: "Compare Macedonian and British/Anglophone customs in the interactive Venn Diagram, practice scaffolded comparison sentences, and write your personal reflection on a custom you would love to experience.",
  vennCategories: [
    {
      id: "mk_only",
      title: "Only North Macedonia",
      mkTitle: "Нашата традиција (Специфично за Македонија)",
      badgeColor: "bg-red-500 text-white",
      bgGradient: "from-red-50 to-amber-50 border-red-200"
    },
    {
      id: "shared",
      title: "Shared by Both Cultures",
      mkTitle: "Заедничко за двете култури (Универзални вредности)",
      badgeColor: "bg-purple-600 text-white",
      bgGradient: "from-purple-50 to-indigo-50 border-purple-200"
    },
    {
      id: "uk_only",
      title: "Only UK / Anglophone",
      mkTitle: "Британска традиција (Специфично за Британија)",
      badgeColor: "bg-blue-600 text-white",
      bgGradient: "from-blue-50 to-sky-50 border-blue-200"
    }
  ],
  vennItems: LESSON_13_VENN_ITEMS,
  comparisonPhrases: LESSON_13_COMPARISON_PHRASES,
  reflectionPrompts: LESSON_13_REFLECTION_PROMPTS
};

export const UNIT_13_CURRICULUM: CurriculumUnit = {
  id: "unit13",
  title: "Unit 1 Lesson 13: Cultural Heritage & National Symbols",
  subtitle: "Comparing traditions, national symbols, governments & flags (Gateway to the World B1+, pp. 110–111)",
  level: "Intermediate (B1+) • II Година Гимназија",
  flashcards: [
    {
      word: "custom",
      type: "noun",
      mk: "обичај / традиционална практика",
      def: "An accepted and established way of behaving or doing things that is specific to a particular society or group.",
      example: "It is an ancient Macedonian custom to bake a coin into the Christmas Eve bread."
    },
    {
      word: "tradition",
      type: "noun",
      mk: "традиција",
      def: "A belief, principle, or way of acting that people in a society have continued to follow for a long time.",
      example: "The Galichnik wedding festival is a centuries-old tradition celebrating cultural heritage."
    },
    {
      word: "celebration",
      type: "noun",
      mk: "прослава / чествување",
      def: "A special enjoyable event, party, or ceremony organized in honor of an achievement or holiday.",
      example: "The New Year celebration in the city square was accompanied by music and colorful fireworks."
    },
    {
      word: "heritage",
      type: "noun",
      mk: "културно наследство",
      def: "Features belonging to the culture of a particular society, such as traditions, languages, and historic buildings, that still exist from the past.",
      example: "Preserving national monuments and folklore is vital for protecting our cultural heritage."
    },
    {
      word: "national holiday",
      type: "noun",
      mk: "државен / национален празник",
      def: "A day designated by law on which people commemorate a major historical or patriotic event, usually with businesses closed.",
      example: "The Republic of North Macedonia observes Independence Day as a major national holiday on September 8th."
    },
    {
      word: "festival",
      type: "noun",
      mk: "фестивал / свеченост",
      def: "A special day or period, usually in memory of a religious event, with its own social activities, food, or ceremonies.",
      example: "The folk music festival brought together performers and dancers from across the Balkans."
    },
    {
      word: "capital city",
      type: "noun",
      mk: "главен град",
      def: "The most important city in a country or state, where the government and parliament are located.",
      example: "Cardiff is the vibrant capital city of Wales, while Skopje is the capital of North Macedonia."
    },
    {
      word: "currency",
      type: "noun",
      mk: "валута / парична единица",
      def: "The money that is used in a particular country at a particular time.",
      example: "While the British currency is the pound sterling (£), the Macedonian currency is the denar."
    },
    {
      word: "flag",
      type: "noun",
      mk: "знаме / симбол на нацијата",
      def: "A piece of cloth, usually rectangular and attached to a pole, bearing distinctive colors and emblems.",
      example: "The Welsh flag features a magnificent red dragon on green and white fields."
    },
    {
      word: "national anthem",
      type: "noun",
      mk: "државна химна",
      def: "A country's official patriotic song, played or sung on formal national occasions and sporting events.",
      example: "Athletes proudly sing their national anthem before international championship games."
    },
    {
      word: "national symbol / emblem",
      type: "noun",
      mk: "национален симбол / амблем / грб",
      def: "A visual sign, animal, plant, or object that represents the identity and history of a nation.",
      example: "The daffodil and red dragon are famous national symbols of Wales."
    },
    {
      word: "official language",
      type: "noun",
      mk: "службен / официјален јазик",
      def: "The language accepted and used by government, courts, and educational institutions in a country.",
      example: "In Wales, both English and Welsh enjoy official language status under government legislation."
    },
    {
      word: "population",
      type: "noun",
      mk: "население / број на жители",
      def: "All the people living in a particular country, city, or area.",
      example: "With a population of just over three million, Wales has scenic countryside and lively towns."
    },
    {
      word: "royal family",
      type: "noun",
      mk: "кралско семејство",
      def: "The family of a king, queen, prince, or princess who heads a monarchy.",
      example: "King Charles III and the royal family carry out ceremonial duties across the United Kingdom."
    },
    {
      word: "constitutional monarchy",
      type: "noun phrase",
      mk: "уставна монархија",
      def: "A system of government where a monarch shares power with a constitutionally organized government.",
      example: "The United Kingdom is a constitutional monarchy where Parliament holds legislative power."
    },
    {
      word: "democracy",
      type: "noun",
      mk: "демократија",
      def: "A system of government by the whole population, typically through elected representatives.",
      example: "In a functioning democracy, free speech and regular multi-party elections are guaranteed."
    },
    {
      word: "monarchy",
      type: "noun",
      mk: "монархија",
      def: "A form of government with a monarch (king or queen) at the head, usually determined by royal inheritance.",
      example: "Historians study how the absolute monarchy evolved into modern parliamentary governance."
    },
    {
      word: "republic",
      type: "noun",
      mk: "република",
      def: "A state in which supreme power is held by the people and their elected representatives, with an elected president rather than a monarch.",
      example: "North Macedonia is a parliamentary republic headed by an elected President."
    },
    {
      word: "general election",
      type: "noun phrase",
      mk: "општи парламентарни избори",
      def: "An election in which all or most members of a political body are chosen across the entire country.",
      example: "Voters turned out in high numbers during the general election to select new members of parliament."
    },
    {
      word: "member of parliament (MP)",
      type: "noun phrase",
      mk: "пратеник / член на парламент",
      def: "A person who has been elected by the people in a particular area to represent them in parliament.",
      example: "Constituents can schedule meetings with their local MP to discuss community concerns."
    },
    {
      word: "political party",
      type: "noun phrase",
      mk: "политичка партија",
      def: "An organized group of people with at least roughly similar political aims and opinions.",
      example: "Each political party presented its policy manifesto during televised prime-time debates."
    },
    {
      word: "laws",
      type: "noun (plural)",
      mk: "закони",
      def: "The system of rules which a particular country or community recognizes as regulating the actions of its members.",
      example: "The parliament debates proposed legislation thoroughly before enacting new environmental laws."
    },
    {
      word: "vote",
      type: "verb / noun",
      mk: "гласа / право на глас",
      def: "To make a formal choice in an election or meeting by casting a ballot or raising a hand.",
      example: "Every citizen aged eighteen and above has the democratic right to vote."
    },
    {
      word: "campaign",
      type: "noun",
      mk: "изборна кампања",
      def: "An organized course of action to achieve a goal, especially an election contest.",
      example: "The mayoral campaign included town hall meetings, digital videos, and neighborhood door-knocking."
    },
    {
      word: "incorporate",
      type: "verb",
      mk: "вклучува / содржи во себе",
      def: "To take in or contain something as part of a whole; include.",
      example: "It was difficult to incorporate the Welsh red dragon into the cross pattern of the Union Jack."
    },
    {
      word: "referendum",
      type: "noun",
      mk: "референдум",
      def: "A general vote by the electorate on a single political question that has been referred to them for a direct decision.",
      example: "In the 2016 referendum, New Zealand citizens chose whether to keep their existing national flag."
    },
  ],
  sorting: {
    title: "National Identity & Government Sorter",
    instructions: "Classify national symbols and systems of government into Republics, Constitutional Monarchies, and Democratic Institutions.",
    categories: [
      { id: "republic", label: "Republics & Democratic States", description: "Headed by elected leaders and parliaments (North Macedonia, USA, France)" },
      { id: "monarchy", label: "Constitutional & Traditional Monarchies", description: "Headed by hereditary monarchs limited by constitutional law (UK, Spain, Norway)" }
    ],
    words: []
  },
  reading: {
    heading: "Flying the Flag: Cultural Symbols & Heritage",
    subheading: "Reading analysis of national flags, historical legends, and maritime communication (Gateway B1+, p. 111)",
    options: [],
    paragraphs: []
  },
  lesson13Symbols: LESSON_13_SYMBOLS,
  lesson13Reading: LESSON_13_READING,
  lesson13VennStudio: LESSON_13_VENN_STUDIO,
  googleFormConfig: {
    formId: "1FAIpQLSfP-2zpF7eVxPUgQCT9ijVYLhpjbF9NVGqTYD9NiUrO_QEaMg",
    unitTitle: "Unit 1 Lesson 13: Cultural Heritage & National Symbols",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfP-2zpF7eVxPUgQCT9ijVYLhpjbF9NVGqTYD9NiUrO_QEaMg/viewform?usp=publish-editor",
    responsesEditUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfP-2zpF7eVxPUgQCT9ijVYLhpjbF9NVGqTYD9NiUrO_QEaMg/edit#responses",
    entries: {
      studentName: "entry.366340186",
      task1Score: "entry.366340186",
      task2Score: "entry.560380855",
      task3Score: "entry.805008315",
      productionText: "entry.805008315"
    }
  }
};
