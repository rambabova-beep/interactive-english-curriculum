import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Send,
  User,
  FileText,
  Loader2,
  Sparkles,
  PartyPopper,
  ExternalLink,
  BookOpen,
  CheckSquare,
  Zap,
  Clock,
  Layers,
  Trophy,
  ShieldCheck,
  Download,
  Key,
  Check,
  Copy,
} from 'lucide-react';
import { CurriculumUnit, ActivityScores, StudentProfile } from '../types';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { REVISION_QUIZ_CONFIG } from '../data/revisionQuizData';
import {
  generateFlashcardsDocxBlob,
  generateFlashcardsPdfBlob,
  generateAnswerKeyDocxBlob,
  generateAnswerKeyPdfBlob,
  downloadFileBlob,
} from '../utils/flashcardsDocumentGenerator';

interface RevisionSummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
  onNavigateToStudyGuide?: () => void;
  onNavigateToExercises?: () => void;
  onNavigateToExam?: () => void;
}

export const RevisionSummaryTab: React.FC<RevisionSummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile,
  onNavigateToStudyGuide,
  onNavigateToExercises,
  onNavigateToExam,
}) => {
  const [studentName, setStudentName] = useState<string>(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedToTeacher, setSubmittedToTeacher] = useState<boolean>(false);
  const [copiedAudit, setCopiedAudit] = useState<boolean>(false);
  const [isDownloadingWord, setIsDownloadingWord] = useState<boolean>(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);
  const [isDownloadingKeyWord, setIsDownloadingKeyWord] = useState<boolean>(false);
  const [isDownloadingKeyPdf, setIsDownloadingKeyPdf] = useState<boolean>(false);

  const handleDownloadDocx = async () => {
    try {
      setIsDownloadingWord(true);
      const blob = await generateFlashcardsDocxBlob();
      downloadFileBlob(blob, 'Revision_40_Flashcards_Sentences.docx');
    } catch (err) {
      console.error('Error downloading docx:', err);
      const link = document.createElement('a');
      link.href = '/Revision_40_Flashcards_Sentences.docx';
      link.download = 'Revision_40_Flashcards_Sentences.docx';
      link.click();
    } finally {
      setIsDownloadingWord(false);
    }
  };

  const handleDownloadPdf = () => {
    try {
      setIsDownloadingPdf(true);
      const blob = generateFlashcardsPdfBlob();
      downloadFileBlob(blob, 'Revision_40_Flashcards_Sentences.pdf');
    } catch (err) {
      console.error('Error downloading pdf:', err);
      const link = document.createElement('a');
      link.href = '/Revision_40_Flashcards_Sentences.pdf';
      link.download = 'Revision_40_Flashcards_Sentences.pdf';
      link.click();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleDownloadKeyDocx = async () => {
    try {
      setIsDownloadingKeyWord(true);
      const blob = await generateAnswerKeyDocxBlob();
      downloadFileBlob(blob, 'Revision_40_Flashcards_Answer_Key.docx');
    } catch (err) {
      console.error('Error downloading Answer Key docx:', err);
      const link = document.createElement('a');
      link.href = '/Revision_40_Flashcards_Answer_Key.docx';
      link.download = 'Revision_40_Flashcards_Answer_Key.docx';
      link.click();
    } finally {
      setIsDownloadingKeyWord(false);
    }
  };

  const handleDownloadKeyPdf = () => {
    try {
      setIsDownloadingKeyPdf(true);
      const blob = generateAnswerKeyPdfBlob();
      downloadFileBlob(blob, 'Revision_40_Flashcards_Answer_Key.pdf');
    } catch (err) {
      console.error('Error downloading Answer Key pdf:', err);
      const link = document.createElement('a');
      link.href = '/Revision_40_Flashcards_Answer_Key.pdf';
      link.download = 'Revision_40_Flashcards_Answer_Key.pdf';
      link.click();
    } finally {
      setIsDownloadingKeyPdf(false);
    }
  };

  // Read revision metrics
  const examScore = scores.revisionBreakScore ?? 0;
  const examTotal = scores.revisionBreakTotal ?? 100;
  const examCompleted = scores.revisionBreakCompleted ?? false;

  const exercisesScore = scores.revisionExercisesScore ?? 0;
  const exercisesTotal = scores.revisionExercisesTotal ?? 40;
  const exercisesCompleted = scores.revisionExercisesCompleted ?? false;

  // Track reviewed lessons count from storage
  const reviewedLessonsCount = (() => {
    try {
      const stored = localStorage.getItem('gateway_b1_revision_reviewed_lessons');
      if (stored) {
        const parsed = JSON.parse(stored);
        return Object.values(parsed).filter(Boolean).length;
      }
    } catch {}
    return 0;
  })();

  // Calculate composite milestone score (out of 140 points total: 100 exam + 40 exercises)
  const compositeEarned = Math.round((examScore + exercisesScore) * 10) / 10;
  const compositeTotal = 140;
  const compositePercentage = Math.round((compositeEarned / compositeTotal) * 100);

  // Macedonian High School Grade
  let grade = '1 (Недоволен)';
  let gradeBadgeColor = 'bg-rose-100 text-rose-800 border-rose-300';
  if (compositePercentage >= 90) {
    grade = '5 (Одличен)';
    gradeBadgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
  } else if (compositePercentage >= 75) {
    grade = '4 (Многу добар)';
    gradeBadgeColor = 'bg-blue-100 text-blue-800 border-blue-300';
  } else if (compositePercentage >= 60) {
    grade = '3 (Добар)';
    gradeBadgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
  } else if (compositePercentage >= 45) {
    grade = '2 (Доволен)';
    gradeBadgeColor = 'bg-orange-100 text-orange-800 border-orange-300';
  }

  // Pre-filled Google Form link
  const formUrl =
    'https://docs.google.com/forms/d/e/1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg/viewform?usp=publish-editor';

  const handleAuditCopy = () => {
    const text = [
      `GATEWAY B1+ COMPLETE MILESTONE EXAM & REVISION DOSSIER`,
      `Student Name: ${studentName || profile.name}`,
      `Exam Score: ${examScore}/${examTotal} pts (40 Questions)`,
      `Revision Exercises Score: ${exercisesScore}/${exercisesTotal} pts`,
      `Study Guide Progress: ${reviewedLessonsCount}/17 Lessons Reviewed`,
      `Composite Milestone: ${compositeEarned}/${compositeTotal} (${compositePercentage}%)`,
      `Macedonian Grade: ${grade}`,
      `CEFR Rating: B1+ Intermediate Mastery`,
      `Date: ${new Date().toLocaleDateString('mk-MK')}`,
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopiedAudit(true);
    setTimeout(() => setCopiedAudit(false), 2500);
  };

  const handleSubmitToTeacher = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedToTeacher(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.2 });

      recordFormSubmission({
        unitId: 'unitRevision',
        unitTitle: 'Lessons 1–17 Milestone Exam & Complete Revision Portfolio',
        formId: '1FAIpQLSfhqDN5IDQsZcaQCBMe4s-5xMLRM-h3DOpCkhAczJID8muOfg',
        studentName: studentName || profile.name,
        scoresSummary: `Exam: ${examScore}/${examTotal} pts (40 Qs), Revision Exercises: ${exercisesScore}/${exercisesTotal} pts, Reviewed: ${reviewedLessonsCount}/17 Lessons, Grade: ${grade}`,
        totalPoints: compositeEarned,
        maxPoints: compositeTotal,
        percentage: compositePercentage,
        productionText: `Macedonian Grade: ${grade} | Lessons Reviewed: ${reviewedLessonsCount}/17 | Exam: ${examScore}/${examTotal} | Exercises: ${exercisesScore}/${exercisesTotal}`,
      });
    }, 600);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Milestone Completion Banner */}
      <section className="bg-linear-to-br from-indigo-950 via-slate-950 to-blue-950 text-white rounded-3xl p-6 sm:p-8 md:p-10 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] relative overflow-hidden">
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider mb-4">
            <Trophy className="w-3.5 h-3.5" />
            <span>Full Curriculum Milestone Review</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-display text-white">
            Lessons 1–17 Milestone Portfolio & Results
          </h1>

          <p className="mt-2 text-sm sm:text-base text-slate-200 font-medium max-w-3xl leading-relaxed">
            Congratulations on reviewing all seventeen lessons of the Gateway B1+ curriculum. Here is your composite assessment summary, Macedonian grading scale, and verified completion dossier.
          </p>

          {/* Quick Metrics Ribbon */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <span className="text-[10px] font-black uppercase text-amber-300 block">Milestone Exam</span>
              <div className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {examScore} <span className="text-xs text-slate-300 font-bold">/ 100 pts</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <span className="text-[10px] font-black uppercase text-amber-300 block">Revision Exercises</span>
              <div className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {exercisesScore} <span className="text-xs text-slate-300 font-bold">/ 40 pts</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <span className="text-[10px] font-black uppercase text-amber-300 block">Study Guide</span>
              <div className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {reviewedLessonsCount} <span className="text-xs text-slate-300 font-bold">/ 17 lessons</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <span className="text-[10px] font-black uppercase text-amber-300 block">Macedonian Grade</span>
              <div className="text-base sm:text-lg font-black text-amber-300 mt-1 truncate">
                {grade}
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-blue-500/10 pointer-events-none blur-3xl" />
        <div className="absolute -right-8 -bottom-16 w-60 h-60 rounded-full bg-amber-500/10 pointer-events-none blur-3xl" />
      </section>

      {/* Task Performance Matrix */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-slate-950 font-display">
          Milestone Breakdown by Curriculum Domain
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Study Guide */}
          <div className="p-5 rounded-2xl border-2 border-slate-200 bg-slate-50 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-black text-blue-700 uppercase">Domain 1</span>
                <span className="text-xs font-black px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  {reviewedLessonsCount}/17
                </span>
              </div>
              <h3 className="font-black text-base text-slate-950">Study Guide & Rules</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Comprehensive review notes, audio pronunciation, stative tables, false friends, and P.E.E. formula across all 17 lessons.
              </p>
            </div>
            {onNavigateToStudyGuide && (
              <button
                type="button"
                onClick={onNavigateToStudyGuide}
                className="mt-4 w-full py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-300 transition-colors cursor-pointer"
              >
                Review Study Guide →
              </button>
            )}
          </div>

          {/* Card 2: Revision Exercises */}
          <div className="p-5 rounded-2xl border-2 border-slate-200 bg-slate-50 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-black text-amber-700 uppercase">Domain 2</span>
                <span className="text-xs font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  {exercisesScore}/40 pts
                </span>
              </div>
              <h3 className="font-black text-base text-slate-950">Interactive Revision Exercises</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Concept sorter, 12 sentence transformation challenges, speed terminology match, and synthesis cloze reading.
              </p>
            </div>
            {onNavigateToExercises && (
              <button
                type="button"
                onClick={onNavigateToExercises}
                className="mt-4 w-full py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-300 transition-colors cursor-pointer"
              >
                Practice Exercises →
              </button>
            )}
          </div>

          {/* Card 3: Milestone Exam */}
          <div className="p-5 rounded-2xl border-2 border-slate-200 bg-slate-50 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-black text-purple-700 uppercase">Domain 3</span>
                <span className="text-xs font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                  {examScore}/100 pts
                </span>
              </div>
              <h3 className="font-black text-base text-slate-950">Milestone Exam (40 Qs)</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                40 rigorous diagnostic multiple-choice questions covering all 17 lessons with explanations and hints.
              </p>
            </div>
            {onNavigateToExam && (
              <button
                type="button"
                onClick={onNavigateToExam}
                className="mt-4 w-full py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-300 transition-colors cursor-pointer"
              >
                Take Milestone Exam →
              </button>
            )}
          </div>

          {/* Card 4: Printable / Downloadable Flashcards Document & Answer Key */}
          <div className="p-5 rounded-2xl border-2 border-slate-900 bg-linear-to-br from-indigo-50/50 to-blue-50/50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-black text-indigo-700 uppercase">Print & Study</span>
                <span className="text-xs font-black px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                  40 Cards + Key
                </span>
              </div>
              <h3 className="font-black text-base text-slate-950">Study Docs & Answer Key</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Download printable flashcards (sentences only, 10/page) or the comprehensive official Answer Key.
              </p>
            </div>
            <div className="mt-4 space-y-2">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Practice Sheets (Blank sentences)
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadDocx}
                  disabled={isDownloadingWord}
                  className="py-1.5 px-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 disabled:opacity-50"
                  title="Download 40 Flashcards Word Document (Sentences only)"
                >
                  {isDownloadingWord ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileText className="w-3.5 h-3.5" />}
                  <span>Cards (.docx)</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloadingPdf}
                  className="py-1.5 px-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 disabled:opacity-50"
                  title="Download 40 Flashcards PDF Document (Sentences only)"
                >
                  {isDownloadingPdf ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                  <span>Cards (.pdf)</span>
                </button>
              </div>

              <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider pt-1">
                Official Answer Key (Solutions)
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadKeyDocx}
                  disabled={isDownloadingKeyWord}
                  className="py-1.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 disabled:opacity-50 ring-1 ring-emerald-400"
                  title="Download Official Answer Key Word Document (.docx)"
                >
                  {isDownloadingKeyWord ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Key className="w-3.5 h-3.5" />}
                  <span>Key (.docx)</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadKeyPdf}
                  disabled={isDownloadingKeyPdf}
                  className="py-1.5 px-2 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 disabled:opacity-50"
                  title="Download Official Answer Key PDF Document (.pdf)"
                >
                  {isDownloadingKeyPdf ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                  <span>Key (.pdf)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Certificate & Teacher Submission Box */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-black text-emerald-700 uppercase tracking-wider">
              Verification & Submission
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 font-display">
              Submit Portfolio to Teacher Marina
            </h2>
          </div>

          <button
            type="button"
            onClick={handleAuditCopy}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 transition-colors cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
          >
            {copiedAudit ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedAudit ? 'Dossier Copied!' : 'Copy Summary Dossier'}</span>
          </button>
        </div>

        {/* Submission Details */}
        <div className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-4">
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Confirm Student Full Name:
            </label>
            <div className="relative max-w-md">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  onUpdateProfile({ name: e.target.value });
                }}
                placeholder="e.g. Marko Petrovski"
                className="w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl font-bold text-sm border-2 border-slate-300 focus:border-slate-950 outline-hidden transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={handleSubmitToTeacher}
              disabled={isSubmitting || submittedToTeacher}
              className={`py-3.5 px-4 rounded-2xl font-black text-sm border-2 border-slate-950 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center justify-center gap-2 ${
                submittedToTeacher
                  ? 'bg-emerald-500 text-white cursor-default'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Recording Portfolio...</span>
                </>
              ) : submittedToTeacher ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submitted Successfully! 🎉</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Record & Submit to Teacher Marina</span>
                </>
              )}
            </button>

            <a
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-black text-sm border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center justify-center gap-2 text-center"
            >
              <span>Open Official Google Form</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {submittedToTeacher && (
            <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 text-xs font-bold flex items-center gap-3">
              <PartyPopper className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                Awesome work! Your milestone evaluation has been verified and registered in Teacher Marina's local audit log with grade: <strong>{grade}</strong>.
              </span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
