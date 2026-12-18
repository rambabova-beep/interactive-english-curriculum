import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Serve static audio files and public downloads
app.use("/audio", express.static(path.join(process.cwd(), "public", "audio")));
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/api/download/flashcards-docx", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "Revision_40_Flashcards_Sentences.docx");
  if (fs.existsSync(filePath)) {
    res.download(filePath, "Revision_40_Flashcards_Sentences.docx");
  } else {
    res.status(404).json({ error: "Document not found" });
  }
});

app.get("/api/download/flashcards-pdf", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "Revision_40_Flashcards_Sentences.pdf");
  if (fs.existsSync(filePath)) {
    res.download(filePath, "Revision_40_Flashcards_Sentences.pdf");
  } else {
    res.status(404).json({ error: "Document not found" });
  }
});

app.get("/api/download/flashcards-key-docx", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "Revision_40_Flashcards_Answer_Key.docx");
  if (fs.existsSync(filePath)) {
    res.download(filePath, "Revision_40_Flashcards_Answer_Key.docx");
  } else {
    res.status(404).json({ error: "Document not found" });
  }
});

app.get("/api/download/flashcards-key-pdf", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "Revision_40_Flashcards_Answer_Key.pdf");
  if (fs.existsSync(filePath)) {
    res.download(filePath, "Revision_40_Flashcards_Answer_Key.pdf");
  } else {
    res.status(404).json({ error: "Document not found" });
  }
});

app.get("/api/dialogue-audio", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "audio", "dialogue-lesson3.wav");
  if (fs.existsSync(filePath)) {
    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Accept-Ranges", "bytes");
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.status(404).json({ error: "Audio file not found" });
  }
});

// Lazy-initialize GoogleGenAI client on server
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Fallback rule-based pedagogical analyzer for CEFR A2/B1 Present Simple vs Present Continuous
function fallbackEvaluateReflection(habitSentences: string[], rightNowSentences: string[]) {
  const frequencyAdverbs = [
    "always", "usually", "often", "sometimes", "rarely", "seldom", "hardly ever",
    "never", "every day", "every morning", "every week", "on mondays", "on weekends",
    "normally", "regularly", "frequently", "occasionally"
  ];
  const rightNowMarkers = [
    "now", "right now", "at the moment", "currently", "today", "this week",
    "this month", "these days", "at present", "listen", "look"
  ];

  let habitScore = 0;
  let rightNowScore = 0;

  const sentenceAnalysis = [];

  // Evaluate Habit sentences (Present Simple)
  for (let i = 0; i < habitSentences.length; i++) {
    const text = (habitSentences[i] || "").trim();
    const lower = text.toLowerCase();
    const hasAdverb = frequencyAdverbs.some((adv) => lower.includes(adv));
    const hasWrongMarker = ["right now", "at the moment", "currently"].some((m) => lower.includes(m));
    const isTooShort = text.split(/\s+/).length < 3;

    let isCorrect = true;
    let targetTenseUsed = true;
    let adverbPlacementCorrect = true;
    let feedback = "";
    let suggestion = "";

    if (!text || isTooShort) {
      isCorrect = false;
      targetTenseUsed = false;
      adverbPlacementCorrect = false;
      feedback = "Please write a complete sentence expressing a personal habit or routine.";
    } else if (hasWrongMarker) {
      isCorrect = false;
      targetTenseUsed = false;
      feedback = "You used a continuous time marker (like 'now' or 'at the moment'). Use Present Simple with frequency adverbs for habits!";
      suggestion = text.replace(/right now|at the moment|currently/gi, "usually");
    } else if (!hasAdverb) {
      isCorrect = false;
      adverbPlacementCorrect = false;
      feedback = "Good sentence structure, but try adding a frequency adverb (e.g., 'always', 'usually', 'often', 'rarely') before the main verb.";
      suggestion = `Add an adverb: e.g., "I usually ${text.replace(/^i\s+/i, "")}"`;
    } else {
      habitScore++;
      feedback = "Excellent! Well-formed Present Simple habit sentence with an appropriate frequency adverb.";
    }

    sentenceAnalysis.push({
      sentenceIndex: i + 1,
      type: "habit",
      originalText: text || "(empty)",
      isCorrect,
      targetTenseUsed,
      adverbPlacementCorrect,
      feedback,
      suggestion,
    });
  }

  // Evaluate Right-Now sentences (Present Continuous)
  for (let i = 0; i < rightNowSentences.length; i++) {
    const text = (rightNowSentences[i] || "").trim();
    const lower = text.toLowerCase();
    const hasMarker = rightNowMarkers.some((m) => lower.includes(m));
    const hasContinuousForm = /\b(am|is|are|'m|'s|'re)\s+\w+ing\b/i.test(text);
    const isTooShort = text.split(/\s+/).length < 3;

    let isCorrect = true;
    let targetTenseUsed = true;
    let adverbPlacementCorrect = true;
    let feedback = "";
    let suggestion = "";

    if (!text || isTooShort) {
      isCorrect = false;
      targetTenseUsed = false;
      adverbPlacementCorrect = false;
      feedback = "Please write a complete sentence describing an action happening right now.";
    } else if (!hasContinuousForm) {
      isCorrect = false;
      targetTenseUsed = false;
      feedback = "Make sure to use the Present Continuous structure: Subject + am/is/are + Verb-ing.";
      suggestion = `Try: "I am ${text.replace(/^i\s+/i, "")} right now."`;
    } else if (!hasMarker) {
      isCorrect = false;
      adverbPlacementCorrect = false;
      feedback = "Great continuous verb form! To complete the reflection, include a time marker such as 'right now', 'at the moment', or 'currently'.";
      suggestion = `${text.replace(/[.!?]$/, "")} at the moment.`;
    } else {
      rightNowScore++;
      feedback = "Splendid! Accurate Present Continuous aspect with an appropriate present-moment time signal.";
    }

    sentenceAnalysis.push({
      sentenceIndex: i + 4,
      type: "right_now",
      originalText: text || "(empty)",
      isCorrect,
      targetTenseUsed,
      adverbPlacementCorrect,
      feedback,
      suggestion,
    });
  }

  const totalPoints = habitScore + rightNowScore;
  const overallScore = Math.round((totalPoints / 6) * 100);
  let cefrLevel = "A2 Basic";
  if (overallScore >= 85) cefrLevel = "B1 Competent";
  else if (overallScore >= 60) cefrLevel = "A2+ Strong";

  return {
    overallScore,
    cefrLevel,
    aspectAccuracyFeedback:
      overallScore >= 80
        ? "Superb control of the distinction between habitual Present Simple and progressive Present Continuous."
        : "You are developing good awareness. Remember: routines take simple present, while current actions need 'be + -ing'.",
    adverbPlacementFeedback:
      "Frequency adverbs (always, usually) belong directly before the main verb (or after 'be'). Time markers (now, at the moment) belong naturally at the end or beginning of the clause.",
    generalEncouragement:
      overallScore === 100
        ? "Outstanding grammar precision! Your habits and temporary actions are clearly expressed according to CEFR B1 criteria."
        : "Well done practicing your reflection! Review the suggestions above to perfect your adverb positions and verb endings.",
    sentenceAnalysis,
  };
}

// AI Reflection Evaluation API
app.post("/api/evaluate-reflection", async (req, res) => {
  try {
    const { habitSentences = [], rightNowSentences = [] } = req.body;
    const ai = getAIClient();

    if (!ai) {
      // Fallback pedagogical analysis if GEMINI_API_KEY is not configured
      const fallbackResult = fallbackEvaluateReflection(habitSentences, rightNowSentences);
      return res.json({
        ...fallbackResult,
        source: "pedagogical_rules",
      });
    }

    const prompt = `You are an expert Cambridge/CEFR English teacher specializing in A2-B1 grammar.
Evaluate a student's reflection consisting of 3 Habit sentences (target: Present Simple with frequency adverbs) and 3 Right-Now sentences (target: Present Continuous with time signals).

Student's Habit Sentences (Present Simple expected):
1. ${habitSentences[0] || ""}
2. ${habitSentences[1] || ""}
3. ${habitSentences[2] || ""}

Student's Right-Now Sentences (Present Continuous expected):
4. ${rightNowSentences[0] || ""}
5. ${rightNowSentences[1] || ""}
6. ${rightNowSentences[2] || ""}

Requirements:
1. Check aspect accuracy: Present Simple for routines/facts; Present Continuous (be + V-ing) for actions happening now.
2. Check adverb placement: frequency adverbs (always, usually, etc.) go before main verbs or after 'be'; time markers (now, at the moment, etc.) go at the end or start.
3. Check subject-verb agreement (3rd person singular -s/-es, am/is/are).
4. Evaluate CEFR level (A2, A2+, B1, B1+).

Respond strictly with valid JSON conforming to this structure:
{
  "overallScore": number (0 to 100),
  "cefrLevel": "A2" | "A2+" | "B1" | "B1+",
  "aspectAccuracyFeedback": "brief constructive summary of aspect usage",
  "adverbPlacementFeedback": "brief feedback on adverb of frequency and time expression placement",
  "generalEncouragement": "warm, encouraging teacher comment",
  "sentenceAnalysis": [
    {
      "sentenceIndex": 1,
      "type": "habit",
      "originalText": "...",
      "isCorrect": true/false,
      "targetTenseUsed": true/false,
      "adverbPlacementCorrect": true/false,
      "feedback": "constructive 1-2 sentence feedback",
      "suggestion": "optional polished sentence if needs fix"
    },
    ...
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text || "{}";
    const parsed = JSON.parse(responseText);
    return res.json({
      ...parsed,
      source: "gemini_ai",
    });
  } catch (error) {
    console.error("AI Evaluation error:", error);
    // Graceful fallback to guarantee student experience
    const fallbackResult = fallbackEvaluateReflection(
      req.body?.habitSentences || [],
      req.body?.rightNowSentences || []
    );
    return res.json({
      ...fallbackResult,
      source: "fallback_heuristic",
    });
  }
});

function fallbackEvaluateFriendshipReflection(
  completion1: string,
  completion2: string,
  extensionText: string
) {
  const targetKeywords = [
    'loyalty', 'trust', 'honesty', 'kindness', 'respect', 'patience', 'forgiveness',
    'affection', 'closeness', 'connection', 'bond', 'misunderstanding', 'quarrel',
    'jealousy', 'betrayal', 'distance', 'separation', 'conflict', 'acquaintance',
    'soulmate', 'classmate', 'peer', 'colleague', 'childhood friend', 'true friend',
    'best friend', 'companion'
  ];

  const fullContent = `${completion1} ${completion2} ${extensionText}`.toLowerCase();
  const matchedKeywords = targetKeywords.filter((kw) => fullContent.includes(kw));

  const sentences = extensionText
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 5);

  const extensionKeywords = targetKeywords.filter((kw) =>
    extensionText.toLowerCase().includes(kw)
  );

  const c1Valid = completion1.trim().length > 15;
  const c2Valid = completion2.trim().length > 15;
  const extValid = sentences.length >= 2 && extensionKeywords.length >= 2;

  let score = 75;
  if (c1Valid) score += 8;
  if (c2Valid) score += 7;
  if (extensionKeywords.length >= 3) score += 7;
  if (sentences.length >= 3) score += 3;
  score = Math.min(100, Math.max(65, score));

  return {
    overallScore: score,
    cefrLevel: score >= 88 ? "B1+" : "B1",
    vocabularyFeedback: `You successfully incorporated ${matchedKeywords.length} target vocabulary items (${matchedKeywords.slice(0, 5).join(', ')}). Great communicative range!`,
    differentiationFeedback: extensionKeywords.length >= 3
      ? "Clear distinction made between an acquaintance (social proximity) and a soulmate (deep emotional bond)."
      : "Good attempt! Try to explicitly compare how trust and intimacy differ between an acquaintance and a soulmate.",
    generalEncouragement: "Well done! Your sentences reflect insightful personal judgment and strong grasp of unit relations vocabulary.",
    analysis: [
      {
        promptIndex: 1,
        promptTitle: "Prompt 1: True Friend Completion",
        studentText: completion1,
        isSatisfactory: c1Valid,
        detectedKeywords: targetKeywords.filter((k) => completion1.toLowerCase().includes(k)),
        feedback: c1Valid
          ? "Thoughtful completion emphasizing essential values of friendship."
          : "Add more descriptive detail explaining what a true friend demonstrates.",
        suggestion: c1Valid ? undefined : "A true friend must show loyalty and stand by you during difficult misunderstandings."
      },
      {
        promptIndex: 2,
        promptTitle: "Prompt 2: Conflict Origin Completion",
        studentText: completion2,
        isSatisfactory: c2Valid,
        detectedKeywords: targetKeywords.filter((k) => completion2.toLowerCase().includes(k)),
        feedback: c2Valid
          ? "Accurately identifies interpersonal friction and root causes of conflict."
          : "Explain the reason using words like misunderstanding, jealousy, or lack of communication.",
        suggestion: c2Valid ? undefined : "Conflict usually happens when there is a misunderstanding or an unexpected betrayal of trust."
      },
      {
        promptIndex: 3,
        promptTitle: "Prompt 3: Acquaintance vs. Soulmate Extension",
        studentText: extensionText,
        isSatisfactory: extValid,
        detectedKeywords: extensionKeywords,
        feedback: `You used ${extensionKeywords.length} target words (${extensionKeywords.join(', ')}) across ${sentences.length} sentences.`,
        suggestion: extensionKeywords.length < 3 ? "Include target words like 'acquaintance', 'soulmate', and 'closeness' to satisfy the 3-word requirement." : undefined
      }
    ]
  };
}

app.post("/api/evaluate-friendship-reflection", async (req, res) => {
  try {
    const { completion1 = "", completion2 = "", extensionText = "", studentName = "Student" } = req.body || {};

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      const fallback = fallbackEvaluateFriendshipReflection(completion1, completion2, extensionText);
      return res.json({
        ...fallback,
        source: "pedagogical_heuristic",
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are Teacher Marina, a supportive English language teacher evaluating a Gymnasium student's communicative writing for Unit 1 Lesson 3: "Friendship & Human Relations" (CEFR B1+ level).

Student Name: ${studentName}
Task:
1. Sentence completion 1: "A true friend must show loyalty and..." -> "${completion1}"
2. Sentence completion 2: "Conflict usually happens when..." -> "${completion2}"
3. Extension paragraph: In 3-4 sentences, explain the key differences between an acquaintance and a soulmate using at least 3 target vocabulary words:
"${extensionText}"

Evaluate the student's submission according to CEFR B1/B1+ standards:
- Target vocabulary usage (words like loyalty, trust, honesty, respect, misunderstanding, betrayal, acquaintance, soulmate, closeness, bond, peer, etc.)
- Depth of explanation and logical distinction between casual acquaintances and soulmates
- Grammatical accuracy and natural sentence structure

Return ONLY a strict JSON object with this exact structure:
{
  "overallScore": number (60-100),
  "cefrLevel": "B1" or "B1+",
  "vocabularyFeedback": "brief feedback on vocabulary usage and variety",
  "differentiationFeedback": "brief feedback on how well they contrasted acquaintance vs soulmate",
  "generalEncouragement": "warm 2-sentence teacher comment from Teacher Marina",
  "analysis": [
    {
      "promptIndex": 1,
      "promptTitle": "Prompt 1: True Friend Completion",
      "studentText": "${completion1}",
      "isSatisfactory": true/false,
      "detectedKeywords": ["array", "of", "words"],
      "feedback": "constructive 1-2 sentence feedback",
      "suggestion": "optional polished sentence if needs improvement"
    },
    {
      "promptIndex": 2,
      "promptTitle": "Prompt 2: Conflict Origin Completion",
      "studentText": "${completion2}",
      "isSatisfactory": true/false,
      "detectedKeywords": ["array", "of", "words"],
      "feedback": "constructive 1-2 sentence feedback",
      "suggestion": "optional polished sentence if needs improvement"
    },
    {
      "promptIndex": 3,
      "promptTitle": "Prompt 3: Acquaintance vs. Soulmate Extension",
      "studentText": "${extensionText}",
      "isSatisfactory": true/false,
      "detectedKeywords": ["array", "of", "words"],
      "feedback": "constructive 1-2 sentence feedback",
      "suggestion": "optional polished improvement if needed"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text || "{}";
    const parsed = JSON.parse(responseText);
    return res.json({
      ...parsed,
      source: "gemini_ai",
    });
  } catch (error) {
    console.error("AI Friendship Evaluation error:", error);
    const fallback = fallbackEvaluateFriendshipReflection(
      req.body?.completion1 || "",
      req.body?.completion2 || "",
      req.body?.extensionText || ""
    );
    return res.json({
      ...fallback,
      source: "fallback_heuristic",
    });
  }
});

// Dictionary cache of curriculum vocabulary for instant offline / fallback translation
const CURRICULUM_TRANSLATION_MAP: Record<string, {
  mk: string;
  pos: string;
  level: string;
  defEn: string;
  defMk: string;
  exampleEn: string;
  exampleMk: string;
  synonyms: string[];
  antonyms?: string[];
  tip: string;
}> = {
  "affectionate": {
    mk: "приврзан / љубезен",
    pos: "Adjective",
    level: "B1",
    defEn: "Showing fond feelings, warmth, and care openly.",
    defMk: "Кој отворено покажува љубов, нежност и приврзаност.",
    exampleEn: "She is very affectionate with her family and close friends.",
    exampleMk: "Таа е многу приврзана кон семејството и блиските пријатели.",
    synonyms: ["warm-hearted", "loving", "tender", "caring"],
    antonyms: ["cold", "aloof", "distant"],
    tip: "Note: In English, 'affectionate' describes demonstrable warmth, not just feeling it internally."
  },
  "arrogant": {
    mk: "арогантен / вообразен",
    pos: "Adjective",
    level: "B1",
    defEn: "Believing that you are superior and better than others.",
    defMk: "Кој мисли дека е подобар и поважен од другите луѓе.",
    exampleEn: "He can sound arrogant when talking about his achievements.",
    exampleMk: "Тој знае да звучи арогантно кога зборува за своите постигнувања.",
    synonyms: ["haughty", "conceited", "smug"],
    antonyms: ["humble", "modest"],
    tip: "False friend alert: Compare with Macedonian 'арогантен'. Stress is on the first syllable: /ˈær.ə.ɡənt/."
  },
  "bossy": {
    mk: "авторитарен / сака да командува",
    pos: "Adjective",
    level: "A2+",
    defEn: "Always telling other people what to do in an irritating way.",
    defMk: "Личност која постојано им наредува на другите што да прават.",
    exampleEn: "Stop being bossy and let everyone contribute their ideas.",
    exampleMk: "Престани да командуваш и дозволи им на сите да дадат свои идеи.",
    synonyms: ["domineering", "overbearing", "controlling"],
    antonyms: ["submissive", "easygoing"],
    tip: "Informal register. Often used in casual peer conversations or family settings."
  },
  "cheerful": {
    mk: "весел / расположен / бодар",
    pos: "Adjective",
    level: "A2",
    defEn: "Noticeably happy, optimistic, and smiling often.",
    defMk: "Кој зрачи со среќа, насмеан и позитивно расположен.",
    exampleEn: "Her cheerful smile brightened up the whole classroom.",
    exampleMk: "Нејзината весела насмевка ја разубави целата училница.",
    synonyms: ["joyful", "upbeat", "bubbly", "sunny"],
    antonyms: ["gloomy", "glum", "miserable"],
    tip: "Notice the suffix -ful (full of cheer). The opposite is often 'cheerless' or 'gloomy'."
  },
  "reliable": {
    mk: "доверлив / сигурен",
    pos: "Adjective",
    level: "B1",
    defEn: "Consistently dependable, responsible, and trustworthy.",
    defMk: "На кого може секогаш да се потпрете и да му верувате.",
    exampleEn: "He is a reliable friend who never breaks a promise.",
    exampleMk: "Тој е доверлив пријател кој никогаш не крши ветување.",
    synonyms: ["dependable", "trustworthy", "steadfast"],
    antonyms: ["unreliable", "fickle"],
    tip: "Formed from the verb 'rely' + suffix '-able'. Remember to change 'y' to 'i'."
  },
  "sensitive": {
    mk: "чувствителен",
    pos: "Adjective",
    level: "B1",
    defEn: "Quick to detect, feel, and empathize with emotions.",
    defMk: "Кој брзо ги чувствува и реагира на емоциите и туѓите потреби.",
    exampleEn: "Be gentle with your critique because he is quite sensitive.",
    exampleMk: "Биди нежен со критиката затоа што тој е прилично чувствителен.",
    synonyms: ["empathetic", "perceptive", "tactful"],
    antonyms: ["insensitive", "thick-skinned"],
    tip: "Important false friend: Do NOT confuse with 'sensible' (which means practical/разумен)!"
  },
  "sensible": {
    mk: "разумен / трезвен / практичен",
    pos: "Adjective",
    level: "B1",
    defEn: "Acting with good judgment, practicality, and wisdom.",
    defMk: "Кој постапува со здрав разум и логика.",
    exampleEn: "It is sensible to check the train timetable before leaving.",
    exampleMk: "Разумно е да го провериш распоредот на возовите пред да тргнеш.",
    synonyms: ["practical", "reasonable", "judicious", "prudent"],
    antonyms: ["foolish", "reckless"],
    tip: "Crucial false friend! In Macedonian, 'сензибилен' means 'sensitive', but in English 'sensible' means 'разумен'!"
  },
  "see eye to eye": {
    mk: "целосно се согласуваат / истомисленици се",
    pos: "Idiom",
    level: "B1+",
    defEn: "To agree fully with someone on opinions, beliefs, or plans.",
    defMk: "Да имате исто мислење и целосно да се согласувате со некого.",
    exampleEn: "My brother and I rarely see eye to eye when choosing movies.",
    exampleMk: "Јас и брат ми ретко се согласуваме кога избираме филмови.",
    synonyms: ["agree", "be in accord", "concur"],
    antonyms: ["disagree", "clash"],
    tip: "Commonly used in the negative: 'We don't see eye to eye on politics'."
  },
  "turn a blind eye": {
    mk: "се прави дека не гледа / замижува пред нешто",
    pos: "Idiom",
    level: "B1+",
    defEn: "To deliberately ignore something undesirable or rule-breaking.",
    defMk: "Свесно да игнорирате некоја грешка или прекршок.",
    exampleEn: "The security guard turned a blind eye to the late arrivals.",
    exampleMk: "Чуварот се направи дека не ги гледа оние што доцнеа.",
    synonyms: ["ignore", "overlook", "disregard"],
    tip: "Originates from Admiral Lord Nelson putting a telescope to his blind eye during battle."
  },
  "down-to-earth": {
    mk: "приземен / скромен / реален",
    pos: "Compound Adjective",
    level: "B1+",
    defEn: "Practical, realistic, unassuming, and without pretension.",
    defMk: "Практичен, реален човек кој не се преправа и е многу скромен.",
    exampleEn: "Despite being famous, she remains genuine and down-to-earth.",
    exampleMk: "Иако е позната, таа останува искрена и приземна.",
    synonyms: ["unpretentious", "practical", "grounded"],
    antonyms: ["pretentious", "haughty"],
    tip: "Hyphenated when used before a noun: 'a down-to-earth person'."
  },
  "well-dressed": {
    mk: "убаво облечен / дотеран",
    pos: "Compound Adjective",
    level: "A2+",
    defEn: "Wearing smart, fashionable, or clean garments.",
    defMk: "Лице облечено елегантно, уредно и со стил.",
    exampleEn: "He looked well-dressed in his dark navy blazer.",
    exampleMk: "Изгледаше убаво облечен во неговото темно сино сако.",
    synonyms: ["smartly dressed", "dapper", "stylish"],
    tip: "Compound adjective formed by adverb 'well' + past participle 'dressed'."
  },
  "quarrel": {
    mk: "кавга / се кара (глагол или именка)",
    pos: "Noun / Verb",
    level: "B1",
    defEn: "An angry argument or disagreement, typically between friends or family.",
    defMk: "Лута расправија или кавга меѓу блиски луѓе.",
    exampleEn: "They had a bitter quarrel about money and stopped talking.",
    exampleMk: "Имаа жестока кавга околу парите и престанаа да зборуваат.",
    synonyms: ["argument", "squabble", "dispute"],
    antonyms: ["reconciliation", "harmony"],
    tip: "Collocates with 'have a quarrel with someone about something'."
  },
  "acquaintance": {
    mk: "познаник / познаничка",
    pos: "Noun",
    level: "B1+",
    defEn: "A person one knows slightly, but who is not a close friend.",
    defMk: "Личност со која се познавате, но не сте блиски пријатели.",
    exampleEn: "He is just a casual acquaintance from my tennis club.",
    exampleMk: "Тој е само обичен познаник од мојот тениски клуб.",
    synonyms: ["contact", "associate"],
    antonyms: ["close friend", "confidant", "soulmate"],
    tip: "Pronunciation note: /əˈkweɪn.təns/. The 'c' and 'q' merge into /kw/."
  },
  "soulmate": {
    mk: "сродна душа",
    pos: "Noun",
    level: "B1",
    defEn: "A person ideally suited to another by temperament or deep emotional connection.",
    defMk: "Личност со која имате длабока духовна и емоционална поврзаност.",
    exampleEn: "She found her soulmate who shares all her dreams and values.",
    exampleMk: "Таа ја пронајде својата сродна душа која ги дели сите нејзини соништа.",
    synonyms: ["kindred spirit", "companion"],
    tip: "Compound noun written as a single word: soul + mate."
  }
};

function fallbackTranslate(text: string, sourceLang: string, targetLang: string) {
  const clean = text.trim().toLowerCase();
  const matched = CURRICULUM_TRANSLATION_MAP[clean];

  if (matched) {
    const isEnToTarget = sourceLang === 'en' || (sourceLang === 'auto' && /^[a-zA-Z\s'-]+$/.test(text));
    return {
      originalText: text,
      translatedText: isEnToTarget ? matched.mk : clean,
      detectedSourceLang: isEnToTarget ? "English" : "Macedonian",
      targetLang: targetLang === 'mk' ? "Macedonian" : targetLang.toUpperCase(),
      pronunciation: `/${clean}/`,
      partOfSpeech: matched.pos,
      cefrLevel: matched.level,
      definitionInEnglish: matched.defEn,
      definitionInTarget: matched.defMk,
      examples: [
        {
          en: matched.exampleEn,
          target: matched.exampleMk,
        }
      ],
      teacherNotes: matched.tip,
      synonyms: matched.synonyms,
      antonyms: matched.antonyms || [],
      source: "curriculum_dictionary" as const,
    };
  }

  // Generic heuristic fallback for any other word or phrase
  const isCyrillic = /[\u0400-\u04FF]/.test(text);
  const detectedSource = isCyrillic ? "Macedonian" : "English";
  const targetLabel = targetLang === "mk" ? "Macedonian" : targetLang === "en" ? "English" : targetLang.toUpperCase();

  return {
    originalText: text,
    translatedText: isCyrillic ? `(English meaning of "${text}")` : `(Превод на македонски: "${text}")`,
    detectedSourceLang: detectedSource,
    targetLang: targetLabel,
    pronunciation: `/${text.replace(/\s+/g, "_")}/`,
    partOfSpeech: text.split(" ").length > 3 ? "Sentence" : "Phrase",
    cefrLevel: "B1",
    definitionInEnglish: `Learner study item for CEFR B1: "${text}"`,
    definitionInTarget: `Јазичен термин во контекст на лекцијата: "${text}"`,
    examples: [
      {
        en: `Always practice using "${text}" in authentic dialogues.`,
        target: `Секогаш вежбајте ја фразата во автентични разговори.`
      }
    ],
    teacherNotes: "Teacher Marina's note: Focus on natural phrasing, preposition combinations, and context in your speaking journal.",
    synonyms: [],
    antonyms: [],
    source: "heuristic" as const,
  };
}

// AI Translation Bar Endpoint
app.post("/api/translate", async (req, res) => {
  try {
    const {
      text = "",
      sourceLang = "auto",
      targetLang = "mk",
      context = "CEFR B1+ Gymnasium English Curriculum with Teacher Marina"
    } = req.body || {};

    const trimmedText = String(text || "").trim();
    if (!trimmedText) {
      return res.status(400).json({ error: "Text to translate is required." });
    }

    const ai = getAIClient();
    if (!ai) {
      const fallbackResult = fallbackTranslate(trimmedText, sourceLang, targetLang);
      return res.json(fallbackResult);
    }

    const prompt = `You are an expert bilingual educational translator and English language pedagogue for Gymnasium high-school students (CEFR B1-B2 level), supporting Teacher Marina.
Translate and provide deep linguistic and pedagogical analysis for the user's input:

Input Text: "${trimmedText}"
Source Language: ${sourceLang} (if "auto", detect automatically)
Target Language: ${targetLang} (default is 'mk' = Macedonian. Also handle 'en' = English, 'de' = German, 'es' = Spanish, 'fr' = French, 'it' = Italian, 'tr' = Turkish, 'sq' = Albanian, 'sr' = Serbian)
Educational Context: ${context}

CRITICAL PEDAGOGICAL INSTRUCTIONS:
1. "translatedText": Provide a natural, contextually accurate translation. If the target is Macedonian ('mk'), use proper modern Macedonian Cyrillic orthography and natural phrasing. If translating an idiom, provide both its natural equivalent idiom and literal meaning.
2. "detectedSourceLang": Identify the actual source language (e.g. "English", "Macedonian", "German").
3. "targetLang": Name of the target language (e.g. "Macedonian", "English").
4. "pronunciation": For English words or expressions, provide clear IPA phonetic transcription (e.g. /əˈfek.ʃən.ət/).
5. "partOfSpeech": State the grammatical category (e.g., "Adjective", "Compound Noun", "Idiomatic Phrase", "Phrasal Verb", "Verb (Present Perfect)", "Clause").
6. "cefrLevel": Classify the CEFR band ("A1", "A2", "B1", "B1+", "B2", or "C1").
7. "definitionInEnglish": A simple, clear learner-friendly English explanation.
8. "definitionInTarget": A concise explanation in the target language.
9. "examples": Exactly 1 or 2 authentic, high-quality example sentences demonstrating usage in English and the target language translation.
10. "teacherNotes": A warm, insightful 1-2 sentence tip from Teacher Marina highlighting grammar patterns, false friends (e.g. sensible vs sensitive), prepositions, formality register, or common mistakes made by students.
11. "synonyms": Array of up to 4 useful synonyms in the source or target language.
12. "antonyms": Array of up to 3 antonyms (if applicable).

Respond ONLY with valid JSON conforming to this exact structure:
{
  "originalText": "${trimmedText}",
  "translatedText": "string",
  "detectedSourceLang": "string",
  "targetLang": "string",
  "pronunciation": "string",
  "partOfSpeech": "string",
  "cefrLevel": "string",
  "definitionInEnglish": "string",
  "definitionInTarget": "string",
  "examples": [
    { "en": "string", "target": "string" }
  ],
  "teacherNotes": "string",
  "synonyms": ["string"],
  "antonyms": ["string"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text || "{}";
    const parsed = JSON.parse(responseText);

    return res.json({
      ...parsed,
      originalText: trimmedText,
      source: "gemini_ai",
    });
  } catch (error) {
    console.error("AI Translation error:", error);
    const fallbackResult = fallbackTranslate(
      req.body?.text || "",
      req.body?.sourceLang || "auto",
      req.body?.targetLang || "mk"
    );
    return res.json(fallbackResult);
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
