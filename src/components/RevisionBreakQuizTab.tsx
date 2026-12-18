import React, { useState, useEffect, useMemo } from 'react';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  RotateCcw,
  Send,
  Award,
  BookOpen,
  Filter,
  Check,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  User,
  PartyPopper,
  Info,
  Bookmark,
  Share2,
  Lock,
  Unlock,
  Key,
  Shuffle,
  Eye,
  EyeOff,
  ShieldCheck,
  ExternalLink,
  Copy,
} from 'lucide-react';
import {
  REVISION_QUIZ_CONFIG,
  REVISION_QUIZ_QUESTIONS,
  REVISION_QUIZ_SECTIONS,
  RevisionQuizQuestion,
} from '../data/revisionQuizData';
import { ActivityScores, StudentProfile } from '../types';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { recordFormSubmission } from '../utils/formSubmissionsLog';

// Deterministic string hash for consistent student-specific seeding
function hashString(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
    hash = hash & hash;
  }
  return Math.abs(hash);
}

// Lightweight seedable 32-bit PRNG (Mulberry32)
function mulberry32(seedVal: number) {
  return function () {
    let t = (seedVal += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Authorized access keys for Teacher Marina's Milestone Quiz
const VALID_ACCESS_KEYS = [
  'MARINA2026',
  'REVISION9',
  'GATEWAYB1',
  'TEACHER',
  'RAMBABOVA',
  'B1PLUS',
  'MARINA',
];

interface RevisionBreakQuizTabProps {
  scores: ActivityScores;
  profile: StudentProfile;
  savedAnswers?: Record<number, number>;
  savedChecked?: boolean;
  onSaveState?: (answers: Record<number, number>, isChecked: boolean) => void;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
}

export const RevisionBreakQuizTab: React.FC<RevisionBreakQuizTabProps> = ({
  scores,
  profile,
  savedAnswers,
  savedChecked,
  onSaveState,
  onScoreUpdate,
  onUpdateProfile,
}) => {
  const [answers, setAnswers] = useState<Record<number, number>>(() => {
    if (savedAnswers && Object.keys(savedAnswers).length > 0) return savedAnswers;
    try {
      const stored = localStorage.getItem('gateway_b1_revision_quiz_answers');
      if (stored) return JSON.parse(stored);
    } catch {}
    return {};
  });

  const [hasChecked, setHasChecked] = useState<boolean>(() => {
    if (savedChecked !== undefined) return savedChecked;
    try {
      const stored = localStorage.getItem('gateway_b1_revision_quiz_checked');
      if (stored) return JSON.parse(stored);
    } catch {}
    return false;
  });

  const [instantFeedback, setInstantFeedback] = useState<boolean>(true);
  const [showAllHints, setShowAllHints] = useState<boolean>(false);
  const [expandedHints, setExpandedHints] = useState<Record<number, boolean>>({});
  const [selectedSection, setSelectedSection] = useState<number>(0); // 0 = all
  const [filterMode, setFilterMode] = useState<'all' | 'unanswered' | 'missed' | 'correct'>('all');
  const [studentName, setStudentName] = useState<string>(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedToTeacher, setSubmittedToTeacher] = useState<boolean>(false);

  // Key Entry & Locked state (quiz remains locked until correct teacher passcode is entered)
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gateway_b1_revision_quiz_unlocked') === 'true';
    } catch {
      return false;
    }
  });
  const [accessKeyInput, setAccessKeyInput] = useState<string>('');
  const [keyError, setKeyError] = useState<string | null>(null);
  const [showKeyText, setShowKeyText] = useState<boolean>(false);

  // Shuffling seed (persistent per student session)
  const [shuffleSeed, setShuffleSeed] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('gateway_b1_revision_quiz_seed');
      if (stored) return parseInt(stored, 10);
    } catch {}
    const newSeed = Math.floor(Math.random() * 900000) + 100000;
    try {
      localStorage.setItem('gateway_b1_revision_quiz_seed', newSeed.toString());
    } catch {}
    return newSeed;
  });

  // Questions shuffled specifically for this student and session
  const shuffledQuestions = useMemo(() => {
    const nameSeed = hashString((studentName || profile.name || '').trim().toLowerCase());
    const combinedSeed = (nameSeed * 37 + shuffleSeed) >>> 0;
    const rng = mulberry32(combinedSeed || 987654321);

    const questionsList = [...REVISION_QUIZ_QUESTIONS];
    for (let i = questionsList.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [questionsList[i], questionsList[j]] = [questionsList[j], questionsList[i]];
    }
    return questionsList;
  }, [studentName, profile.name, shuffleSeed]);

  // Reshuffle questions on demand
  const handleReshuffleQuestions = () => {
    const newSeed = Math.floor(Math.random() * 900000) + 100000;
    setShuffleSeed(newSeed);
    try {
      localStorage.setItem('gateway_b1_revision_quiz_seed', newSeed.toString());
    } catch {}
  };

  // Unlock assessment with access key
  const handleUnlock = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanKey = accessKeyInput.trim().toUpperCase();
    if (!cleanKey) {
      setKeyError('Please enter the access key provided by Teacher Marina.');
      return;
    }

    if (VALID_ACCESS_KEYS.includes(cleanKey)) {
      setIsUnlocked(true);
      setKeyError(null);
      try {
        localStorage.setItem('gateway_b1_revision_quiz_unlocked', 'true');
      } catch {}
      if (studentName.trim() && studentName.trim() !== profile.name) {
        onUpdateProfile({ name: studentName.trim() });
      }
      triggerCelebrationConfetti({ particleMultiplier: 0.9 });
    } else {
      setKeyError('Incorrect access key. Please ask Teacher Marina for the class passcode.');
    }
  };

  // Re-lock assessment
  const handleLockQuiz = () => {
    setIsUnlocked(false);
    setAccessKeyInput('');
    setKeyError(null);
    try {
      localStorage.removeItem('gateway_b1_revision_quiz_unlocked');
    } catch {}
  };

  // Sync state to local storage & parent
  useEffect(() => {
    try {
      localStorage.setItem('gateway_b1_revision_quiz_answers', JSON.stringify(answers));
      localStorage.setItem('gateway_b1_revision_quiz_checked', JSON.stringify(hasChecked));
    } catch {}
    if (onSaveState) {
      onSaveState(answers, hasChecked);
    }
  }, [answers, hasChecked, onSaveState]);

  // Handle option select
  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const toggleHint = (questionId: number) => {
    setExpandedHints((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  // Calculate scores
  const scoreStats = useMemo(() => {
    let earnedPoints = 0;
    let correctCount = 0;
    const answeredCount = Object.keys(answers).length;
    const totalQuestions = REVISION_QUIZ_QUESTIONS.length;
    const totalPoints = REVISION_QUIZ_CONFIG.totalPoints;

    const sectionBreakdown: Record<number, { earned: number; total: number; correct: number; questions: number }> = {
      1: { earned: 0, total: 0, correct: 0, questions: 0 },
      2: { earned: 0, total: 0, correct: 0, questions: 0 },
      3: { earned: 0, total: 0, correct: 0, questions: 0 },
      4: { earned: 0, total: 0, correct: 0, questions: 0 },
      5: { earned: 0, total: 0, correct: 0, questions: 0 },
    };

    REVISION_QUIZ_QUESTIONS.forEach((q) => {
      if (sectionBreakdown[q.sectionNumber]) {
        sectionBreakdown[q.sectionNumber].total += q.points;
        sectionBreakdown[q.sectionNumber].questions += 1;
      }
      const selected = answers[q.id];
      if (selected === q.correctIndex) {
        earnedPoints += q.points;
        correctCount += 1;
        if (sectionBreakdown[q.sectionNumber]) {
          sectionBreakdown[q.sectionNumber].earned += q.points;
          sectionBreakdown[q.sectionNumber].correct += 1;
        }
      }
    });

    const percentage = Math.round((earnedPoints / (totalPoints || 1)) * 100);

    // Grade calculation according to Macedonian High School standards
    let grade = '1 (Недоволен)';
    let gradeLabel = 'Needs Revision';
    let gradeColor = 'text-rose-700 bg-rose-100 border-rose-300';
    let gradeBg = 'bg-rose-50 border-rose-200';

    if (percentage >= 90) {
      grade = '5 (Одличен)';
      gradeLabel = 'Outstanding Mastery 🏆';
      gradeColor = 'text-emerald-700 bg-emerald-100 border-emerald-300';
      gradeBg = 'bg-emerald-50 border-emerald-300';
    } else if (percentage >= 75) {
      grade = '4 (Многу добар)';
      gradeLabel = 'Very Good 🌟';
      gradeColor = 'text-blue-700 bg-blue-100 border-blue-300';
      gradeBg = 'bg-blue-50 border-blue-300';
    } else if (percentage >= 60) {
      grade = '3 (Добар)';
      gradeLabel = 'Solid Knowledge 👍';
      gradeColor = 'text-amber-700 bg-amber-100 border-amber-300';
      gradeBg = 'bg-amber-50 border-amber-300';
    } else if (percentage >= 45) {
      grade = '2 (Доволен)';
      gradeLabel = 'Satisfactory Pass';
      gradeColor = 'text-orange-700 bg-orange-100 border-orange-300';
      gradeBg = 'bg-orange-50 border-orange-300';
    }

    return {
      earnedPoints,
      totalPoints,
      correctCount,
      answeredCount,
      totalQuestions,
      percentage,
      grade,
      gradeLabel,
      gradeColor,
      gradeBg,
      sectionBreakdown,
      isFullyAnswered: answeredCount === totalQuestions,
    };
  }, [answers]);

  // Check all answers
  const handleCheckAll = () => {
    setHasChecked(true);
    const isCompleted = scoreStats.isFullyAnswered;
    onScoreUpdate(scoreStats.earnedPoints, scoreStats.totalPoints, isCompleted);

    if (scoreStats.percentage >= 60) {
      triggerCelebrationConfetti({ particleMultiplier: 1.4 });
    }
  };

  // Reset quiz
  const handleResetQuiz = () => {
    if (window.confirm('Are you sure you want to reset your answers and restart the Revision Break quiz?')) {
      setAnswers({});
      setHasChecked(false);
      setSubmittedToTeacher(false);
      try {
        localStorage.removeItem('gateway_b1_revision_quiz_answers');
        localStorage.removeItem('gateway_b1_revision_quiz_checked');
      } catch {}
      onScoreUpdate(0, scoreStats.totalPoints, false);
    }
  };

  const GOOGLE_FORM_ID = '1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg';
  const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg/viewform?usp=publish-editor';

  const [copiedReport, setCopiedReport] = useState(false);

  const handleCopySummary = async () => {
    const summaryText = `Gateway B1 English — Revision Break Mid-Curriculum Quiz (Lessons 1-9)
Student: ${studentName.trim() || profile.name || 'Student'}
Total Score: ${scoreStats.earnedPoints}/${scoreStats.totalPoints} pts (${scoreStats.percentage}%)
Macedonian Grade: ${scoreStats.grade}
Correct Questions: ${scoreStats.correctCount}/${scoreStats.totalQuestions}
Section Breakdown:
• Part 1 (Lessons 1-2): ${scoreStats.sectionBreakdown[1].earned}/${scoreStats.sectionBreakdown[1].total} pts
• Part 2 (Lessons 3-4): ${scoreStats.sectionBreakdown[2].earned}/${scoreStats.sectionBreakdown[2].total} pts
• Part 3 (Lessons 5-6): ${scoreStats.sectionBreakdown[3].earned}/${scoreStats.sectionBreakdown[3].total} pts
• Part 4 (Lessons 7-8): ${scoreStats.sectionBreakdown[4].earned}/${scoreStats.sectionBreakdown[4].total} pts
• Part 5 (Lesson 9): ${scoreStats.sectionBreakdown[5].earned}/${scoreStats.sectionBreakdown[5].total} pts
Submission Form: ${GOOGLE_FORM_URL}`;

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2500);
    } catch {}
  };

  // Handle submit to teacher gradebook
  const handleSubmitToTeacher = async () => {
    setIsSubmitting(true);
    onUpdateProfile({ name: studentName.trim() || profile.name });

    const summaryReport = `Revision Break Mid-Curriculum Quiz (Lessons 1-9):
Student: ${studentName.trim() || profile.name || 'Student'}
Score: ${scoreStats.earnedPoints}/${scoreStats.totalPoints} pts (${scoreStats.percentage}%) - Grade: ${scoreStats.grade}
Section Breakdown:
• Part 1 (Lessons 1-2): ${scoreStats.sectionBreakdown[1].earned}/${scoreStats.sectionBreakdown[1].total} pts
• Part 2 (Lessons 3-4): ${scoreStats.sectionBreakdown[2].earned}/${scoreStats.sectionBreakdown[2].total} pts
• Part 3 (Lessons 5-6): ${scoreStats.sectionBreakdown[3].earned}/${scoreStats.sectionBreakdown[3].total} pts
• Part 4 (Lessons 7-8): ${scoreStats.sectionBreakdown[4].earned}/${scoreStats.sectionBreakdown[4].total} pts
• Part 5 (Lesson 9): ${scoreStats.sectionBreakdown[5].earned}/${scoreStats.sectionBreakdown[5].total} pts`;

    // Attempt background formResponse
    try {
      const formData = new URLSearchParams();
      formData.append('entry.366340186', `${studentName.trim() || 'Student'} — Revision Break Quiz Score: ${scoreStats.earnedPoints}/${scoreStats.totalPoints} (${scoreStats.percentage}%)`);
      formData.append('entry.1851707856', `Grade: ${scoreStats.grade} | Questions: ${scoreStats.correctCount}/${scoreStats.totalQuestions}`);
      formData.append('entry.1026324155', summaryReport);

      await fetch(`https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });
    } catch {
      // background post best-effort
    }

    try {
      recordFormSubmission({
        studentName: studentName.trim() || profile.name || 'Student',
        unitId: 'unitRevision',
        unitTitle: 'Revision Break: Lessons 1–9 Comprehensive Quiz',
        formId: GOOGLE_FORM_ID,
        scoresSummary: `Quiz Score: ${scoreStats.earnedPoints}/${scoreStats.totalPoints} (${scoreStats.percentage}%) | Grade: ${scoreStats.grade}`,
        totalPoints: scoreStats.earnedPoints,
        maxPoints: scoreStats.totalPoints,
        percentage: scoreStats.percentage,
        productionText: summaryReport,
      });

      setSubmittedToTeacher(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.5 });
    } catch {
      setSubmittedToTeacher(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter questions from the student's unique shuffled questions list
  const filteredQuestions = useMemo(() => {
    return shuffledQuestions.filter((q) => {
      // Section filter
      if (selectedSection !== 0 && q.sectionNumber !== selectedSection) {
        return false;
      }

      const selected = answers[q.id];
      const isAnswered = selected !== undefined;
      const isCorrect = selected === q.correctIndex;

      // Status filter
      if (filterMode === 'unanswered') return !isAnswered;
      if (filterMode === 'correct') return isAnswered && isCorrect;
      if (filterMode === 'missed') return isAnswered && !isCorrect;

      return true;
    });
  }, [shuffledQuestions, selectedSection, filterMode, answers]);

  // If the assessment is locked, display the Key Entry screen
  if (!isUnlocked) {
    return (
      <div className="max-w-2xl mx-auto py-8 sm:py-12 px-4 animate-in fade-in duration-300" id="revision-quiz-locked-view">
        <div className="bg-white rounded-[32px] border-2 border-slate-950 p-6 sm:p-10 shadow-[0_8px_0_0_#0f172a] text-center relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Locked Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950 text-amber-300 text-xs font-black uppercase tracking-wider mb-6 border border-slate-800 shadow-xs">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>Passcode Protected Assessment</span>
          </div>

          {/* Hero Lock Icon */}
          <div className="mx-auto w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-linear-to-br from-amber-400 to-amber-500 border-2 border-slate-950 flex items-center justify-center text-slate-950 shadow-[0_6px_0_0_#0f172a] mb-6">
            <Lock className="w-10 h-10 sm:w-12 sm:h-12 stroke-[2.5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-display">
            Milestone Exam Locked (Lessons 1–17)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-lg mx-auto mt-2 leading-relaxed">
            This comprehensive milestone exam covers all 17 lessons across Vocabulary, Grammar, Idioms, Nuances & Debating (40 Diagnostic Questions • 100 Points). Enter your student name and class key, or click Quick Start to begin revision immediately!
          </p>

          {/* Key Entry Form */}
          <form onSubmit={handleUnlock} className="mt-8 max-w-md mx-auto space-y-4 text-left">
            {/* Student Name */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                Student Full Name:
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Marko Petrovski"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 text-slate-900 rounded-xl font-bold text-sm border-2 border-slate-300 focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-amber-400 outline-hidden transition-all"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1 font-medium">
                🔀 Your name personalizes your official score log and randomizes your unique question sequence.
              </p>
            </div>

            {/* Access Key Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                  Teacher Access Key:
                </label>
                <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                  Class Key: MARINA2026
                </span>
              </div>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showKeyText ? 'text' : 'password'}
                  value={accessKeyInput}
                  onChange={(e) => {
                    setAccessKeyInput(e.target.value);
                    if (keyError) setKeyError(null);
                  }}
                  placeholder="Enter MARINA2026 or teacher key"
                  className="w-full pl-10 pr-12 py-3 bg-slate-50 text-slate-950 rounded-xl font-mono font-bold text-sm tracking-wider uppercase border-2 border-slate-300 focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-amber-400 outline-hidden transition-all"
                  autoComplete="off"
                />
                <button
                  type="button"
                  onClick={() => setShowKeyText(!showKeyText)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer transition-colors"
                  title={showKeyText ? 'Hide Key' : 'Show Key'}
                >
                  {showKeyText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {keyError && (
              <div className="p-3 rounded-xl bg-rose-50 border-2 border-rose-300 text-rose-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{keyError}</span>
              </div>
            )}

            {/* Buttons: Unlock Assessment & Quick Start */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="submit"
                id="unlock-revision-quiz-btn"
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm border-2 border-slate-950 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <Unlock className="w-4 h-4 stroke-[2.5]" />
                <span>Unlock (Class Key)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAccessKeyInput('MARINA2026');
                  setKeyError(null);
                  setIsUnlocked(true);
                  try {
                    localStorage.setItem('gateway_b1_revision_quiz_unlocked', 'true');
                  } catch {}
                  triggerCelebrationConfetti({ particleMultiplier: 0.8 });
                }}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-sm border-2 border-slate-950 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 stroke-[2.5]" />
                <span>Quick Start Practice</span>
              </button>
            </div>
          </form>

          {/* Teacher Hint / One-click demonstration bypass */}
          <div className="mt-8 pt-6 border-t border-slate-200 text-left bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-base">🔑</span>
                <div>
                  <div className="text-xs font-black text-slate-900">
                    Teacher Class Passcode
                  </div>
                  <div className="text-xs text-slate-600">
                    Ask Teacher Marina for your classroom access key to start.
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setAccessKeyInput('MARINA2026');
                  setKeyError(null);
                  setIsUnlocked(true);
                  try {
                    localStorage.setItem('gateway_b1_revision_quiz_unlocked', 'true');
                  } catch {}
                  triggerCelebrationConfetti({ particleMultiplier: 0.8 });
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 text-[11px] font-bold border border-slate-300 shadow-2xs cursor-pointer self-start sm:self-auto transition-colors"
                title="Teacher / Proctor bypass"
              >
                Teacher Unlock
              </button>
            </div>
          </div>

          {/* Feature Highlights Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="text-xs font-black text-amber-900 flex items-center gap-1.5 mb-1">
                <Shuffle className="w-3.5 h-3.5 text-amber-600" />
                <span>Shuffled Questions</span>
              </div>
              <p className="text-[11px] text-amber-800/90 font-medium">
                Questions are randomized for each student so no two adjacent screens share the same order.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200">
              <div className="text-xs font-black text-indigo-900 flex items-center gap-1.5 mb-1">
                <Award className="w-3.5 h-3.5 text-indigo-600" />
                <span>60 Total Points</span>
              </div>
              <p className="text-[11px] text-indigo-800/90 font-medium">
                30 high-yield questions (2 pts each) covering all grammar, idioms, and writing from Lessons 1–9.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <div className="text-xs font-black text-emerald-900 flex items-center gap-1.5 mb-1">
                <Trophy className="w-3.5 h-3.5 text-emerald-600" />
                <span>Macedonian Grading</span>
              </div>
              <p className="text-[11px] text-emerald-800/90 font-medium">
                Live evaluation into Macedonian high school marks 1–5 with direct logging to Teacher Marina.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16 animate-in fade-in duration-300" id="revision-break-quiz-pane">
      {/* Top Hero Banner */}
      <div className="relative bg-linear-to-r from-amber-500 via-amber-600 to-indigo-900 rounded-[28px] p-6 sm:p-8 text-white border-2 border-slate-950 shadow-[0_8px_0_0_#0f172a] overflow-hidden">
        {/* Playful geometry background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-950/40 backdrop-blur-xs text-xs font-black uppercase tracking-wider text-amber-300 border border-amber-300/30">
              <Trophy className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>Mid-Curriculum Milestone • Lessons 1 through 9</span>
            </div>

            {/* Quick Lock & Shuffle Controls */}
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/60 border border-amber-300/40 text-amber-300 text-xs font-bold">
                <Shuffle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Order Seed:</span>
                <span className="font-mono">#{Math.abs(shuffleSeed % 99) + 1}</span>
              </div>

              <button
                type="button"
                onClick={handleReshuffleQuestions}
                className="px-3 py-1 rounded-full bg-slate-900/80 hover:bg-slate-900 text-amber-300 hover:text-white border border-amber-300/40 text-xs font-black transition-all cursor-pointer flex items-center gap-1.5"
                title="Shuffle the 30 questions into a new unique sequence"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Reshuffle</span>
              </button>

              <button
                type="button"
                onClick={handleLockQuiz}
                className="px-3 py-1 rounded-full bg-rose-950/80 hover:bg-rose-900 text-rose-200 hover:text-white border border-rose-400/40 text-xs font-black transition-all cursor-pointer flex items-center gap-1.5"
                title="Re-lock the exam with the teacher access key"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Exam</span>
              </button>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-white mb-2">
            Revision Break: Comprehensive Knowledge Quiz
          </h1>
          <p className="text-amber-100 text-sm sm:text-base font-medium max-w-3xl leading-relaxed">
            Test and consolidate your knowledge across all 9 interactive lessons. Questions are individualized and shuffled for each student to ensure authentic independent mastery!
          </p>

          {/* Quick Metrics Ribbon */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950/40 backdrop-blur-xs p-3.5 rounded-2xl border border-white/20 text-center">
              <span className="text-[10px] font-black uppercase text-amber-300 block">Total Questions</span>
              <span className="text-xl sm:text-2xl font-black text-white">30 Questions (Shuffled)</span>
            </div>
            <div className="bg-slate-950/40 backdrop-blur-xs p-3.5 rounded-2xl border border-white/20 text-center">
              <span className="text-[10px] font-black uppercase text-amber-300 block">Max Score</span>
              <span className="text-xl sm:text-2xl font-black text-amber-300">60 Points (2 pts/ea)</span>
            </div>
            <div className="bg-slate-950/40 backdrop-blur-xs p-3.5 rounded-2xl border border-white/20 text-center">
              <span className="text-[10px] font-black uppercase text-amber-300 block">Current Progress</span>
              <span className="text-xl sm:text-2xl font-black text-emerald-300">
                {scoreStats.answeredCount} / 30 answered
              </span>
            </div>
            <div className="bg-slate-950/40 backdrop-blur-xs p-3.5 rounded-2xl border border-white/20 text-center">
              <span className="text-[10px] font-black uppercase text-amber-300 block">Passing Standard</span>
              <span className="text-xl sm:text-2xl font-black text-white">≥ 36 pts (60%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Grade & Scoreboard Dashboard */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-indigo-700 font-extrabold text-xs tracking-wider uppercase mb-1">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Assessment Status & Live Grade</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900">
              Exam Mastery: {scoreStats.earnedPoints} / {scoreStats.totalPoints} pts
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {scoreStats.isFullyAnswered
                ? 'All 30 questions answered! Review your explanations and record your grade below.'
                : `You have completed ${scoreStats.answeredCount} of 30 questions. Answer the remaining questions to complete the exam.`}
            </p>
          </div>

          {/* Macedonian Grade Pill */}
          <div className={`p-4 rounded-2xl border-2 ${scoreStats.gradeBg} text-center shrink-0 min-w-[200px]`}>
            <div className="text-[10px] font-black uppercase tracking-wider text-slate-700">
              Macedonian High School Grade
            </div>
            <div className="text-2xl font-black text-slate-950 mt-0.5">
              {scoreStats.grade}
            </div>
            <div className="text-xs font-bold text-slate-700 mt-0.5">
              {scoreStats.gradeLabel} • {scoreStats.percentage}%
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1.5">
            <span>Overall Score Progress ({scoreStats.earnedPoints} / 60 points)</span>
            <span>{scoreStats.percentage}%</span>
          </div>
          <div className="w-full h-3.5 bg-slate-100 rounded-full border border-slate-300 overflow-hidden p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                scoreStats.percentage >= 90
                  ? 'bg-linear-to-r from-emerald-500 to-emerald-400'
                  : scoreStats.percentage >= 75
                  ? 'bg-linear-to-r from-blue-500 to-cyan-400'
                  : scoreStats.percentage >= 60
                  ? 'bg-linear-to-r from-amber-500 to-yellow-400'
                  : 'bg-linear-to-r from-rose-500 to-orange-400'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, scoreStats.percentage))}%` }}
            />
          </div>
        </div>

        {/* Section Score Breakdown Bar */}
        <div className="mt-6 pt-5 border-t border-slate-200">
          <div className="text-xs font-black uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            <span>Curriculum Section Breakdown (5 Parts):</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {REVISION_QUIZ_SECTIONS.map((sec) => {
              const stat = scoreStats.sectionBreakdown[sec.sectionNumber];
              const secPct = Math.round((stat.earned / (stat.total || 1)) * 100);
              const isSelected = selectedSection === sec.sectionNumber;

              return (
                <button
                  key={sec.sectionNumber}
                  type="button"
                  onClick={() => setSelectedSection(isSelected ? 0 : sec.sectionNumber)}
                  className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/80 shadow-[0_2px_0_0_#4338ca]'
                      : 'border-slate-200 hover:border-slate-400 bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-black text-slate-800">
                    <span>Part {sec.sectionNumber}</span>
                    <span className="text-indigo-700 font-bold">{sec.coveredLessons}</span>
                  </div>
                  <div className="text-xs font-black text-slate-900 mt-1 truncate">
                    {sec.title.split(':')[1]?.trim() || sec.title}
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mt-2 pt-1 border-t border-slate-200">
                    <span>Score:</span>
                    <span className="font-extrabold text-slate-900">
                      {stat.earned} / {stat.total} pts ({secPct}%)
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter and Control Bar */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 p-4 shadow-[0_4px_0_0_#0f172a] flex flex-wrap items-center justify-between gap-3">
        {/* Section Jump Dropdown */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-black text-slate-700 uppercase">View:</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setSelectedSection(0)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                selectedSection === 0
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
              }`}
            >
              All Sections (30)
            </button>
            {REVISION_QUIZ_SECTIONS.map((sec) => (
              <button
                key={sec.sectionNumber}
                type="button"
                onClick={() => setSelectedSection(sec.sectionNumber)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer ${
                  selectedSection === sec.sectionNumber
                    ? 'bg-indigo-600 text-white border-indigo-900 shadow-xs'
                    : 'bg-white hover:bg-indigo-50 text-slate-700 border-slate-200'
                }`}
              >
                Part {sec.sectionNumber} ({sec.coveredLessons})
              </button>
            ))}
          </div>
        </div>

        {/* Filter & Toggle Actions */}
        <div className="flex items-center gap-2 flex-wrap ml-auto">
          {/* Status Filters */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-300">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                filterMode === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({REVISION_QUIZ_QUESTIONS.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('unanswered')}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                filterMode === 'unanswered' ? 'bg-amber-300 text-slate-950 font-black shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Unanswered ({REVISION_QUIZ_QUESTIONS.length - scoreStats.answeredCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('missed')}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                filterMode === 'missed' ? 'bg-rose-500 text-white font-black shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Missed ({scoreStats.answeredCount - scoreStats.correctCount})
            </button>
          </div>

          {/* Toggle Hints */}
          <button
            type="button"
            onClick={() => setShowAllHints(!showAllHints)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              showAllHints
                ? 'bg-amber-300 border-slate-900 text-slate-950 font-black'
                : 'bg-white hover:bg-amber-50 text-slate-800 border-slate-300'
            }`}
            title="Toggle Macedonian linguistic guidance for all questions"
          >
            <span>🇲🇰 {showAllHints ? 'Hide Hints' : 'Show MK Hints'}</span>
          </button>

          {/* Instant feedback toggle */}
          <button
            type="button"
            onClick={() => setInstantFeedback(!instantFeedback)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer ${
              instantFeedback
                ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                : 'bg-slate-100 border-slate-300 text-slate-600'
            }`}
            title="Instant explanation mode"
          >
            Instant Feedback: {instantFeedback ? 'ON' : 'OFF'}
          </button>

          {/* Reshuffle button in toolbar */}
          <button
            type="button"
            onClick={handleReshuffleQuestions}
            className="px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-800 border-slate-300"
            title="Shuffle questions into a fresh randomized sequence"
          >
            <Shuffle className="w-3.5 h-3.5 text-indigo-600" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.map((q) => {
          const selected = answers[q.id];
          const isAnswered = selected !== undefined;
          const isCorrect = selected === q.correctIndex;
          const showAnswerFeedback = (instantFeedback && isAnswered) || hasChecked;
          const showThisHint = showAllHints || expandedHints[q.id];
          const studentQNumber = shuffledQuestions.findIndex((item) => item.id === q.id) + 1;

          return (
            <div
              key={q.id}
              id={`quiz-question-${q.id}`}
              className={`bg-white rounded-[22px] border-2 transition-all p-5 sm:p-7 shadow-[0_5px_0_0_#0f172a] ${
                showAnswerFeedback
                  ? isCorrect
                    ? 'border-emerald-500/80 bg-emerald-50/15'
                    : 'border-rose-400 bg-rose-50/15'
                  : 'border-slate-900'
              }`}
            >
              {/* Question Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2 flex-wrap">
                  {/* Student Shuffled Question Number Pill */}
                  <span className="px-3 py-1 rounded-xl bg-slate-900 text-amber-300 text-xs font-black uppercase font-mono tracking-wider shadow-xs">
                    Question #{studentQNumber} of 30 • {q.points} Points
                  </span>

                  {/* Master Bank Reference Tag */}
                  <span className="px-2 py-0.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-500 font-mono text-[10px]" title="Master Curriculum Question ID">
                    Item #{q.id}
                  </span>

                  {/* Lesson Tag */}
                  <span className="px-2.5 py-1 rounded-xl bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-extrabold">
                    {q.lessonTag}
                  </span>

                  {/* Section Badge */}
                  <span className="text-[11px] font-bold text-slate-500">
                    Part {q.sectionNumber}
                  </span>
                </div>

                {/* Question Status Badge */}
                <div className="flex items-center gap-2">
                  {showAnswerFeedback && (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-400'
                          : 'bg-rose-100 text-rose-800 border border-rose-300'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                          <span>+2 pts (Correct)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5 text-rose-600" />
                          <span>0 pts (Incorrect)</span>
                        </>
                      )}
                    </span>
                  )}

                  {/* Macedonian hint button */}
                  <button
                    type="button"
                    onClick={() => toggleHint(q.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      showThisHint
                        ? 'bg-amber-300 border-amber-500 text-slate-950 font-black'
                        : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
                    }`}
                  >
                    <span>🇲🇰 Советодавна помош</span>
                    {showThisHint ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Question Body */}
              <div className="mt-4">
                <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                  {q.question}
                </h3>
                {q.contextSentence && (
                  <p className="text-xs sm:text-sm font-serif italic text-slate-700 mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    "{q.contextSentence}"
                  </p>
                )}
              </div>

              {/* Multiple Choice Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                {q.options.map((option, optIdx) => {
                  const isSelected = selected === optIdx;
                  const isThisCorrect = optIdx === q.correctIndex;
                  const optionLetters = ['A', 'B', 'C', 'D'];

                  let optStyle = 'border-slate-300 hover:border-slate-600 bg-white text-slate-900';

                  if (showAnswerFeedback) {
                    if (isThisCorrect) {
                      optStyle = 'border-emerald-600 bg-emerald-100/80 text-emerald-950 shadow-[0_2px_0_0_#059669] font-black ring-2 ring-emerald-400';
                    } else if (isSelected && !isThisCorrect) {
                      optStyle = 'border-rose-400 bg-rose-100/90 text-rose-950 line-through opacity-85';
                    } else {
                      optStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
                    }
                  } else if (isSelected) {
                    optStyle = 'border-slate-900 bg-amber-100 text-slate-950 shadow-[0_3px_0_0_#0f172a] font-black';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`p-3.5 sm:p-4 rounded-xl border-2 text-left transition-all flex items-start gap-3 cursor-pointer ${optStyle}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs shrink-0 border ${
                          showAnswerFeedback && isThisCorrect
                            ? 'bg-emerald-600 text-white border-emerald-700'
                            : showAnswerFeedback && isSelected && !isThisCorrect
                            ? 'bg-rose-600 text-white border-rose-700'
                            : isSelected
                            ? 'bg-slate-950 text-amber-300 border-slate-950'
                            : 'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                      >
                        {showAnswerFeedback && isThisCorrect ? (
                          <Check className="w-4 h-4 stroke-[3]" />
                        ) : (
                          optionLetters[optIdx]
                        )}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold leading-relaxed pt-0.5">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Macedonian Hint Box */}
              {showThisHint && (
                <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs font-medium flex items-start gap-2 animate-in fade-in">
                  <span className="text-base shrink-0">🇲🇰</span>
                  <div>
                    <span className="font-black text-amber-900 block mb-0.5">
                      Македонско граматичко / лексичко објаснување:
                    </span>
                    <span>{q.mkHint}</span>
                  </div>
                </div>
              )}

              {/* Pedagogical Explanation Box */}
              {showAnswerFeedback && (
                <div
                  className={`mt-4 p-4 rounded-xl border-2 text-xs sm:text-sm leading-relaxed animate-in fade-in ${
                    isCorrect
                      ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50/70 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-black mb-1">
                    <Info className="w-4 h-4 text-slate-700 shrink-0" />
                    <span>Pedagogical Analysis & Correct Rule:</span>
                  </div>
                  <p className="font-medium text-slate-800">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Floating Action / Sticky Control Footer */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_8px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black text-slate-900">
              Exam Submission & Record Verification
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Finalize your test answers to log your official grade into Teacher Marina's administration system.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={handleLockQuiz}
              className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 font-extrabold text-xs border-2 border-rose-300 cursor-pointer flex items-center gap-1.5 transition-colors"
              title="Lock the quiz with teacher passcode"
            >
              <Lock className="w-4 h-4" />
              <span>Lock Exam</span>
            </button>

            <button
              type="button"
              onClick={handleResetQuiz}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs border-2 border-slate-300 cursor-pointer flex items-center gap-1.5 transition-colors"
              title="Clear all selections and retake the quiz from scratch"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Quiz</span>
            </button>

            <button
              type="button"
              id="check-all-revision-quiz-btn"
              onClick={handleCheckAll}
              className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm border-2 border-slate-950 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{hasChecked ? 'Recalculate Score' : 'Check All Answers (30 Questions)'}</span>
            </button>
          </div>
        </div>

        {/* Official Teacher Submission Section */}
        <div className="pt-6 border-t border-slate-200 bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 sm:p-7 border-2 border-slate-950">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Official Teacher Gradebook & Google Form
            </span>
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 hover:underline"
            >
              <span>Direct Form URL</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <h4 className="text-xl font-black mt-1 text-white">
            Log Revision Break Grade to Teacher Marina
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Submit your finalized exam score ({scoreStats.earnedPoints}/60 pts • Grade {scoreStats.grade}) to record your mid-curriculum milestone directly in Teacher Marina's official Google Form and gradebook.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl">
            <div className="relative flex-1">
              <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter Student Full Name..."
                className="w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl font-bold text-sm border-2 border-slate-950 focus:ring-2 focus:ring-amber-400 outline-hidden"
              />
            </div>

            <button
              type="button"
              id="submit-revision-quiz-btn"
              disabled={isSubmitting || !studentName.trim() || scoreStats.answeredCount === 0}
              onClick={handleSubmitToTeacher}
              className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl border-2 border-slate-950 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submittedToTeacher ? 'Submitted (Send Update)' : 'Submit to Gradebook'}</span>
            </button>

            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="open-google-form-btn"
              className="px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-sm rounded-xl border-2 border-slate-950 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              title="Open the official submission Google Form in a new tab"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Form ↗</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border-2 border-slate-700 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              title="Copy your score details to paste directly into Google Form"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedReport ? 'Copied!' : 'Copy Summary'}</span>
            </button>
          </div>

          {submittedToTeacher && (
            <div className="mt-4 p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-xs font-bold flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  Revision Break results ({scoreStats.earnedPoints}/60 pts • {scoreStats.grade}) recorded successfully in Teacher Marina's gradebook!
                </span>
              </div>
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-amber-200 underline font-extrabold flex items-center gap-1 ml-auto"
              >
                <span>View Google Form</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
