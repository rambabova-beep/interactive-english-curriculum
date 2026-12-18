import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckCircle2, Send, ExternalLink, Sparkles, BookOpen, FileText, CheckSquare, Mail, PartyPopper } from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { TEACHER_EMAIL } from '../data/curriculumData';
import { getGoogleFormUrls, buildGoogleFormPrefillLink } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson4SummaryTabProps {
  currentUnit: CurriculumUnit;
  profile: StudentProfile;
  onProfileUpdate: (profile: StudentProfile) => void;
  scores: ActivityScores;
}

export const Lesson4SummaryTab: React.FC<Lesson4SummaryTabProps> = ({
  currentUnit,
  profile,
  onProfileUpdate,
  scores,
}) => {
  const [sentence1, setSentence1] = useState(profile.unit4Reflection?.sentence1 || '');
  const [sentence2, setSentence2] = useState(profile.unit4Reflection?.sentence2 || '');
  const [studentName, setStudentName] = useState(profile.name || 'Alex');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formConfig = getGoogleFormUrls(currentUnit.googleFormConfig);
  const resultsFormUrl = currentUnit.googleFormConfig?.formUrl || 'https://docs.google.com/forms/d/e/1FAIpQLSfo3ZDnTo6uw9vHhbxkSI5nYG9vXiw7k4UB0eTLGY2mukMm0g/viewform?usp=publish-editor';

  const clozeScore = scores.lesson4ClozeScore || 0;
  const clozeTotal = scores.lesson4ClozeTotal || 16;
  const quizScore = scores.lesson4QuizScore || 0;
  const quizTotal = scores.lesson4QuizTotal || 16;
  const flashcardTotal = currentUnit.flashcards.length;

  // Exercise 1 has no points. Total score is strictly from Exercise 2 and Exercise 3.
  const totalPoints = clozeScore + quizScore;
  const maxPoints = clozeTotal + quizTotal;
  const percentage = Math.round((totalPoints / (maxPoints || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson4ClozeCompleted || clozeScore > 0) &&
    (scores.lesson4QuizCompleted || quizScore > 0)
  );

  const hasCelebratedRef = useRef(false);
  useEffect(() => {
    if (allExercisesCompleted && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      triggerCelebrationConfetti();
    }
  }, [allExercisesCompleted]);

  const handleSentenceChange = (s1: string, s2: string) => {
    setSentence1(s1);
    setSentence2(s2);
    onProfileUpdate({
      ...profile,
      unit4Reflection: {
        sentence1: s1,
        sentence2: s2,
      },
    });
  };

  const handleGoogleFormSubmit = async () => {
    if (!formConfig.actionUrl) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const formData = new URLSearchParams();
    if (formConfig.entries.studentName) {
      formData.append(formConfig.entries.studentName, studentName.trim() || 'Alex');
    }
    if (formConfig.entries.unitTitle) {
      formData.append(formConfig.entries.unitTitle, currentUnit.title);
    }
    if (formConfig.entries.task1Score) {
      formData.append(formConfig.entries.task1Score, `${clozeScore}/${clozeTotal} (Fill-in-the-Blanks)`);
    }
    if (formConfig.entries.task2Score) {
      formData.append(formConfig.entries.task2Score, `${quizScore}/${quizTotal} (Quiz)`);
    }
    if (formConfig.entries.productionText) {
      const combinedReflection = `Sentence 1: ${sentence1}\nSentence 2: ${sentence2}\nNote: Exercise 1 Flashcards completed for study (no points awarded).`;
      formData.append(formConfig.entries.productionText, combinedReflection);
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
        scoresSummary: `Cloze: ${clozeScore}/${clozeTotal} | Quiz: ${quizScore}/${quizTotal}`,
        totalPoints,
        maxPoints,
        percentage,
        productionText: `Sentence 1: ${sentence1} | Sentence 2: ${sentence2}`,
      });

      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } catch {
      // Quiet failover as user is already opening the form directly
      recordFormSubmission({
        studentName: studentName.trim() || 'Alex',
        unitId: currentUnit.id,
        unitTitle: currentUnit.title,
        formId: formConfig.formId,
        scoresSummary: `Cloze: ${clozeScore}/${clozeTotal} | Quiz: ${quizScore}/${quizTotal}`,
        totalPoints,
        maxPoints,
        percentage,
        productionText: `Sentence 1: ${sentence1} | Sentence 2: ${sentence2}`,
      });
      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } finally {
      setIsSubmitting(false);
    }
  };

  const prefillLink = buildGoogleFormPrefillLink(currentUnit.googleFormConfig, {
    studentName: studentName.trim() || 'Alex',
    unitTitle: currentUnit.title,
    task1Score: `${clozeScore}/${clozeTotal}`,
    task2Score: `${quizScore}/${quizTotal}`,
    productionText: `Sentence 1: ${sentence1}\nSentence 2: ${sentence2}`,
  });

  const mailtoLink = `mailto:${TEACHER_EMAIL}?subject=${encodeURIComponent(
    `Gateway B1+ Lesson 4 Submission - ${studentName}`
  )}&body=${encodeURIComponent(
    `Student: ${studentName}\nLesson: ${currentUnit.title}\n\nExercise 1 - Flashcards: Ungraded Study (No points)\nExercise 2 - Text Fill-in-the-Blanks: ${clozeScore}/${clozeTotal} pts\nExercise 3 - Vocabulary & Idioms Quiz: ${quizScore}/${quizTotal} pts\nTotal Score: ${totalPoints}/${maxPoints} pts (${percentage}%)\n\nStudent Reflection Sentences:\n1. ${sentence1}\n2. ${sentence2}`
  )}`;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Unit Exercises Completed Celebration Banner */}
      {allExercisesCompleted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-linear-to-r from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-300 text-amber-950 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-xs">
              <PartyPopper className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                Unit 4 Exercises Completed! <span className="text-amber-600">🎉</span>
              </p>
              <p className="text-xs text-slate-600">
                You finished all exercises for this unit! Score: <strong>{totalPoints}/{maxPoints} pts</strong> ({percentage}%)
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
      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-sky-800">
              Lesson 4 Portfolio
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Performance Summary & Submission
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Review your progress across all 3 exercises and submit your results to Teacher Marina.
            </p>
          </div>

          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-center min-w-[150px]">
            <p className="text-xs font-bold uppercase text-sky-700 tracking-wider">Overall Scored</p>
            <p className="text-2xl font-black text-sky-950">{percentage}%</p>
            <p className="text-xs font-semibold text-slate-500">{totalPoints} / {maxPoints} pts</p>
            <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Ex 2 + Ex 3 (Ex 1 is ungraded)</p>
          </div>
        </div>
      </div>

      {/* 3 Exercises Score Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Exercise 1 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-2">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Exercise 1</p>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
              No points
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-800">Vocabulary Flashcards</h3>
          <p className="text-sm font-semibold text-sky-700">
            {flashcardTotal} Practice Cards
          </p>
          <p className="text-xs text-slate-500">
            Study & review collocations, phrases & idioms with audio and Macedonian translations (ungraded).
          </p>
        </div>

        {/* Exercise 2 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mb-2">
            <FileText className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Exercise 2</p>
          <h3 className="text-base font-bold text-slate-800">Text Fill-in-the-Blanks</h3>
          <p className="text-sm font-semibold text-teal-700">
            {clozeScore} / {clozeTotal} Gaps Correct ({Math.round((clozeScore / (clozeTotal || 1)) * 100)}%)
          </p>
          <p className="text-xs text-slate-500">
            Story passage contextualizing 16 relationship expressions.
          </p>
        </div>

        {/* Exercise 3 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-2">
            <CheckSquare className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Exercise 3</p>
          <h3 className="text-base font-bold text-slate-800">Vocabulary Quiz</h3>
          <p className="text-sm font-semibold text-purple-700">
            {quizScore} / {quizTotal} Correct ({Math.round((quizScore / (quizTotal || 1)) * 100)}%)
          </p>
          <p className="text-xs text-slate-500">
            Multiple-choice challenges with contextual explanations.
          </p>
        </div>
      </div>

      {/* Writing Practice / Production */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-bold text-slate-800">
            Production Practice: Use the Idioms
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-600">
          Write two original sentences about your friends or family using at least two target expressions from Lesson 4 (e.g., <em>&ldquo;through thick and thin&rdquo;</em>, <em>&ldquo;as thick as thieves&rdquo;</em>, <em>&ldquo;a tough cookie&rdquo;</em>, <em>&ldquo;wear heart on sleeve&rdquo;</em>, <em>&ldquo;go the extra mile&rdquo;</em>).
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Sentence 1 (e.g., about a childhood or close friend):
            </label>
            <input
              type="text"
              id="student-sentence-1"
              value={sentence1}
              onChange={(e) => handleSentenceChange(e.target.value, sentence2)}
              placeholder="e.g. My childhood friend and I have stayed as thick as thieves throughout our school years."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Sentence 2 (e.g., about facing a challenge together):
            </label>
            <input
              type="text"
              id="student-sentence-2"
              value={sentence2}
              onChange={(e) => handleSentenceChange(sentence1, e.target.value)}
              placeholder="e.g. Whenever I feel nervous, my sister is always a shoulder to cry on."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>
        </div>
      </div>

      {/* Submission to Teacher Card */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-sky-700" />
            <h3 className="text-lg font-bold text-slate-800">
              Submit to Teacher Marina
            </h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
            {TEACHER_EMAIL}
          </span>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
            Student Name:
          </label>
          <input
            type="text"
            id="submission-student-name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-sky-500 focus:outline-none"
          />
        </div>

        {submitSuccess && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">Submission Recorded!</p>
              <p className="text-xs mt-0.5 text-emerald-800">
                Your scores and sentences have also been recorded for Teacher Marina.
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
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-base font-bold text-white bg-sky-600 hover:bg-sky-700 active:scale-98 transition-all shadow-md cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send to Teacher</span>
            <ExternalLink className="w-4 h-4 opacity-75" />
          </a>

          <a
            href={mailtoLink}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-slate-400" />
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
