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
  Puzzle,
  Layers,
  Anchor,
  PenTool,
  CheckSquare,
  Zap,
  BookmarkCheck
} from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { getGoogleFormUrls } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson15SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
}

export const Lesson15SummaryTab: React.FC<Lesson15SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const reflection = profile.unit15Reflection;

  // Task scores
  const task1Score = scores.lesson15SuffixScore ?? 0;
  const task1Total = scores.lesson15SuffixTotal ?? 20;

  const task2Score = scores.lesson15TreasureScore ?? 0;
  const task2Total = scores.lesson15TreasureTotal ?? 15;

  const task3Score = scores.lesson15CreativeScore ?? (reflection?.feedback ? 12 : 0);
  const task3Total = scores.lesson15CreativeTotal ?? 15;

  const grandTotal = task1Score + task2Score + task3Score;
  const maxGrandTotal = task1Total + task2Total + task3Total; // 50 pts
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson15SuffixCompleted || task1Score > 0) &&
    (scores.lesson15TreasureCompleted || task2Score > 0) &&
    (scores.lesson15CreativeCompleted || task3Score > 0)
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
  const cleanId = formConfig.formId || '1FAIpQLSe9QkoS9SF3Qp2sfM8D-7dxXaPDZIDICar7dc732iulAGyB7A';
  const entrySuffix = currentUnit.googleFormConfig?.entries?.task1Score || 'entry.366340186';
  const entryTreasure = currentUnit.googleFormConfig?.entries?.task2Score || 'entry.1565711914';
  const entryCreative = currentUnit.googleFormConfig?.entries?.task3Score || 'entry.1891195411';

  const reflectionDraft = reflection?.reflectionText
    ? `[Hobby Description: ${reflection.hobbyChosen || 'Hobby'}]\n${reflection.reflectionText}\nTarget Words Used: ${reflection.derivedWordsUsed?.join(', ')}`
    : '';

  const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Suffix Matrix: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%)`;
  const task2Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Treasure Hunters Reading: ${task2Score}/${task2Total} pts (${Math.round((task2Score / (task2Total || 1)) * 100)}%)`;
  const task3Value = `Student: ${studentName.trim() || 'Student'} | Creative Studio: ${task3Score}/${task3Total} pts\nOverall Lesson 15 Grade: ${gradeInfo.grade} (${grandTotal}/${maxGrandTotal} pts - ${percentage}%)\n\n${reflectionDraft}`;

  const prefillFormUrl = `https://docs.google.com/forms/d/e/${cleanId}/viewform?usp=pp_url&${entrySuffix}=${encodeURIComponent(
    task1Value
  )}&${entryTreasure}=${encodeURIComponent(
    task2Value
  )}&${entryCreative}=${encodeURIComponent(
    task3Value
  )}`;

  const handleInstantSubmit = async () => {
    onUpdateProfile({ name: studentName });
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const formData = new URLSearchParams();
    formData.append(entrySuffix, task1Value);
    formData.append(entryTreasure, task2Value);
    formData.append(entryCreative, task3Value);

    try {
      await fetch(`https://docs.google.com/forms/d/e/${cleanId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
      });

      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit15',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Suffix Matrix: ${task1Score}/${task1Total} | Treasure Hunters: ${task2Score}/${task2Total} | Creative Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Creative Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}\n${reflectionDraft}`
      });

      setSubmitSuccess(true);
      triggerCelebrationConfetti();
    } catch (err) {
      console.error('Submission error:', err);
      // Fallback local logging
      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit15',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Suffix Matrix: ${task1Score}/${task1Total} | Treasure Hunters: ${task2Score}/${task2Total} | Creative Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Creative Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}`
      });
      setSubmitSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-in fade-in duration-300">
      {/* Header Trophy Banner */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] text-center relative overflow-hidden">
        <div className="absolute top-2 right-3 text-6xl opacity-10 select-none">🧩</div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-900 text-xs font-black uppercase tracking-wider mb-3">
          <BookmarkCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>CEFR B1+ Word Formation Mastery Certificate</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Lesson 15: Word Formation Portfolio
        </h1>
        <p className="text-slate-600 text-sm mt-1 max-w-xl mx-auto font-medium">
          Official assessment transcript and formative portfolio for Teacher Marina (Gateway to the World B1+, pp. 113, 120).
        </p>

        {/* Big Grade Badge */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="px-6 py-4 rounded-2xl bg-slate-900 text-white shadow-[0_4px_0_0_rgba(15,23,42,0.3)]">
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              Total Score
            </div>
            <div className="text-3xl font-black">
              {grandTotal} / {maxGrandTotal} <span className="text-lg font-normal text-slate-400">pts</span>
            </div>
            <div className="text-xs font-bold text-emerald-400 mt-0.5">
              {percentage}% Completion
            </div>
          </div>

          <div className={`px-6 py-4 rounded-2xl border-2 shadow-[0_4px_0_0_rgba(15,23,42,0.1)] ${gradeInfo.bg}`}>
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
              Macedonian Grade / Оценка
            </div>
            <div className={`text-2xl font-black ${gradeInfo.color}`}>
              {gradeInfo.grade}
            </div>
            <div className="text-xs font-semibold text-slate-600 mt-0.5">
              По стандардите на МОН за Б1+
            </div>
          </div>
        </div>
      </div>

      {/* 3-Task Score Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Task 1 */}
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-[0_3px_0_0_#0f172a]">
          <div className="flex items-center gap-2 mb-3">
            <span className="p-2 rounded-xl bg-amber-100 text-amber-900">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <div className="text-xs font-black text-slate-500 uppercase">Part 1</div>
              <h2 className="text-sm font-black text-slate-900 leading-tight">Suffix Matrix & Lab</h2>
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600 mb-1">
            {task1Score} / {task1Total} <span className="text-xs font-bold text-slate-500">pts</span>
          </div>
          <p className="text-xs text-slate-600 font-medium">
            Teacher board warmup, suffix categorization, and nuance cards.
          </p>
        </div>

        {/* Task 2 */}
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-[0_3px_0_0_#0f172a]">
          <div className="flex items-center gap-2 mb-3">
            <span className="p-2 rounded-xl bg-cyan-100 text-cyan-900">
              <Anchor className="w-5 h-5" />
            </span>
            <div>
              <div className="text-xs font-black text-slate-500 uppercase">Part 2</div>
              <h2 className="text-sm font-black text-slate-900 leading-tight">Treasure Hunters</h2>
            </div>
          </div>
          <div className="text-2xl font-black text-cyan-600 mb-1">
            {task2Score} / {task2Total} <span className="text-xs font-bold text-slate-500">pts</span>
          </div>
          <p className="text-xs text-slate-600 font-medium">
            12 authentic Gateway B1+ gap-fill items & comprehension analysis.
          </p>
        </div>

        {/* Task 3 */}
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-[0_3px_0_0_#0f172a]">
          <div className="flex items-center gap-2 mb-3">
            <span className="p-2 rounded-xl bg-purple-100 text-purple-900">
              <PenTool className="w-5 h-5" />
            </span>
            <div>
              <div className="text-xs font-black text-slate-500 uppercase">Part 3</div>
              <h2 className="text-sm font-black text-slate-900 leading-tight">Creative Studio</h2>
            </div>
          </div>
          <div className="text-2xl font-black text-purple-600 mb-1">
            {task3Score} / {task3Total} <span className="text-xs font-bold text-slate-500">pts</span>
          </div>
          <p className="text-xs text-slate-600 font-medium">
            Multi-derivation challenge & hobbies portfolio description.
          </p>
        </div>
      </div>

      {/* Production Preview: Hobbies Description */}
      {reflection && (
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-[0_3px_0_0_#0f172a] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="font-black text-sm text-slate-900">
                Your Written Hobbies Reflection & Suffix Usage
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
              {reflection.derivedWordsUsed?.length || 0} target words
            </span>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 italic leading-relaxed whitespace-pre-line font-medium">
            {reflection.reflectionText || 'No text submitted yet.'}
          </div>

          {reflection.derivedWordsUsed && reflection.derivedWordsUsed.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[11px] font-bold text-slate-500">Identified suffixes:</span>
              {reflection.derivedWordsUsed.map((w, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 font-mono text-xs font-bold border border-emerald-300"
                >
                  {w}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Submission Card to Teacher Marina */}
      <div className="bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50 border-2 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_5px_0_0_#0f172a] space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-black uppercase mb-2">
            <Send className="w-3.5 h-3.5 text-emerald-400" />
            <span>Digital Submission Portal</span>
          </div>
          <h3 className="text-xl font-black text-slate-900">
            Submit Your Lesson 15 Results to Teacher Marina
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Your results will be submitted directly to Teacher Marina&apos;s gradebook for Unit 1 Lesson 15.
          </p>
        </div>

        {/* Student Name Input */}
        <div className="space-y-1.5">
          <label className="text-xs font-black uppercase text-slate-700 block">
            Student Full Name (Име и презиме):
          </label>
          <div className="relative max-w-md">
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Elena Georgieva / Петар Николов"
              className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-900 bg-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <User className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            onClick={handleInstantSubmit}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border-2 border-slate-900 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting to Marina...</span>
              </>
            ) : submitSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-950" />
                <span>Submitted Successfully! (Send Again)</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-slate-950" />
                <span>Instant 1-Click Submit to Teacher Marina</span>
              </>
            )}
          </button>

          <a
            href={prefillFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs shadow-[0_2px_0_0_#0f172a] transition-all"
          >
            <span>Open Google Form Prefilled</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {submitSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-500 text-emerald-950 text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              Your Lesson 15 scores ({grandTotal}/50 pts, Grade: {gradeInfo.grade}) have been successfully recorded in the curriculum submissions log!
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
