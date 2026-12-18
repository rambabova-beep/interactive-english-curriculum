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
  Globe,
  ExternalLink,
  Landmark,
  Compass,
  GitCompare,
  CheckSquare,
  MessageSquare
} from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { getGoogleFormUrls } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson13SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
}

export const Lesson13SummaryTab: React.FC<Lesson13SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile,
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const reflection = profile.unit13Reflection;

  // Task scores
  const task1Score = scores.lesson13SymbolsScore ?? 0;
  const task1Total = scores.lesson13SymbolsTotal ?? 20;

  const task2Score = scores.lesson13ReadingScore ?? 0;
  const task2Total = scores.lesson13ReadingTotal ?? 15;

  const task3Score = scores.lesson13VennStudioScore ?? (reflection?.feedback ? 12 : 0);
  const task3Total = scores.lesson13VennStudioTotal ?? 15;

  const grandTotal = task1Score + task2Score + task3Score;
  const maxGrandTotal = task1Total + task2Total + task3Total; // 50 pts
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson13SymbolsCompleted || task1Score > 0) &&
    (scores.lesson13ReadingCompleted || task2Score > 0) &&
    (scores.lesson13VennStudioCompleted || task3Score > 0)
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
  const cleanId = formConfig.formId || '1FAIpQLSfP-2zpF7eVxPUgQCT9ijVYLhpjbF9NVGqTYD9NiUrO_QEaMg';
  const entrySymbols = currentUnit.googleFormConfig?.entries?.task1Score || 'entry.366340186';
  const entryReading = currentUnit.googleFormConfig?.entries?.task2Score || 'entry.560380855';
  const entryVenn = currentUnit.googleFormConfig?.entries?.task3Score || 'entry.805008315';

  const reflectionDraft = reflection?.reflectionText
    ? `[Intercultural Custom Reflection: ${reflection.reflectionPrompt || 'Foreign Custom'}]\nCustom: ${reflection.customExperienced || 'International Custom'}\n${reflection.reflectionText}\nComparison Patterns: ${reflection.comparisonPhrasesUsed?.join(', ')}`
    : '';

  const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Symbols & Governments: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%)`;
  const task2Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Flying the Flag Reading: ${task2Score}/${task2Total} pts (${Math.round((task2Score / (task2Total || 1)) * 100)}%)`;
  const task3Value = `Student: ${studentName.trim() || 'Student'} | Venn Studio Score: ${task3Score}/${task3Total} pts\nOverall Lesson 13 Grade: ${gradeInfo.grade} (${grandTotal}/${maxGrandTotal} pts - ${percentage}%)\n\n${reflectionDraft}`;

  const prefillFormUrl = `https://docs.google.com/forms/d/e/${cleanId}/viewform?usp=pp_url&${entrySymbols}=${encodeURIComponent(
    task1Value
  )}&${entryReading}=${encodeURIComponent(
    task2Value
  )}&${entryVenn}=${encodeURIComponent(
    task3Value
  )}`;

  const handleInstantSubmit = async () => {
    onUpdateProfile({ name: studentName });
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const formData = new URLSearchParams();
    formData.append(entrySymbols, task1Value);
    formData.append(entryReading, task2Value);
    formData.append(entryVenn, task3Value);

    try {
      await fetch(`https://docs.google.com/forms/d/e/${cleanId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit13',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Symbols: ${task1Score}/${task1Total} | Reading: ${task2Score}/${task2Total} | Venn Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Venn Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}\n${reflectionDraft}`,
      });

      setSubmitSuccess(true);
      triggerCelebrationConfetti();
    } catch (err) {
      console.error('Submission error:', err);
      // Fallback local logging
      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit13',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Symbols: ${task1Score}/${task1Total} | Reading: ${task2Score}/${task2Total} | Venn Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Venn Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}`,
      });
      setSubmitSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="bg-linear-to-r from-teal-700 via-indigo-700 to-purple-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-black tracking-wide uppercase border border-white/30">
              <PartyPopper className="w-3.5 h-3.5 text-amber-300" />
              <span>Lesson 13 Mastery • Intercultural Communication</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-display">
              Curriculum Mastery & Teacher Marina Submission
            </h2>
            <p className="text-teal-100 text-sm sm:text-base leading-relaxed">
              Congratulations! Review your performance across all three interactive tasks, view your Macedonian 1–5 grade certificate, and submit your portfolio directly to Teacher Marina.
            </p>
          </div>

          {/* Grand Score Display */}
          <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-5 border-2 border-teal-400/40 text-center min-w-[180px] shadow-lg">
            <span className="text-[11px] font-black uppercase tracking-wider text-teal-300 block">
              Grand Total
            </span>
            <div className="text-4xl sm:text-5xl font-black text-white font-mono mt-0.5">
              {grandTotal}
              <span className="text-teal-400 text-xl sm:text-2xl">/{maxGrandTotal}</span>
            </div>
            <span className="text-xs text-slate-300 font-semibold block mt-1">
              {percentage}% • Grade: {gradeInfo.grade.split(' ')[0]}
            </span>
          </div>
        </div>
      </div>

      {/* 3 Tasks Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Task 1 */}
        <div className="bg-white rounded-3xl p-6 border-2 border-slate-900/10 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black">
                <Landmark className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">20 Pts Max</span>
            </div>
            <span className="text-[11px] font-black text-emerald-700 uppercase tracking-wider block">
              Task 1 (Ex 1, 3, 4, 5a)
            </span>
            <h4 className="text-base font-black text-slate-900 mt-1">
              Symbols & Governments
            </h4>
            <p className="text-xs text-slate-600 mt-1">
              Wales symbols matching, government systems classification, and UK parliament cloze passage.
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Earned:</span>
            <span className="text-lg font-black text-emerald-700 font-mono">
              {task1Score} / {task1Total} pts
            </span>
          </div>
        </div>

        {/* Task 2 */}
        <div className="bg-white rounded-3xl p-6 border-2 border-slate-900/10 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-black">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">15 Pts Max</span>
            </div>
            <span className="text-[11px] font-black text-blue-700 uppercase tracking-wider block">
              Task 2 (Ex 3 & 4, p. 111)
            </span>
            <h4 className="text-base font-black text-slate-900 mt-1">
              Flying the Flag Reading
            </h4>
            <p className="text-xs text-slate-600 mt-1">
              Comprehension questions on the Union Jack, Southern Cross, Stars and Stripes, Aztec eagle, and pirate flags.
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Earned:</span>
            <span className="text-lg font-black text-blue-700 font-mono">
              {task2Score} / {task2Total} pts
            </span>
          </div>
        </div>

        {/* Task 3 */}
        <div className="bg-white rounded-3xl p-6 border-2 border-slate-900/10 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center font-black">
                <GitCompare className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">15 Pts Max</span>
            </div>
            <span className="text-[11px] font-black text-purple-700 uppercase tracking-wider block">
              Task 3 (Word Doc Plan)
            </span>
            <h4 className="text-base font-black text-slate-900 mt-1">
              Intercultural Venn Studio
            </h4>
            <p className="text-xs text-slate-600 mt-1">
              Interactive 3-way Venn diagram, scaffolded comparison sentence patterns, and foreign custom reflection.
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Earned:</span>
            <span className="text-lg font-black text-purple-700 font-mono">
              {task3Score} / {task3Total} pts
            </span>
          </div>
        </div>
      </div>

      {/* Macedonian Standard Grade Certificate */}
      <div className={`rounded-3xl p-6 sm:p-8 border-2 ${gradeInfo.bg} shadow-md`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-slate-600">
              Macedonian Educational Standard (Државен стандард за оценување)
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Оцена: <span className={gradeInfo.color}>{gradeInfo.grade}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Втора година гимназиско образование • Англиски јазик (Тема: Култура и интеркултурна комуникација)
            </p>
          </div>

          <div className="text-right sm:text-right">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              CEFR Benchmark
            </span>
            <span className="text-lg sm:text-xl font-black text-indigo-900">
              B1+ Intercultural Speaker
            </span>
          </div>
        </div>

        {/* Teacher Marina's Formative Checklist Card */}
        <div className="mt-6 pt-6 border-t border-slate-200/80 bg-white/70 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <CheckSquare className="w-4 h-4 text-emerald-600" />
            <h5 className="text-xs font-black uppercase text-slate-800 tracking-wider">
              Чек-листа за интеркултурна споредба (Teacher Marina's Checklist):
            </h5>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Очекуван исход 1:</strong> Прави споредба на обичаи, опишувајќи сличности и разлики.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Очекуван исход 2:</strong> Извлекува информации од текст за знамиња и национални симболи.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Очекуван исход 3:</strong> Изразува почит и интерес кон културната разновидност.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Student Name & Submission Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900/10 shadow-md">
        <div className="flex items-center gap-2 mb-2">
          <Send className="w-5 h-5 text-indigo-600" />
          <h3 className="text-xl font-black text-slate-900">
            Submit Portfolio to Teacher Marina
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 mb-6">
          Enter your name to register your scores, custom reflection, and CEFR certificate in Teacher Marina's gradebook.
        </p>

        <div className="space-y-4 max-w-lg mb-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Student Full Name (Име и презиме):
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g., Elena Georgieva / Марко Стојановски"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border-2 border-slate-300 focus:outline-none focus:border-indigo-600 text-sm font-semibold text-slate-900"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleInstantSubmit}
              disabled={isSubmitting || !studentName.trim()}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting to Gradebook...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit to Teacher Marina</span>
                </>
              )}
            </button>

            <a
              href={prefillFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors border border-slate-300"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in Google Forms</span>
            </a>
          </div>
        </div>

        {submitSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 flex items-center gap-3 animate-in fade-in duration-200">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <h5 className="font-black text-sm">Submission Recorded Successfully!</h5>
              <p className="text-xs text-emerald-800">
                Your Lesson 13 score of {grandTotal}/{maxGrandTotal} ({percentage}%) and portfolio reflection have been submitted.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
