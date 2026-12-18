import {
  CurriculumUnit,
  VisualSpeakingCard,
  BestPracticeStrategy,
  DebatePhraseItem,
  DebateQuizQuestion,
  Lesson17SpeakingCardsConfig,
  Lesson17DebatePhrasesConfig,
  Lesson17SpeakingStudioConfig
} from '../types';

export const LESSON_17_CARDS_CONFIG: Lesson17SpeakingCardsConfig = {
  title: '10 Visual Speaking & Debate Cards',
  subtitle: 'Engaging, real-world controversial questions to build fluency, express stances, and practice debate strategies.',
  instructions: 'Choose any card to inspect pro/con arguments, listen to authentic debate phrases, and craft your speech or debate stance.',
  cards: [
    {
      id: 'card-1',
      number: 1,
      topic: 'Artificial Intelligence & Homework',
      category: 'Technology & Education',
      debateQuestion: 'Should students be allowed to use AI tools like ChatGPT for homework and essays?',
      themeColor: 'violet',
      iconName: 'Cpu',
      visualPrompt: 'A student sits at a desk with an open laptop glowing with AI suggestions next to classical textbooks, pondering whether to copy or synthesize.',
      sceneImageDescription: 'Modern digital study desk with interactive AI chat interface illuminating notebook and coffee mug.',
      proPoints: [
        'Acts like a private 24/7 tutor that explains complex grammar and science concepts clearly.',
        'Saves time on repetitive background research, letting students focus on creative thinking.',
        'Prepares learners for the modern AI-driven workplace where digital literacy is essential.'
      ],
      conPoints: [
        'Risk of cognitive laziness: students might stop practicing core critical thinking and writing skills.',
        'Encourages plagiarism and cheating if students submit generated text without understanding.',
        'Not all students have equal access to premium AI models, widening the educational divide.'
      ],
      keyPhrases: [
        {
          phrase: 'There is no denying that AI can be an invaluable learning companion...',
          function: 'Conceding a positive aspect',
          mk: 'Не може да се негира дека вештачката интелигенција може да биде непроценлив сопатник во учењето...'
        },
        {
          phrase: 'On the flip side, over-reliance on algorithms impairs critical thinking...',
          function: 'Introducing a critical counterpoint',
          mk: 'Од друга страна, преголемото потпирање на алгоритми го нарушува критичкото размислување...'
        },
        {
          phrase: 'As far as I am concerned, AI should assist our research, not replace our brainwork.',
          function: 'Stating a balanced stance',
          mk: 'Што се однесува до мене, ВИ треба да го помага истражувањето, а не да ја заменува мисловната работа.'
        },
        {
          phrase: 'If you weigh the pros and cons, education must adapt rather than ban the technology.',
          function: 'Drawing a practical conclusion',
          mk: 'Ако ги измерите добрите и лошите страни, образованието мора да се прилагоди наместо да ја забранува технологијата.'
        }
      ],
      guidedQuestions: [
        'Have you ever used an AI chatbot to explain a tricky school topic? Was it helpful?',
        'How can teachers distinguish between genuine student effort and copied AI work?',
        'What boundaries should schools set to ensure fairness?'
      ],
      bestPracticeTip: {
        ruleTitle: 'The P.E.E. Formula (Point, Explain, Example)',
        description: 'Always give a clear Point, Explain the rationale behind it, and illustrate with a vivid real-life Example.',
        exampleFormula: 'Point: AI is helpful. Explain: It provides customized feedback. Example: For instance, when studying for a French exam...'
      },
      usefulVocabulary: [
        { word: 'algorithm', partOfSpeech: 'noun', mk: 'алгоритам', def: 'A step-by-step set of mathematical rules followed by a computer.' },
        { word: 'over-reliance', partOfSpeech: 'noun', mk: 'претерана зависност / потпирање', def: 'Excessive dependence on someone or something.' },
        { word: 'plagiarism', partOfSpeech: 'noun', mk: 'плагијаторство', def: 'Taking someone else’s work or ideas and passing them off as one’s own.' },
        { word: 'digital literacy', partOfSpeech: 'noun phrase', mk: 'дигитална писменост', def: 'The ability to navigate, evaluate, and create information using digital tech.' }
      ]
    },
    {
      id: 'card-2',
      number: 2,
      topic: 'Social Media & Teen Mental Health',
      category: 'Digital Wellbeing',
      debateQuestion: 'Does social media do more harm than good to teenagers’ emotional wellbeing?',
      themeColor: 'rose',
      iconName: 'Smartphone',
      visualPrompt: 'A teenager scrolling through filtered influencer feeds in a dimly lit bedroom, surrounded by notification alerts and comparison thoughts.',
      sceneImageDescription: 'Vibrant neon notifications floating over a smartphone silhouette, showing likes, comments, and messages.',
      proPoints: [
        'Connects teenagers with like-minded communities and long-distance friends effortlessly.',
        'Provides an expressive outlet for youth creativity, art, photography, and music.',
        'Spreads awareness about global social causes, climate issues, and mental health resources.'
      ],
      conPoints: [
        'Creates toxic comparison with idealized, filtered body images and luxury lifestyles.',
        'Highly addictive algorithm designs shorten attention spans and disrupt healthy sleep patterns.',
        'Increases anxiety, cyberbullying, and FOMO (fear of missing out).'
      ],
      keyPhrases: [
        {
          phrase: 'From my perspective, social media is a double-edged sword.',
          function: 'Acknowledging dual nature',
          mk: 'Од моја гледна точка, социјалните мрежи се меч со две острици.'
        },
        {
          phrase: 'While it facilitates global connection, it often fosters deep insecurity...',
          function: 'Contrasting benefit with harm',
          mk: 'Иако овозможува глобална поврзаност, честопати поттикнува длабока несигурност...'
        },
        {
          phrase: 'I firmly believe that platforms should be held accountable for addictive design.',
          function: 'Expressing strong conviction',
          mk: 'Цврсто верувам дека платформите треба да сносат одговорност за зависничкиот дизајн.'
        },
        {
          phrase: 'All things considered, healthy boundaries are far more effective than outright bans.',
          function: 'Concluding with pragmatic advice',
          mk: 'Кога сè ќе се земе предвид, здравите граници се далеку поефикасни од тотални забрани.'
        }
      ],
      guidedQuestions: [
        'How many hours a day do you spend on social apps, and how do you feel afterward?',
        'Do you think "screen time limits" enforced by parents actually work?',
        'What would happen if Instagram or TikTok disappeared for an entire month?'
      ],
      bestPracticeTip: {
        ruleTitle: 'Conceding Before Countering',
        description: 'Start by acknowledging the valid points of the other side ("While I see why people love TikTok..."), then introduce your critical counterpoint.',
        exampleFormula: 'While [opposing point is true], we cannot overlook that [your stronger point].'
      },
      usefulVocabulary: [
        { word: 'double-edged sword', partOfSpeech: 'idiom', mk: 'меч со две острици', def: 'Something that has both favorable and unfavorable consequences.' },
        { word: 'insecurity', partOfSpeech: 'noun', mk: 'несигурност', def: 'Uncertainty or anxiety about oneself; lack of confidence.' },
        { word: 'FOMO', partOfSpeech: 'abbreviation', mk: 'страв од пропуштање нешто', def: 'Fear of missing out on exciting events happening elsewhere.' },
        { word: 'cyberbullying', partOfSpeech: 'noun', mk: 'онлајн вознемирување', def: 'The use of electronic communication to bully or intimidate a person.' }
      ]
    },
    {
      id: 'card-3',
      number: 3,
      topic: 'Can Money Truly Buy Happiness?',
      category: 'Values & Philosophy',
      debateQuestion: 'Is wealth the primary foundation for a happy life, or are relationships far more decisive?',
      themeColor: 'amber',
      iconName: 'Coins',
      visualPrompt: 'A split visual: on one side, an opulent penthouse with panoramic city views; on the other, a cheerful family sharing homemade soup around a rustic wooden table.',
      sceneImageDescription: 'Golden coins stacked next to an hourglass and a warm hearth representing time, warmth, and family.',
      proPoints: [
        'Money eliminates survival stress regarding rent, quality healthcare, healthy groceries, and education.',
        'Provides personal freedom to travel, pursue passions, and support charities without limitations.',
        'Shields individuals from unexpected emergencies that often ruin families emotionally.'
      ],
      conPoints: [
        'Emotional fulfillment, deep friendships, and inner peace cannot be purchased with cash.',
        'The "hedonic treadmill": people quickly adapt to luxuries and crave increasingly more, remaining unhappy.',
        'Obsession with wealth often damages authentic human bonds and leads to chronic isolation.'
      ],
      keyPhrases: [
        {
          phrase: 'It is widely acknowledged that financial security eliminates crippling anxiety...',
          function: 'Agreeing with a baseline fact',
          mk: 'Општо е прифатено дека финансиската сигурност ја елиминира парализирачката анксиозност...'
        },
        {
          phrase: 'However, past a certain income threshold, extra money does not guarantee joy.',
          function: 'Introducing psychological nuance',
          mk: 'Сепак, над одреден праг на приход, дополнителните пари не гарантираат радост.'
        },
        {
          phrase: 'To my mind, money buys comfort and options, but genuine contentment comes from purpose.',
          function: 'Defining a personal philosophy',
          mk: 'Според мене, парите купуваат удобност и избор, но вистинското задоволство доаѓа од смислата.'
        },
        {
          phrase: 'I could not agree more with the idea that shared experiences outweigh material possessions.',
          function: 'Strong agreement with human values',
          mk: 'Не би можел повеќе да се согласам со идејата дека споделените искуства вредат повеќе од материјалните добра.'
        }
      ],
      guidedQuestions: [
        'What is something that made you truly joyful recently that cost zero money?',
        'If you won one million euros tomorrow, what would be the first three things you do?',
        'Do you believe rich people have fewer problems or just different kinds of problems?'
      ],
      bestPracticeTip: {
        ruleTitle: 'Distinguishing Nuance & Degrees',
        description: 'Avoid black-and-white claims like "money is useless" or "money is everything". Use qualifiers like "up to a certain point", "largely depends on", "to some extent".',
        exampleFormula: 'Money is essential up to a baseline level; beyond that, human relationships determine happiness.'
      },
      usefulVocabulary: [
        { word: 'contentment', partOfSpeech: 'noun', mk: 'внатрешно задоволство / спокој', def: 'A state of happiness and satisfaction with one’s life.' },
        { word: 'threshold', partOfSpeech: 'noun', mk: 'праг / граница', def: 'The level or point at which you start to experience something.' },
        { word: 'hedonic', partOfSpeech: 'adj', mk: 'поврзан со задоволство', def: 'Relating to or characterized by pleasant sensations.' },
        { word: 'crippling', partOfSpeech: 'adj', mk: 'парализирачки / разорен', def: 'Causing a severe problem that makes it impossible to continue normally.' }
      ]
    },
    {
      id: 'card-4',
      number: 4,
      topic: 'Should Daily Homework Be Abolished?',
      category: 'School Life & Wellbeing',
      debateQuestion: 'Does daily homework enhance academic excellence, or does it merely exhaust students?',
      themeColor: 'sky',
      iconName: 'BookOpen',
      visualPrompt: 'A fatigued student slumped over piles of math worksheets late in the evening while a soccer ball and guitar rest untouched in the corner.',
      sceneImageDescription: 'Open textbook with highlighter and clock showing 11:30 PM, contrasting with an inviting sunny park outside the window.',
      proPoints: [
        'Students spend 6 to 8 hours in school; evenings should be reserved for family, sports, hobbies, and rest.',
        'Excessive homework causes burnout, chronic sleep deprivation, and diminishes love for learning.',
        'Countries like Finland assign minimal homework and consistently achieve world-class results.'
      ],
      conPoints: [
        'Repetition and independent practice solidify knowledge gained during short classroom lessons.',
        'Builds vital life habits: self-discipline, time management, and autonomous responsibility.',
        'Allows parents to observe what their children are learning and offer timely assistance.'
      ],
      keyPhrases: [
        {
          phrase: 'In my experience, endless worksheets lead to burnout rather than mastery.',
          function: 'Drawing from personal student life',
          mk: 'Од мое искуство, бесконечните домашни водат до прегореност наместо до мајсторство.'
        },
        {
          phrase: 'That being said, a modest amount of focused practice can reinforce key principles.',
          function: 'Conceding the value of practice',
          mk: 'И покрај тоа, скромна количина на фокусирана вежба може да ги зацврсти клучните принципи.'
        },
        {
          phrase: 'I am convinced that quality of learning matters substantially more than quantity of hours.',
          function: 'Emphasizing pedagogical quality',
          mk: 'Убеден сум дека квалитетот на учењето е суштински поважен од количината на часови.'
        },
        {
          phrase: 'What schools need is not an absolute ban, but a sensible, balanced cap on homework.',
          function: 'Proposing a pragmatic solution',
          mk: 'Она што им треба на училиштата не е тотална забрана, туку разумно, избалансирано ограничување.'
        }
      ],
      guidedQuestions: [
        'How much time do you typically spend on homework each night?',
        'Which subject gives the most homework, and does it help you understand better?',
        'If homework was completely eliminated, how would you spend your weekday evenings?'
      ],
      bestPracticeTip: {
        ruleTitle: 'Signposting Your Arguments',
        description: 'Use organizational signposts to make your speech easy to follow: "First and foremost...", "Furthermore...", "Lastly, looking at international examples...".',
        exampleFormula: 'First and foremost, sleep is vital. Second, sports matter. Ultimately, balance is key.'
      },
      usefulVocabulary: [
        { word: 'burnout', partOfSpeech: 'noun', mk: 'прегореност / исцрпеност', def: 'Physical or mental collapse caused by overwork or stress.' },
        { word: 'reinforce', partOfSpeech: 'verb', mk: 'зацврстува / поткрепува', def: 'Strengthen or support an object, idea, or learning pattern.' },
        { word: 'autonomous', partOfSpeech: 'adj', mk: 'автономен / самостоен', def: 'Acting independently or having the freedom to do so.' },
        { word: 'diminish', partOfSpeech: 'verb', mk: 'намалува / ослабува', def: 'Make or become less in size, intensity, or importance.' }
      ]
    },
    {
      id: 'card-5',
      number: 5,
      topic: 'Fast Fashion vs. Sustainable Living',
      category: 'Environment & Ethics',
      debateQuestion: 'Should cheap fast-fashion brands be heavily taxed and restricted to protect the planet?',
      themeColor: 'emerald',
      iconName: 'Sparkles',
      visualPrompt: 'A massive landfill of colorful discarded polyester clothing contrasted with a stylish vintage repair workshop where clothes are upcycled.',
      sceneImageDescription: 'Sewing machine, fabric scraps, and clothes hanger with a green leaf tag reading "Sustainable & Ethically Made".',
      proPoints: [
        'Fast fashion is responsible for massive water pollution, toxic dyes, and 10% of global carbon emissions.',
        'Massive textile waste: millions of tons of cheap synthetic clothing are burned or dumped into landfills yearly.',
        'Exploits underpaid garment workers in developing nations under hazardous factory conditions.'
      ],
      conPoints: [
        'Fast fashion allows working-class families and teens with limited budgets to afford modern clothing.',
        'Heavy environmental taxes would make clothes prohibitively expensive for low-income citizens.',
        'The industry employs millions of workers worldwide whose livelihoods depend on textile manufacturing.'
      ],
      keyPhrases: [
        {
          phrase: 'It seems to me that our disposable clothing culture has gotten entirely out of hand.',
          function: 'Stating a critical observation',
          mk: 'Ми се чини дека нашата култура на облека за една употреба излезе целосно од контрола.'
        },
        {
          phrase: 'I see where critics are coming from regarding affordability, but the planetary cost is catastrophic.',
          function: 'Politely balancing affordability vs ecology',
          mk: 'Разбирам од каде доаѓаат критичарите за достапноста, но цената за планетата е катастрофална.'
        },
        {
          phrase: 'Without a shadow of a doubt, buying fewer, higher-quality garments is the ethical choice.',
          function: 'Stating certainty without aggression',
          mk: 'Без сенка на сомнеж, купувањето помалку, но поквалитетни парчиња е етичкиот избор.'
        },
        {
          phrase: 'Instead of blaming consumers alone, governments must regulate fast-fashion supply chains.',
          function: 'Directing focus to systemic policy',
          mk: 'Наместо да ги обвинуваат само потрошувачите, владите мора да ги регулираат синџирите на снабдување.'
        }
      ],
      guidedQuestions: [
        'How often do you or your friends buy new clothes, and where do you shop?',
        'Have you ever shopped at a thrift store or swapped clothes with a friend?',
        'Would you be willing to pay 30% more for a shirt if it was guaranteed eco-friendly?'
      ],
      bestPracticeTip: {
        ruleTitle: 'The "Yes, But..." Diplomatic Bridge',
        description: 'Demonstrate maturity by validating the economic concern before introducing the environmental imperative.',
        exampleFormula: 'I acknowledge that cheap prices help teens on a budget, but when you look at planetary waste...'
      },
      usefulVocabulary: [
        { word: 'disposable', partOfSpeech: 'adj', mk: 'за еднократна употреба', def: 'Intended to be used once or for a short time and then thrown away.' },
        { word: 'landfill', partOfSpeech: 'noun', mk: 'депонија', def: 'A place to dispose of refuse and waste material by burying it.' },
        { word: 'textile', partOfSpeech: 'noun', mk: 'текстил / ткаенина', def: 'A type of cloth or woven fabric.' },
        { word: 'upcycle', partOfSpeech: 'verb', mk: 'реупотребува со повисока вредност', def: 'Reuse discarded objects or material in such a way as to create a product of higher quality.' }
      ]
    },
    {
      id: 'card-6',
      number: 6,
      topic: 'Video Games: Brain Sport or Waste of Time?',
      category: 'Culture & Entertainment',
      debateQuestion: 'Are video games a legitimate modern art form that sharpens reflexes, or an unhealthy waste of time?',
      themeColor: 'indigo',
      iconName: 'Gamepad2',
      visualPrompt: 'An esports tournament stage with collaborative strategists wearing headsets, juxtaposed with an isolated player skipping meals in a darkened room.',
      sceneImageDescription: 'Futuristic gaming controller with glowing LED accents beside headphones and a digital trophy.',
      proPoints: [
        'Improves spatial coordination, rapid problem-solving, reflexes, and strategic decision-making.',
        'Online cooperative games foster international teamwork, communication skills, and leadership.',
        'Video games represent a sophisticated medium of interactive storytelling, music, and visual art.'
      ],
      conPoints: [
        'Excessive sedentary screen time leads to poor physical fitness, posture issues, and eye strain.',
        'Can become addictive, causing students to neglect homework, sleep, and face-to-face social bonds.',
        'Some games normalize aggression or employ predatory micro-transactions designed like gambling.'
      ],
      keyPhrases: [
        {
          phrase: 'I take the view that gaming, in moderation, is a powerful cognitive workout.',
          function: 'Asserting a balanced viewpoint',
          mk: 'Застапувам став дека играњето, во умерени количини, е моќен тренинг за мозокот.'
        },
        {
          phrase: 'While critics dismiss games as mindless, modern titles require intense strategic analysis.',
          function: 'Defending against a common myth',
          mk: 'Иако критичарите ги отфрлаат игрите како бесмислени, модерните наслови бараат длабока стратегија.'
        },
        {
          phrase: 'At the same time, we cannot turn a blind eye to screen addiction among adolescents.',
          function: 'Acknowledging the addiction risk',
          mk: 'Во исто време, не смееме да замижиме пред зависноста од екрани кај адолесцентите.'
        },
        {
          phrase: 'To sum up, the problem lies not within the games themselves, but in how we regulate our time.',
          function: 'Concluding with personal responsibility',
          mk: 'Накратко, проблемот не лежи во самите игри, туку во тоа како го регулираме нашето време.'
        }
      ],
      guidedQuestions: [
        'What is your favorite video game, and what skills (if any) does it require?',
        'Do you consider professional esports athletes to be real athletes?',
        'How do you personally balance screen gaming with outdoor physical activity?'
      ],
      bestPracticeTip: {
        ruleTitle: 'Using Idiomatic Expressions to Sound Natural',
        description: 'Enrich your speech with B1 idioms like "turn a blind eye", "in moderation", "a double-edged sword" to demonstrate stylistic range.',
        exampleFormula: 'We should not turn a blind eye to health risks, yet in moderation, gaming builds cognitive agility.'
      },
      usefulVocabulary: [
        { word: 'sedentary', partOfSpeech: 'adj', mk: 'седечки / пасивен', def: 'Tending to spend much time seated; somewhat inactive.' },
        { word: 'cognitive', partOfSpeech: 'adj', mk: 'когнитивен / мисловен', def: 'Relating to mental processes of perception, memory, and judgment.' },
        { word: 'moderation', partOfSpeech: 'noun', mk: 'умереност', def: 'The avoidance of excess or extremes, especially in behavior.' },
        { word: 'predatory', partOfSpeech: 'adj', mk: 'предаторски / искористувачки', def: 'Seeking to exploit or oppress others for financial profit.' }
      ]
    },
    {
      id: 'card-7',
      number: 7,
      topic: 'Should Public Transport Be 100% Free?',
      category: 'Urban Life & Climate',
      debateQuestion: 'Should cities make all public buses, trains, and trams free of charge for all citizens?',
      themeColor: 'teal',
      iconName: 'Compass',
      visualPrompt: 'Gridlocked smoggy highway packed with single-occupant cars contrasted with a sleek, clean electric city bus with passengers reading and smiling.',
      sceneImageDescription: 'Modern electric city bus arriving at an eco-friendly green shelter with transit map and bicycle racks.',
      proPoints: [
        'Encourages commuters to leave cars at home, slashing traffic congestion and urban greenhouse gases.',
        'Ensures social equity: low-income workers, students, and pensioners can travel freely to jobs and school.',
        'Eliminates expensive ticket machines, gates, inspection staff, and fare evasion fines.'
      ],
      conPoints: [
        'City budgets would be severely strained, potentially leading to higher property and income taxes.',
        'Without ticket revenue, transit networks might struggle to maintain clean vehicles and punctual schedules.',
        'Overcrowded buses might deter passengers who value comfort and reliability above free tickets.'
      ],
      keyPhrases: [
        {
          phrase: 'I am a strong advocate for free public transport as a climate-crisis emergency measure.',
          function: 'Expressing principled advocacy',
          mk: 'Јас сум силен застапник за бесплатен јавен превоз како итна мерка за климатската криза.'
        },
        {
          phrase: 'You have a valid point regarding the immense tax cost, but the environmental dividend is immense.',
          function: 'Conceding cost while asserting ROI',
          mk: 'Имате валидна поента за огромниот трошок од даноци, но еколошката придобивка е огромна.'
        },
        {
          phrase: 'From an economic standpoint, cleaner air and fewer traffic accidents save millions in healthcare.',
          function: 'Introducing economic evidence',
          mk: 'Од економска гледна точка, почистиот воздух и помалку сообраќајки штедат милиони во здравството.'
        },
        {
          phrase: 'Ultimately, we cannot afford to treat public mobility as a luxury.',
          function: 'Making a memorable closing punchline',
          mk: 'На крајот, не можеме да си дозволиме да го третираме јавниот превоз како луксуз.'
        }
      ],
      guidedQuestions: [
        'How do you travel to school each morning? Is public transit easy to use in your town?',
        'Do you think people would stop driving cars if the bus was free and arrived every 5 minutes?',
        'In Luxembourg, public transit is totally free. Would that work in your country?'
      ],
      bestPracticeTip: {
        ruleTitle: 'The "Cost vs. Benefit" Analytical Angle',
        description: 'When debating civic proposals, contrast the financial expense against the long-term societal and environmental benefits.',
        exampleFormula: 'While initial tax investment is high, the return in clean air and mobility is far greater.'
      },
      usefulVocabulary: [
        { word: 'congestion', partOfSpeech: 'noun', mk: 'сообраќаен метеж', def: 'The state of being congested with traffic and blocked roads.' },
        { word: 'fare evasion', partOfSpeech: 'noun', mk: 'патување без карта / шверцување', def: 'The act of traveling on public transit without paying the required fare.' },
        { word: 'mobility', partOfSpeech: 'noun', mk: 'мобилност / подвижност', def: 'The ability to move or be moved freely and easily.' },
        { word: 'dividend', partOfSpeech: 'noun', mk: 'придобивка / корист', def: 'A benefit from an action or policy over time.' }
      ]
    },
    {
      id: 'card-8',
      number: 8,
      topic: 'Online Distance Learning vs. Physical Classrooms',
      category: 'The Future of Education',
      debateQuestion: 'Will online distance learning ever completely replace physical schools, and would that be desirable?',
      themeColor: 'cyan',
      iconName: 'GraduationCap',
      visualPrompt: 'A student learning comfortably from home with dual monitors and coffee, contrasted with a vibrant physical classroom buzzing with peer collaboration and laughter.',
      sceneImageDescription: 'Split frame of a virtual video call gallery on a tablet versus a school science laboratory team working together.',
      proPoints: [
        'Unmatched flexibility: students can learn at their own pace, pause lectures, and review difficult concepts.',
        'Democratizes education: access to world-renowned professors and universities regardless of geography.',
        'Eliminates long, exhausting daily commutes and allows customized comfortable study environments.'
      ],
      conPoints: [
        'Deprives young people of vital socialization, empathy, body language, and spontaneous playground friendships.',
        'Difficult for younger students to maintain self-motivation without direct teacher presence and structure.',
        'Practical hands-on subjects like chemistry labs, physical education, and theater cannot be duplicated on screen.'
      ],
      keyPhrases: [
        {
          phrase: 'It is my belief that digital education is phenomenal as a supplement, but inadequate as a total substitute.',
          function: 'Articulating a clear thesis',
          mk: 'Верувам дека дигиталното образование е феноменално како додаток, но несоодветно како целосна замена.'
        },
        {
          phrase: 'One cannot underestimate the psychological importance of face-to-face peer camaraderie.',
          function: 'Highlighting human connection',
          mk: 'Не може да се потцени психолошката важност на другарството лице в лице.'
        },
        {
          phrase: 'Having said that, distance learning has transformed opportunities for students in rural areas.',
          function: 'Recognizing global accessibility',
          mk: 'И покрај тоа, учењето на далечина ги трансформираше можностите за учениците во руралните средини.'
        },
        {
          phrase: 'In conclusion, a hybrid model that blends digital autonomy with classroom warmth is the ideal future.',
          function: 'Proposing a hybrid synthesis',
          mk: 'Како заклучок, хибриден модел кој ја спојува дигиталната автономија со училишната топлина е идеалната иднина.'
        }
      ],
      guidedQuestions: [
        'How did you experience distance learning during lockdown periods?',
        'Do you focus better when sitting at home alone or in a room surrounded by peers?',
        'What is something a computer screen can never teach a teenager that a human teacher can?'
      ],
      bestPracticeTip: {
        ruleTitle: 'Proposing a "Middle Ground" / Synthesis',
        description: 'Advanced debaters don’t just pick side A or side B; they propose an intelligent synthesis (like "the hybrid model") that captures the best of both.',
        exampleFormula: 'Rather than choosing between extremes, the most effective path forward is a hybrid solution.'
      },
      usefulVocabulary: [
        { word: 'camaraderie', partOfSpeech: 'noun', mk: 'другарство / пријателска поврзаност', def: 'Mutual trust and friendship among people who spend time together.' },
        { word: 'supplement', partOfSpeech: 'noun/verb', mk: 'додаток / надополнување', def: 'Something that completes or enhances something else when added to it.' },
        { word: 'substitute', partOfSpeech: 'noun/verb', mk: 'замена', def: 'A person or thing acting or serving in place of another.' },
        { word: 'hybrid', partOfSpeech: 'adj', mk: 'хибриден / комбиниран', def: 'Combining elements of two different systems into one.' }
      ]
    },
    {
      id: 'card-9',
      number: 9,
      topic: 'Smartphones in School: Complete Ban or Digital Tool?',
      category: 'School Culture & Policy',
      debateQuestion: 'Should smartphones be entirely banned from school premises from morning bell to dismissal?',
      themeColor: 'orange',
      iconName: 'ShieldAlert',
      visualPrompt: 'A secure phone locker at school reception where phones are deposited, contrasted with students laughing and playing cards during recess.',
      sceneImageDescription: 'School locker with locked smartphone pouches next to an active classroom chalkboard with books.',
      proPoints: [
        'Removes constant notifications, vibration alerts, and temptation to text under desks during class.',
        'Prevents covert photography, unauthorized social media filming, and classroom cyberbullying.',
        'Encourages real spoken banter, eye contact, and physical sports during recess intervals.'
      ],
      conPoints: [
        'Phones are powerful mini-computers that can be used for rapid translation, research, and interactive polls.',
        'Parents want an immediate direct communication line with their children in case of family emergencies.',
        'Banning them fails to teach teens self-regulation and healthy digital discipline for the real adult world.'
      ],
      keyPhrases: [
        {
          phrase: 'I lean towards the view that schools should be phone-free zones during instructional hours.',
          function: 'Expressing a moderate leaning',
          mk: 'Се наклонувам кон ставот дека училиштата треба да бидат зони без телефони за време на наставата.'
        },
        {
          phrase: 'While I understand parental anxiety regarding emergencies, school offices are always accessible.',
          function: 'Rebutting a common counter-argument',
          mk: 'Иако ја разбирам родителската загриженост за итни случаи, училишните канцеларии се секогаш достапни.'
        },
        {
          phrase: 'The evidence is overwhelmingly clear: when phones vanish, attention spans and test scores rise.',
          function: 'Citing empirical rationale',
          mk: 'Доказите се кристално јасни: кога телефоните ги нема, концентрацијата и оценките растат.'
        },
        {
          phrase: 'To put it bluntly, students deserve six hours of quiet focus free from algorithmic interruptions.',
          function: 'Delivering a decisive final point',
          mk: 'Да бидам директен, учениците заслужуваат шест часа мирен фокус без алгоритмички прекини.'
        }
      ],
      guidedQuestions: [
        'What is your school’s current rule about mobile phones, and do students respect it?',
        'Have you ever felt distracted by a phone buzzing in your pocket while taking an exam?',
        'Do you think students talk to each other more during breaks if phones are not allowed?'
      ],
      bestPracticeTip: {
        ruleTitle: 'Hedging vs. Directness',
        description: 'Notice the difference between tentative hedging ("I lean towards the view that...") and crisp emphasis ("To put it bluntly..."). Use hedging to open, and directness to conclude.',
        exampleFormula: 'Initially: "I lean towards the idea..." Concluding: "To put it bluntly, focus requires calm."'
      },
      usefulVocabulary: [
        { word: 'premises', partOfSpeech: 'noun plural', mk: 'простории / училиштен круг', def: 'A building and its surrounding land considered as property.' },
        { word: 'covert', partOfSpeech: 'adj', mk: 'таен / скришен', def: 'Not openly acknowledged or displayed; secret.' },
        { word: 'self-regulation', partOfSpeech: 'noun', mk: 'саморегулација / самоконтрола', def: 'The ability to monitor and manage one’s energy, emotions, thoughts, and behaviors.' },
        { word: 'instructional', partOfSpeech: 'adj', mk: 'наставен / едукативен', def: 'Relating to teaching or educational instruction.' }
      ]
    },
    {
      id: 'card-10',
      number: 10,
      topic: 'Space Exploration: Essential Odyssey or Waste of Billions?',
      category: 'Science, Humanity & The Future',
      debateQuestion: 'Should humanity spend billions of dollars on Mars missions when urgent crises exist on Earth?',
      themeColor: 'fuchsia',
      iconName: 'Rocket',
      visualPrompt: 'A powerful rocket ascending toward a starry nebula with the red surface of Mars in view, juxtaposed with emergency climate aid and solar panels on planet Earth.',
      sceneImageDescription: 'Deep space telescope capturing spiral galaxies beside solar arrays and environmental scientists working in nature.',
      proPoints: [
        'Space R&D generates spin-off technologies that revolutionize Earth life: satellite GPS, solar cells, water filters, and MRI scanners.',
        'Secures long-term human survival as an insurance policy against planetary extinction events.',
        'Inspires the next generation of scientists, engineers, and dreamers to push the boundaries of knowledge.'
      ],
      conPoints: [
        'Earth is suffering from acute emergencies: extreme climate disasters, hunger, clean water scarcity, and poverty.',
        'Billions invested in rocket fuel could fund renewable energy grids, reforestation, and global vaccination programs now.',
        'Mars is an inhospitable, radiation-soaked wasteland; preserving Earth’s biosphere must be priority number one.'
      ],
      keyPhrases: [
        {
          phrase: 'From a long-term cosmic perspective, reaching for the stars ensures the survival of our species.',
          function: 'Opening with existential grandeur',
          mk: 'Од долгорочна космичка перспектива, посегањето кон ѕвездите го осигурува опстанокот на нашиот вид.'
        },
        {
          phrase: 'On the other hand, it seems morally questionable to prioritize Mars when our home planet is burning.',
          function: 'Posing an ethical dilemma',
          mk: 'Од друга страна, делува морално сомнително да му дадеме приоритет на Марс додека нашата планета гори.'
        },
        {
          phrase: 'It is worth bearing in mind that space exploration budgets are a tiny fraction of global military spending.',
          function: 'Providing comparative perspective',
          mk: 'Вреди да се има предвид дека буџетите за вселена се само мал дел од глобалните воени трошоци.'
        },
        {
          phrase: 'In the grand scheme of things, we do not need to choose between Earth and the cosmos; we can pursue both.',
          function: 'Unifying vision for the future',
          mk: 'Во пошироката слика на нештата, не мора да избираме меѓу Земјата и космосот; можеме да ги следиме двете.'
        }
      ],
      guidedQuestions: [
        'If you were offered a one-way ticket to live in a colony on Mars, would you accept?',
        'Which planetary invention originally created for astronauts do you find most useful on Earth?',
        'Do you think private billionaires or international public agencies should lead space missions?'
      ],
      bestPracticeTip: {
        ruleTitle: 'Putting Things in Proportion (The Comparative Counter)',
        description: 'When people say "Space is too expensive", compare it to other expenditures: "Space costs less than 0.5% of what governments spend on defense." This adds strong persuasive power.',
        exampleFormula: 'While billions sounds enormous, in proportion to military budgets, space science is modest.'
      },
      usefulVocabulary: [
        { word: 'biosphere', partOfSpeech: 'noun', mk: 'биосфера', def: 'The regions of the surface, atmosphere, and hydrosphere of the earth occupied by living organisms.' },
        { word: 'spin-off', partOfSpeech: 'noun', mk: 'нус-производ / дополнителен пронајдок', def: 'A product that develops from another more primary program or research.' },
        { word: 'inhospitable', partOfSpeech: 'adj', mk: 'негостољубив / суров', def: 'An environment harsh and difficult to live in.' },
        { word: 'scarcity', partOfSpeech: 'noun', mk: 'недостиг / оскудица', def: 'The state of being scarce or in short supply; shortage.' }
      ]
    }
  ],
  bestPracticeStrategies: [
    {
      id: 'strat-1',
      title: 'The P.E.E. Structure',
      badge: 'Golden Rule #1',
      principle: 'Point + Explanation + Example: The three-step formula that turns any opinion into a persuasive speech.',
      mkPrinciple: 'Поента + Објаснување + Пример: Златната тричекорна формула за убедлив и јасен говор.',
      steps: [
        {
          step: 'P - Point',
          desc: 'State your central assertion in one concise, unmistakable sentence.',
          example: '"In my view, homework should be limited to 30 minutes a day."'
        },
        {
          step: 'E - Explanation',
          desc: 'Explain the reason and logic behind your point (the "Why").',
          example: '"This is because students need adequate sleep and physical activity to consolidate learning."'
        },
        {
          step: 'E - Example',
          desc: 'Provide a real-world illustration, personal anecdote, or statistical fact.',
          example: '"For instance, schools in Finland assign almost no homework, yet rank among the highest globally."'
        }
      ],
      doAndDont: {
        doText: 'Back up every single claim with a concrete reason or relatable example.',
        dontText: 'Do not just repeat "I think it’s good because I like it" without explanation.'
      }
    },
    {
      id: 'strat-2',
      title: 'Diplomatic Disagreement (Conceding Before Countering)',
      badge: 'Diplomacy & Tact',
      principle: 'Never attack your debate partner personally. Validate their argument before introducing your counter-perspective.',
      mkPrinciple: 'Дипломатско несогласување: Прво потврдете ја поентата на соговорникот, па потоа претставете го вашиот контра-аргумент.',
      steps: [
        {
          step: 'Step 1: Validate',
          desc: 'Acknowledge that their perspective has merit.',
          example: '"I see what you mean regarding the financial cost..."'
        },
        {
          step: 'Step 2: Pivot',
          desc: 'Use a polite transitional bridge (however, on the flip side, having said that).',
          example: '"...however, on the flip side of the coin..."'
        },
        {
          step: 'Step 3: Rebut',
          desc: 'Present your alternative analysis smoothly.',
          example: '"...the long-term savings in healthcare and clean air far exceed the initial investment."'
        }
      ],
      doAndDont: {
        doText: 'Use "I understand where you are coming from, but have you considered...?"',
        dontText: 'Never say "You are completely wrong!" or "That makes no sense!"'
      }
    },
    {
      id: 'strat-3',
      title: 'Signposting & Structuring',
      badge: 'Clarity & Flow',
      principle: 'Act like a tour guide for your listeners by giving them road signs that show where your speech is going.',
      mkPrinciple: 'Патокази во говорот: Водете ги слушателите низ вашите мисли со јасни сигнални фрази.',
      steps: [
        {
          step: 'Starting',
          desc: 'Signal your initial argument.',
          example: '"First and foremost...", "To kick off the discussion..."'
        },
        {
          step: 'Adding Weight',
          desc: 'Stack supporting evidence.',
          example: '"Not only that, but...", "Equally important is...", "Furthermore..."'
        },
        {
          step: 'Concluding',
          desc: 'Wrap up your stance conclusively.',
          example: '"All things considered...", "Weighing both sides, I firmly conclude that..."'
        }
      ],
      doAndDont: {
        doText: 'Organize your points sequentially: Point 1, Point 2, Conclusion.',
        dontText: 'Do not jump erratically between unrelated thoughts without transitions.'
      }
    },
    {
      id: 'strat-4',
      title: 'Buying Thinking Time (Fluency Fillers)',
      badge: 'Fluency Mastery',
      principle: 'Replace awkward dead silence or "ummm... uhhh..." with sophisticated spoken hesitation formulas.',
      mkPrinciple: 'Купување време за размислување: Заменете ја непријатната тишина со природни фрази за размислување.',
      steps: [
        {
          step: 'Compliment the Prompt',
          desc: 'Acknowledge the depth of the question while organizing thoughts.',
          example: '"That is a thought-provoking question, actually..."'
        },
        {
          step: 'Reframing the Idea',
          desc: 'Slow down and set the stage.',
          example: '"Let me put it this way...", "If you look at it from another angle..."'
        },
        {
          step: 'Delivering the Thought',
          desc: 'Begin your synthesized answer with poise.',
          example: '"What I am essentially trying to say is..."'
        }
      ],
      doAndDont: {
        doText: 'Pause with confident body language and use thoughtful hesitation phrases.',
        dontText: 'Do not panic or rush into an incoherent answer just to fill the silence.'
      }
    },
    {
      id: 'strat-5',
      title: 'Nuance & Hedging (Avoiding Extremes)',
      badge: 'B1+ Sophistication',
      principle: 'Mature debaters avoid absolute claims like "everyone hates this" or "it will definitely fail". Use qualifiers and modal verbs.',
      mkPrinciple: 'Нијансирање: Избегнувајте апсолутни тврдења; користете умерени модални глаголи и нијанси.',
      steps: [
        {
          step: 'Modals & Probability',
          desc: 'Moderate your certainty.',
          example: 'Instead of "It causes addiction", use "It can tend to foster addictive tendencies."'
        },
        {
          step: 'Conditional Scenarios',
          desc: 'Acknowledge varying circumstances.',
          example: '"It largely depends on the individual circumstances and age group."'
        },
        {
          step: 'Subjective Framing',
          desc: 'Frame assertions as your perspective rather than universal law.',
          example: '"In my view...", "It seems to me that...", "From what I have observed..."'
        }
      ],
      doAndDont: {
        doText: 'Use qualifiers: "tend to", "often", "to a great extent", "in many instances".',
        dontText: 'Avoid absolute words like "always", "never", "everyone", "impossible".'
      }
    }
  ]
};

export const LESSON_17_DEBATE_PHRASES_CONFIG: Lesson17DebatePhrasesConfig = {
  title: 'Debate & Opinion Phrases Matrix',
  subtitle: '20 authentic B1+ expressions categorized by functional purpose to elevate your spoken argumentation.',
  instructions: 'Browse expressions with Macedonian equivalents, listen to audio models, and test your diplomatic debate skills in the scenario quiz.',
  phrases: [
    // Opinion
    {
      id: 'ph-1',
      phrase: 'In my honest opinion...',
      category: 'opinion',
      categoryLabel: 'Expressing Opinion',
      formality: 'standard',
      mkTranslation: 'Според моето искрено мислење...',
      exampleSentence: 'In my honest opinion, schools should emphasize creative problem-solving over memorization.',
      tip: 'Classic, natural opening for stating a personal evaluation.'
    },
    {
      id: 'ph-2',
      phrase: 'From my perspective...',
      category: 'opinion',
      categoryLabel: 'Expressing Opinion',
      formality: 'standard',
      mkTranslation: 'Од моја перспектива / Од мој агол...',
      exampleSentence: 'From my perspective, social media creates more social isolation than genuine bonding.',
      tip: 'Highlights that you recognize other perspectives may also exist.'
    },
    {
      id: 'ph-3',
      phrase: 'As far as I am concerned...',
      category: 'opinion',
      categoryLabel: 'Expressing Opinion',
      formality: 'standard',
      mkTranslation: 'Што се однесува до мене...',
      exampleSentence: 'As far as I am concerned, public transport should be entirely free for students and seniors.',
      tip: 'Strong personal conviction without sounding arrogant.'
    },
    {
      id: 'ph-4',
      phrase: 'I firmly believe that...',
      category: 'opinion',
      categoryLabel: 'Expressing Opinion',
      formality: 'formal',
      mkTranslation: 'Цврсто верувам дека...',
      exampleSentence: 'I firmly believe that protecting our biosphere is more urgent than colonizing Mars.',
      tip: 'High-impact phrase for expressing core values and ethical convictions.'
    },

    // Agreement
    {
      id: 'ph-5',
      phrase: 'I could not agree more.',
      category: 'agreement',
      categoryLabel: 'Expressing Agreement',
      formality: 'standard',
      mkTranslation: 'Не би можел повеќе да се согласам (целосно се согласувам).',
      exampleSentence: 'You said sleep is crucial for academic success, and I could not agree more.',
      tip: 'The ultimate formula for 100% enthusiastic agreement.'
    },
    {
      id: 'ph-6',
      phrase: 'You have hit the nail on the head.',
      category: 'agreement',
      categoryLabel: 'Expressing Agreement',
      formality: 'casual',
      mkTranslation: 'Ја погоди суштината право во центар.',
      exampleSentence: 'When you pointed out algorithm addiction, you hit the nail on the head.',
      tip: 'Vivid idiom indicating your partner identified the exact core issue.'
    },
    {
      id: 'ph-7',
      phrase: 'You have made a very valid point there.',
      category: 'agreement',
      categoryLabel: 'Expressing Agreement',
      formality: 'standard',
      mkTranslation: 'Направивте многу валидна поента.',
      exampleSentence: 'You have made a very valid point regarding the heavy tax burden on small businesses.',
      tip: 'Respectful acknowledgment of strong logic from the other speaker.'
    },
    {
      id: 'ph-8',
      phrase: 'I see eye to eye with you on this.',
      category: 'agreement',
      categoryLabel: 'Expressing Agreement',
      formality: 'standard',
      mkTranslation: 'Целосно се согласувам со тебе за ова (гледаме со исти очи).',
      exampleSentence: 'We definitely see eye to eye on the benefits of regular physical exercise for teens.',
      tip: 'Great collaborative idiom practiced since Lesson 4.'
    },

    // Disagreement
    {
      id: 'ph-9',
      phrase: 'I see what you mean, but...',
      category: 'disagreement',
      categoryLabel: 'Polite Disagreement',
      formality: 'standard',
      mkTranslation: 'Гледам што сакаш да кажеш, но...',
      exampleSentence: 'I see what you mean about saving money, but cheap fast fashion destroys our rivers.',
      tip: 'The gold standard of courteous conversational disagreement.'
    },
    {
      id: 'ph-10',
      phrase: 'I am afraid I have to disagree.',
      category: 'disagreement',
      categoryLabel: 'Polite Disagreement',
      formality: 'formal',
      mkTranslation: 'Се плашам дека мора да не се согласам.',
      exampleSentence: 'I am afraid I have to disagree with the proposal to ban smartphones entirely.',
      tip: 'Polite British hedging formula using "I am afraid" to soften dissent.'
    },
    {
      id: 'ph-11',
      phrase: 'I am not so sure about that.',
      category: 'disagreement',
      categoryLabel: 'Polite Disagreement',
      formality: 'standard',
      mkTranslation: 'Не сум баш сигурен за тоа.',
      exampleSentence: 'You claim video games are pure waste of time, but I am not so sure about that.',
      tip: 'Gently casts doubt on an extreme statement without direct hostility.'
    },
    {
      id: 'ph-12',
      phrase: 'With all due respect, that overlooks...',
      category: 'disagreement',
      categoryLabel: 'Polite Disagreement',
      formality: 'formal',
      mkTranslation: 'Со сета почит, тоа го занемарува фактот дека...',
      exampleSentence: 'With all due respect, that overlooks the mental health crisis caused by excessive homework.',
      tip: 'Formal debate phrase signaling strong intellectual pushback.'
    },

    // Countering
    {
      id: 'ph-13',
      phrase: 'While it is true that..., we must also consider...',
      category: 'countering',
      categoryLabel: 'Conceding & Countering',
      formality: 'formal',
      mkTranslation: 'Иако е вистина дека..., мора да земеме предвид и...',
      exampleSentence: 'While it is true that Mars exploration is thrilling, we must also consider climate emergencies.',
      tip: 'Showcases advanced B1+ balanced argumentation.'
    },
    {
      id: 'ph-14',
      phrase: 'On the flip side of the coin...',
      category: 'countering',
      categoryLabel: 'Conceding & Countering',
      formality: 'standard',
      mkTranslation: 'Од друга страна на паричката...',
      exampleSentence: 'On the flip side of the coin, distance learning provides flexibility for students living in remote towns.',
      tip: 'Vivid transitional idiom meaning "on the other hand".'
    },
    {
      id: 'ph-15',
      phrase: 'Having said that...',
      category: 'countering',
      categoryLabel: 'Conceding & Countering',
      formality: 'standard',
      mkTranslation: 'Сепак, и покрај тоа што го кажав...',
      exampleSentence: 'Phones can be distracting. Having said that, they are also extraordinary research tools.',
      tip: 'Smooth bridge to introduce an unexpected contrasting perspective.'
    },
    {
      id: 'ph-16',
      phrase: 'Looking at the bigger picture...',
      category: 'countering',
      categoryLabel: 'Conceding & Countering',
      formality: 'standard',
      mkTranslation: 'Гледајќи ја пошироката слика...',
      exampleSentence: 'Looking at the bigger picture, small investments in free public transit yield massive healthcare dividends.',
      tip: 'Steps back from trivial details to remind the listener of long-term vision.'
    },

    // Thinking Time
    {
      id: 'ph-17',
      phrase: 'That is a thought-provoking question...',
      category: 'thinking_time',
      categoryLabel: 'Buying Thinking Time',
      formality: 'formal',
      mkTranslation: 'Тоа е прашање што навистина поттикнува на размислување...',
      exampleSentence: 'That is a thought-provoking question, because both sides have valid economic justifications.',
      tip: 'Buys 3 to 5 seconds of precious preparation time while sounding intelligent.'
    },
    {
      id: 'ph-18',
      phrase: 'Let me put it this way...',
      category: 'thinking_time',
      categoryLabel: 'Buying Thinking Time',
      formality: 'standard',
      mkTranslation: 'Дозволи ми да го објаснам вака...',
      exampleSentence: 'Let me put it this way: AI is like an electric bicycle—it helps you pedal, but you still steer.',
      tip: 'Signals that an illustrative analogy or simpler explanation is coming.'
    },
    {
      id: 'ph-19',
      phrase: 'What I am trying to say is...',
      category: 'thinking_time',
      categoryLabel: 'Buying Thinking Time',
      formality: 'standard',
      mkTranslation: 'Она што се обидувам да го кажам е...',
      exampleSentence: 'What I am trying to say is that technology itself is neutral; human behavior makes it toxic or useful.',
      tip: 'Refocuses your core argument after a complex sentence.'
    },
    {
      id: 'ph-20',
      phrase: 'To be completely frank...',
      category: 'thinking_time',
      categoryLabel: 'Buying Thinking Time',
      formality: 'standard',
      mkTranslation: 'Да бидам целосно искрен / отворен...',
      exampleSentence: 'To be completely frank, most students only do homework late at night because of poor time planning.',
      tip: 'Builds authentic intimacy and honesty with your conversation partner.'
    }
  ],
  practiceQuiz: [
    {
      id: 'quiz-1',
      scenario: 'Your classmate says: "Anyone who buys fast fashion is completely careless about the planet!" You want to disagree politely and explain that poor families cannot afford expensive organic brands.',
      context: 'Debate on Sustainable Fashion',
      prompt: 'Which response represents the most diplomatic and mature debate technique?',
      options: [
        '"You are being arrogant and cruel to low-income people."',
        '"I see where you are coming from, but that overlooks the fact that many families on tight budgets simply cannot afford luxury eco-brands."',
        '"That makes no sense at all; fast fashion is the greatest invention ever."',
        '"Whatever, I buy whatever clothes I like and nobody can stop me."'
      ],
      correctIndex: 1,
      explanation: 'Option 2 validates the speaker’s environmental concern first ("I see where you are coming from") before introducing the socioeconomic reality diplomatically.',
      diplomaticFeedback: 'Excellent! Conceding before countering prevents interpersonal conflict and keeps the debate focused on facts.'
    },
    {
      id: 'quiz-2',
      scenario: 'The teacher asks your opinion on whether AI should be banned in high schools. You need 3 seconds to gather your thoughts before answering.',
      context: 'Classroom Spoken Discussion',
      prompt: 'Which phrase buys thinking time effectively while maintaining high fluency?',
      options: [
        '"Uhhhh... wait teacher, my brain is empty right now, give me 5 minutes."',
        '"That is a thought-provoking question... In my honest opinion, education should teach ethical usage rather than impose an outright ban."',
        '"I don’t know, ask someone else."',
        '"Yes. AI good."'
      ],
      correctIndex: 1,
      explanation: '"That is a thought-provoking question..." buys 3 to 4 seconds to structure your thoughts and demonstrates conversational poise.',
      diplomaticFeedback: 'Spot on! Fluency fillers are used by professional speakers and diplomats worldwide.'
    },
    {
      id: 'quiz-3',
      scenario: 'Your debate opponent claims: "Playing video games has zero educational benefits and ruins students\' brains entirely."',
      context: 'Esports & Gaming Debate',
      prompt: 'How do you introduce a balanced counter-argument citing cognitive coordination?',
      options: [
        '"Shut up, gaming is better than reading books."',
        '"While it is true that excessive screen time is unhealthy, research clearly demonstrates that cooperative games improve spatial coordination and team strategy."',
        '"I agree 100%, games are totally evil."',
        '"You probably don’t play games because you are bad at them."'
      ],
      correctIndex: 1,
      explanation: 'Option 2 acknowledges the risk of excess screen time first, then presents evidence about spatial coordination and teamwork.',
      diplomaticFeedback: 'Brilliant! The "While it is true that... research demonstrates..." structure is a benchmark B1+ move.'
    },
    {
      id: 'quiz-4',
      scenario: 'Your partner makes an outstanding point: "If public transport was completely free, traffic jams would decrease and city air would become cleaner immediately."',
      context: 'Urban Transit Debate',
      prompt: 'Which phrase signals enthusiastic, 100% agreement with their reasoning?',
      options: [
        '"I am afraid I have to disagree."',
        '"You have made a very valid point, and I could not agree more with that assessment."',
        '"On the flip side of the coin, that is boring."',
        '"Maybe, but who cares about clean air?"'
      ],
      correctIndex: 1,
      explanation: '"I could not agree more" is the highest praise of total alignment in English conversation.',
      diplomaticFeedback: 'Perfect! Pairing "valid point" with "could not agree more" sounds natural and confident.'
    },
    {
      id: 'quiz-5',
      scenario: 'You are wrapping up a 2-minute speech on smartphones in schools. You want to synthesize your arguments into one decisive conclusion.',
      context: 'Speech Conclusion',
      prompt: 'Which signpost best announces your final synthesized takeaway?',
      options: [
        '"First and foremost, let me introduce myself."',
        '"All things considered, a policy of distraction-free classrooms during instructional hours offers the ideal balance between focus and digital maturity."',
        '"Ummm, that is everything I guess."',
        '"Anyway, moving on to another topic that has nothing to do with phones..."'
      ],
      correctIndex: 1,
      explanation: '"All things considered..." alerts the audience that you are weaving all previous arguments into a final conclusive recommendation.',
      diplomaticFeedback: 'Outstanding! Strong signposting leaves a lasting, positive impression on listeners.'
    }
  ]
};

export const LESSON_17_SPEAKING_STUDIO_CONFIG: Lesson17SpeakingStudioConfig = {
  title: 'Speaking Studio & Practice Monologue',
  subtitle: 'Put best practices into action: pick a card, set the timer, speak your argument, and record your speech notes.',
  instructions: 'Select your stance (Agree / Disagree), use at least 3 target debate phrases, apply the P.E.E. formula, and practice continuous speaking.',
  timeChallengeOptions: [30, 60, 90, 120],
  evaluationRubric: [
    {
      criterion: 'Clarity of Stance & Thesis',
      mkCriterion: 'Јасност на ставот и тезата',
      target: 'Clearly articulates whether they agree, disagree, or take a balanced nuanced position.'
    },
    {
      criterion: 'The P.E.E. Formula Usage',
      mkCriterion: 'Примена на P.E.E. формулата (Поента + Објаснување + Пример)',
      target: 'Supports opinions with logical explanation and at least one concrete real-life example.'
    },
    {
      criterion: 'Target Debate Expressions (Min. 3)',
      mkCriterion: 'Користење на најмалку 3 целни дебатни фрази',
      target: 'Naturally incorporates phrases like "In my honest opinion", "On the flip side", "Having said that".'
    },
    {
      criterion: 'Fluency & Diplomatic Tone',
      mkCriterion: 'Течност на говор и дипломатски тон',
      target: 'Speaks continuously for the selected timer duration with polite, respectful vocabulary.'
    }
  ]
};

export const UNIT_17_CURRICULUM: CurriculumUnit = {
  id: 'unit17',
  title: 'Unit 1 Lesson 17: Speaking, Debating & Expressing Opinions',
  subtitle: '10 визуелни карти за говор, дебата и искажување мислење (Gateway B1+ Speaking & Debate Masterclass)',
  level: 'B1+ Intermediate',
  sorting: {
    title: 'Debate Function Classifier',
    instructions: 'Sort debate expressions into their correct functional category (Opinion, Polite Disagreement, Conceding & Countering, or Buying Time).',
    categories: [
      { id: 'cat-opinion', label: 'Expressing Opinion', description: 'Stating what you personally think or believe' },
      { id: 'cat-disagree', label: 'Polite Disagreement', description: 'Challenging an idea with courtesy and tact' },
      { id: 'cat-counter', label: 'Conceding & Countering', description: 'Acknowledging a point before introducing contrast' },
      { id: 'cat-filler', label: 'Buying Thinking Time', description: 'Hesitation formulas that maintain spoken fluency' }
    ],
    words: [
      { id: 'sw-1', word: 'In my honest opinion...', category: 'cat-opinion' },
      { id: 'sw-2', word: 'From my perspective...', category: 'cat-opinion' },
      { id: 'sw-3', word: 'I firmly believe that...', category: 'cat-opinion' },
      { id: 'sw-4', word: 'I see what you mean, but...', category: 'cat-disagree' },
      { id: 'sw-5', word: 'I am afraid I have to disagree.', category: 'cat-disagree' },
      { id: 'sw-6', word: 'With all due respect, that overlooks...', category: 'cat-disagree' },
      { id: 'sw-7', word: 'While it is true that..., we must also...', category: 'cat-counter' },
      { id: 'sw-8', word: 'On the flip side of the coin...', category: 'cat-counter' },
      { id: 'sw-9', word: 'Having said that...', category: 'cat-counter' },
      { id: 'sw-10', word: 'That is a thought-provoking question...', category: 'cat-filler' },
      { id: 'sw-11', word: 'Let me put it this way...', category: 'cat-filler' },
      { id: 'sw-12', word: 'What I am trying to say is...', category: 'cat-filler' }
    ]
  },
  reading: {
    heading: 'The Architecture of Civil Debate: How Great Orators Win Minds Without Shouting',
    subheading: 'Mastering the psychological art of constructive disagreement and active listening in B1+ English',
    options: ['Constructive Disagreement', 'Empirical Evidence', 'Active Listening', 'The P.E.E. Structure'],
    paragraphs: [
      {
        id: 'p1',
        colorName: 'Violet',
        badgeBg: 'bg-violet-600 text-white',
        badgeText: 'Oratory Core',
        gapKey: 'g1',
        textBefore: 'In an era dominated by rapid online arguments and polarized comment sections, true linguistic mastery is defined by the capacity for',
        targetAnswer: 'Constructive Disagreement',
        textAfter: '. Rather than treating differing opinions as personal attacks, confident communicators acknowledge the opponent’s valid observations before introducing polite counter-arguments.'
      },
      {
        id: 'p2',
        colorName: 'Sky',
        badgeBg: 'bg-sky-600 text-white',
        badgeText: 'Persuasive Logic',
        gapKey: 'g2',
        textBefore: 'To transform a subjective feeling into an unshakeable argument, speakers rely on',
        targetAnswer: 'The P.E.E. Structure',
        textAfter: '. By stating a precise Point, explaining the logical mechanism behind it, and cementing it with a real-life Example, they guide listeners through an organized thought journey.'
      },
      {
        id: 'p3',
        colorName: 'Emerald',
        badgeBg: 'bg-emerald-600 text-white',
        badgeText: 'Civil Empathy',
        gapKey: 'g3',
        textBefore: 'Equally crucial to eloquent speaking is the discipline of',
        targetAnswer: 'Active Listening',
        textAfter: '. When debaters pause, ask clarifying questions, and use diplomatic fillers like "That is a thought-provoking question", they establish mutual respect and elevate the standard of public discourse.'
      }
    ]
  },
  flashcards: [
    {
      word: 'controversial',
      type: 'adj',
      mk: 'контроверзен / спорeн',
      def: 'Giving rise or likely to give rise to public disagreement and debate.',
      example: 'The proposal to ban smartphones in schools proved highly controversial among teenagers.'
    },
    {
      word: 'persuasive',
      type: 'adj',
      mk: 'убедлив',
      def: 'Good at convincing someone to do or believe something through reasoning.',
      example: 'She delivered a remarkably persuasive speech on the economic benefits of free public transit.'
    },
    {
      word: 'counter-argument',
      type: 'noun',
      mk: 'контра-аргумент',
      def: 'An argument or set of reasons put forward to oppose an idea or theory.',
      example: 'His counter-argument demonstrated that homework causes excessive stress without improving test marks.'
    },
    {
      word: 'nuanced',
      type: 'adj',
      mk: 'нијансиран / суптилен',
      def: 'Characterized by subtle distinctions and fine shades of meaning or feeling.',
      example: 'A mature debate requires a nuanced perspective rather than viewing everything as black or white.'
    },
    {
      word: 'diplomatic',
      type: 'adj',
      mk: 'дипломатски / тактичен',
      def: 'Having or showing an ability to deal with people in a sensitive and tactful way.',
      example: 'He gave a diplomatic response that respected both sides of the artificial intelligence debate.'
    },
    {
      word: 'signposting',
      type: 'noun (speaking)',
      mk: 'патоказни фрази во говор',
      def: 'Words and phrases used to guide the listener through the structure of a presentation.',
      example: 'Using signposting phrases like "First and foremost" makes your presentation effortlessly clear.'
    },
    {
      word: 'concede',
      type: 'verb',
      mk: 'признава / отстапува поента',
      def: 'To admit that something is true or valid after first denying or resisting it.',
      example: 'I concede that Mars missions generate spin-off technologies, but Earth needs urgent funding today.'
    },
    {
      word: 'rebuttal',
      type: 'noun',
      mk: 'побивање / одговор на аргумент',
      def: 'A refutation or contradiction offering evidence that an opposing statement is false.',
      example: 'Her rebuttal disproved the claim that video games inherently damage academic concentration.'
    },
    {
      word: 'hedging',
      type: 'noun (linguistics)',
      mk: 'ублажување на тврдење (јазично нијансирање)',
      def: 'The use of linguistic devices to express hesitation, uncertainty, or moderate claims.',
      example: 'Using modal verbs like "tend to" or "might" is a common form of hedging in academic debate.'
    },
    {
      word: 'consensus',
      type: 'noun',
      mk: 'консензус / општа согласност',
      def: 'A general agreement reached among a group of people.',
      example: 'After a spirited discussion, the class reached a consensus that homework limits are needed.'
    },
    {
      word: 'standpoint',
      type: 'noun',
      mk: 'гледиште / стојалиште',
      def: 'An attitude toward or way of considering a matter; a point of view.',
      example: 'From an environmental standpoint, fast fashion produces catastrophic amounts of textile waste.'
    },
    {
      word: 'rationale',
      type: 'noun',
      mk: 'образложение / логичка основа',
      def: 'A set of reasons or a logical basis for a course of action or belief.',
      example: 'The headteacher explained the rationale behind establishing phone-free classroom hours.'
    }
  ],
  lesson17SpeakingCards: LESSON_17_CARDS_CONFIG,
  lesson17DebatePhrases: LESSON_17_DEBATE_PHRASES_CONFIG,
  lesson17SpeakingStudio: LESSON_17_SPEAKING_STUDIO_CONFIG,
  googleFormConfig: {
    formId: '1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA',
    unitTitle: 'Unit 1 Lesson 17: Speaking, Debating & Expressing Opinions',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA/edit#responses',
    entries: {
      studentName: 'entry.366340186',
      task1Score: 'entry.366340186',
      task2Score: 'entry.1851707856',
      task3Score: 'entry.1026324155',
      productionText: 'entry.1026324155'
    }
  }
};
