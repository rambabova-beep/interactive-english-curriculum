import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckCircle2, Send, ExternalLink, Sparkles, BookOpen, Clock, CheckSquare, Zap, Mail, PartyPopper } from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { TEACHER_EMAIL } from '../data/curriculumData';
import { getGoogleFormUrls, buildGoogleFormPrefillLink } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson5SummaryTabProps {
  currentUnit: CurriculumUnit;
  profile: StudentProfile;
  onProfileUpdate: (profile: StudentProfile) => void;
  scores: ActivityScores;
}

export const Lesson5SummaryTab: React.FC<Lesson5SummaryTabProps> = ({
  currentUnit,
  profile,
  onProfileUpdate,
  scores,
}) => {
  const [sentenceSimple, setSentenceSimple] = useState(profile.unit5Reflection?.sentenceSimple || '');
  const [sentenceContinuous, setSentenceContinuous] = useState(profile.unit5Reflection?.sentenceContinuous || '');
  const [studentName, setStudentName] = useState(profile.name || 'Alex');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formConfig = getGoogleFormUrls(currentUnit.googleFormConfig);
  const resultsFormUrl = currentUnit.googleFormConfig?.formUrl || 'https://docs.google.com/forms/d/e/1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w/viewform?usp=publish-editor';

  // Flashcards (Step 1) are strictly ungraded study without points, as user specified!
  const timeScore = scores.lesson5TimeScore || 0;
  const timeTotal = scores.lesson5TimeTotal || 20;

  const tenseScore = scores.lesson5TenseScore || 0;
  const tenseTotal = scores.lesson5TenseTotal || 10;

  const quickFireScore = scores.lesson5QuickFireScore || 0;
  const quickFireTotal = scores.lesson5QuickFireTotal || 6;

  const totalPoints = timeScore + tenseScore + quickFireScore;
  const maxPoints = timeTotal + tenseTotal + quickFireTotal;
  const percentage = Math.round((totalPoints / (maxPoints || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson5TimeCompleted || timeScore > 0) &&
    (scores.lesson5TenseCompleted || tenseScore > 0) &&
    (scores.lesson5QuickFireCompleted || quickFireScore > 0)
  );

  const hasCelebratedRef = useRef(false);
  useEffect(() => {
    if (allExercisesCompleted && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      triggerCelebrationConfetti();
    }
  }, [allExercisesCompleted]);

  const handleSentenceChange = (sSimple: string, sCont: string) => {
    setSentenceSimple(sSimple);
    setSentenceContinuous(sCont);
    onProfileUpdate({
      ...profile,
      unit5Reflection: {
        sentenceSimple: sSimple,
        sentenceContinuous: sCont,
      },
    });
  };

  const handleGoogleFormSubmit = async () => {
    if (!formConfig.actionUrl) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const formData = new URLSearchParams();
    
    // Four specific Google Form questions for Lesson 5
    if (formConfig.entries.timeIndicators) {
      formData.append(
        formConfig.entries.timeIndicators,
        `${timeScore}/${timeTotal} (${Math.round((timeScore / (timeTotal || 1)) * 100)}%)`
      );
    }
    if (formConfig.entries.tenseChoice) {
      formData.append(
        formConfig.entries.tenseChoice,
        `${tenseScore}/${tenseTotal} (${Math.round((tenseScore / (tenseTotal || 1)) * 100)}%)`
      );
    }
    if (formConfig.entries.quickFire) {
      formData.append(
        formConfig.entries.quickFire,
        `${quickFireScore}/${quickFireTotal} (${Math.round((quickFireScore / (quickFireTotal || 1)) * 100)}%)`
      );
    }
    if (formConfig.entries.productionPractice) {
      formData.append(
        formConfig.entries.productionPractice,
        `Student: ${studentName.trim() || 'Alex'}\n1. Simple (Result): ${sentenceSimple || '(not provided)'}\n2. Continuous (Duration/Evidence): ${sentenceContinuous || '(not provided)'}\nTotal Score: ${totalPoints}/${maxPoints} (${percentage}%)`
      );
    }

    try {
      await fetch(formConfig.actionUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      });
      recordFormSubmission({
        studentName: studentName.trim() || 'Alex',
        unitId: currentUnit.id,
        unitTitle: currentUnit.title,
        formId: formConfig.formId,
        scoresSummary: `Time: ${timeScore}/${timeTotal} | Tense: ${tenseScore}/${tenseTotal} | Quick-Fire: ${quickFireScore}/${quickFireTotal}`,
        totalPoints,
        maxPoints,
        percentage,
        productionText: `Simple: ${sentenceSimple} | Continuous: ${sentenceContinuous}`,
      });

      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } catch {
      // Quiet failover as user opens form directly
      recordFormSubmission({
        studentName: studentName.trim() || 'Alex',
        unitId: currentUnit.id,
        unitTitle: currentUnit.title,
        formId: formConfig.formId,
        scoresSummary: `Time: ${timeScore}/${timeTotal} | Tense: ${tenseScore}/${tenseTotal} | Quick-Fire: ${quickFireScore}/${quickFireTotal}`,
        totalPoints,
        maxPoints,
        percentage,
        productionText: `Simple: ${sentenceSimple} | Continuous: ${sentenceContinuous}`,
      });
      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } finally {
      setIsSubmitting(false);
    }
  };

  const prefillLink = buildGoogleFormPrefillLink(currentUnit.googleFormConfig, {
    customEntries: {
      'entry.366340186': `${timeScore}/${timeTotal} (${Math.round((timeScore / (timeTotal || 1)) * 100)}%)`,
      'entry.1483914245': `${tenseScore}/${tenseTotal} (${Math.round((tenseScore / (tenseTotal || 1)) * 100)}%)`,
      'entry.1473394623': `${quickFireScore}/${quickFireTotal} (${Math.round((quickFireScore / (quickFireTotal || 1)) * 100)}%)`,
      'entry.1414892335': `Student: ${studentName.trim() || 'Alex'}\n1. Simple (Result): ${sentenceSimple || '(none)'}\n2. Continuous (Duration/Evidence): ${sentenceContinuous || '(none)'}\nTotal: ${totalPoints}/${maxPoints} (${percentage}%)`,
    },
  });

  const mailtoLink = `mailto:${TEACHER_EMAIL}?subject=${encodeURIComponent(
    `Gateway B1+ Lesson 5 Submission - ${studentName}`
  )}&body=${encodeURIComponent(
    `Student: ${studentName}\nLesson: ${currentUnit.title}\nGoogle Form Results Link: ${resultsFormUrl}\n\nExercise 1 - Flashcards & Video Masterclass: Ungraded Study (No points)\nExercise 2 - Time Expressions & Indicators: ${timeScore}/${timeTotal} pts\nExercise 3 - Tense Choice & Reasoning: ${tenseScore}/${tenseTotal} pts\nExercise 4 - Quick-Fire Dialogues: ${quickFireScore}/${quickFireTotal} pts\nTotal Score: ${totalPoints}/${maxPoints} pts (${percentage}%)\n\nStudent Production Sentences:\n1. Simple (Result): ${sentenceSimple}\n2. Continuous (Duration/Evidence): ${sentenceContinuous}`
  )}`;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Unit Exercises Completed Celebration Banner */}
      {allExercisesCompleted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-linear-to-r from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-400 text-amber-950 shadow-[0_4px_0_0_#d97706] animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <PartyPopper className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                Unit 5 Exercises Completed! <span className="text-amber-600">🎉</span>
              </p>
              <p className="text-xs text-slate-600">
                All grammar and time indicator tasks are done! Score: <strong>{totalPoints}/{maxPoints} pts</strong> ({percentage}%)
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

      {/* Overview Banner */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-300 text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              Lesson 5 Portfolio &bull; Gateway B1+
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
              Performance Summary &amp; Submission
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Review your mastery of Present Perfect Simple vs Continuous and submit your final work to Teacher Marina.
            </p>
          </div>

          <div className="bg-sky-50 border-2 border-slate-900 rounded-2xl p-4 text-center min-w-[150px] shadow-[0_4px_0_0_#0f172a]">
            <p className="text-[11px] font-black uppercase text-slate-700 tracking-wider">Overall Scored</p>
            <p className="text-3xl sm:text-4xl font-black text-blue-900">{percentage}%</p>
            <p className="text-xs font-black text-slate-600">{totalPoints} / {maxPoints} pts</p>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Ex 2 + Ex 3 + Ex 4 (Ex 1 ungraded)</p>
          </div>
        </div>
      </div>

      {/* 4 Exercises Score Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Exercise 1 */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] space-y-2">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center mb-2 border-2 border-slate-900">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">Exercise 1</p>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-300">
              No points
            </span>
          </div>
          <h3 className="text-sm font-black text-slate-900">Flashcards &amp; Video</h3>
          <p className="text-xs font-bold text-amber-800">
            9 Grammar Cards + Video
          </p>
          <p className="text-[11px] text-slate-600 font-medium">
            Formulas, contrast pairs, and video guide on the last card (ungraded).
          </p>
        </div>

        {/* Exercise 2 */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] space-y-2">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center mb-2 border-2 border-slate-900">
            <Clock className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">Exercise 2</p>
          <h3 className="text-sm font-black text-slate-900">Time Indicators</h3>
          <p className="text-xs font-bold text-blue-800">
            {timeScore} / {timeTotal} ({Math.round((timeScore / (timeTotal || 1)) * 100)}%)
          </p>
          <p className="text-[11px] text-slate-600 font-medium">
            For vs Since categorization and marker gap-filling.
          </p>
        </div>

        {/* Exercise 3 */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] space-y-2">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center mb-2 border-2 border-slate-900">
            <CheckSquare className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">Exercise 3</p>
          <h3 className="text-sm font-black text-slate-900">Tense Choice</h3>
          <p className="text-xs font-bold text-purple-800">
            {tenseScore} / {tenseTotal} ({Math.round((tenseScore / (tenseTotal || 1)) * 100)}%)
          </p>
          <p className="text-[11px] text-slate-600 font-medium">
            Grammar reasoning from Gateway B1+ p. 38 ex 2.
          </p>
        </div>

        {/* Exercise 4 */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] space-y-2">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-900 flex items-center justify-center mb-2 border-2 border-slate-900">
            <Zap className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">Exercise 4</p>
          <h3 className="text-sm font-black text-slate-900">Quick-Fire Challenge</h3>
          <p className="text-xs font-bold text-rose-800">
            {quickFireScore} / {quickFireTotal} ({Math.round((quickFireScore / (quickFireTotal || 1)) * 100)}%)
          </p>
          <p className="text-[11px] text-slate-600 font-medium">
            Spoken accuracy &amp; instant dialogue reflexes.
          </p>
        </div>
      </div>

      {/* Formative Assessment Checklist */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-black text-slate-900">
            Lesson 5 Formative Assessment Checklist (Инструмент за самооценување)
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span className="font-semibold text-slate-800">
              I can distinguish between a completed action with a result (Simple) and an ongoing activity/duration (Continuous).
            </span>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span className="font-semibold text-slate-800">
              I can form Present Perfect Simple correctly with <code className="font-mono bg-white px-1">have/has + past participle</code>.
            </span>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span className="font-semibold text-slate-800">
              I can form Present Perfect Continuous correctly with <code className="font-mono bg-white px-1">have/has been + -ing</code>.
            </span>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span className="font-semibold text-slate-800">
              I know how to place time expressions (<code className="font-mono bg-white px-1">for, since, just, already, yet, ever, never</code>) in a sentence.
            </span>
          </div>
        </div>
      </div>

      {/* Writing Practice / Production */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-black text-slate-900">
            Production Practice: Contrasting Sentences
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 font-medium">
          Write two original sentences demonstrating the difference between completed result and ongoing duration/visible evidence.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-black uppercase text-slate-700 mb-1">
              Sentence 1: Present Perfect Simple (Emphasize a finished result or count):
            </label>
            <input
              type="text"
              id="student-sentence-simple"
              value={sentenceSimple}
              onChange={(e) => handleSentenceChange(e.target.value, sentenceContinuous)}
              placeholder="e.g. I have finished two chapters of my English book today."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 text-sm font-semibold focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-slate-700 mb-1">
              Sentence 2: Present Perfect Continuous (Emphasize duration or visible evidence):
            </label>
            <input
              type="text"
              id="student-sentence-continuous"
              value={sentenceContinuous}
              onChange={(e) => handleSentenceChange(sentenceSimple, e.target.value)}
              placeholder="e.g. I have been studying for my exam all afternoon and I need a rest."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 text-sm font-semibold focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Submission to Teacher Marina */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-[0_6px_0_0_#0f172a] p-6 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-700" />
            <h3 className="text-lg font-black text-slate-900">
              Submit to Teacher Marina
            </h3>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-300 self-start sm:self-auto">
            {TEACHER_EMAIL}
          </span>
        </div>

        <div>
          <label className="block text-xs font-black uppercase text-slate-700 mb-1">
            Student Name:
          </label>
          <input
            type="text"
            id="submission-student-name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 rounded-xl border-2 border-slate-300 text-sm font-semibold focus:border-blue-600 focus:outline-none"
          />
        </div>

        {submitSuccess && (
          <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-emerald-950 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-black text-sm">Submission Recorded!</p>
              <p className="text-xs mt-0.5 text-emerald-900 font-medium">
                Your scores and sentences have been recorded for Teacher Marina.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={prefillLink || resultsFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="send-to-teacher-btn"
            onClick={handleGoogleFormSubmit}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-base font-black text-white bg-blue-600 hover:bg-blue-700 active:scale-98 transition-all border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send to Teacher</span>
            <ExternalLink className="w-4 h-4 opacity-80" />
          </a>

          <a
            href={mailtoLink}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border-2 border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-slate-500" />
            <span>Send via Email</span>
          </a>
        </div>

        {submitError && (
          <p className="text-xs text-rose-600 font-medium">{submitError}</p>
        )}
      </div>
    </div>
  );
};
