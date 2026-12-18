import { RevisionReviewMaterialConfig } from '../types';

export const REVISION_REVIEW_MATERIAL_CONFIG: RevisionReviewMaterialConfig = {
  title: 'Lessons 1–17 Complete Curriculum Study Guide & Review Material',
  subtitle: 'Master study sheets covering all 17 lessons: core grammar rules, essential vocabulary, common exam traps & model sentences',
  instructions: 'Review each module before sitting the 40-question milestone test. Tap the audio icons to model pronunciation, and check the "Watch Out!" exam traps.',
  modules: [
    {
      id: 'mod-1',
      moduleNumber: 1,
      title: 'Personality Traits, Physical Build & Stative Grammar',
      coveredLessons: 'Lessons 1 & 2',
      badgeEmoji: '👤',
      colorTheme: 'blue',
      summary: 'Distinguishing psychological character traits from physical build and hair types, contrasting Present Simple routines with Present Continuous unfolding actions, and mastering non-continuous stative verbs.',
      rules: [
        {
          ruleTitle: 'Stative Verbs (Non-Continuous Rule)',
          ruleExplanation: 'Verbs expressing thoughts, mental states, emotions, senses, and possession describe states rather than physical actions. In standard English, they are NOT used in the continuous (-ing) aspect.',
          examples: [
            { en: 'I know the answer completely.', mk: 'Го знам одговорот целосно.', isCorrect: true, note: "Correct: 'know' is a stative verb." },
            { en: 'I am knowing the answer.', mk: 'Неточно!', isCorrect: false, note: "Incorrect: 'know' cannot take -ing." },
            { en: 'She believes your explanation.', mk: 'Таа ти верува на објаснувањето.', isCorrect: true, note: "Stative verb of belief." },
            { en: 'This backpack belongs to Elena.', mk: 'Овој ранец ѝ припаѓа на Елена.', isCorrect: true, note: "Stative verb of possession." }
          ]
        },
        {
          ruleTitle: 'Dual-Meaning Verbs (Stative vs. Dynamic Usage)',
          ruleExplanation: 'Certain verbs have two distinct meanings: when describing a state they cannot take -ing; when describing an active physical process they CAN take -ing.',
          examples: [
            { en: 'I have two brothers. (State: possession)', mk: 'Имам двајца браќа. (Состојба)', isCorrect: true, note: "Stative: possession = no -ing." },
            { en: 'We are having dinner right now. (Dynamic: eating)', mk: 'Вечераме во моментов. (Дејство)', isCorrect: true, note: "Dynamic: 'having' means dining/eating." },
            { en: 'I think that grammar is fascinating. (Opinion)', mk: 'Мислам дека граматиката е фасцинантна.', isCorrect: true, note: "Stative: opinion/belief." },
            { en: 'Quiet! I am thinking about the math problem. (Mental process)', mk: 'Тишина! Размислувам за математичкиот проблем.', isCorrect: true, note: "Dynamic: active mental processing." }
          ]
        },
        {
          ruleTitle: 'Present Simple vs. Present Continuous Time Markers',
          ruleExplanation: 'Present Simple describes repeated habits, daily routines, and permanent scientific truths (always, usually, hardly ever, every week). Present Continuous describes actions happening at the moment of speech or around now (right now, at the moment, these days, Listen!, Look!).',
          examples: [
            { en: 'Mark usually cycles to high school on Mondays.', mk: 'Марко обично вози велосипед до училиште во понеделници.', isCorrect: true, note: "Routine habit -> Present Simple." },
            { en: 'Listen! Someone is knocking on the front door.', mk: 'Слушај! Некој тропа на влезната врата.', isCorrect: true, note: "Moment of speech triggered by 'Listen!' -> Continuous." }
          ]
        }
      ],
      vocabulary: [
        { word: 'affectionate', partOfSpeech: 'adj', lesson: 'Lesson 1', mk: 'приврзан / љубезен', definition: 'Showing fond feelings, warmth, and care openly to others.', exampleSentence: 'She is very affectionate with her younger cousins.' },
        { word: 'bossy', partOfSpeech: 'adj', lesson: 'Lesson 1', mk: 'авторитарен / командува', definition: 'Frequently ordering other people around in an unpleasant manner.', exampleSentence: 'Stop being bossy and let team members make decisions.' },
        { word: 'reliable', partOfSpeech: 'adj', lesson: 'Lesson 1', mk: 'доверлив / сигурен', definition: 'Consistently dependable, trustworthy, and punctual.', exampleSentence: 'Filip is a reliable partner who never misses a project deadline.' },
        { word: 'stocky', partOfSpeech: 'adj', lesson: 'Lesson 1', mk: 'набиен / збиен', definition: 'Broad, sturdy, and solidly built in body stature.', exampleSentence: 'The rugby player had a short, stocky physique.' },
        { word: 'generous', partOfSpeech: 'adj', lesson: 'Lesson 1', mk: 'дарежлив', definition: 'Willing to give time, help, or resources freely without expectation.', exampleSentence: 'He is generous with his time and volunteers every weekend.' },
        { word: 'impatient', partOfSpeech: 'adj', lesson: 'Lesson 1', mk: 'нестрплив', definition: 'Easily irritated by delays, traffic, or having to wait.', exampleSentence: 'Commuters become impatient when buses arrive late.' }
      ],
      examTraps: [
        {
          trapTitle: "Exam Trap: Stative verbs in continuous aspect",
          wrongUsage: "I am understanding the lesson now.",
          correctUsage: "I understand the lesson now.",
          explanation: "Even with the time marker 'now', 'understand' is a mental state verb and cannot be placed into the continuous form.",
          mkExplanation: "Глаголите за разбирање и знаење (understand, know) никогаш немаат -ing форма, дури и со 'now'."
        },
        {
          trapTitle: "Exam Trap: Confusing 'sensitive' with 'sensible'",
          wrongUsage: "She made a very sensitive choice to bring an umbrella.",
          correctUsage: "She made a very sensible choice to bring an umbrella.",
          explanation: "'Sensible' means practical/wise; 'sensitive' means emotional/easily affected.",
          mkExplanation: "Sensible = практичен и разумен; Sensitive = чувствителен на емоции."
        }
      ],
      audioPhrases: [
        { text: 'I understand the grammatical concept completely.', label: 'Stative verb model', mk: 'Целосно го разбирам граматичкиот концепт.' },
        { text: 'Look at the sky! It is starting to rain.', label: 'Continuous aspect model', mk: 'Погледни го небото! Почнува да врне.' }
      ]
    },
    {
      id: 'mod-2',
      moduleNumber: 2,
      title: 'Friendship Dynamics, Phrasal Verbs & Everyday Idioms',
      coveredLessons: 'Lessons 3 & 4',
      badgeEmoji: '🤝',
      colorTheme: 'emerald',
      summary: 'Mastering essential relationship phrasal verbs (make up, fall out, look up to, drift apart), identifying green flags vs. red flags in interpersonal trust, and applying colorful idiomatic expressions.',
      rules: [
        {
          ruleTitle: 'Phrasal Verbs with Particle Contrasts',
          ruleExplanation: 'Particles change the meaning of base verbs dramatically. Notice how direction and prepositions invert the meaning:',
          examples: [
            { en: 'look UP to someone = admire / respect deeply as a mentor.', mk: 'се восхитува на некого / го почитува.', isCorrect: true },
            { en: 'look DOWN on someone = view as inferior or unimportant.', mk: 'гледа на некого со потценување.', isCorrect: true },
            { en: 'fall OUT with someone = have an argument and stop talking.', mk: 'се скарува со некого.', isCorrect: true },
            { en: 'make UP with someone = reconcile and forgive after a fight.', mk: 'се помирува по кавга.', isCorrect: true }
          ]
        },
        {
          ruleTitle: 'Idioms: Figurative vs. Literal Meaning',
          ruleExplanation: 'Idioms cannot be understood from the literal words alone. Learn them as complete fixed lexical chunks with their social contexts.',
          examples: [
            { en: 'break the ice = relieve social awkwardness among strangers.', mk: 'крши мраз во непознато друштво.', isCorrect: true },
            { en: 'see eye to eye = agree completely on an issue.', mk: 'целосно се согласува.', isCorrect: true },
            { en: 'turn a blind eye = deliberately choose to ignore a minor fault.', mk: 'свесно замижува пред прекршок.', isCorrect: true },
            { en: 'get on like a house on fire = form an immediate enthusiastic bond.', mk: 'од прв миг совршено се сложуваат.', isCorrect: true }
          ]
        }
      ],
      vocabulary: [
        { word: 'confide in', partOfSpeech: 'phrasal verb', lesson: 'Lesson 3', mk: 'доверува тајна', definition: 'To share intimate secrets or private dilemmas trusting they will not be betrayed.', exampleSentence: 'Elena only confides in her closest childhood friend.' },
        { word: 'drift apart', partOfSpeech: 'phrasal verb', lesson: 'Lesson 3', mk: 'постепено се оддалечуваат', definition: 'To slowly become less close as time passes, often due to distance or different interests.', exampleSentence: 'After moving to different universities, they drifted apart.' },
        { word: 'take for granted', partOfSpeech: 'idiom', lesson: 'Lesson 4', mk: 'зема здраво за готово', definition: 'To fail to appreciate someone or something because you are overly accustomed to them.', exampleSentence: 'Never take your loyal companions for granted.' },
        { word: 'reconcile', partOfSpeech: 'verb', lesson: 'Lesson 3', mk: 'се помирува', definition: 'To restore friendly relations between individuals after dispute.', exampleSentence: 'The two brothers reconciled before the family holiday.' }
      ],
      examTraps: [
        {
          trapTitle: "Exam Trap: Preposition confusion with 'confide'",
          wrongUsage: "I confide with my sister.",
          correctUsage: "I confide IN my sister.",
          explanation: "The verb 'confide' always takes the preposition 'in' when referring to the person who receives your trust.",
          mkExplanation: "Секогаш се вели 'confide IN someone' (не 'with')."
        }
      ],
      audioPhrases: [
        { text: 'An icebreaker game helps students break the ice quickly.', label: 'Break the ice idiom', mk: 'Игри за кршење мраз им помагаат на учениците да се опуштат.' },
        { text: 'They see eye to eye on environmental protection.', label: 'See eye to eye idiom', mk: 'Целосно се согласуваат за заштитата на животната средина.' }
      ]
    },
    {
      id: 'mod-3',
      moduleNumber: 3,
      title: 'Present Perfect Aspects & Urban Travel Lexis',
      coveredLessons: 'Lessons 5 & 6',
      badgeEmoji: '✈️',
      colorTheme: 'amber',
      summary: 'Differentiating Present Perfect Simple (results, numbers, completed deeds) from Present Perfect Continuous (duration, ongoing processes, visible evidence), applying for vs. since, and aviation/urban transit terminology.',
      rules: [
        {
          ruleTitle: 'For vs. Since Time Signals',
          ruleExplanation: 'Use "FOR" with a span/duration of time. Use "SINCE" with a specific starting date, year, or clock time.',
          examples: [
            { en: 'I have lived here FOR three years / FOR ten days / FOR two hours.', mk: 'Период / времетраење -> FOR.', isCorrect: true },
            { en: 'I have lived here SINCE 2021 / SINCE last Tuesday / SINCE 9:00 AM.', mk: 'Почетна точка -> SINCE.', isCorrect: true }
          ]
        },
        {
          ruleTitle: 'Completed Results vs. Ongoing Duration',
          ruleExplanation: 'When you state "how many" finished items exist (numbers, chapters, cups), use Present Perfect Simple. When you emphasize the ongoing process or how long it took, use Present Perfect Continuous.',
          examples: [
            { en: 'I have written three essays today. (Completed count)', mk: 'Напишав три есеи денес. (Завршен резултат -> Simple)', isCorrect: true },
            { en: 'I have been writing essays all morning. (Ongoing duration)', mk: 'Пишувам есеи целото утро. (Траење -> Continuous)', isCorrect: true },
            { en: 'His shirt is soaked because he has been running. (Visible evidence)', mk: 'Маицата му е мокра бидејќи трчал. (Видлив доказ -> Continuous)', isCorrect: true }
          ]
        }
      ],
      vocabulary: [
        { word: 'commuting', partOfSpeech: 'noun', lesson: 'Lesson 6', mk: 'секојдневно патување (работа/училиште)', definition: 'Regularly traveling between residence and workplace/school.', exampleSentence: 'Electric cable cars reduce daily commuting times in hilly cities.' },
        { word: 'departure lounge', partOfSpeech: 'noun', lesson: 'Lesson 6', mk: 'сала за заминување', definition: 'The airport terminal area where passengers wait before boarding.', exampleSentence: 'We relaxed in the departure lounge while waiting for gate announcement.' },
        { word: 'runway', partOfSpeech: 'noun', lesson: 'Lesson 6', mk: 'писта', definition: 'A leveled strip of ground on which aircraft take off and land.', exampleSentence: 'Heavy snowfall delayed takeoffs on the airport runway.' }
      ],
      examTraps: [
        {
          trapTitle: "Exam Trap: Stative verbs with Present Perfect Continuous",
          wrongUsage: "I have been knowing him since 2018.",
          correctUsage: "I have known him since 2018.",
          explanation: "'Know' is stative; never put it in -ing even when describing a duration starting in the past.",
          mkExplanation: "'Know' не смее да има -ing: се вели 'have known', не 'have been knowing'."
        }
      ],
      audioPhrases: [
        { text: 'I have been studying English for four years.', label: 'Duration formula', mk: 'Учам англиски четири години.' },
        { text: 'She has already finished three practice tests.', label: 'Completed result formula', mk: 'Таа веќе заврши три пробни теста.' }
      ]
    },
    {
      id: 'mod-4',
      moduleNumber: 4,
      title: 'Compound Adjectives, Nuances & Register Etiquette',
      coveredLessons: 'Lessons 7, 8 & 9',
      badgeEmoji: '💌',
      colorTheme: 'purple',
      summary: 'Forming hyphenated compound adjectives (open-minded, down-to-earth), mastering false-friend nuances, and moving effortlessly between informal banter and formal ceremonial invitations.',
      rules: [
        {
          ruleTitle: 'Compound Adjective Hyphenation Rules',
          ruleExplanation: 'When two or more words combine to act as a single adjective BEFORE a noun, join them with a hyphen. When placed after a verb (predicative), hyphens are often omitted.',
          examples: [
            { en: 'a well-dressed businessman (Hyphen before noun)', mk: 'добро облечен бизнисмен (со цртичка пред именка)', isCorrect: true },
            { en: 'The businessman was well dressed. (After verb, no hyphen)', mk: 'Бизнисменот беше добро облечен (без цртичка по глагол)', isCorrect: true },
            { en: 'an open-minded student / a down-to-earth person', mk: 'студент со отворен ум / приземен човек', isCorrect: true }
          ]
        },
        {
          ruleTitle: 'Formal vs. Informal Invitation Register',
          ruleExplanation: 'Formal invitations use passive voice, ceremonial formulae, and no contractions. Informal invitations use idioms, direct imperatives, and conversational greetings.',
          examples: [
            { en: 'Formal: You are cordially invited to attend the gala.', mk: 'Формално: Срдечно сте поканети да присуствувате.', isCorrect: true },
            { en: 'Informal: Fancy coming over for pizza tonight?', mk: 'Неформално: Сакаш да дојдеш кај мене на пица вечер?', isCorrect: true },
            { en: 'Sign-off: Yours sincerely (Known name: Dear Mr. Jones)', mk: 'Yours sincerely (кога го знаете името)', isCorrect: true },
            { en: 'Sign-off: Yours faithfully (Unknown name: Dear Sir/Madam)', mk: 'Yours faithfully (кога не го знаете името)', isCorrect: true }
          ]
        }
      ],
      vocabulary: [
        { word: 'down-to-earth', partOfSpeech: 'compound adj', lesson: 'Lesson 7', mk: 'приземен / скромен', definition: 'Practical, realistic, sensible, and unpretentious.', exampleSentence: 'Despite winning the award, she remained completely down-to-earth.' },
        { word: 'open-minded', partOfSpeech: 'compound adj', lesson: 'Lesson 7', mk: 'со отворен ум', definition: 'Willing to consider new ideas and differing opinions respectfully.', exampleSentence: 'An open-minded traveler embraces unfamiliar cultures.' },
        { word: 'sensible', partOfSpeech: 'adj', lesson: 'Lesson 8', mk: 'разумен / практичен', definition: 'Showing good sense and practical judgement.', exampleSentence: 'It was sensible to reserve tickets in advance.' },
        { word: 'RSVP', partOfSpeech: 'abbreviation', lesson: 'Lesson 9', mk: 'потврдете присуство', definition: 'Please reply (French: Répondez s\'il vous plaît).', exampleSentence: 'Please RSVP by Friday so we can confirm catering numbers.' }
      ],
      examTraps: [
        {
          trapTitle: "Exam Trap: Inverting Yours sincerely vs. Yours faithfully",
          wrongUsage: "Dear Sir/Madam, ... Yours sincerely.",
          correctUsage: "Dear Sir/Madam, ... Yours faithfully.",
          explanation: "British rule: 'Sir/Madam' (anonymous) must pair with 'faithfully'. Named recipient ('Dear Ms. Evans') must pair with 'sincerely'.",
          mkExplanation: "Кога писмото почнува со Dear Sir/Madam, крајот мора да биде Yours faithfully."
        }
      ],
      audioPhrases: [
        { text: 'You are cordially invited to attend the graduation ceremony.', label: 'Formal invitation', mk: 'Срдечно сте поканети да присуствувате на свеченоста.' },
        { text: 'Please RSVP by May 15th to confirm attendance.', label: 'RSVP formula', mk: 'Ве молиме потврдете присуство до 15-ти мај.' }
      ]
    },
    {
      id: 'mod-5',
      moduleNumber: 5,
      title: 'Gradable vs. Extreme Adjectives & Cultural Heritage',
      coveredLessons: 'Lessons 11 & 13',
      badgeEmoji: '🏰',
      colorTheme: 'cyan',
      summary: 'Pairing gradable adjectives with gradable intensifiers (very, fairly, extremely) and extreme adjectives with non-gradable intensifiers (absolutely, completely), while exploring UK and Welsh heritage symbols.',
      rules: [
        {
          ruleTitle: 'Intensifier Collocation Matrix',
          ruleExplanation: 'Extreme adjectives inherently mean "very + base adjective" (e.g. freezing = very cold; exhausted = very tired). You CANNOT use "very" with an extreme adjective!',
          examples: [
            { en: 'VERY + gradable: very cold, very tired, very angry, very dirty.', mk: 'Very оди само со обични/градирачки придавки.', isCorrect: true },
            { en: 'ABSOLUTELY / COMPLETELY + extreme: absolutely freezing, absolutely exhausted, furious, filthy.', mk: 'Absolutely/completely оди со екстремни придавки.', isCorrect: true },
            { en: 'REALLY + both: really cold AND really freezing are both natural.', mk: "'Really' е универзален и оди со двата типа.", isCorrect: true },
            { en: 'VERY freezing / VERY exhausted', mk: 'ГРЕШКА! Не се комбинира very со екстремна придавка.', isCorrect: false }
          ]
        },
        {
          ruleTitle: 'Cultural & Constitutional Systems',
          ruleExplanation: 'Differentiating government structures and heritage symbols in the British Isles.',
          examples: [
            { en: 'Constitutional Monarchy: Monarch is Head of State; elected parliament and prime minister govern.', mk: 'Уставна монархија: кралот е церемонијален шеф, парламентот владее.', isCorrect: true },
            { en: 'Republic: Elected President acts as Head of State without a monarch.', mk: 'Република: избран претседател е шеф на државата.', isCorrect: true },
            { en: 'Wales National Emblems: The Red Dragon (Y Ddraig Goch), the Daffodil, and the Leek.', mk: 'Симболи на Велс: Црвениот змеј, нарцисот и празот.', isCorrect: true }
          ]
        }
      ],
      vocabulary: [
        { word: 'freezing', partOfSpeech: 'extreme adj', lesson: 'Lesson 11', mk: 'леден / замрзнувачки', definition: 'Extremely cold (below zero Celsius).', exampleSentence: 'Put on a woolen coat; it is absolutely freezing outside.' },
        { word: 'exhausted', partOfSpeech: 'extreme adj', lesson: 'Lesson 11', mk: 'исцрпен / преморен', definition: 'Completely drained of physical or mental energy.', exampleSentence: 'After cycling 50 kilometers, we were completely exhausted.' },
        { word: 'furious', partOfSpeech: 'extreme adj', lesson: 'Lesson 11', mk: 'бесен / разгневен', definition: 'Extremely angry.', exampleSentence: 'The coach was furious when the players broke the curfew.' },
        { word: 'daffodil', partOfSpeech: 'noun', lesson: 'Lesson 13', mk: 'жолт нарцис', definition: 'A bright yellow trumpet flower celebrated as the national plant of Wales.', exampleSentence: 'People in Cardiff pin daffodils to their jackets on St. David’s Day.' }
      ],
      examTraps: [
        {
          trapTitle: "Exam Trap: Saying 'very freezing' or 'very delicious'",
          wrongUsage: "The pizza was very delicious and the winter was very freezing.",
          correctUsage: "The pizza was absolutely delicious and the winter was absolutely freezing.",
          explanation: "Delicious and freezing are already extreme. Use 'absolutely', 'completely', or 'really'.",
          mkExplanation: "Никогаш не велете 'very delicious' или 'very freezing'. Кажете 'absolutely delicious'."
        }
      ],
      audioPhrases: [
        { text: 'It was absolutely freezing on the mountain peak.', label: 'Extreme adjective model', mk: 'Беше екстремно студено на планинскиот врв.' },
        { text: 'The daffodil is celebrated as the national flower of Wales.', label: 'Cultural heritage model', mk: 'Жолтиот нарцис се слави како национален цвет на Велс.' }
      ]
    },
    {
      id: 'mod-6',
      moduleNumber: 6,
      title: 'Word Formation, Preference Gerunds & The Art of Debate',
      coveredLessons: 'Lessons 15, 16 & 17',
      badgeEmoji: '🎙️',
      colorTheme: 'rose',
      summary: 'Mastering noun and adjective derivational suffixes, applying spelling modifications (dropping silent -e, y to i), ordering the preference scale (adore to can\'t stand), and structuring persuasive debate speeches using the P.E.E. formula.',
      rules: [
        {
          ruleTitle: 'Word Formation Morphology Suffixes',
          ruleExplanation: 'Suffixes change words into new parts of speech and shift meanings:',
          examples: [
            { en: '-ful (full of) vs. -less (without): careful vs. careless; painful vs. painless.', mk: '-ful = со/полн; -less = без (careful = внимателен; careless = невнимателен)', isCorrect: true },
            { en: 'Adjective -> Noun (-ness): kind -> kindness; dark -> darkness; happy -> happiness (y -> i).', mk: '-ness гради апстрактни именки од придавки.', isCorrect: true },
            { en: 'Verb -> Noun (-ment, -tion): enjoy -> enjoyment; attract -> attraction.', mk: '-ment и -tion градат именки од глаголи.', isCorrect: true }
          ]
        },
        {
          ruleTitle: 'Preference Scale & Gerund Follower Rules',
          ruleExplanation: 'Verbs of preference can be followed by a noun or a gerund (-ing). They NEVER take the bare infinitive without to.',
          examples: [
            { en: 'I adore swimming. / I love pizza. (Strong positive ++++)', mk: 'Обожавам пливање. (Силно позитивно)', isCorrect: true },
            { en: 'I don’t mind washing the dishes. (Neutral ++)', mk: 'Не ми пречи да мијам садови. (Неутрално)', isCorrect: true },
            { en: 'I can’t stand waking up late. / I detest cruelty. (Extreme negative ---)', mk: 'Не поднесувам да се будам доцна. (Силно негативно)', isCorrect: true },
            { en: 'Orthography: get -> getting (CVC double consonant); ride -> riding (drop silent -e).', mk: 'Правопис: удвојување согласка (get->getting); отпаѓање тивко -e (ride->riding).', isCorrect: true }
          ]
        },
        {
          ruleTitle: 'The P.E.E. Debate Formula & Diplomatic Bridges',
          ruleExplanation: 'In B1+ speaking and debating, structure your thoughts with Point + Explanation + Example, and validate opponents before countering.',
          examples: [
            { en: 'Point: In my view, homework should be capped at 30 minutes.', mk: 'Поента: Според мене, домашната треба да биде ограничена.', isCorrect: true },
            { en: 'Explanation: This is because students need adequate rest to consolidate memory.', mk: 'Објаснување: Ова е затоа што на учениците им треба сон.', isCorrect: true },
            { en: 'Example: For instance, schools in Finland assign minimal homework and excel.', mk: 'Пример: На пример, во Финска даваат минимална домашна.', isCorrect: true },
            { en: 'Diplomatic Bridge: I see what you mean, but on the flip side...', mk: 'Дипломатски контра-аргумент: Разбирам што сакаш да кажеш, но од друга страна...', isCorrect: true }
          ]
        }
      ],
      vocabulary: [
        { word: 'adore', partOfSpeech: 'verb of preference', lesson: 'Lesson 16', mk: 'обожава (степен ++++)', definition: 'To love deeply with enthusiastic admiration.', exampleSentence: 'Elena adores listening to acoustic guitar melodies.' },
        { word: "can't stand", partOfSpeech: 'verb phrase', lesson: 'Lesson 16', mk: 'не поднесува (степен ---)', definition: 'To strongly dislike and find unbearable.', exampleSentence: 'He cannot stand sitting in slow traffic jams.' },
        { word: 'don’t mind', partOfSpeech: 'verb phrase', lesson: 'Lesson 16', mk: 'не ми пречи (неутрално ++)', definition: 'To be willing to accept without objection.', exampleSentence: 'I do not mind helping you with the essay outline.' },
        { word: 'counter-argument', partOfSpeech: 'noun', lesson: 'Lesson 17', mk: 'контра-аргумент', definition: 'An opposing argument put forward to challenge a previous point.', exampleSentence: 'Her counter-argument proved that free transit cuts pollution.' },
        { word: 'signposting', partOfSpeech: 'noun', lesson: 'Lesson 17', mk: 'патоказни сигнални фрази', definition: 'Using connectors like "First and foremost" to guide the listener.', exampleSentence: 'Signposting makes spoken presentations effortless to follow.' }
      ],
      examTraps: [
        {
          trapTitle: "Exam Trap: Saying 'I enjoy to swim' instead of 'I enjoy swimming'",
          wrongUsage: "I really enjoy to play chess.",
          correctUsage: "I really enjoy playing chess.",
          explanation: "'Enjoy' and 'can't stand' must always be followed by the gerund (-ing), never the infinitive with 'to'.",
          mkExplanation: "'Enjoy' и 'can't stand' секогаш бараат герунд со -ing: enjoy playing."
        },
        {
          trapTitle: "Exam Trap: Double consonant doubling error in -ing",
          wrongUsage: "He is geting on the bus.",
          correctUsage: "He is getting on the bus.",
          explanation: "Single syllable words with CVC pattern (consonant-vowel-consonant, e.g. get) double the final letter.",
          mkExplanation: "Зборот get има кратка самогласка и согласка -> се удвојува: getting."
        }
      ],
      audioPhrases: [
        { text: 'I see what you mean, but on the flip side, evidence suggests otherwise.', label: 'Diplomatic debate bridge', mk: 'Разбирам што сакаш да кажеш, но од друга страна, доказите покажуваат друго.' },
        { text: 'In my honest opinion, balance is essential in school life.', label: 'Opinion starter', mk: 'Според моето искрено мислење, балансот е клучен во училишниот живот.' }
      ]
    }
  ]
};
