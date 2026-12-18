import React, { useState, useEffect, useRef } from 'react';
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
  Droplet,
  Activity,
  Heart,
  Copy,
  Check,
  Calendar,
  Utensils,
  Trophy,
} from 'lucide-react';
import { ActivityScores, CurriculumUnit, StudentProfile } from '../types';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { buildGoogleFormPrefillLink } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';

interface Lesson20SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (profile: Partial<StudentProfile>) => void;
  onResetAll?: () => void;
}

export const Lesson20SummaryTab: React.FC<Lesson20SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile,
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (profile.name) setStudentName(profile.name);
  }, [profile.name]);

  const task1Score = scores.lesson20CollocationsScore ?? 0;
  const task1Total = scores.lesson20CollocationsTotal ?? 20;

  const task2Score = scores.lesson20HabitDilemmasScore ?? 0;
  const task2Total = scores.lesson20HabitDilemmasTotal ?? 15;

  const task3Score = scores.lesson20PlannerScore ?? (profile.lesson20Plan ? 15 : 0);
  const task3Total = scores.lesson20PlannerTotal ?? 15;

  const grandTotal = task1Score + task2Score + task3Score;
  const maxGrandTotal = task1Total + task2Total + task3Total; // 50 pts
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const allExercisesCompleted = Boolean(
    scores.lesson20CollocationsCompleted &&
    scores.lesson20HabitDilemmasCompleted &&
    (scores.lesson20PlannerCompleted || profile.lesson20Plan)
  );

  const confettiFiredRef = useRef(false);
  useEffect(() => {
    if ((allExercisesCompleted || percentage >= 70) && !confettiFiredRef.current) {
      triggerCelebrationConfetti();
      confettiFiredRef.current = true;
    }
  }, [allExercisesCompleted, percentage]);

  const handleCopySummary = () => {
    const pledgeText = profile.lesson20Plan?.reflectionPledge || 'Committed to a balanced, active lifestyle!';
    const summaryText = `🎓 English B1 - Lesson 20: Healthy Habits & Active Living
Student: ${studentName || 'Student'}
------------------------------------------------
1. Lifestyle Collocations & Phrasals: ${task1Score} / ${task1Total} pts
2. Habit Dilemmas & Diagnosis: ${task2Score} / ${task2Total} pts
3. Plan Your Healthy Week: ${task3Score} / ${task3Total} pts
------------------------------------------------
🏆 Overall Score: ${grandTotal} / ${maxGrandTotal} pts (${percentage}%)
Weekly Pledge: "${pledgeText}"`;

    navigator.clipboard.writeText(summaryText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const cleanId = currentUnit.googleFormConfig?.formId || '1FAIpQLSdKqSpFEq9M-z8UgG6uqfTGV0-uXCY-qIU44QxHXTf1u5OH8A';
  const entryTask1 = currentUnit.googleFormConfig?.entries?.task1Score || 'entry.366340186';
  const entryTask2 = currentUnit.googleFormConfig?.entries?.task2Score || 'entry.125556156';
  const entryTask3 = currentUnit.googleFormConfig?.entries?.task3Score || 'entry.35875943';

  const pledgeText = profile.lesson20Plan?.reflectionPledge || 'Committed to a balanced, active lifestyle!';
  const goalText = profile.lesson20Plan?.weeklyGoal || 'Balanced meals and daily physical activity';

  const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Lifestyle Collocations & Phrasals: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%)`;
  const task2Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Teen Habit Dilemmas & Diagnosis: ${task2Score}/${task2Total} pts (${Math.round((task2Score / (task2Total || 1)) * 100)}%)`;
  const task3Value = `Student: ${studentName.trim() || 'Student'} | Healthy Week Plan: ${task3Score}/${task3Total} pts | Overall: ${grandTotal}/${maxGrandTotal} pts (${percentage}%)\nWeekly Goal: ${goalText}\nPledge: "${pledgeText}"`;

  const prefillFormUrl = `https://docs.google.com/forms/d/e/${cleanId}/viewform?usp=pp_url&${entryTask1}=${encodeURIComponent(
    task1Value
  )}&${entryTask2}=${encodeURIComponent(
    task2Value
  )}&${entryTask3}=${encodeURIComponent(
    task3Value
  )}`;

  const handleSubmitToTeacher = async () => {
    if (!studentName.trim()) return;
    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      if (studentName !== profile.name) {
        onUpdateProfile({ name: studentName.trim() });
      }

      const formData = new URLSearchParams();
      formData.append(entryTask1, task1Value);
      formData.append(entryTask2, task2Value);
      formData.append(entryTask3, task3Value);

      // 1. Submit directly to Google Forms via POST
      await fetch(`https://docs.google.com/forms/d/e/${cleanId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      // 2. Log to classroom dashboard
      recordFormSubmission({
        studentName: studentName.trim(),
        unitId: 'unit20',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Ex1: ${task1Score}/${task1Total} | Ex2: ${task2Score}/${task2Total} | Planner: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Pledge: ${pledgeText} | Goal: ${goalText}`,
      });

      setSubmitSuccess(true);
      triggerCelebrationConfetti();
    } catch (e) {
      console.error(e);
      // Fallback local logging
      recordFormSubmission({
        studentName: studentName.trim(),
        unitId: 'unit20',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Ex1: ${task1Score}/${task1Total} | Ex2: ${task2Score}/${task2Total} | Planner: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Pledge: ${pledgeText} | Goal: ${goalText}`,
      });
      setSubmitSuccess(true);
      triggerCelebrationConfetti();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-slate-900 bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 p-6 sm:p-8 text-white shadow-[0_6px_0_0_#0f172a]">
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase text-white">
              <PartyPopper className="h-4 w-4" /> Lesson 20 Milestone
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">
              Lesson 20 Summary & Healthy Living Diploma
            </h1>
            <p className="text-sm text-emerald-50 font-medium max-w-xl">
              Congratulations on mastering lifestyle collocations, completing the habit dilemmas, and creating your personal 7-Day Healthy Week Plan!
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-4 border-2 border-slate-900 text-slate-900 shadow-md shrink-0 text-center min-w-[160px]">
            <div className="text-xs font-black uppercase tracking-wider text-slate-500">Total Score</div>
            <div className="text-4xl font-black text-emerald-600 my-1">{grandTotal}</div>
            <div className="text-xs font-bold text-slate-500">out of {maxGrandTotal} pts ({percentage}%)</div>
          </div>
        </div>
      </div>

      {/* Score Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Task 1 */}
        <div className="bg-white rounded-2xl border-2 border-slate-900 p-5 shadow-[0_4px_0_0_#0f172a] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
              Exercise 1
            </span>
            <span className="text-lg font-black text-slate-900">{task1Score} / {task1Total}</span>
          </div>
          <h4 className="font-extrabold text-sm text-slate-900">
            Lifestyle Collocations & Phrasals
          </h4>
          <p className="text-xs text-slate-600">
            Matching connector and contextual sentence completion.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className="bg-amber-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.round((task1Score / (task1Total || 1)) * 100)}%` }}
            />
          </div>
        </div>

        {/* Task 2 */}
        <div className="bg-white rounded-2xl border-2 border-slate-900 p-5 shadow-[0_4px_0_0_#0f172a] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-teal-700 bg-teal-100 px-2.5 py-0.5 rounded-full border border-teal-300">
              Exercise 2
            </span>
            <span className="text-lg font-black text-slate-900">{task2Score} / {task2Total}</span>
          </div>
          <h4 className="font-extrabold text-sm text-slate-900">
            Teen Habit Dilemmas & Diagnosis
          </h4>
          <p className="text-xs text-slate-600">
            5 realistic teenage cases diagnosed with target advice.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className="bg-teal-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.round((task2Score / (task2Total || 1)) * 100)}%` }}
            />
          </div>
        </div>

        {/* Task 3 */}
        <div className="bg-white rounded-2xl border-2 border-slate-900 p-5 shadow-[0_4px_0_0_#0f172a] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
              Project
            </span>
            <span className="text-lg font-black text-slate-900">{task3Score} / {task3Total}</span>
          </div>
          <h4 className="font-extrabold text-sm text-slate-900">
            Plan Your Healthy Week
          </h4>
          <p className="text-xs text-slate-600">
            7-day visual meal schedule, activity planner & pledge.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.round((task3Score / (task3Total || 1)) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Weekly Healthy Living Certificate */}
      <div className="bg-amber-50/70 rounded-3xl border-3 border-dashed border-amber-400 p-6 sm:p-8 space-y-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-amber-400 border-2 border-slate-900 flex items-center justify-center font-black text-2xl mx-auto shadow-sm">
          🏆
        </div>
        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-widest text-amber-800">
            Official Course Certificate of Achievement
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-950">
            Master of Healthy Living & Habit Balance
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 max-w-lg mx-auto">
            Awarded to <strong>{studentName || 'Student'}</strong> for demonstrating mastery in English lifestyle collocations, habit counseling, and weekly nutritional planning.
          </p>
        </div>

        {profile.lesson20Plan?.reflectionPledge && (
          <div className="bg-white/90 p-4 rounded-2xl border-2 border-slate-900 max-w-xl mx-auto text-left shadow-xs">
            <span className="text-[10px] font-black uppercase text-slate-500 block mb-1">
              Personal English Pledge on Record:
            </span>
            <p className="text-xs sm:text-sm font-semibold text-slate-900 italic">
              "{profile.lesson20Plan.reflectionPledge}"
            </p>
          </div>
        )}
      </div>

      {/* Submission & Save to Teacher */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-emerald-400 border-2 border-slate-900 flex items-center justify-center font-black text-slate-950 text-xl shadow-xs">
            📤
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">
              Submit Lesson 20 to Teacher Marina
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Verify your name, record your scores, and copy your portfolio report.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase text-slate-700 block">
            Student Full Name:
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter your name (e.g., Alex Trajkovski)"
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-900 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </div>

        {submitSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-500 text-emerald-950 font-bold text-xs sm:text-sm flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>
              Lesson 20 successfully logged in your student portfolio! Teacher Marina will see your completion score and weekly plan.
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-slate-800 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-xs"
            >
              {isCopied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {isCopied ? 'Summary Copied!' : 'Copy Summary'}
            </button>

            <a
              href={prefillFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-slate-900 text-amber-950 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
            >
              <ExternalLink className="h-4 w-4 text-amber-700" />
              Open in Google Forms ↗
            </a>
          </div>

          <button
            type="button"
            onClick={handleSubmitToTeacher}
            disabled={isSubmitting || !studentName.trim()}
            className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-2 border-slate-900 text-white font-black text-sm sm:text-base shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Submit to Teacher Marina
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
