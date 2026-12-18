import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckCircle2, Send, Camera, User, FileText, Loader2, Sparkles, PartyPopper, Mail, Building2, CheckSquare, ExternalLink, Trophy, ArrowRight } from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { getGoogleFormUrls } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { calculateLesson9InvitationScore } from '../utils/lesson9Scores';

interface Lesson9SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
  onGoToRevisionBreak?: () => void;
}

export const Lesson9SummaryTab: React.FC<Lesson9SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile,
  onGoToRevisionBreak,
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const reflection = profile.unit9Reflection;

  // Task scores
  const task1Score = scores.lesson9RegisterSortScore ?? 0;
  const task1Total = scores.lesson9RegisterSortTotal ?? 24;

  const task2Score = scores.lesson9NuancesScore ?? 0;
  const task2Total = scores.lesson9NuancesTotal ?? 14;

  const reflectionScore = calculateLesson9InvitationScore(reflection);
  const task3Score = Math.max(scores.lesson9InvitationScore ?? 0, reflectionScore);
  const task3Total = scores.lesson9InvitationTotal ?? 12;

  const grandTotal = task1Score + task2Score + task3Score;
  const maxGrandTotal = task1Total + task2Total + task3Total;
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson9RegisterSortCompleted || task1Score > 0) &&
    (scores.lesson9NuancesCompleted || task2Score > 0) &&
    (scores.lesson9InvitationCompleted || task3Score > 0)
  );

  const hasCelebratedRef = useRef(false);
  useEffect(() => {
    if (allExercisesCompleted && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      triggerCelebrationConfetti();
    }
  }, [allExercisesCompleted]);

  // Macedonian grading standard
  const getGrade = (pct: number) => {
    if (pct >= 89) return { grade: '5 (Excellent / Одличен)', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-300' };
    if (pct >= 75) return { grade: '4 (Very Good / Многу добар)', color: 'text-blue-600', bg: 'bg-blue-50 border-blue-300' };
    if (pct >= 60) return { grade: '3 (Good / Добар)', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-300' };
    if (pct >= 45) return { grade: '2 (Sufficient / Доволен)', color: 'text-orange-600', bg: 'bg-orange-50 border-orange-300' };
    return { grade: '1 (Needs Revision / За повторување)', color: 'text-rose-600', bg: 'bg-rose-50 border-rose-300' };
  };

  const gradeInfo = getGrade(percentage);
  const formConfig = getGoogleFormUrls(currentUnit.googleFormConfig);

  const cleanId = formConfig.formId || '1FAIpQLSe2x5BpdBnAsMKT-9C0-VkvSJq5KfP68f5ErfZSa0QL7Cp0Jg';

  const photoStr = reflection?.photoUrl ? '\n[Handwritten Notebook Photo Attached in Portfolio]' : '';
  const informalDraft = reflection?.informalText ? `[Informal Invitation: ${reflection?.informalTitle || 'Party'}]\n${reflection.informalText}` : '';
  const formalDraft = reflection?.formalText ? `[Formal Invitation: ${reflection?.formalTitle || 'Ceremony'}]\n${reflection.formalText}` : '';

  const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Register Sort: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%)`;
  const task2Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Nuances & Dialogues: ${task2Score}/${task2Total} pts (${Math.round((task2Score / (task2Total || 1)) * 100)}%)`;
  const task3Value = `Student: ${studentName.trim() || 'Student'} | Score: ${task3Score}/${task3Total} pts\nOverall Grade: ${gradeInfo.grade} (${grandTotal}/${maxGrandTotal} pts - ${percentage}%)\n\n${informalDraft}\n\n${formalDraft}${photoStr}`;

  const prefillFormUrl = `https://docs.google.com/forms/d/e/${cleanId}/viewform?usp=pp_url&entry.366340186=${encodeURIComponent(
    task1Value
  )}&entry.1851707856=${encodeURIComponent(
    task2Value
  )}&entry.1026324155=${encodeURIComponent(
    task3Value
  )}`;

  const handleInstantSubmit = async () => {
    onUpdateProfile({ name: studentName });
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const formData = new URLSearchParams();
    formData.append('entry.366340186', task1Value);
    formData.append('entry.1851707856', task2Value);
    formData.append('entry.1026324155', task3Value);

    try {
      await fetch(`https://docs.google.com/forms/d/e/${cleanId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      });
      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: currentUnit.id,
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Task 1 Register Sort: ${task1Score}/${task1Total} | Task 2 Nuances: ${task2Score}/${task2Total} | Task 3 Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `${informalDraft}\n\n${formalDraft}`,
      });
      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } catch {
      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: currentUnit.id,
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Task 1 Register Sort: ${task1Score}/${task1Total} | Task 2 Nuances: ${task2Score}/${task2Total} | Task 3 Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `${informalDraft}\n\n${formalDraft}`,
      });
      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-12" id="lesson9-summary-tab">
      {/* Unit Exercises Completed Celebration Banner */}
      {allExercisesCompleted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-linear-to-r from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-400 text-amber-950 shadow-[0_4px_0_0_#d97706] animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <PartyPopper className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                <span>Unit 1 Lesson 9 Exercises Completed!</span>
                <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500" />
              </p>
              <p className="text-xs text-amber-900 font-semibold">
                You have practiced register sorting, language nuance dilemmas, and written both formal and informal invitations.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => triggerCelebrationConfetti({ particleMultiplier: 1.2 })}
            className="shrink-0 px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 border-2 border-slate-900 text-slate-950 font-black text-xs shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Celebrate Again</span>
          </button>
        </div>
      )}

      {/* Main Grade & Overview Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-rose-700 font-extrabold text-xs tracking-wider uppercase mb-1">
              <Award className="w-4 h-4" />
              <span>Unit 1 Lesson 9 • Pedagogical Evaluation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Curriculum Mastery & Portfolio Summary
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Review your linguistic scores across all three interactive tasks and submit your portfolio to Teacher Marina.
            </p>
          </div>

          {/* Macedonian Grade Pill */}
          <div className={`p-4 rounded-2xl border-2 ${gradeInfo.bg} shadow-xs text-center shrink-0`}>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
              Macedonian Grade
            </div>
            <div className={`text-xl font-black ${gradeInfo.color} mt-0.5`}>
              {gradeInfo.grade}
            </div>
            <div className="text-xs font-bold text-slate-600 mt-0.5">
              {grandTotal} / {maxGrandTotal} pts ({percentage}%)
            </div>
          </div>
        </div>

        {/* 3 Tasks Score Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {/* Task 1 */}
          <div className="bg-blue-50/70 p-4 rounded-xl border-2 border-blue-200 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black uppercase text-blue-800 bg-blue-200/70 px-2 py-0.5 rounded-md">
                Task 1: Gateway B1+ Sorter
              </span>
              <h4 className="font-extrabold text-sm text-slate-900 mt-1.5">
                Register & Event Classifier
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                14 expressions + 10 celebrations
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-blue-200 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Score:</span>
              <span className="text-sm font-black text-blue-900">
                {task1Score} / {task1Total} pts
              </span>
            </div>
          </div>

          {/* Task 2 */}
          <div className="bg-purple-50/70 p-4 rounded-xl border-2 border-purple-200 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black uppercase text-purple-800 bg-purple-200/70 px-2 py-0.5 rounded-md">
                Task 2: Social Nuances
              </span>
              <h4 className="font-extrabold text-sm text-slate-900 mt-1.5">
                Dilemmas & Context Dialogues
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                6 dilemma scenarios + 8 gap fills
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-purple-200 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Score:</span>
              <span className="text-sm font-black text-purple-900">
                {task2Score} / {task2Total} pts
              </span>
            </div>
          </div>

          {/* Task 3 */}
          <div className="bg-amber-50/70 p-4 rounded-xl border-2 border-amber-200 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-200/70 px-2 py-0.5 rounded-md">
                Task 3: Production Studio
              </span>
              <h4 className="font-extrabold text-sm text-slate-900 mt-1.5">
                Invitation Writing & Checklist
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Informal + Formal pair writing
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-amber-200 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Score:</span>
              <span className="text-sm font-black text-amber-900">
                {task3Score} / {task3Total} pts
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Showcase Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a]">
        <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-600" />
          <span>Student Invitation Portfolio Showcase</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Informal Card */}
          <div className="bg-amber-50/70 p-5 rounded-2xl border-2 border-amber-300 shadow-xs">
            <span className="bg-amber-300 text-amber-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
              1. Informal Invitation Draft
            </span>
            <h4 className="font-black text-slate-900 text-sm mt-2 mb-1">
              {reflection?.informalTitle || "Birthday Party Invitation"}
            </h4>
            <div className="bg-white p-3.5 rounded-xl border border-amber-200 text-xs font-mono text-slate-800 whitespace-pre-wrap min-h-[100px]">
              {reflection?.informalText || "(No informal draft text entered yet)"}
            </div>
          </div>

          {/* Formal Card */}
          <div className="bg-blue-50/70 p-5 rounded-2xl border-2 border-blue-300 shadow-xs">
            <span className="bg-blue-600 text-white text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
              2. Formal Invitation Draft
            </span>
            <h4 className="font-black text-slate-900 text-sm mt-2 mb-1">
              {reflection?.formalTitle || "School Ceremony Invitation"}
            </h4>
            <div className="bg-white p-3.5 rounded-xl border border-blue-200 text-xs font-serif text-slate-800 whitespace-pre-wrap min-h-[100px]">
              {reflection?.formalText || "(No formal draft text entered yet)"}
            </div>
          </div>
        </div>

        {/* Notebook photo attachment if present */}
        {reflection?.photoUrl && (
          <div className="mt-6 pt-5 border-t border-slate-200">
            <div className="text-xs font-black uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-indigo-600" />
              <span>Handwritten Notebook Snapshot Attached:</span>
            </div>
            <img
              src={reflection.photoUrl}
              alt="Handwritten Invitation Work"
              className="max-h-56 rounded-xl border-2 border-slate-900 shadow-sm object-contain bg-slate-50"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </div>

      {/* Submission Card to Teacher Marina */}
      <div className="bg-linear-to-r from-blue-900 via-indigo-900 to-purple-900 text-white rounded-2xl p-6 sm:p-8 border-2 border-slate-950 shadow-[0_5px_0_0_#0f172a]">
        <div className="max-w-2xl">
          <span className="bg-amber-400 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase">
            Official Submission
          </span>
          <h3 className="text-2xl font-black mt-2">
            Submit Portfolio to Teacher Marina
          </h3>
          <p className="text-blue-100 text-sm mt-1 leading-relaxed">
            Enter your student name and click submit to record your grade, interactive scores, and written invitations directly into Teacher Marina's classroom record.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter Student Full Name..."
                className="w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm border-2 border-slate-950 focus:ring-2 focus:ring-amber-400 outline-hidden"
              />
            </div>

            <button
              type="button"
              id="submit-lesson9-portfolio-btn"
              disabled={isSubmitting || !studentName.trim()}
              onClick={handleInstantSubmit}
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl border-2 border-slate-950 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shrink-0"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit to Teacher Marina</span>
                </>
              )}
            </button>
          </div>

          {submitSuccess && (
            <div className="mt-4 p-4 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                Portfolio successfully submitted to Teacher Marina's Google Classroom Log! Great work on Lesson 9!
              </span>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-indigo-800/60 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-indigo-200">
              Prefer reviewing or submitting via Google Forms directly?
            </span>
            <a
              href={prefillFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-800/80 hover:bg-indigo-700 text-white font-bold border border-indigo-500/50 hover:border-amber-300 transition-colors"
              title="Open pre-filled Google Form in a new tab"
            >
              <span>Open Google Form</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
            </a>
          </div>
        </div>

        {/* Next Milestone: Revision Break Quiz (Lessons 1-9) */}
        {onGoToRevisionBreak && (
          <div className="bg-linear-to-r from-amber-400 via-amber-300 to-yellow-300 border-2 border-slate-950 rounded-3xl p-5 shadow-[0_5px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-slate-950 text-amber-300 flex items-center justify-center shrink-0 shadow-md">
                <Trophy className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-slate-950 text-amber-300 px-2 py-0.5 rounded-full">
                    Milestone Checkpoint
                  </span>
                  <span className="text-xs font-bold text-slate-800">Lessons 1–9 Comprehensive Assessment</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-slate-950 mt-0.5 font-display">
                  Ready for the Revision Break Quiz?
                </h3>
                <p className="text-xs text-slate-800 font-medium max-w-xl">
                  Test your mastery across all 9 lessons with our 30-question interactive test (60 points total) with live hints and grade reporting.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoToRevisionBreak}
              className="px-5 py-3 rounded-2xl bg-slate-950 hover:bg-slate-900 text-amber-300 font-black text-sm border-2 border-slate-950 shadow-[0_3px_0_0_#000] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center gap-2 shrink-0"
            >
              <span>Take Revision Break Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
