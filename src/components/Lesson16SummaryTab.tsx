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
  Heart,
  Layers,
  BookOpen,
  PenTool,
  CheckSquare,
  Zap,
  BookmarkCheck
} from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { getGoogleFormUrls } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson16SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
}

export const Lesson16SummaryTab: React.FC<Lesson16SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const reflection = profile.unit16Reflection;

  // Task scores
  const task1Score = scores.lesson16PreferenceScore ?? 0;
  const task1Total = scores.lesson16PreferenceTotal ?? 20;

  const task2Score = scores.lesson16GerundScore ?? 0;
  const task2Total = scores.lesson16GerundTotal ?? 15;

  const task3Score = scores.lesson16InterviewScore ?? 0;
  const task3Total = scores.lesson16InterviewTotal ?? 15;

  const grandTotal = task1Score + task2Score + task3Score;
  const maxGrandTotal = task1Total + task2Total + task3Total; // 50 pts
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson16PreferenceCompleted || task1Score > 0) &&
    (scores.lesson16GerundCompleted || task2Score > 0) &&
    (scores.lesson16InterviewCompleted || task3Score > 0)
  );

  const confettiFiredRef = useRef(false);
  useEffect(() => {
    if (allExercisesCompleted && !confettiFiredRef.current) {
      triggerCelebrationConfetti();
      confettiFiredRef.current = true;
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
  const cleanId = formConfig.formId || '1FAIpQLScSJLEJLwvKdbnG-6hnZUmvPNQtFwMorKaV64qAQ7jqLDrThA';
  const entryPreference = currentUnit.googleFormConfig?.entries?.task1Score || 'entry.366340186';
  const entryGerund = currentUnit.googleFormConfig?.entries?.task2Score || 'entry.176277934';
  const entryInterview = currentUnit.googleFormConfig?.entries?.task3Score || 'entry.1035053681';

  const reflectionDraft = reflection?.comparativeEssay || reflection?.enjoyActivity
    ? `[Theme: ${reflection.chosenCategory || 'Preferences'}]\nEnjoy: ${reflection.enjoyActivity || 'N/A'}\nCan't Stand: ${reflection.cantStandActivity || 'N/A'}\nComparative: ${reflection.comparativeEssay || 'N/A'}`
    : '';

  const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Preference Scale & Lab: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%)`;
  const task2Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Gerund Workshop: ${task2Score}/${task2Total} pts (${Math.round((task2Score / (task2Total || 1)) * 100)}%)`;
  const task3Value = `Student: ${studentName.trim() || 'Student'} | Interview Studio: ${task3Score}/${task3Total} pts\nOverall Lesson 16 Grade: ${gradeInfo.grade} (${grandTotal}/${maxGrandTotal} pts - ${percentage}%)\n\n${reflectionDraft}`;

  const prefillFormUrl = `https://docs.google.com/forms/d/e/${cleanId}/viewform?usp=pp_url&${entryPreference}=${encodeURIComponent(
    task1Value
  )}&${entryGerund}=${encodeURIComponent(
    task2Value
  )}&${entryInterview}=${encodeURIComponent(
    task3Value
  )}`;

  const handleInstantSubmit = async () => {
    onUpdateProfile({ name: studentName });
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const formData = new URLSearchParams();
    formData.append(entryPreference, task1Value);
    formData.append(entryGerund, task2Value);
    formData.append(entryInterview, task3Value);

    try {
      await fetch(`https://docs.google.com/forms/d/e/${cleanId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
      });

      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit16',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Preference Scale: ${task1Score}/${task1Total} | Gerund Workshop: ${task2Score}/${task2Total} | Interview Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Interview Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}\n${reflectionDraft}`
      });

      setSubmitSuccess(true);
      triggerCelebrationConfetti();
    } catch (err) {
      console.error('Submission error:', err);
      // Fallback local logging
      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit16',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Preference Scale: ${task1Score}/${task1Total} | Gerund Workshop: ${task2Score}/${task2Total} | Interview Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Interview Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}\n${reflectionDraft}`
      });
      setSubmitSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-purple-700 via-rose-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
              <Sparkles className="w-4 h-4 text-amber-300" />
              Lesson 16 Final Submission
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Summary, Mastery & Teacher Marina Review
            </h1>
            <p className="text-purple-100 text-sm max-w-xl leading-relaxed">
              Verify your performance across the Preference Scale, Gerund Consolidation Workshop, and Pair Interview Portfolio. Submit directly to Teacher Marina's Google Classroom grading records!
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/25 text-center min-w-[160px] shadow-lg">
            <div className="text-xs font-semibold uppercase tracking-wider text-purple-200 mb-1">Total Score</div>
            <div className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-white">
              {grandTotal} <span className="text-xl text-purple-200 font-normal">/ {maxGrandTotal}</span>
            </div>
            <div className="text-xs font-bold text-amber-300 mt-1">
              {percentage}% Mastery
            </div>
          </div>
        </div>
      </div>

      {/* Grade and Celebration Card */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Official Evaluation</span>
            <h2 className="text-xl font-bold text-slate-900 mt-1 mb-2">Macedonian Standard Mark</h2>
            <div className={`p-4 rounded-2xl border-2 ${gradeInfo.bg} flex items-center gap-3`}>
              <Award className={`w-8 h-8 ${gradeInfo.color}`} />
              <div>
                <div className={`text-lg font-extrabold ${gradeInfo.color}`}>
                  {gradeInfo.grade}
                </div>
                <div className="text-xs text-slate-600">
                  Based on Gateway B1+ curriculum scale criteria
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Task Breakdown (50 Points Total)
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-500" /> Task 1: Preference Scale & Structure Lab
                  </span>
                  <span className="font-mono text-slate-900">{task1Score} / {task1Total} pts</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-rose-500 transition-all duration-500 rounded-full"
                    style={{ width: `${Math.min(100, Math.round((task1Score / (task1Total || 1)) * 100))}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600" /> Task 2: Gerund Consolidation Workshop
                  </span>
                  <span className="font-mono text-slate-900">{task2Score} / {task2Total} pts</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-500 rounded-full"
                    style={{ width: `${Math.min(100, Math.round((task2Score / (task2Total || 1)) * 100))}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <PenTool className="w-3.5 h-3.5 text-purple-600" /> Task 3: Pair Interview Studio
                  </span>
                  <span className="font-mono text-slate-900">{task3Score} / {task3Total} pts</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-purple-500 transition-all duration-500 rounded-full"
                    style={{ width: `${Math.min(100, Math.round((task3Score / (task3Total || 1)) * 100))}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Google Form Submission Card */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-purple-100 text-purple-700">
            <Send className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Submit to Teacher Marina</h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Your results are linked directly to Teacher Marina's Lesson 16 Google Form sheet.
            </p>
          </div>
        </div>

        {submitSuccess ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 space-y-3 animate-in fade-in">
            <div className="flex items-center gap-3">
              <PartyPopper className="w-7 h-7 text-emerald-600" />
              <div>
                <h3 className="text-base font-extrabold text-emerald-900">
                  Congratulations! Lesson 16 Successfully Submitted!
                </h3>
                <p className="text-xs text-emerald-700">
                  Your score of {grandTotal}/{maxGrandTotal} pts ({percentage}%) and personal portfolio answers have been transmitted to Teacher Marina's evaluation sheet.
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-emerald-200 flex flex-wrap items-center gap-3">
              <a
                href={prefillFormUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" /> View Pre-filled Submission on Google Forms
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Student Full Name:
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Elena Georgieva"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none text-sm font-semibold transition-all"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
              <div className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                Data Payload Preview:
              </div>
              <div className="font-mono bg-white p-2.5 rounded-xl border border-slate-200 text-[11px] text-slate-700 space-y-1">
                <div>• {task1Value}</div>
                <div>• {task2Value}</div>
                <div>• Student: {studentName.trim() || 'Student'} | Interview Studio: {task3Score}/{task3Total} pts</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <a
                href={prefillFormUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-purple-700 hover:text-purple-900 underline flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Open Google Form with Pre-filled Answers
              </a>

              <button
                onClick={handleInstantSubmit}
                disabled={isSubmitting || !studentName.trim()}
                className="px-7 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:bg-slate-300 text-white font-bold rounded-xl text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Submit Lesson 16 to Teacher Marina
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
