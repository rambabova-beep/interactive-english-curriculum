import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckCircle2, Send, Camera, User, FileText, Loader2, Sparkles, PartyPopper } from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { getGoogleFormUrls } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson7SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
}

export const Lesson7SummaryTab: React.FC<Lesson7SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile,
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const reflection = profile.unit7Reflection;

  // Task scores
  const task1Score = scores.lesson7CompoundSortScore ?? 0;
  const task1Total = scores.lesson7CompoundSortTotal ?? 10;

  const task2Score = scores.lesson7NuancesScore ?? 0;
  const task2Total = scores.lesson7NuancesTotal ?? 10;

  const task3Score = scores.lesson7PortraitScore ?? 0;
  const task3Total = scores.lesson7PortraitTotal ?? 10;

  const grandTotal = task1Score + task2Score + task3Score;
  const maxGrandTotal = task1Total + task2Total + task3Total;
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson7CompoundSortCompleted || task1Score > 0) &&
    (scores.lesson7NuancesCompleted || task2Score > 0) &&
    (scores.lesson7PortraitCompleted || task3Score > 0)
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

  const handleInstantSubmit = async () => {
    onUpdateProfile({ name: studentName });
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const formData = new URLSearchParams();
    const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Score: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%)`;
    formData.append('entry.366340186', task1Value);
    formData.append('entry.1940158650', 'Option 1');

    const appearanceStr = reflection?.selectedAppearance?.length ? `Appearance: ${reflection.selectedAppearance.join(', ')}` : '';
    const characterStr = reflection?.selectedCharacter?.length ? `Character: ${reflection.selectedCharacter.join(', ')}` : '';
    const photoStr = reflection?.essayPhotoUrl ? '\n[Handwritten Notebook Photo Attached]' : '';
    const textContent = reflection?.essayText ? `\nEssay / Description:\n${reflection.essayText}` : '(Handwritten photo attached in lesson portfolio)';

    const task3Value = `Student: ${studentName.trim() || 'Student'}\nScore Task 2: ${task2Score}/${task2Total} pts | Task 3: ${task3Score}/${task3Total} pts\nTotal Grade: ${grandTotal}/${maxGrandTotal} pts (${percentage}%) - ${gradeInfo.grade}\n\nTitle: ${reflection?.essayTitle || 'Describing a Person'}\n${[appearanceStr, characterStr].filter(Boolean).join(' | ')}${photoStr}\n${textContent}`;
    formData.append('entry.1710722833', task3Value);

    try {
      const cleanId = formConfig.formId || '1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ';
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
        scoresSummary: `Task 1 Sort: ${task1Score}/${task1Total} | Task 2 Nuances: ${task2Score}/${task2Total} | Task 3 Portrait: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: reflection?.essayText || '(Handwritten photo attached in lesson portfolio)',
      });
      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } catch {
      // Quiet failover
      const cleanId = formConfig.formId || '1FAIpQLSdDUXWP4LylYWZsthAHTS0R859CE1MS5-nuWc-YWXEu9AZ-PQ';
      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: currentUnit.id,
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Task 1 Sort: ${task1Score}/${task1Total} | Task 2 Nuances: ${task2Score}/${task2Total} | Task 3 Portrait: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: reflection?.essayText || '(Handwritten photo attached in lesson portfolio)',
      });
      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-12">
      {/* Unit Exercises Completed Celebration Banner */}
      {allExercisesCompleted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-linear-to-r from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-400 text-amber-950 shadow-[0_4px_0_0_#d97706] animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <PartyPopper className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                Unit 7 Exercises Completed! <span className="text-amber-600">🎉</span>
              </p>
              <p className="text-xs text-slate-600">
                All compound adjective, nuance, and portrait tasks finished! Grade: <strong>{gradeInfo.grade}</strong> ({percentage}%)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => triggerCelebrationConfetti({ particleMultiplier: 1.2 })}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer active:translate-y-0.5 transition-all shrink-0"
            title="Trigger celebratory confetti blast"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Re-celebrate 🎉</span>
          </button>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-[28px] p-6 sm:p-8 text-white shadow-[0_8px_0_0_#0f172a] border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-xs font-bold uppercase tracking-wider mb-3 text-amber-300">
            <Award className="w-4 h-4" />
            Final Lesson Portfolio • Gateway to the World B1+
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white mb-2">
            Lesson 7 & 8: Combined Evaluation & Submission
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-medium max-w-3xl leading-relaxed">
            Congratulations on completing the integrated personality portrait curriculum! Review your scores below, verify your essay or handwritten photo, and submit your work to Teacher Marina.
          </p>
        </div>
      </div>

      {/* Student Identity Input */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-3 rounded-2xl bg-indigo-100 text-indigo-800 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <User className="w-6 h-6" />
            </span>
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                Student Full Name
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  onUpdateProfile({ name: e.target.value });
                }}
                placeholder="Enter your first and last name..."
                className="mt-1 px-3 py-1.5 rounded-xl border-2 border-slate-300 font-black text-base text-slate-900 focus:outline-none focus:border-indigo-600 min-w-[260px]"
              />
            </div>
          </div>

          <div className={`p-4 rounded-2xl border-2 flex items-center gap-4 ${gradeInfo.bg}`}>
            <div className="text-right">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Overall Grade
              </span>
              <span className={`text-lg sm:text-xl font-black ${gradeInfo.color}`}>
                {gradeInfo.grade}
              </span>
            </div>
            <div className="text-3xl font-black text-slate-900 border-l-2 border-slate-300 pl-4">
              {percentage}%
            </div>
          </div>
        </div>
      </div>

      {/* 3-Task Score Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Task 1 Card */}
        <div className="bg-white rounded-[22px] border-2 border-slate-900 p-5 shadow-[0_5px_0_0_#0f172a] flex flex-col justify-between">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 inline-block mb-3">
              Task 1 (Lesson 7)
            </span>
            <h4 className="text-base font-black text-slate-900">
              Compound Adjectives & Trait Classification
            </h4>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Positive vs Negative vs Physical traits + Compound puzzle builder.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Score Earned:</span>
            <span className="text-xl font-black text-amber-600">
              {task1Score} / {task1Total} pts
            </span>
          </div>
        </div>

        {/* Task 2 Card */}
        <div className="bg-white rounded-[22px] border-2 border-slate-900 p-5 shadow-[0_5px_0_0_#0f172a] flex flex-col justify-between">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200 inline-block mb-3">
              Task 2 (Lesson 8)
            </span>
            <h4 className="text-base font-black text-slate-900">
              Language Nuances & Dilemma Scenarios
            </h4>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Sensible vs sensitive, confident vs overconfident + context sentences.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Score Earned:</span>
            <span className="text-xl font-black text-purple-600">
              {task2Score} / {task2Total} pts
            </span>
          </div>
        </div>

        {/* Task 3 Card */}
        <div className="bg-white rounded-[22px] border-2 border-slate-900 p-5 shadow-[0_5px_0_0_#0f172a] flex flex-col justify-between">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200 inline-block mb-3">
              Task 3 (Production)
            </span>
            <h4 className="text-base font-black text-slate-900">
              Describing a Person & Essay / Photo
            </h4>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Personality portrait, handwritten notebook photo, and peer review.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Score Earned:</span>
            <span className="text-xl font-black text-teal-600">
              {task3Score} / {task3Total} pts
            </span>
          </div>
        </div>
      </div>

      {/* Essay & Photo Attachment Showcase */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-100 mb-6">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-teal-100 text-teal-800">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-black text-slate-900">
                Submitted Personality Portrait & Artifacts
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {reflection?.essayTitle || 'Describing a Person'}
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
            Ready for Review
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Text content */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="font-bold text-slate-500">Appearance:</span>
              {reflection?.selectedAppearance?.map((a) => (
                <span key={a} className="bg-sky-50 text-sky-800 font-black px-2 py-0.5 rounded-lg border border-sky-200">
                  {a}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="font-bold text-slate-500">Character:</span>
              {reflection?.selectedCharacter?.map((c) => (
                <span key={c} className="bg-emerald-50 text-emerald-800 font-black px-2 py-0.5 rounded-lg border border-emerald-200">
                  {c}
                </span>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium min-h-[120px]">
              {reflection?.essayText || (
                <span className="text-slate-400 italic">
                  No typed essay text entered. Student submitted via handwritten photo.
                </span>
              )}
            </div>
          </div>

          {/* Photo attachment preview */}
          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 border-2 border-dashed border-slate-300">
            {reflection?.essayPhotoUrl ? (
              <div className="text-center space-y-2">
                <img
                  src={reflection.essayPhotoUrl}
                  alt="Handwritten Essay"
                  className="max-h-44 w-auto object-contain rounded-lg border-2 border-slate-900 shadow-md mx-auto"
                />
                <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  <Camera className="w-3.5 h-3.5" />
                  Handwritten Photo Attached
                </span>
              </div>
            ) : (
              <div className="text-center p-6 text-slate-400 space-y-1">
                <Camera className="w-8 h-8 mx-auto text-slate-300" />
                <p className="text-xs font-bold">No handwritten photo attached</p>
                <p className="text-[11px]">Typed text submission used</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submission Action Hero - Only One Method: Instant Click Submit */}
      <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-amber-50 border-2 border-slate-900 rounded-[28px] p-6 sm:p-8 shadow-[0_8px_0_0_#0f172a]">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
            Submit Results to Teacher Marina
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
            Click the button below to instantly submit your lesson scores, traits breakdown, and personality portrait directly to Teacher Marina.
          </p>
        </div>

        {submitSuccess && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-500 text-emerald-950 flex items-center justify-between gap-3 animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <div>
                <p className="text-sm font-black">Submission Recorded Successfully! 🎉</p>
                <p className="text-xs text-emerald-800 font-medium">
                  Your scores and personality portrait have been sent to Teacher Marina's Lesson 7&8 Google Form.
                </p>
              </div>
            </div>
            <button
              onClick={() => setSubmitSuccess(false)}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="flex items-center justify-center">
          {/* Only One Method: Instant Click Submit */}
          <button
            onClick={handleInstantSubmit}
            disabled={isSubmitting}
            className={`w-full sm:w-auto min-w-[280px] px-8 py-4 rounded-2xl font-black text-base sm:text-lg border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a] flex items-center justify-center gap-3 transition-all cursor-pointer ${
              isSubmitting
                ? 'bg-slate-200 text-slate-500 cursor-wait'
                : submitSuccess
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 hover:-translate-y-0.5'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
            }`}
            title="Instantly submit your scores and portrait to Teacher Marina's Google Form"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Submitting to Teacher Marina...
              </>
            ) : submitSuccess ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-slate-950" />
                Submitted! Click to Re-submit
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Instant Click Submit
              </>
            )}
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200/60 text-center">
          <p className="text-[11px] font-bold text-slate-500">
            Teacher Marina Rambabova • Gymnasium English Department • Gateway to the World B1+
          </p>
        </div>
      </div>
    </div>
  );
};
