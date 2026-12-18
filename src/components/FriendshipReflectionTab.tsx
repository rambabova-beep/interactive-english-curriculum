import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  ExternalLink,
  Bot,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  FileText,
  UserCheck,
  Star,
  MessageSquare,
  Award,
  PartyPopper,
} from 'lucide-react';
import {
  CurriculumUnit,
  StudentProfile,
  ActivityScores,
  FriendshipAIFeedback
} from '../types';
import { getGoogleFormUrls, buildGoogleFormPrefillLink } from '../utils/googleForm';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface FriendshipReflectionTabProps {
  currentUnit: CurriculumUnit;
  profile: StudentProfile;
  onProfileUpdate: (profile: StudentProfile) => void;
  scores: ActivityScores;
}

export const FriendshipReflectionTab: React.FC<FriendshipReflectionTabProps> = ({
  currentUnit,
  profile,
  onProfileUpdate,
  scores,
}) => {
  const formConfig = getGoogleFormUrls(currentUnit.googleFormConfig);

  // Input states
  const [completion1, setCompletion1] = useState(
    profile.unit3Reflection?.completion1 || ''
  );
  const [completion2, setCompletion2] = useState(
    profile.unit3Reflection?.completion2 || ''
  );
  const [extensionText, setExtensionText] = useState(
    profile.unit3Reflection?.extensionText || ''
  );

  // AI states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<FriendshipAIFeedback | null>(
    profile.unit3Reflection?.aiFeedback || null
  );
  const [aiError, setAiError] = useState<string | null>(null);

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const filledCount =
    (completion1.trim() ? 1 : 0) +
    (completion2.trim() ? 1 : 0) +
    (extensionText.trim() ? 1 : 0);

  const allExercisesCompleted = Boolean(
    scores.sortingCompleted &&
    scores.readingCompleted &&
    (scores.listeningCompleted || (scores.listeningScore ?? 0) > 0) &&
    (filledCount >= 2 || Boolean(profile.unit3Reflection?.aiFeedback))
  );

  const hasCelebratedRef = useRef(false);
  useEffect(() => {
    if (allExercisesCompleted && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      triggerCelebrationConfetti();
    }
  }, [allExercisesCompleted]);

  // Format full production text
  const buildFormattedProductionText = (
    c1: string,
    c2: string,
    ext: string,
    feedback: FriendshipAIFeedback | null
  ): string => {
    let text = `[UNIT 1 LESSON 3: FRIENDSHIP & HUMAN RELATIONS REFLECTION]\n`;
    text += `Student: ${profile.name || 'Anonymous'}\n\n`;
    if (scores.listeningTotal) {
      text += `--- DIALOGUE COMPREHENSION QUIZ ---\n`;
      text += `Score: ${scores.listeningScore ?? 0} / ${scores.listeningTotal} (${Math.round(((scores.listeningScore ?? 0) / scores.listeningTotal) * 100)}%)\n\n`;
    }
    text += `--- GUIDED SENTENCE COMPLETIONS ---\n`;
    text += `1. A true friend must show loyalty and ${c1.trim() || '[Unanswered]'}\n`;
    text += `2. Conflict usually happens when ${c2.trim() || '[Unanswered]'}\n\n`;
    text += `--- DIFFERENTIATED EXTENSION (ACQUAINTANCE VS. SOULMATE) ---\n`;
    text += `${ext.trim() || '[Unanswered]'}\n\n`;

    if (feedback) {
      text += `--- TEACHER MARINA AI EVALUATION ---\n`;
      text += `Overall Score: ${feedback.overallScore}/100 | CEFR Level: ${feedback.cefrLevel}\n`;
      text += `Vocabulary Feedback: ${feedback.vocabularyFeedback}\n`;
      text += `Differentiation: ${feedback.differentiationFeedback}\n`;
      text += `Teacher Comment: ${feedback.generalEncouragement}\n`;
    }

    return text;
  };

  const handleAnalyzeWithAI = async () => {
    if (filledCount === 0) {
      setAiError('Please write your reflection responses before analyzing with AI.');
      return;
    }

    setIsAnalyzing(true);
    setAiError(null);

    try {
      const fullC1 = completion1.trim().startsWith('A true friend')
        ? completion1.trim()
        : `A true friend must show loyalty and ${completion1.trim()}`;
      const fullC2 = completion2.trim().startsWith('Conflict usually')
        ? completion2.trim()
        : `Conflict usually happens when ${completion2.trim()}`;

      const res = await fetch('/api/evaluate-friendship-reflection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completion1: fullC1,
          completion2: fullC2,
          extensionText: extensionText.trim(),
          studentName: profile.name || 'Student',
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data: FriendshipAIFeedback = await res.json();
      setAiFeedback(data);

      // Save state to profile
      onProfileUpdate({
        ...profile,
        unit3Reflection: {
          completion1,
          completion2,
          extensionText,
          aiFeedback: data,
        },
      });
    } catch (err: unknown) {
      console.error('AI evaluation failed:', err);
      setAiError('Could not connect to Teacher Marina AI evaluation. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmitToGoogleForm = async () => {
    if (!profile.name.trim()) {
      setSubmitError('Please enter your student name above before submitting.');
      return;
    }

    if (filledCount === 0) {
      setSubmitError('Please write your reflection answers before submitting.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const productionText = buildFormattedProductionText(
        completion1,
        completion2,
        extensionText,
        aiFeedback
      );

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

      // Also trigger hidden form submit for maximum iframe compatibility
      try {
        const hiddenForm = document.getElementById(
          'gform-hidden-submit-unit3'
        ) as HTMLFormElement;
        if (hiddenForm) {
          hiddenForm.submit();
        }
      } catch (e) {
        console.warn('Hidden form submission fallback ignored:', e);
      }

      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
      onProfileUpdate({
        ...profile,
        justification: productionText,
        unit3Reflection: {
          completion1,
          completion2,
          extensionText,
          aiFeedback,
        },
      });
    } catch (err: unknown) {
      console.error('Submission error:', err);
      setSubmitError(
        'Background submission encountered an issue. You can use the "Open Pre-filled Google Form (GUARANTEED)" button below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Build direct prefilled Google form link
  const buildPrefillUrl = () => {
    const productionText = buildFormattedProductionText(
      completion1,
      completion2,
      extensionText,
      aiFeedback
    );

    return buildGoogleFormPrefillLink(currentUnit.googleFormConfig, {
      studentName: profile.name.trim() || 'Student',
      unitTitle: formConfig.unitTitle,
      task1Score: `${scores.sortingScore} / ${scores.sortingTotal}`,
      task2Score: `${scores.readingScore} / ${scores.readingTotal}`,
      productionText,
    });
  };

  return (
    <section id="friendship-reflection-tab" className="max-w-4xl mx-auto space-y-6">
      {/* Unit Exercises Completed Celebration Banner */}
      {allExercisesCompleted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-linear-to-r from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-400 text-amber-950 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <PartyPopper className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                Unit 3 Exercises Completed! <span className="text-amber-600">🎉</span>
              </p>
              <p className="text-xs text-slate-600">
                Traits sorter, cloze builder, listening quiz, and friendship reflections done!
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
      <div className="bg-white border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] rounded-[24px] p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-amber-300 text-slate-950 text-xs font-black uppercase tracking-wider mb-2.5 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <Bot className="w-3.5 h-3.5 text-slate-900" />
              <span>Tab 4 • Communicative Reflection & Teacher Submission</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight font-display">
              Friendship & Human Relations Reflection
            </h2>
            <p className="text-sm font-semibold text-slate-600 mt-1 max-w-xl leading-relaxed">
              Complete the guided prompts, craft your extension paragraph, analyze with AI for CEFR B1 feedback, and submit your portfolio directly to Teacher Marina!
            </p>
          </div>

          <div className="bg-sky-50 border-2 border-slate-900 rounded-2xl px-4 py-2.5 text-center min-w-[120px] shadow-[0_3px_0_0_#0f172a]">
            <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block">
              Completed
            </span>
            <span className="text-lg font-black text-blue-700 font-display">
              {filledCount} / 3 Prompts
            </span>
          </div>
        </div>
      </div>

      {/* Student Name Verification Bar */}
      <div className="bg-white border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] rounded-[20px] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-bold shrink-0 shadow-[0_2px_0_0_#0f172a]">
            <UserCheck className="w-5 h-5 text-amber-700" />
          </div>
          <div className="flex-1">
            <span className="text-xs font-black text-slate-700 uppercase tracking-wider block">
              Student Name
            </span>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => onProfileUpdate({ ...profile, name: e.target.value })}
              placeholder="Enter your first and last name"
              className="mt-0.5 text-sm font-extrabold text-slate-900 bg-sky-50 border-2 border-slate-900 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
            />
          </div>
        </div>

        {/* Task Scores Summary Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-black">
          <span className="bg-emerald-100 border-2 border-emerald-900 text-emerald-900 px-3 py-1 rounded-full shadow-[0_2px_0_0_#065f46]">
            Sorter: {scores.sortingScore}/{scores.sortingTotal}
          </span>
          <span className="bg-indigo-100 border-2 border-indigo-900 text-indigo-900 px-3 py-1 rounded-full shadow-[0_2px_0_0_#312e81]">
            Collocations: {scores.readingScore}/{scores.readingTotal}
          </span>
          {scores.listeningTotal !== undefined && (
            <span className="bg-purple-100 border-2 border-purple-900 text-purple-900 px-3 py-1 rounded-full shadow-[0_2px_0_0_#581c87]">
              Dialogue Quiz: {scores.listeningScore ?? 0}/{scores.listeningTotal}
            </span>
          )}
        </div>
      </div>

      {/* Guided Prompts Card */}
      <div className="bg-white border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] rounded-[24px] p-5 sm:p-7 space-y-6">
        <div>
          <span className="text-xs font-black text-blue-600 uppercase tracking-wider block mb-1">
            Part 1: Guided Sentence Completions
          </span>
          <h3 className="text-lg font-black text-slate-900 font-display">
            Personal Judgments on Friendship & Conflict
          </h3>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">
            Complete each prompt with your own words using target vocabulary (e.g., trust, respect, misunderstanding, jealousy, forgiveness).
          </p>
        </div>

        {/* Prompt 1 */}
        <div className="bg-slate-50 rounded-[20px] p-4 sm:p-5 border-2 border-slate-900/20 space-y-2">
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
            Sentence 1 • Prompt:
          </label>
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <span className="bg-amber-300 border border-slate-900 px-2.5 py-0.5 rounded-lg shrink-0">
              1.
            </span>
            <span>&quot;A true friend must show loyalty and...&quot;</span>
          </div>
          <textarea
            rows={2}
            value={completion1}
            onChange={(e) => setCompletion1(e.target.value)}
            placeholder="...stand by you during hardships, showing genuine honesty and forgiveness."
            className="w-full bg-white border-2 border-slate-900 rounded-xl p-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
          />
        </div>

        {/* Prompt 2 */}
        <div className="bg-slate-50 rounded-[20px] p-4 sm:p-5 border-2 border-slate-900/20 space-y-2">
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
            Sentence 2 • Prompt:
          </label>
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <span className="bg-rose-300 border border-slate-900 px-2.5 py-0.5 rounded-lg shrink-0">
              2.
            </span>
            <span>&quot;Conflict usually happens when...&quot;</span>
          </div>
          <textarea
            rows={2}
            value={completion2}
            onChange={(e) => setCompletion2(e.target.value)}
            placeholder="...there is an accidental misunderstanding or when jealousy harms mutual respect."
            className="w-full bg-white border-2 border-slate-900 rounded-xl p-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
          />
        </div>

        {/* Prompt 3: Differentiated Extension */}
        <div className="bg-amber-50/70 rounded-[20px] p-4 sm:p-5 border-2 border-slate-900 space-y-2 shadow-[0_4px_0_0_#0f172a]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black text-amber-900 uppercase tracking-wider">
              Part 2: Differentiated Extension (Gymnasium Level)
            </span>
            <span className="bg-white text-slate-900 border border-slate-900 text-[11px] font-black px-2 py-0.5 rounded-full">
              3-4 Sentences Required
            </span>
          </div>
          <p className="text-sm font-extrabold text-slate-900">
            &quot;In 3-4 sentences, explain the key differences between an <span className="underline text-blue-700">acquaintance</span> and a <span className="underline text-amber-700">soulmate</span> using at least 3 target vocabulary words.&quot;
          </p>
          <div className="text-[11px] font-bold text-slate-600 pb-1">
            Target suggestions: <span className="font-extrabold text-slate-800">acquaintance, soulmate, closeness, trust, connection, bond, conversation, loyalty</span>
          </div>
          <textarea
            rows={4}
            value={extensionText}
            onChange={(e) => setExtensionText(e.target.value)}
            placeholder="Write your 3-4 sentences here contrasting acquaintance vs. soulmate..."
            className="w-full bg-white border-2 border-slate-900 rounded-xl p-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
          />
        </div>

        {/* AI Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <p className="text-xs font-bold text-slate-500">
            Click &quot;Analyze with AI&quot; to receive immediate CEFR B1 feedback and formative guidance from Teacher Marina.
          </p>

          <button
            type="button"
            onClick={handleAnalyzeWithAI}
            disabled={isAnalyzing || filledCount === 0}
            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-[18px] border-2 border-slate-900 font-black text-sm transition-all cursor-pointer shadow-[0_4px_0_0_#0f172a] ${
              isAnalyzing || filledCount === 0
                ? 'bg-slate-200 text-slate-400 border-slate-400 cursor-not-allowed'
                : 'bg-amber-300 hover:bg-amber-200 text-slate-950 hover:-translate-y-0.5 active:translate-y-0.5'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : 'text-amber-700'}`} />
            <span>{isAnalyzing ? 'Evaluating with Teacher Marina...' : 'Analyze with AI'}</span>
          </button>
        </div>

        {aiError && (
          <div className="p-3.5 bg-rose-50 border-2 border-rose-900 rounded-xl text-xs font-bold text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{aiError}</span>
          </div>
        )}
      </div>

      {/* AI Formative Feedback Card */}
      {aiFeedback && (
        <div className="bg-white border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] rounded-[24px] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400 border-2 border-slate-900 flex items-center justify-center text-slate-950 shadow-[0_2px_0_0_#0f172a]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 font-display leading-tight">
                  Teacher Marina&apos;s CEFR Formative Evaluation
                </h3>
                <span className="text-[11px] font-bold text-slate-500">
                  Formative B1+ Gymnasium assessment
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-blue-600 text-white border-2 border-slate-900 px-3 py-1 rounded-full text-xs font-black shadow-[0_2px_0_0_#0f172a]">
                CEFR: {aiFeedback.cefrLevel}
              </span>
              <span className="bg-emerald-400 text-slate-950 border-2 border-slate-900 px-3 py-1 rounded-full text-xs font-black shadow-[0_2px_0_0_#0f172a]">
                Score: {aiFeedback.overallScore} / 100
              </span>
            </div>
          </div>

          {/* Teacher Marina Warm Encouragement */}
          <div className="bg-sky-50 rounded-[18px] p-4 border-2 border-slate-900 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-900 flex items-center justify-center shrink-0 mt-0.5 shadow-[0_2px_0_0_#0f172a]">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
            </div>
            <div>
              <span className="text-xs font-black text-blue-900 uppercase tracking-wider block">
                Teacher Marina&apos;s Feedback:
              </span>
              <p className="text-sm font-bold text-slate-800 mt-0.5">
                {aiFeedback.generalEncouragement}
              </p>
            </div>
          </div>

          {/* Vocabulary & Distinction Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-1">
                Vocabulary Range
              </span>
              <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                {aiFeedback.vocabularyFeedback}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-1">
                Conceptual Contrast
              </span>
              <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                {aiFeedback.differentiationFeedback}
              </p>
            </div>
          </div>

          {/* Prompt-by-prompt details */}
          {aiFeedback.analysis && aiFeedback.analysis.length > 0 && (
            <div className="space-y-3 pt-2">
              <span className="text-xs font-black text-slate-700 uppercase tracking-wider block">
                Itemized Prompt Analysis:
              </span>
              {aiFeedback.analysis.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border-2 text-xs space-y-1 ${
                    item.isSatisfactory
                      ? 'bg-emerald-50/70 border-emerald-800/40 text-emerald-950'
                      : 'bg-amber-50/70 border-amber-800/40 text-amber-950'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold">{item.promptTitle}</span>
                    <span
                      className={`font-black text-[10px] px-2 py-0.5 rounded-full border ${
                        item.isSatisfactory
                          ? 'bg-emerald-200 text-emerald-900 border-emerald-800'
                          : 'bg-amber-200 text-amber-900 border-amber-800'
                      }`}
                    >
                      {item.isSatisfactory ? 'Strong' : 'Review Tip'}
                    </span>
                  </div>
                  <p className="font-medium">{item.feedback}</p>
                  {item.suggestion && (
                    <p className="font-bold text-blue-800 mt-1">
                      Teacher Suggestion: {item.suggestion}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Submission Actions Card */}
      <div className="bg-white border-2 border-slate-900 shadow-[0_8px_0_0_#0f172a] rounded-[24px] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-xs font-black text-emerald-600 uppercase tracking-wider block mb-1">
            Final Step • Teacher Marina Portfolio Submission
          </span>
          <h3 className="text-lg font-black text-slate-900 font-display">
            Submit Your Unit 1 Lesson 3 Portfolio
          </h3>
          <p className="text-xs font-semibold text-slate-600 mt-0.5">
            Your submission transmits your student name, Task 1 score ({scores.sortingScore}/{scores.sortingTotal}), Task 2 score ({scores.readingScore}/{scores.readingTotal}), and full written reflection answers.
          </p>
        </div>

        {submitError && (
          <div className="p-3.5 bg-rose-50 border-2 border-rose-900 rounded-xl text-xs font-bold text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{submitError}</span>
          </div>
        )}

        {submitSuccess && (
          <div className="p-4 bg-emerald-100 border-2 border-emerald-900 rounded-[18px] shadow-[0_4px_0_0_#065f46] space-y-2">
            <div className="flex items-center gap-2 text-emerald-950 font-black text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>Submission Received by Teacher Marina!</span>
            </div>
            <p className="text-xs font-bold text-emerald-900/90 leading-relaxed">
              Your responses have been successfully logged to the class record. Thank you for your insightful reflection on friendship values, communication, and human relations!
            </p>
          </div>
        )}

        <div className="flex items-center justify-between flex-wrap gap-2 pt-1 border-t border-slate-100">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold border border-slate-200">
            <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>Target Form: {formConfig.unitTitle}</span>
          </div>
          <span className="text-[10px] font-bold text-slate-400">
            ID: {formConfig.formId.slice(0, 14)}...
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          {/* Primary Direct Submission Button */}
          <button
            type="button"
            onClick={handleSubmitToGoogleForm}
            disabled={isSubmitting}
            className={`flex-1 w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-[18px] border-2 border-slate-900 font-black text-sm transition-all cursor-pointer shadow-[0_4px_0_0_#0f172a] ${
              isSubmitting
                ? 'bg-slate-200 text-slate-400 border-slate-400 cursor-not-allowed'
                : 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 hover:-translate-y-0.5 active:translate-y-0.5'
            }`}
          >
            <Send className="w-4 h-4 text-slate-950" />
            <span>
              {isSubmitting
                ? 'Sending to Teacher Marina...'
                : 'Submit Portfolio to Teacher Marina'}
            </span>
          </button>

          {/* Fallback Pre-filled Google Form (GUARANTEED) */}
          <a
            href={buildPrefillUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-[18px] border-2 border-slate-900 bg-sky-100 hover:bg-sky-200 text-slate-900 font-black text-sm transition-all shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer text-center"
          >
            <ExternalLink className="w-4 h-4 text-blue-700" />
            <span>Open Pre-filled Google Form (GUARANTEED)</span>
          </a>
        </div>
      </div>

      {/* Hidden iframe and form fallback for cross-origin submission */}
      <iframe
        name="gform-hidden-iframe-unit3"
        id="gform-hidden-iframe-unit3"
        style={{ display: 'none' }}
        title="Google Form Submission Frame"
      />
      <form
        id="gform-hidden-submit-unit3"
        action={formConfig.actionUrl}
        method="POST"
        target="gform-hidden-iframe-unit3"
        style={{ display: 'none' }}
      >
        <input type="hidden" name={formConfig.entries.studentName} value={profile.name || ''} />
        <input
          type="hidden"
          name={formConfig.entries.unitTitle}
          value={formConfig.unitTitle}
        />
        <input
          type="hidden"
          name={formConfig.entries.task1Score}
          value={`${scores.sortingScore} / ${scores.sortingTotal}`}
        />
        <input
          type="hidden"
          name={formConfig.entries.task2Score}
          value={`${scores.readingScore} / ${scores.readingTotal}`}
        />
        <textarea
          name={formConfig.entries.productionText}
          readOnly
          value={buildFormattedProductionText(
            completion1,
            completion2,
            extensionText,
            aiFeedback
          )}
        />
      </form>
    </section>
  );
};
