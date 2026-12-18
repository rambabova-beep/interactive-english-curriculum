export interface FormSubmissionRecord {
  id: string;
  studentName: string;
  unitId: string;
  unitTitle: string;
  formId: string;
  timestamp: number;
  scoresSummary: string;
  totalPoints: number;
  maxPoints: number;
  percentage: number;
  productionText?: string;
}

export interface CurriculumFormInfo {
  unitId: string;
  unitTitle: string;
  formId: string;
  formUrl: string;
  responsesEditUrl: string;
  targetExercises: string;
  description: string;
}

export const CURRICULUM_FORMS_REGISTRY: CurriculumFormInfo[] = [
  {
    unitId: 'unit1',
    unitTitle: 'Unit 1: Lessons 1 & 2 (Personality & Present Simple vs. Continuous)',
    formId: '1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A/viewform',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A/edit#responses',
    targetExercises: 'Vocabulary Matrix, Gap-Fill Personality, Rule Signal Sorter & Unscrambler',
    description: 'Tracks personality adjective sorting, color psychological reading, and grammar tense rules.',
  },
  {
    unitId: 'unit3',
    unitTitle: 'Unit 1: Lesson 3 (Friendship & Relations)',
    formId: '1FAIpQLSeihvLtkobcU6aeVrUj6mouWp84UKbeFTs1XPowr67VdbuJ2A',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeihvLtkobcU6aeVrUj6mouWp84UKbeFTs1XPowr67VdbuJ2A/viewform',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeihvLtkobcU6aeVrUj6mouWp84UKbeFTs1XPowr67VdbuJ2A/edit#responses',
    targetExercises: 'Relationship Sorter, Collocations, NotebookLM Listening & Reflection',
    description: 'Tracks friendship red/green flag classification, listening comprehension scores, and written reflections.',
  },
  {
    unitId: 'unit4',
    unitTitle: 'Unit 1: Lesson 4 (Collocations, Phrases & Idioms)',
    formId: '1FAIpQLSfo3ZDnTo6uw9vHhbxkSI5nYG9vXiw7k4UB0eTLGY2mukMm0g',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfo3ZDnTo6uw9vHhbxkSI5nYG9vXiw7k4UB0eTLGY2mukMm0g/viewform',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfo3ZDnTo6uw9vHhbxkSI5nYG9vXiw7k4UB0eTLGY2mukMm0g/edit#responses',
    targetExercises: 'Exercise 2 Cloze (16 pts) + Exercise 3 Quiz (8 pts) + Production Sentences',
    description: 'Submits 24 total points from Cloze & Quiz plus student sample sentences for idioms.',
  },
  {
    unitId: 'unit5',
    unitTitle: 'Unit 2: Lessons 5 & 6 (Present Perfect & City Skies Speaking)',
    formId: '1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w/viewform',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w/edit#responses',
    targetExercises: 'Time Indicators (20 pts), Tense Choice (10 pts), Quick-Fire (6 pts) & Dialogue',
    description: 'Submits 36 points across time indicators, present perfect contrast, and dialogue practice.',
  },
  {
    unitId: 'unit7',
    unitTitle: 'Lesson 7 & 8: Personality Portraits & Compound Adjectives',
    formId: '1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ/viewform',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ/edit#responses',
    targetExercises: 'Compound Sort (10 pts), Nuance Pairs (10 pts), Portrait Essay & Peer Rubric (10 pts)',
    description: 'Final portfolio submission covering compound adjectives, nuance vocabulary, and written portrait descriptions.',
  },
  {
    unitId: 'unit9',
    unitTitle: 'Lesson 9 & 10: The Art of Invitation (Register, Etiquette & Writing)',
    formId: '1FAIpQLSe2x5BpdBnAsMKT-9C0-VkvSJq5KfP68f5ErfZSa0QL7Cp0Jg',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSe2x5BpdBnAsMKT-9C0-VkvSJq5KfP68f5ErfZSa0QL7Cp0Jg/viewform',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSe2x5BpdBnAsMKT-9C0-VkvSJq5KfP68f5ErfZSa0QL7Cp0Jg/edit#responses',
    targetExercises: 'Register & Event Sorter (24 pts), Nuances & Dialogues (14 pts), Invitation Writing Workshop (12 pts)',
    description: 'Tracks formal vs. informal invitations, RSVP communication, nuance dilemmas, and dual written invitations with decor photos.',
  },
  {
    unitId: 'unit11',
    unitTitle: 'Unit 1 Lesson 11: Gradable & Extreme Adjectives and Intensifiers',
    formId: '1FAIpQLSfHD-Lkw3lXGFMwzsK34RT6ulbcVVfxLEOTXV05z5USYJvOEA',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfHD-Lkw3lXGFMwzsK34RT6ulbcVVfxLEOTXV05z5USYJvOEA/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfHD-Lkw3lXGFMwzsK34RT6ulbcVVfxLEOTXV05z5USYJvOEA/edit#responses',
    targetExercises: 'Adjective & Intensifier Matrix (24 pts), Nuances & Dialogues (14 pts), Communicative Experience Studio (12 pts)',
    description: 'Tracks gradable vs extreme classification, intensifiers (absolutely vs very), comparative modifiers, and personal experience essays.',
  },
  {
    unitId: 'unit13',
    unitTitle: 'Unit 1 Lesson 13: Cultural Heritage & National Symbols',
    formId: '1FAIpQLSfP-2zpF7eVxPUgQCT9ijVYLhpjbF9NVGqTYD9NiUrO_QEaMg',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfP-2zpF7eVxPUgQCT9ijVYLhpjbF9NVGqTYD9NiUrO_QEaMg/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfP-2zpF7eVxPUgQCT9ijVYLhpjbF9NVGqTYD9NiUrO_QEaMg/edit#responses',
    targetExercises: 'Symbols & Governments (20 pts), Flying the Flag Reading (15 pts), Intercultural Venn Studio (15 pts)',
    description: 'Tracks Wales national identity, government types (Republic vs Monarchy), UK parliament cloze, flag reading, and intercultural Venn reflection.',
  },
  {
    unitId: 'unit15',
    unitTitle: 'Unit 1 Lesson 15: Word Formation (Noun & Adjective Suffixes)',
    formId: '1FAIpQLSe9QkoS9SF3Qp2sfM8D-7dxXaPDZIDICar7dc732iulAGyB7A',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSe9QkoS9SF3Qp2sfM8D-7dxXaPDZIDICar7dc732iulAGyB7A/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSe9QkoS9SF3Qp2sfM8D-7dxXaPDZIDICar7dc732iulAGyB7A/edit#responses',
    targetExercises: 'Suffix Matrix & Word Lab (20 pts), Treasure Hunters Reading (15 pts), Creative Studio (15 pts)',
    description: 'Tracks adjective and noun suffixes, spelling transformations, Treasure Hunters authentic reading, and hobbies writing portfolio.',
  },
  {
    unitId: 'unit16',
    unitTitle: 'Unit 1 Lesson 16: Verbs of Preference & Gerunds (-ing)',
    formId: '1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA/edit#responses',
    targetExercises: 'Preference Scale Matrix (20 pts), Gerund Consolidation (15 pts), Pair Interview Studio (15 pts)',
    description: 'Tracks preference scale classification, noun vs gerund followers, Gateway B1+ p. 77 exercises, pair interview and personal tastes essay.',
  },
  {
    unitId: 'unit17',
    unitTitle: 'Unit 1 Lesson 17: Speaking, Debating & Expressing Opinions',
    formId: '1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA/edit#responses',
    targetExercises: '10 Visual Speaking Cards (20 pts), Debate & Opinion Phrases Matrix (15 pts), Speaking Studio & Monologue (15 pts)',
    description: 'Tracks 10 visual speaking and debate cards, B1+ diplomatic phrases, scenario quiz, and student spoken argument portfolio.',
  },
  {
    unitId: 'unit20',
    unitTitle: 'Lesson 20: Healthy Habits & Active Living',
    formId: '1FAIpQLSdKqSpFEq9M-z8UgG6uqfTGV0-uXCY-qIU44QxHXTf1u5OH8A',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdKqSpFEq9M-z8UgG6uqfTGV0-uXCY-qIU44QxHXTf1u5OH8A/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdKqSpFEq9M-z8UgG6uqfTGV0-uXCY-qIU44QxHXTf1u5OH8A/edit#responses',
    targetExercises: 'Lifestyle Collocations (20 pts), Teen Habit Dilemmas (15 pts), Plan Your Healthy Week Studio (15 pts)',
    description: 'Tracks lifestyle collocations, habit dilemma counseling, and student 7-day healthy week plan with meal schedules and physical activities.',
  },
  {
    unitId: 'unit26',
    unitTitle: 'Lesson 26: Phrasal Verbs for Relationships & Family',
    formId: '1FAIpQLSdv3kJSuFgsHFqixF5IEO2oP44gocABDmTXWqCgD3MOi2PPag',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdv3kJSuFgsHFqixF5IEO2oP44gocABDmTXWqCgD3MOi2PPag/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdv3kJSuFgsHFqixF5IEO2oP44gocABDmTXWqCgD3MOi2PPag/edit#responses',
    targetExercises: 'Phrasal Verb Sorter Matrix (18 pts), Contextual Dialogues (18 pts), Pair Speaking & Reflection (10 pts), Self-Eval Quiz (10 pts)',
    description: 'Tracks systematic categorization of 18 phrasal verbs for family, friendship, emotions, and communication with authentic Gateway to the World B1+ dialogues and personal relationship sentences.',
  },
  {
    unitId: 'unitKahoot',
    unitTitle: '🏆 Mega Kahoot Arena: Complete B1+ Curriculum (Lesson 27)',
    formId: '1FAIpQLSfuIIjKfZL_Nh8gQVjgyZAvGUbzOBiznahTybK0pOKg4LMeIw',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfuIIjKfZL_Nh8gQVjgyZAvGUbzOBiznahTybK0pOKg4LMeIw/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfuIIjKfZL_Nh8gQVjgyZAvGUbzOBiznahTybK0pOKg4LMeIw/edit#responses',
    targetExercises: 'Kahoot Championship Arena (40 Questions across Grammar, Vocabulary, Idioms, Adjectives, Wellness, Phrasals)',
    description: 'Submits Kahoot Live Arena championship score, accuracy, streak, and ranking directly to Teacher Marina Rambabova.',
  },
  {
    unitId: 'unitRevision',
    unitTitle: 'Complete Curriculum Revision: Lessons 1–17 Milestone Exam (40 Questions • 100 Pts)',
    formId: '1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg/viewform?usp=publish-editor',
    responsesEditUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg/edit#responses',
    targetExercises: '40 Milestone Diagnostic Questions (2.5 pts each = 100 pts total) covering Lessons 1–17',
    description: 'Full-curriculum milestone evaluation across all 17 lessons submitted to Teacher Marina with Macedonian marks 1–5.',
  },
];

export const SUBMISSIONS_STORAGE_KEY = 'gateway_b1_form_submissions_v1';

export function loadFormSubmissions(): FormSubmissionRecord[] {
  try {
    const raw = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {}

  // Initial seed of realistic submitted form entries so the teacher immediately sees existing results
  const defaultSubmissions: FormSubmissionRecord[] = [
    {
      id: 'sub-elena-unit7',
      studentName: 'Elena Rostova',
      unitId: 'unit7',
      unitTitle: 'Lesson 7 & 8: Personality Portraits & Compound Adjectives',
      formId: '1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ',
      timestamp: Date.now() - 3600000 * 2, // 2 hours ago
      scoresSummary: 'Compound Sort: 9/10 | Nuance Pairs: 9/10 | Portrait Essay: 10/10',
      totalPoints: 28,
      maxPoints: 30,
      percentage: 93,
      productionText: 'Title: My Inspiring Grandmother. Appearance: well-dressed, wavy silver hair. Character: warm-hearted, down-to-earth.',
    },
    {
      id: 'sub-elena-unit5',
      studentName: 'Elena Rostova',
      unitId: 'unit5',
      unitTitle: 'Unit 2: Lessons 5 & 6 (Present Perfect & City Skies)',
      formId: '1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w',
      timestamp: Date.now() - 86400000 * 2, // 2 days ago
      scoresSummary: 'Time Indicators: 18/20 | Tense Choice: 9/10 | Quick-Fire: 6/6',
      totalPoints: 33,
      maxPoints: 36,
      percentage: 92,
      productionText: '1. Simple: I have finished my essay. 2. Continuous: I have been studying English for three years.',
    },
    {
      id: 'sub-lucas-unit5',
      studentName: 'Lucas Silva',
      unitId: 'unit5',
      unitTitle: 'Unit 2: Lessons 5 & 6 (Present Perfect & City Skies)',
      formId: '1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w',
      timestamp: Date.now() - 3600000 * 8, // 8 hours ago
      scoresSummary: 'Time Indicators: 11/20 | Tense Choice: 6/10 | Quick-Fire: 4/6',
      totalPoints: 21,
      maxPoints: 36,
      percentage: 58,
      productionText: '1. Simple: I have watched the movie. 2. Continuous: I have been playing soccer since morning.',
    },
    {
      id: 'sub-lucas-unit4',
      studentName: 'Lucas Silva',
      unitId: 'unit4',
      unitTitle: 'Unit 1: Lesson 4 (Collocations & Idioms)',
      formId: '1FAIpQLSfo3ZDnTo6uw9vHhbxkSI5nYG9vXiw7k4UB0eTLGY2mukMm0g',
      timestamp: Date.now() - 86400000 * 4, // 4 days ago
      scoresSummary: 'Fill-in-the-Blanks Cloze: 12/16 | Idiom Quiz: 7/8',
      totalPoints: 19,
      maxPoints: 24,
      percentage: 79,
      productionText: 'Sentence 1: He gave me a cold shoulder after the argument. Sentence 2: We see eye to eye on football.',
    },
    {
      id: 'sub-maya-unit7',
      studentName: 'Maya Lin',
      unitId: 'unit7',
      unitTitle: 'Lesson 7 & 8: Personality Portraits & Compound Adjectives',
      formId: '1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ',
      timestamp: Date.now() - 3600000 * 24, // 1 day ago
      scoresSummary: 'Compound Sort: 9/10 | Nuance Pairs: 8/10 | Portrait Essay: 9/10',
      totalPoints: 26,
      maxPoints: 30,
      percentage: 87,
      productionText: 'Title: The Sculptor in the Studio. Appearance: tall, dark-haired, expressive hands. Character: self-disciplined, visionary.',
    },
    {
      id: 'sub-alex-unit1',
      studentName: 'Alex',
      unitId: 'unit1',
      unitTitle: 'Unit 1: Lessons 1 & 2 (Personality & Grammar)',
      formId: '1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A',
      timestamp: Date.now() - 86400000 * 5, // 5 days ago
      scoresSummary: 'Appearance Matrix: 15/20 | Color Gap-Fill: 5/6 | Flashcards Mastered: 12/20',
      totalPoints: 20,
      maxPoints: 26,
      percentage: 77,
      productionText: 'Dominant trait: Cheerful and reliable.',
    },
  ];

  try {
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(defaultSubmissions));
  } catch {}

  return defaultSubmissions;
}

export function recordFormSubmission(
  sub: Omit<FormSubmissionRecord, 'id' | 'timestamp'>
): FormSubmissionRecord {
  const current = loadFormSubmissions();
  const newRecord: FormSubmissionRecord = {
    ...sub,
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: Date.now(),
  };

  const updated = [newRecord, ...current];
  try {
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(updated));
  } catch {}

  return newRecord;
}

export function deleteFormSubmission(id: string): FormSubmissionRecord[] {
  const current = loadFormSubmissions();
  const updated = current.filter((s) => s.id !== id);
  try {
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(updated));
  } catch {}
  return updated;
}

export function downloadSubmissionsCsv(submissions: FormSubmissionRecord[]) {
  const headers = [
    'Submission ID',
    'Student Name',
    'Unit Title',
    'Form ID',
    'Submitted Date & Time',
    'Scores Summary',
    'Total Points',
    'Max Points',
    'Score Percentage',
    'Production / Written Work',
  ];

  const rows = submissions.map((s) => [
    `"${s.id}"`,
    `"${s.studentName.replace(/"/g, '""')}"`,
    `"${s.unitTitle.replace(/"/g, '""')}"`,
    `"${s.formId}"`,
    `"${new Date(s.timestamp).toLocaleString()}"`,
    `"${s.scoresSummary.replace(/"/g, '""')}"`,
    s.totalPoints,
    s.maxPoints,
    `"${s.percentage}%"`,
    `"${(s.productionText || '').replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute(
    'download',
    `gateway_b1_form_submissions_${new Date().toISOString().split('T')[0]}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
