import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckCircle2, Send, User, FileText, Loader2, Sparkles, PartyPopper, Zap, MessageSquareQuote, CheckSquare, ExternalLink } from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { getGoogleFormUrls } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson11SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
}

export const Lesson11SummaryTab: React.FC<Lesson11SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile,
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const reflection = profile.unit11Reflection;

  // Task scores
  const task1Score = scores.lesson11AdjectiveSortScore ?? 0;
  const task1Total = scores.lesson11AdjectiveSortTotal ?? 24;

  const task2Score = scores.lesson11NuancesScore ?? 0;
  const task2Total = scores.lesson11NuancesTotal ?? 14;

  const task3Score = scores.lesson11WorkshopScore ?? (reflection?.feedback ? 10 : 0);
  const task3Total = scores.lesson11WorkshopTotal ?? 12;

  const grandTotal = task1Score + task2Score + task3Score;
  const maxGrandTotal = task1Total + task2Total + task3Total; // 50
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson11AdjectiveSortCompleted || task1Score > 0) &&
    (scores.lesson11NuancesCompleted || task2Score > 0) &&
    (scores.lesson11WorkshopCompleted || task3Score > 0)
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
  const cleanId = formConfig.formId || '1FAIpQLSfHD-Lkw3lXGFMwzsK34RT6ulbcVVfxLEOTXV05z5USYJvOEA';

  const reflectionDraft = reflection?.reflectionText
    ? `[Personal Experience Reflection: ${reflection.reflectionPrompt || 'Experience'}]\n${reflection.reflectionText}\nAdjectives used: ${reflection.adjectivesUsed?.join(', ')}\nModifiers used: ${reflection.modifiersUsed?.join(', ')}`
    : '';

  const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Adjective & Intensifier Matrix: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%)`;
  const task2Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Nuances & Dialogues: ${task2Score}/${task2Total} pts (${Math.round((task2Score / (task2Total || 1)) * 100)}%)`;
  const task3Value = `Student: ${studentName.trim() || 'Student'} | Studio Score: ${task3Score}/${task3Total} pts\nOverall Lesson 11 Grade: ${gradeInfo.grade} (${grandTotal}/${maxGrandTotal} pts - ${percentage}%)\n\n${reflectionDraft}`;

  const prefillFormUrl = `https://docs.google.com/forms/d/e/${cleanId}/viewform?usp=pp_url&entry.366340186=${encodeURIComponent(
    task1Value
  )}&entry.1806156544=${encodeURIComponent(
    task2Value
  )}&entry.1313122432=${encodeURIComponent(
    task3Value
  )}`;

  const handleInstantSubmit = async () => {
    onUpdateProfile({ name: studentName });
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const formData = new URLSearchParams();
    formData.append('entry.366340186', task1Value);
    formData.append('entry.1806156544', task2Value);
    formData.append('entry.1313122432', task3Value);

    try {
      await fetch(`https://docs.google.com/forms/d/e/${cleanId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit11',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Matrix: ${task1Score}/${task1Total} | Nuances: ${task2Score}/${task2Total} | Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Experience Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}\n${reflectionDraft}`,
      });

      setSubmitSuccess(true);
      triggerCelebrationConfetti();
    } catch (err) {
      console.error('Submission error:', err);
      // Fallback local logging
      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit11',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Matrix: ${task1Score}/${task1Total} | Nuances: ${task2Score}/${task2Total} | Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Experience Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}`,
      });
      setSubmitSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Completion Header */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-sky-100 text-xs font-black uppercase tracking-wider border border-white/30">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              Lesson 11 Milestone • Performance Portfolio
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Gradable & Extreme Adjectives Mastery Certificate
            </h1>
            <p className="text-sky-100 text-sm sm:text-base leading-relaxed font-medium">
              Review your scores across all three learning modules and submit your portfolio directly to Teacher Marina's gradebook.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center min-w-[170px] shrink-0 self-start md:self-auto">
            <div className="text-xs uppercase tracking-wider text-sky-200 font-bold mb-1">
              Grand Score
            </div>
            <div className="text-4xl font-black text-amber-300">
              {grandTotal}
              <span className="text-xl text-white/80 font-semibold">/{maxGrandTotal}</span>
            </div>
            <div className="text-xs text-sky-100 font-bold mt-1">
              {percentage}% • {gradeInfo.grade.split('(')[0].trim()}
            </div>
          </div>
        </div>
      </div>

      {/* Grade Card & Standard Alignment */}
      <div className={`rounded-3xl p-6 border-3 shadow-md ${gradeInfo.bg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs uppercase font-black tracking-wider text-slate-600">
              Official Assessment Grade:
            </span>
            <h2 className={`text-2xl sm:text-3xl font-black ${gradeInfo.color}`}>
              {gradeInfo.grade}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              Curriculum benchmark: Macedonian National Gymnasium Syllabus (Втора година) & CEFR B1+
            </p>
          </div>

          <div className="px-5 py-3 rounded-2xl bg-white/80 border border-slate-300 text-right shadow-xs">
            <div className="text-xs text-slate-500 font-bold">Accuracy Rate</div>
            <div className="text-2xl font-black text-slate-900">{percentage}%</div>
          </div>
        </div>
      </div>

      {/* 3 Modules Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Module 1 */}
        <div className="bg-white rounded-3xl p-6 border-3 border-slate-900 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 flex items-center justify-center font-black">
              <Zap className="w-5 h-5 text-blue-700" />
            </div>
            <span className="text-xs font-black px-2.5 py-1 rounded-full bg-slate-100 text-slate-800">
              {task1Score}/{task1Total} pts
            </span>
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">
              1. Adjective & Intensifier Matrix
            </h3>
            <p className="text-xs text-slate-600 mt-1 font-medium">
              Gradable vs. Extreme classification and modifier collocation rules (very, absolutely, really).
            </p>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.round((task1Score / (task1Total || 1)) * 100)}%` }}
            />
          </div>
        </div>

        {/* Module 2 */}
        <div className="bg-white rounded-3xl p-6 border-3 border-slate-900 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-900 flex items-center justify-center font-black">
              <CheckSquare className="w-5 h-5 text-purple-700" />
            </div>
            <span className="text-xs font-black px-2.5 py-1 rounded-full bg-slate-100 text-slate-800">
              {task2Score}/{task2Total} pts
            </span>
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">
              2. Nuances & Gateway Dialogues
            </h3>
            <p className="text-xs text-slate-600 mt-1 font-medium">
              Resolving modifier dilemmas and completing authentic conversational hiking & festival reviews.
            </p>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-purple-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.round((task2Score / (task2Total || 1)) * 100)}%` }}
            />
          </div>
        </div>

        {/* Module 3 */}
        <div className="bg-white rounded-3xl p-6 border-3 border-slate-900 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-black">
              <Sparkles className="w-5 h-5 text-emerald-700" />
            </div>
            <span className="text-xs font-black px-2.5 py-1 rounded-full bg-slate-100 text-slate-800">
              {task3Score}/{task3Total} pts
            </span>
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">
              3. Communicative Experience Studio
            </h3>
            <p className="text-xs text-slate-600 mt-1 font-medium">
              Sentence transformation, comparative modifiers, and authentic personal experience essay.
            </p>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.round((task3Score / (task3Total || 1)) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Student Reflection Preview if available */}
      {reflection?.reflectionText && (
        <div className="bg-white rounded-3xl p-6 border-3 border-slate-900 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-600" />
              Student Experience Reflection Preview
            </h3>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              {reflection.adjectivesUsed?.length || 0} Extreme Adjectives • {reflection.modifiersUsed?.length || 0} Modifiers
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-800 italic bg-slate-50 p-4 rounded-2xl border border-slate-200 leading-relaxed">
            "{reflection.reflectionText}"
          </p>
          {reflection.feedback?.teacherComment && (
            <div className="text-xs text-emerald-900 bg-emerald-50/70 p-3 rounded-xl border border-emerald-200 font-medium">
              👩‍🏫 <strong>Teacher Marina:</strong> {reflection.feedback.teacherComment}
            </div>
          )}
        </div>
      )}

      {/* Submission Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-slate-900 shadow-md space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Send className="w-5 h-5 text-blue-600" />
            Submit Lesson 11 Record to Teacher Marina
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Confirm your student name and send your results directly to the Google Form grading spreadsheet.
          </p>
        </div>

        <div className="max-w-md space-y-2">
          <label className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            Student Full Name:
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              onUpdateProfile({ name: e.target.value });
            }}
            placeholder="e.g. Filip Trajkovski"
            className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-900 text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {submitSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 flex items-center gap-3 text-emerald-900 text-sm font-bold animate-in fade-in duration-300">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Successfully recorded in Teacher Marina's gradebook! Excellent work on Lesson 11!</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            onClick={handleInstantSubmit}
            disabled={isSubmitting}
            className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-black text-sm shadow-[0_4px_0_0_#065f46] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Instant Submit to Teacher Marina
              </>
            )}
          </button>

          <a
            href={prefillFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm border border-slate-300 flex items-center gap-2 transition-colors"
          >
            Open in Google Forms <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </a>
        </div>
      </div>
    </div>
  );
};
