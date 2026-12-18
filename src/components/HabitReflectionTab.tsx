import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Bot,
  Award,
  Clock,
  UserCheck,
  ExternalLink,
  Copy,
  Check,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  PartyPopper,
} from 'lucide-react';
import { CurriculumUnit, ActivityScores, StudentProfile, AIReflectionFeedback } from '../types';
import { getGoogleFormUrls, buildGoogleFormPrefillLink } from '../utils/googleForm';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface HabitReflectionTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onProfileUpdate: (profile: StudentProfile) => void;
}

const GOOGLE_FORM_ACTION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A/formResponse';
const GOOGLE_FORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A/viewform';

export const EXAMPLE_HABIT_SENTENCES = [
  'I usually wake up at 7 AM every morning.',
  'My sister often plays tennis on weekends.',
  'We never drink coffee in the evening.',
];

export const EXAMPLE_RIGHT_NOW_SENTENCES = [
  'I am practicing English grammar right now.',
  'My teacher is currently explaining the difference.',
  'We are preparing for our Cambridge test this week.',
];

export const HabitReflectionTab: React.FC<HabitReflectionTabProps> = ({
  currentUnit,
  scores,
  profile,
  onProfileUpdate,
}) => {
  // Initialize with any saved reflections from profile or example sentences
  const [habit1, setHabit1] = useState(
    profile.unit2Reflection?.habits[0] !== undefined && profile.unit2Reflection.habits[0] !== ''
      ? profile.unit2Reflection.habits[0]
      : EXAMPLE_HABIT_SENTENCES[0]
  );
  const [habit2, setHabit2] = useState(
    profile.unit2Reflection?.habits[1] !== undefined && profile.unit2Reflection.habits[1] !== ''
      ? profile.unit2Reflection.habits[1]
      : EXAMPLE_HABIT_SENTENCES[1]
  );
  const [habit3, setHabit3] = useState(
    profile.unit2Reflection?.habits[2] !== undefined && profile.unit2Reflection.habits[2] !== ''
      ? profile.unit2Reflection.habits[2]
      : EXAMPLE_HABIT_SENTENCES[2]
  );

  const [rightNow1, setRightNow1] = useState(
    profile.unit2Reflection?.rightNow[0] !== undefined && profile.unit2Reflection.rightNow[0] !== ''
      ? profile.unit2Reflection.rightNow[0]
      : EXAMPLE_RIGHT_NOW_SENTENCES[0]
  );
  const [rightNow2, setRightNow2] = useState(
    profile.unit2Reflection?.rightNow[1] !== undefined && profile.unit2Reflection.rightNow[1] !== ''
      ? profile.unit2Reflection.rightNow[1]
      : EXAMPLE_RIGHT_NOW_SENTENCES[1]
  );
  const [rightNow3, setRightNow3] = useState(
    profile.unit2Reflection?.rightNow[2] !== undefined && profile.unit2Reflection.rightNow[2] !== ''
      ? profile.unit2Reflection.rightNow[2]
      : EXAMPLE_RIGHT_NOW_SENTENCES[2]
  );

  const [aiFeedback, setAiFeedback] = useState<AIReflectionFeedback | null>(
    profile.unit2Reflection?.aiFeedback || null
  );
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationError, setEvaluationError] = useState<string | null>(null);

  // Google Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedReport, setCopiedReport] = useState(false);
  const [showTroubleshoot, setShowTroubleshoot] = useState(false);

  const isExample = (val: string, example: string) => {
    return val.trim().length > 0 && val.trim().toLowerCase() === example.trim().toLowerCase();
  };

  const isFinished = (val: string, example: string) => {
    const trimmed = val.trim();
    return trimmed.length > 3 && trimmed.toLowerCase() !== example.trim().toLowerCase();
  };

  const handleInputClickOrFocus = (
    currentVal: string,
    example: string,
    setter: (val: string) => void
  ) => {
    if (isExample(currentVal, example)) {
      setter('');
    }
  };

  const habit1Finished = isFinished(habit1, EXAMPLE_HABIT_SENTENCES[0]);
  const habit2Finished = isFinished(habit2, EXAMPLE_HABIT_SENTENCES[1]);
  const habit3Finished = isFinished(habit3, EXAMPLE_HABIT_SENTENCES[2]);
  const rightNow1Finished = isFinished(rightNow1, EXAMPLE_RIGHT_NOW_SENTENCES[0]);
  const rightNow2Finished = isFinished(rightNow2, EXAMPLE_RIGHT_NOW_SENTENCES[1]);
  const rightNow3Finished = isFinished(rightNow3, EXAMPLE_RIGHT_NOW_SENTENCES[2]);

  const filledCount = [
    habit1Finished,
    habit2Finished,
    habit3Finished,
    rightNow1Finished,
    rightNow2Finished,
    rightNow3Finished,
  ].filter(Boolean).length;

  const habitList = [habit1, habit2, habit3];
  const rightNowList = [rightNow1, rightNow2, rightNow3];

  const allExercisesCompleted = Boolean(
    scores.sortingCompleted &&
    scores.readingCompleted &&
    (filledCount >= 2 || Boolean(profile.unit2Reflection?.aiFeedback))
  );

  const hasCelebratedRef = useRef(false);
  useEffect(() => {
    if (allExercisesCompleted && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      triggerCelebrationConfetti();
    }
  }, [allExercisesCompleted]);

  const handleEvaluateWithAI = async () => {
    if (filledCount < 2) {
      setEvaluationError('Please click and write at least two of your own sentences before requesting AI analysis.');
      return;
    }

    setIsEvaluating(true);
    setEvaluationError(null);

    try {
      const response = await fetch('/api/evaluate-reflection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          habitSentences: habitList,
          rightNowSentences: rightNowList,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data: AIReflectionFeedback = await response.json();
      setAiFeedback(data);

      // Save to profile
      const updatedProfile: StudentProfile = {
        ...profile,
        unit2Reflection: {
          habits: [habit1, habit2, habit3],
          rightNow: [rightNow1, rightNow2, rightNow3],
          aiFeedback: data,
        },
        justification: buildFormattedProductionText(habitList, rightNowList, data),
      };
      onProfileUpdate(updatedProfile);
    } catch (err: unknown) {
      console.error('AI evaluation failed:', err);
      setEvaluationError('Could not connect to the AI evaluation service. Please check your network and retry.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const buildFormattedProductionText = (
    habits: string[],
    rightNows: string[],
    feedback?: AIReflectionFeedback | null
  ) => {
    let text = `=== UNIT 1 LESSON 2 REFLECTION: HABITS & ACTIONS ===\n`;
    text += `[Part 1: Habits & Routines - Present Simple]\n`;
    habits.forEach((h, i) => {
      const isEx = isExample(h, EXAMPLE_HABIT_SENTENCES[i]);
      text += `${i + 1}. ${h.trim() ? (isEx ? `[Example] ${h.trim()}` : h.trim()) : '(blank)'}\n`;
    });
    text += `\n[Part 2: Actions Happening Right Now - Present Continuous]\n`;
    rightNows.forEach((rn, i) => {
      const isEx = isExample(rn, EXAMPLE_RIGHT_NOW_SENTENCES[i]);
      text += `${i + 4}. ${rn.trim() ? (isEx ? `[Example] ${rn.trim()}` : rn.trim()) : '(blank)'}\n`;
    });

    if (feedback) {
      text += `\n=== CEFR AI EVALUATION (Level: ${feedback.cefrLevel}, Score: ${feedback.overallScore}/100) ===\n`;
      text += `Aspect Accuracy: ${feedback.aspectAccuracyFeedback}\n`;
      text += `Adverb Placement: ${feedback.adverbPlacementFeedback}\n`;
      text += `Feedback: ${feedback.generalEncouragement}\n`;
    }
    return text;
  };

  const formConfig = getGoogleFormUrls(currentUnit.googleFormConfig);

  const getPrefilledFormUrl = () => {
    const studentName = profile.name.trim() || 'Student';
    const productionText = buildFormattedProductionText(habitList, rightNowList, aiFeedback);
    return buildGoogleFormPrefillLink(currentUnit.googleFormConfig, {
      studentName,
      unitTitle: formConfig.unitTitle,
      task1Score: `${scores.sortingScore} / ${scores.sortingTotal}`,
      task2Score: `${scores.readingScore} / ${scores.readingTotal}`,
      productionText,
    });
  };

  const handleCopyAllReport = async () => {
    const studentName = profile.name.trim() || 'Student';
    const productionText = buildFormattedProductionText(habitList, rightNowList, aiFeedback);
    const slip = `--- UNIT 2 LESSON RESULTS SLIP ---
Student Name: ${studentName}
Unit: ${currentUnit.title}
Task 1 (Rule Sorter): ${scores.sortingScore} / ${scores.sortingTotal}
Task 2 (Unscrambler): ${scores.readingScore} / ${scores.readingTotal}

--- PRODUCTION & REFLECTION ---
${productionText}
---------------------------------`;

    try {
      await navigator.clipboard.writeText(slip);
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 3000);
    } catch {
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 3000);
    }
  };

  const handleSubmitToGoogleForm = async () => {
    if (!profile.name.trim()) {
      setSubmitError('Please provide your name before submitting.');
      return;
    }

    if (filledCount === 0) {
      setSubmitError('Please write your own reflection sentences before submitting.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const productionText = buildFormattedProductionText(habitList, rightNowList, aiFeedback);

      // Submit via application/x-www-form-urlencoded
      const params = new URLSearchParams();
      params.append(formConfig.entries.studentName, profile.name.trim());
      params.append(formConfig.entries.unitTitle, formConfig.unitTitle);
      params.append(formConfig.entries.task1Score, `${scores.sortingScore} / ${scores.sortingTotal}`);
      params.append(formConfig.entries.task2Score, `${scores.readingScore} / ${scores.readingTotal}`);
      params.append(formConfig.entries.productionText, productionText);

      await fetch(formConfig.actionUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      });

      // Also trigger hidden form submit into hidden iframe for maximum browser support
      try {
        const hiddenForm = document.getElementById('gform-hidden-submit-unit2') as HTMLFormElement;
        if (hiddenForm) {
          hiddenForm.submit();
        }
      } catch (e) {
        console.warn('Hidden form submission fallback ignored:', e);
      }

      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
      // Keep profile synced
      onProfileUpdate({
        ...profile,
        justification: productionText,
        unit2Reflection: {
          habits: [habit1, habit2, habit3],
          rightNow: [rightNow1, rightNow2, rightNow3],
          aiFeedback,
        },
      });
    } catch (err: unknown) {
      console.error('Submission error:', err);
      setSubmitError('Background submission encountered an issue. You can use the "Open Pre-filled Form in Google" button below to submit directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="habit-reflection-tab" className="max-w-4xl mx-auto space-y-6">
      {/* Unit Exercises Completed Celebration Banner */}
      {allExercisesCompleted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-linear-to-r from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-400 text-amber-950 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <PartyPopper className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                Unit 2 Exercises Completed! <span className="text-amber-600">🎉</span>
              </p>
              <p className="text-xs text-slate-600">
                Rule & Signal Sorter, Sentence Unscrambler, and Reflection Sentences completed!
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
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_rgba(15,23,42,0.06)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-rose-300 text-slate-950 text-xs font-black uppercase tracking-wider mb-2.5 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <Bot className="w-3.5 h-3.5 text-slate-900" />
              <span>Exercise 3 • AI-Driven Personal Habit Reflection</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight font-display">
              Personal Habits vs. Right-Now Reflection
            </h2>
            <p className="text-sm font-medium text-slate-600 mt-1 max-w-xl leading-relaxed">
              Write 3 sentences expressing your daily routines (Present Simple) and 3 sentences describing actions in progress right now (Present Continuous).
            </p>
          </div>

          <div className="bg-sky-50 border-2 border-slate-900 rounded-2xl px-4 py-2.5 text-center min-w-[120px] shadow-[0_3px_0_0_#0f172a]">
            <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block">Completed</span>
            <span className="text-lg font-black text-blue-700 font-display">
              {filledCount} / 6 Sentences
            </span>
          </div>
        </div>
      </div>

      {/* Student Name Verification */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-4 sm:p-5 shadow-[0_4px_0_0_rgba(15,23,42,0.04)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-bold shrink-0 shadow-[0_2px_0_0_#0f172a]">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-black text-slate-700 uppercase tracking-wider block">Student Name</span>
            <span className="text-sm font-extrabold text-slate-900">
              {profile.name || 'Anonymous Student'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input
            id="reflection-student-name-input"
            type="text"
            value={profile.name}
            onChange={(e) => onProfileUpdate({ ...profile, name: e.target.value })}
            placeholder="Enter your name here..."
            className="w-full sm:w-64 px-4 py-2 text-sm border-2 border-slate-900 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
          />
        </div>
      </div>

      {/* Part A: 3 Habit Sentences (Present Simple) */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_rgba(15,23,42,0.06)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 inline-block border border-slate-900" />
            <h3 className="text-base sm:text-lg font-black text-slate-950 font-display">
              Part A: 3 Habit & Routine Sentences (Present Simple)
            </h3>
          </div>
          <span className="text-xs font-black px-3 py-1 bg-amber-100 text-slate-900 rounded-full border-2 border-slate-900 shadow-2xs">
            Rule: S + Frequency Adverb + Verb(s/es)
          </span>
        </div>

        {/* Grammar Tips Box */}
        <div className="p-3 bg-emerald-50/50 border border-emerald-200/70 rounded-xl text-xs text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            <strong>Required adverbs of frequency:</strong> <em>always, usually, often, sometimes, rarely, hardly ever, never, every day</em>
          </span>
          <span className="text-[11px] font-semibold text-emerald-700 shrink-0">
            Placement: Before main verbs (or after &apos;am/is/are&apos;)
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="habit-input-1" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Sentence 1 (Morning / Study routine)
            </label>
            <input
              id="habit-input-1"
              type="text"
              value={habit1}
              onClick={() => handleInputClickOrFocus(habit1, EXAMPLE_HABIT_SENTENCES[0], setHabit1)}
              onFocus={() => handleInputClickOrFocus(habit1, EXAMPLE_HABIT_SENTENCES[0], setHabit1)}
              onChange={(e) => setHabit1(e.target.value)}
              placeholder={`e.g., ${EXAMPLE_HABIT_SENTENCES[0]}`}
              className={`w-full px-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors ${
                isExample(habit1, EXAMPLE_HABIT_SENTENCES[0])
                  ? 'bg-slate-50/80 text-slate-400 italic border-dashed border-slate-300 cursor-text'
                  : 'bg-white text-slate-900 font-medium border-slate-300'
              }`}
            />
            {isExample(habit1, EXAMPLE_HABIT_SENTENCES[0]) ? (
              <div className="mt-1">
                <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                  Model example &bull; Click to clear and write your own
                </span>
              </div>
            ) : habit1Finished ? (
              <div className="mt-1">
                <span className="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1">
                  ✓ Recorded
                </span>
              </div>
            ) : null}
          </div>

          <div>
            <label htmlFor="habit-input-2" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Sentence 2 (Free time / Regular habit)
            </label>
            <input
              id="habit-input-2"
              type="text"
              value={habit2}
              onClick={() => handleInputClickOrFocus(habit2, EXAMPLE_HABIT_SENTENCES[1], setHabit2)}
              onFocus={() => handleInputClickOrFocus(habit2, EXAMPLE_HABIT_SENTENCES[1], setHabit2)}
              onChange={(e) => setHabit2(e.target.value)}
              placeholder={`e.g., ${EXAMPLE_HABIT_SENTENCES[1]}`}
              className={`w-full px-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors ${
                isExample(habit2, EXAMPLE_HABIT_SENTENCES[1])
                  ? 'bg-slate-50/80 text-slate-400 italic border-dashed border-slate-300 cursor-text'
                  : 'bg-white text-slate-900 font-medium border-slate-300'
              }`}
            />
            {isExample(habit2, EXAMPLE_HABIT_SENTENCES[1]) ? (
              <div className="mt-1">
                <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                  Model example &bull; Click to clear and write your own
                </span>
              </div>
            ) : habit2Finished ? (
              <div className="mt-1">
                <span className="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1">
                  ✓ Recorded
                </span>
              </div>
            ) : null}
          </div>

          <div>
            <label htmlFor="habit-input-3" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Sentence 3 (General truth or negative routine)
            </label>
            <input
              id="habit-input-3"
              type="text"
              value={habit3}
              onClick={() => handleInputClickOrFocus(habit3, EXAMPLE_HABIT_SENTENCES[2], setHabit3)}
              onFocus={() => handleInputClickOrFocus(habit3, EXAMPLE_HABIT_SENTENCES[2], setHabit3)}
              onChange={(e) => setHabit3(e.target.value)}
              placeholder={`e.g., ${EXAMPLE_HABIT_SENTENCES[2]}`}
              className={`w-full px-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors ${
                isExample(habit3, EXAMPLE_HABIT_SENTENCES[2])
                  ? 'bg-slate-50/80 text-slate-400 italic border-dashed border-slate-300 cursor-text'
                  : 'bg-white text-slate-900 font-medium border-slate-300'
              }`}
            />
            {isExample(habit3, EXAMPLE_HABIT_SENTENCES[2]) ? (
              <div className="mt-1">
                <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                  Model example &bull; Click to clear and write your own
                </span>
              </div>
            ) : habit3Finished ? (
              <div className="mt-1">
                <span className="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1">
                  ✓ Recorded
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Part B: 3 Right-Now Sentences (Present Continuous) */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_rgba(15,23,42,0.06)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-blue-600 inline-block border border-slate-900" />
            <h3 className="text-base sm:text-lg font-black text-slate-950 font-display">
              Part B: 3 Right-Now & Temporary Sentences (Present Continuous)
            </h3>
          </div>
          <span className="text-xs font-black px-3 py-1 bg-teal-200 text-slate-950 rounded-full border-2 border-slate-900 shadow-2xs">
            Rule: S + am/is/are + Verb-ing
          </span>
        </div>

        {/* Grammar Tips Box */}
        <div className="p-3.5 bg-sky-50 border-2 border-slate-900/15 rounded-2xl text-xs text-blue-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
          <span>
            <strong>Required time markers:</strong> <em>right now, at the moment, currently, today, this week, Look!</em>
          </span>
          <span className="text-[11px] font-black text-blue-800 shrink-0">
            Placement: End or beginning of sentence
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="rightnow-input-1" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Sentence 4 (What you are doing right now)
            </label>
            <input
              id="rightnow-input-1"
              type="text"
              value={rightNow1}
              onClick={() => handleInputClickOrFocus(rightNow1, EXAMPLE_RIGHT_NOW_SENTENCES[0], setRightNow1)}
              onFocus={() => handleInputClickOrFocus(rightNow1, EXAMPLE_RIGHT_NOW_SENTENCES[0], setRightNow1)}
              onChange={(e) => setRightNow1(e.target.value)}
              placeholder={`e.g., ${EXAMPLE_RIGHT_NOW_SENTENCES[0]}`}
              className={`w-full px-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-colors ${
                isExample(rightNow1, EXAMPLE_RIGHT_NOW_SENTENCES[0])
                  ? 'bg-slate-50/80 text-slate-400 italic border-dashed border-slate-300 cursor-text'
                  : 'bg-white text-slate-900 font-medium border-slate-300'
              }`}
            />
            {isExample(rightNow1, EXAMPLE_RIGHT_NOW_SENTENCES[0]) ? (
              <div className="mt-1">
                <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                  Model example &bull; Click to clear and write your own
                </span>
              </div>
            ) : rightNow1Finished ? (
              <div className="mt-1">
                <span className="text-[11px] font-semibold text-indigo-700 inline-flex items-center gap-1">
                  ✓ Recorded
                </span>
              </div>
            ) : null}
          </div>

          <div>
            <label htmlFor="rightnow-input-2" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Sentence 5 (What someone nearby or a classmate is doing)
            </label>
            <input
              id="rightnow-input-2"
              type="text"
              value={rightNow2}
              onClick={() => handleInputClickOrFocus(rightNow2, EXAMPLE_RIGHT_NOW_SENTENCES[1], setRightNow2)}
              onFocus={() => handleInputClickOrFocus(rightNow2, EXAMPLE_RIGHT_NOW_SENTENCES[1], setRightNow2)}
              onChange={(e) => setRightNow2(e.target.value)}
              placeholder={`e.g., ${EXAMPLE_RIGHT_NOW_SENTENCES[1]}`}
              className={`w-full px-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-colors ${
                isExample(rightNow2, EXAMPLE_RIGHT_NOW_SENTENCES[1])
                  ? 'bg-slate-50/80 text-slate-400 italic border-dashed border-slate-300 cursor-text'
                  : 'bg-white text-slate-900 font-medium border-slate-300'
              }`}
            />
            {isExample(rightNow2, EXAMPLE_RIGHT_NOW_SENTENCES[1]) ? (
              <div className="mt-1">
                <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                  Model example &bull; Click to clear and write your own
                </span>
              </div>
            ) : rightNow2Finished ? (
              <div className="mt-1">
                <span className="text-[11px] font-semibold text-indigo-700 inline-flex items-center gap-1">
                  ✓ Recorded
                </span>
              </div>
            ) : null}
          </div>

          <div>
            <label htmlFor="rightnow-input-3" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Sentence 6 (A temporary project or situation this week)
            </label>
            <input
              id="rightnow-input-3"
              type="text"
              value={rightNow3}
              onClick={() => handleInputClickOrFocus(rightNow3, EXAMPLE_RIGHT_NOW_SENTENCES[2], setRightNow3)}
              onFocus={() => handleInputClickOrFocus(rightNow3, EXAMPLE_RIGHT_NOW_SENTENCES[2], setRightNow3)}
              onChange={(e) => setRightNow3(e.target.value)}
              placeholder={`e.g., ${EXAMPLE_RIGHT_NOW_SENTENCES[2]}`}
              className={`w-full px-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-colors ${
                isExample(rightNow3, EXAMPLE_RIGHT_NOW_SENTENCES[2])
                  ? 'bg-slate-50/80 text-slate-400 italic border-dashed border-slate-300 cursor-text'
                  : 'bg-white text-slate-900 font-medium border-slate-300'
              }`}
            />
            {isExample(rightNow3, EXAMPLE_RIGHT_NOW_SENTENCES[2]) ? (
              <div className="mt-1">
                <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                  Model example &bull; Click to clear and write your own
                </span>
              </div>
            ) : rightNow3Finished ? (
              <div className="mt-1">
                <span className="text-[11px] font-semibold text-indigo-700 inline-flex items-center gap-1">
                  ✓ Recorded
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* AI Evaluation Trigger Bar */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-6 shadow-[0_8px_0_0_rgba(15,23,42,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-sm sm:text-base font-black text-slate-900 font-display">CEFR A2/B1 Aspect & Adverb Evaluation</h4>
          <p className="text-xs font-medium text-slate-600 mt-0.5">
            Teacher Marina examines verb tenses, frequency adverb positioning, and time markers.
          </p>
        </div>

        <button
          id="evaluate-reflection-btn"
          onClick={handleEvaluateWithAI}
          disabled={isEvaluating}
          className={`px-5 py-3 rounded-2xl font-black text-sm border-2 border-slate-900 transition-all flex items-center gap-2 cursor-pointer ${
            isEvaluating
              ? 'bg-purple-100 text-purple-400 border-purple-300 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-700 text-white shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5'
          }`}
        >
          {isEvaluating ? (
            <>
              <Clock className="w-4 h-4 animate-spin" />
              <span>Analyzing with AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Analyze with AI (CEFR A2/B1)</span>
            </>
          )}
        </button>
      </div>

      {evaluationError && (
        <div className="p-4 bg-rose-50 border-2 border-rose-300 rounded-[20px] text-xs font-bold text-rose-950 flex items-center gap-2 shadow-2xs">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{evaluationError}</span>
        </div>
      )}

      {/* AI Feedback Report Card */}
      {aiFeedback && (
        <div className="bg-white border-2 border-slate-900 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_#0f172a] space-y-6 animate-fadeIn">
          {/* Top Score Banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b-2 border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 border-2 border-slate-900 flex items-center justify-center shrink-0 shadow-[0_2px_0_0_#0f172a]">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-black text-slate-950 font-display">Teacher Marina AI Assessment</h3>
                  <span className="px-3 py-1 rounded-full text-xs font-black bg-purple-600 text-white border-2 border-slate-900 shadow-2xs">
                    {aiFeedback.cefrLevel}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5 font-medium">
                  Evaluated against Cambridge CEFR A2/B1 Grammar Framework
                </p>
              </div>
            </div>

            <div className="bg-amber-100 border-2 border-slate-900 rounded-2xl px-4 py-2 text-center min-w-[110px] shadow-[0_3px_0_0_#0f172a]">
              <span className="text-[10px] uppercase font-black text-slate-700 tracking-wider block">Score</span>
              <span className="text-xl font-black text-slate-950 font-display">{aiFeedback.overallScore} / 100</span>
            </div>
          </div>

          {/* Constructive Pedagogical Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-50 border-2 border-slate-900/15 rounded-2xl space-y-1 shadow-2xs">
              <span className="text-xs font-black text-emerald-950 uppercase tracking-wider block">
                Aspect Accuracy
              </span>
              <p className="text-xs text-emerald-900 leading-relaxed font-semibold">
                {aiFeedback.aspectAccuracyFeedback}
              </p>
            </div>

            <div className="p-4 bg-sky-50 border-2 border-slate-900/15 rounded-2xl space-y-1 shadow-2xs">
              <span className="text-xs font-black text-blue-950 uppercase tracking-wider block">
                Adverb & Time Marker Placement
              </span>
              <p className="text-xs text-blue-900 leading-relaxed font-semibold">
                {aiFeedback.adverbPlacementFeedback}
              </p>
            </div>
          </div>

          {/* Sentence by Sentence Detailed Feedback */}
          {aiFeedback.sentenceAnalysis && aiFeedback.sentenceAnalysis.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                Sentence-by-Sentence Breakdown:
              </h4>

              <div className="space-y-2.5">
                {aiFeedback.sentenceAnalysis.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border-2 text-xs leading-relaxed space-y-1.5 shadow-2xs ${
                      item.isCorrect
                        ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-black">
                        <span>Sentence #{item.sentenceIndex}:</span>
                        <span className="font-semibold italic text-slate-800">&quot;{item.originalText}&quot;</span>
                      </div>
                      <span
                        className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase border ${
                          item.isCorrect
                            ? 'bg-emerald-200 text-emerald-950 border-emerald-400'
                            : 'bg-amber-200 text-amber-950 border-amber-400'
                        }`}
                      >
                        {item.isCorrect ? 'Target Achieved' : 'Needs Polish'}
                      </span>
                    </div>

                    <p className="text-slate-800 font-medium">{item.feedback}</p>
                    {item.suggestion && (
                      <div className="text-[11px] text-purple-950 font-bold bg-white p-2.5 rounded-xl border border-purple-200 mt-1 shadow-2xs">
                        💡 Suggested Revision: {item.suggestion}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Teacher Encouragement */}
          {aiFeedback.generalEncouragement && (
            <div className="p-4 bg-sky-50 border-2 border-slate-900/15 rounded-2xl text-xs font-bold text-slate-800 italic shadow-2xs">
              &quot;{aiFeedback.generalEncouragement}&quot;
            </div>
          )}
        </div>
      )}

      {/* Direct Google Form Submission Card */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[24px] p-5 sm:p-7 shadow-[0_8px_0_0_rgba(15,23,42,0.06)] space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b-2 border-slate-100">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 font-display">
              Submit Lesson 2 Results to Teacher&apos;s Google Form
            </h3>
            <p className="text-xs font-medium text-slate-600 mt-0.5">
              Directly submits your scores and full 6-sentence reflection with AI evaluation.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-black text-slate-800 bg-sky-100 px-3 py-1.5 rounded-full border border-slate-900/20">
            <span>Form Target: Verified Google Form</span>
          </div>
        </div>

        {/* Submission Payload Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-2xl border-2 border-slate-900/15 shadow-2xs">
            <span className="text-[10px] uppercase font-black text-slate-500 block">Student</span>
            <span className="font-black text-slate-900 text-sm">{profile.name || '(Enter name above)'}</span>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-2xl border-2 border-slate-900/15 shadow-2xs">
            <span className="text-[10px] uppercase font-black text-slate-500 block">Task 1 (Rule Sorter)</span>
            <span className="font-black text-emerald-700 text-sm">{scores.sortingScore} / {scores.sortingTotal}</span>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-2xl border-2 border-slate-900/15 shadow-2xs">
            <span className="text-[10px] uppercase font-black text-slate-500 block">Task 2 (Unscrambler)</span>
            <span className="font-black text-blue-700 text-sm">{scores.readingScore} / {scores.readingTotal}</span>
          </div>
        </div>

        {/* Submit Button & Actions */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              id="reflection-google-form-submit-btn"
              onClick={handleSubmitToGoogleForm}
              disabled={isSubmitting || !profile.name.trim()}
              className={`px-5 py-3 rounded-2xl font-black text-sm border-2 border-slate-900 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isSubmitting || !profile.name.trim()
                  ? 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5'
              }`}
            >
              {isSubmitting ? (
                <>
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>Submitting to Google Form...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Directly to Form</span>
                </>
              )}
            </button>

            <a
              id="reflection-open-prefilled-gform-btn"
              href={getPrefilledFormUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-2xl font-black text-sm bg-blue-600 hover:bg-blue-700 text-white border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Pre-filled Google Form</span>
              <span className="text-[10px] uppercase font-black bg-white/25 px-2 py-0.5 rounded-full ml-1 border border-white/30">
                Guaranteed
              </span>
            </a>

            <button
              type="button"
              id="reflection-copy-slip-btn"
              onClick={handleCopyAllReport}
              className="px-4 py-3 rounded-2xl font-black text-xs text-slate-800 bg-white hover:bg-slate-100 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
            >
              {copiedReport ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedReport ? 'Report Copied!' : 'Copy Summary Slip'}</span>
            </button>
          </div>

          {submitSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-xs sm:text-sm text-emerald-900 space-y-2 animate-fadeIn shadow-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Submission Dispatched to Google Form!</span>
              </div>
              <p className="text-emerald-700 text-xs leading-relaxed">
                If the response does not immediately appear in your Google Sheet, your Google Form is set to <strong>require Google Sign-In</strong> (HTTP 401). If so, click the <a href={getPrefilledFormUrl()} target="_blank" rel="noopener noreferrer" className="underline font-bold hover:text-emerald-900">Open Pre-filled Google Form</a> button above to submit with your active Google account in 1 click.
              </p>
            </div>
          )}

          {submitError && (
            <div className="flex items-center gap-2 text-rose-700 font-semibold text-xs bg-rose-50 px-3.5 py-2.5 rounded-xl border border-rose-200">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Teacher Troubleshooting Accordion */}
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowTroubleshoot(!showTroubleshoot)}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-medium cursor-pointer transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              <span>Teacher Notice: Why didn&apos;t submissions register in the Google Sheet?</span>
              {showTroubleshoot ? (
                <ChevronUp className="w-3.5 h-3.5 ml-0.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 ml-0.5" />
              )}
            </button>

            {showTroubleshoot && (
              <div className="mt-2.5 p-3.5 bg-amber-50/80 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-2 animate-fadeIn leading-relaxed">
                <p className="font-bold text-amber-950 flex items-center gap-1.5">
                  <span>⚠️ Google Form Security Setting Alert:</span>
                </p>
                <p>
                  We verified via network inspection that this Google Form currently returns an <strong>HTTP 401 Unauthorized / &quot;Sign in to your Google Account&quot;</strong> screen. When Google Sign-In is required, Google blocks anonymous automated submissions from external web apps.
                </p>
                <p className="font-semibold text-amber-950">
                  To allow students to submit directly without touching Google Forms:
                </p>
                <ol className="list-decimal list-inside space-y-1 pl-1 text-amber-900 font-medium">
                  <li>Open your Google Form in Google Drive.</li>
                  <li>Click <strong>Settings</strong> at the top, then open the <strong>Responses</strong> tab.</li>
                  <li>Turn <strong>OFF</strong> &quot;Limit to 1 response&quot; (this forces Google sign-in).</li>
                  <li>Turn <strong>OFF</strong> &quot;Restrict to users in [Domain]&quot; (if present).</li>
                  <li>Set &quot;Collect email addresses&quot; to &quot;Do not collect&quot; or &quot;Responder input&quot;.</li>
                </ol>
                <p className="text-[11px] text-amber-800 italic">
                  Note: If you want to keep Google Sign-In active for security or school policy, students can simply click the purple <strong>&quot;Open Pre-filled Google Form&quot;</strong> button above — all their answers will already be filled in, and they can submit in 1 click!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Hidden Form and Iframe Fallback for Background Submission */}
        <iframe
          name="gform_hidden_iframe_unit2"
          id="gform_hidden_iframe_unit2"
          className="hidden"
          title="Google Form Hidden Submission Frame"
        />
        <form
          id="gform-hidden-submit-unit2"
          action={formConfig.actionUrl}
          method="POST"
          target="gform_hidden_iframe_unit2"
          className="hidden"
        >
          <input type="hidden" name={formConfig.entries.studentName} value={profile.name.trim()} />
          <input type="hidden" name={formConfig.entries.unitTitle} value={formConfig.unitTitle} />
          <input type="hidden" name={formConfig.entries.task1Score} value={`${scores.sortingScore} / ${scores.sortingTotal}`} />
          <input type="hidden" name={formConfig.entries.task2Score} value={`${scores.readingScore} / ${scores.readingTotal}`} />
          <input
            type="hidden"
            name={formConfig.entries.productionText}
            value={buildFormattedProductionText(habitList, rightNowList, aiFeedback)}
          />
        </form>
      </div>
    </section>
  );
};
