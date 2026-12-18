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
  Copy,
  Check,
  Trophy,
  RotateCcw,
  Volume2,
  Heart,
  HelpCircle,
  Printer,
  ChevronDown,
} from 'lucide-react';
import { ActivityScores, CurriculumUnit, StudentProfile } from '../types';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { recordFormSubmission } from '../utils/formSubmissionsLog';
import { playCorrectChime, playErrorBuzz } from '../utils/halloweenAudio';

interface Lesson26SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (profile: Partial<StudentProfile>) => void;
  onUpdateQuizScore?: (score: number, total: number) => void;
}

export const Lesson26SummaryTab: React.FC<Lesson26SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile,
  onUpdateQuizScore,
}) => {
  const [studentName, setStudentName] = useState<string>(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Self-evaluation formative quiz state
  const config = currentUnit.lesson26Config;
  const selfEvalQuestions = config?.selfEvalQuestions || [];
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizChecked, setQuizChecked] = useState<boolean>(false);

  // Checklist state
  const [checkedCriteria, setCheckedCriteria] = useState<Record<string, boolean>>({
    'chk-1': true,
    'chk-2': true,
    'chk-3': true,
    'chk-4': true,
    'chk-5': Boolean(profile.unit26Reflection?.personalRelationshipSentence),
  });

  useEffect(() => {
    if (profile.name) setStudentName(profile.name);
  }, [profile.name]);

  const task1Score = scores.lesson26CategoriesScore ?? 0;
  const task1Total = scores.lesson26CategoriesTotal ?? 18;

  const task2Score = scores.lesson26DialoguesScore ?? 0;
  const task2Total = scores.lesson26DialoguesTotal ?? 18;

  const task3Score =
    scores.lesson26SpeakingScore ??
    (profile.unit26Reflection?.personalRelationshipSentence ? 10 : 0);
  const task3Total = scores.lesson26SpeakingTotal ?? 10;

  // Quiz score
  const quizScore = selfEvalQuestions.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizTotal = selfEvalQuestions.length || 10;

  const grandTotal = task1Score + task2Score + task3Score + (quizChecked ? quizScore : 0);
  const maxGrandTotal = task1Total + task2Total + task3Total + (quizChecked ? quizTotal : 0);
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const confettiFiredRef = useRef<boolean>(false);
  useEffect(() => {
    if (percentage >= 70 && !confettiFiredRef.current) {
      triggerCelebrationConfetti();
      confettiFiredRef.current = true;
    }
  }, [percentage]);

  const handleSelectQuizOption = (qId: string, optionIdx: number) => {
    if (quizChecked) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleCheckQuiz = () => {
    setQuizChecked(true);
    let calculated = 0;
    selfEvalQuestions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) calculated += 1;
    });

    if (calculated >= 8) {
      playCorrectChime();
    } else {
      playErrorBuzz();
    }

    if (onUpdateQuizScore) {
      onUpdateQuizScore(calculated, selfEvalQuestions.length);
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizChecked(false);
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  const handleCopySummary = () => {
    const personalSent =
      profile.unit26Reflection?.personalRelationshipSentence ||
      'I take after my family and get on well with my closest friends.';
    const verb = profile.unit26Reflection?.targetVerbUsed || 'look up to';

    const summaryText = `🎓 English B1+ • Lesson 26: Phrasal Verbs for Relationships & Family
Teacher: Marina Rambabova (rambabova@gmail.com)
Student: ${studentName || 'Student'}
------------------------------------------------
1. Phrasal Verb Sorter Matrix: ${task1Score} / ${task1Total} pts
2. Contextual Dialogues (Gateway pp. 87, 106): ${task2Score} / ${task2Total} pts
3. Pair Speaking & Relationship Reflection: ${task3Score} / ${task3Total} pts
4. Formative Self-Evaluation Quiz: ${quizScore} / ${quizTotal} pts
------------------------------------------------
🏆 Overall Score: ${grandTotal} / ${maxGrandTotal} pts (${percentage}%)
Selected Verb: ${verb}
Personal Sentence: "${personalSent}"`;

    navigator.clipboard.writeText(summaryText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  // Google Form setup for Teacher Marina (New Lesson 26 Form)
  const formId =
    currentUnit.googleFormConfig?.formId ||
    '1FAIpQLSdv3kJSuFgsHFqixF5IEO2oP44gocABDmTXWqCgD3MOi2PPag';
  const entrySorter =
    currentUnit.googleFormConfig?.entries?.task1Score || 'entry.366340186';
  const entryDialogues =
    currentUnit.googleFormConfig?.entries?.task2Score || 'entry.1540103096';
  const entryPairSim =
    currentUnit.googleFormConfig?.entries?.task3Score || 'entry.66020209';
  const entryQuiz =
    currentUnit.googleFormConfig?.entries?.quizScore || 'entry.456620981';

  const personalSent =
    profile.unit26Reflection?.personalRelationshipSentence ||
    'I take after my parents and get on well with my classmates.';
  const verbUsed = profile.unit26Reflection?.targetVerbUsed || 'look up to';

  // Format responses tailored to Teacher Marina's 4 form fields
  const studentPrefix = studentName.trim() ? `${studentName.trim()} — ` : '';
  const sorterValue = `${studentPrefix}Sorter Matrix: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%)`;
  const dialoguesValue = `${studentPrefix}Gateway Dialogues: ${task2Score}/${task2Total} pts (${Math.round((task2Score / (task2Total || 1)) * 100)}%)`;
  const pairSimValue = `${studentPrefix}Speaking: ${task3Score}/${task3Total} pts | Verb: "${verbUsed}" | Personal Sentence: "${personalSent}"`;
  const quizValue = `${studentPrefix}Self-Eval Quiz: ${quizScore}/${quizTotal} pts | Grand Total: ${grandTotal}/${maxGrandTotal} pts (${percentage}%)`;

  const prefillUrl = `https://docs.google.com/forms/d/e/${formId}/viewform?usp=pp_url&${entrySorter}=${encodeURIComponent(
    sorterValue
  )}&${entryDialogues}=${encodeURIComponent(
    dialoguesValue
  )}&${entryPairSim}=${encodeURIComponent(
    pairSimValue
  )}&${entryQuiz}=${encodeURIComponent(
    quizValue
  )}`;

  const handleSubmitGoogleForm = async () => {
    setIsSubmitting(true);
    try {
      if (studentName.trim() && studentName !== profile.name) {
        onUpdateProfile({ name: studentName.trim() });
      }

      const formData = new URLSearchParams();
      formData.append(entrySorter, sorterValue);
      formData.append(entryDialogues, dialoguesValue);
      formData.append(entryPairSim, pairSimValue);
      formData.append(entryQuiz, quizValue);

      // Attempt background POST to Google Forms
      await fetch(`https://docs.google.com/forms/d/e/${formId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit26',
        unitTitle: currentUnit.title,
        formId,
        scoresSummary: `Lesson 26: Sorter ${task1Score}/${task1Total}, Dialogues ${task2Score}/${task2Total}, Speaking ${task3Score}/${task3Total}, Quiz ${quizScore}/${quizTotal}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Personal Sentence (${verbUsed}): "${personalSent}"`,
      });

      triggerCelebrationConfetti();
      setSubmitSuccess(true);
      window.open(prefillUrl, '_blank');
    } catch {
      window.open(prefillUrl, '_blank');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Hero Achievement Banner */}
      <div className="relative bg-linear-to-r from-indigo-900 via-purple-900 to-slate-900 border-4 border-amber-400 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 font-black text-3xl flex items-center justify-center shadow-lg border-2 border-white shrink-0">
              🏆
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                Lesson 26 Mastery & Formative Evaluation
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                {currentUnit.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                Систематизација на 18 фразални глаголи за семејство, пријателство и социјални релации
              </p>
            </div>
          </div>

          {/* Grand Total Badge */}
          <div className="bg-white/10 backdrop-blur-md border-2 border-amber-400/60 rounded-2xl p-4 text-center shrink-0 min-w-36">
            <span className="block text-[11px] font-black uppercase tracking-wider text-amber-300">
              Grand Total
            </span>
            <span className="text-3xl sm:text-4xl font-black text-white font-mono">
              {grandTotal} <span className="text-lg text-amber-300">/ {maxGrandTotal}</span>
            </span>
            <span className="block text-xs font-bold text-emerald-300 mt-0.5">
              {percentage}% Mastery
            </span>
          </div>
        </div>

        {/* 4 Pillars Progress Grid */}
        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
            <span className="block text-[10px] font-black uppercase text-slate-400">
              1. Sorter Matrix
            </span>
            <span className="text-base sm:text-lg font-black text-amber-300">
              {task1Score} / {task1Total}
            </span>
          </div>
          <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
            <span className="block text-[10px] font-black uppercase text-slate-400">
              2. Dialogues (Gateway)
            </span>
            <span className="text-base sm:text-lg font-black text-teal-300">
              {task2Score} / {task2Total}
            </span>
          </div>
          <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
            <span className="block text-[10px] font-black uppercase text-slate-400">
              3. Pair Simulation
            </span>
            <span className="text-base sm:text-lg font-black text-rose-300">
              {task3Score} / {task3Total}
            </span>
          </div>
          <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
            <span className="block text-[10px] font-black uppercase text-slate-400">
              4. Self-Eval Quiz
            </span>
            <span className="text-base sm:text-lg font-black text-emerald-300">
              {quizChecked ? `${quizScore} / ${quizTotal}` : `${Object.keys(quizAnswers).length}/${quizTotal}`}
            </span>
          </div>
        </div>
      </div>

      {/* Activity: Formative Assessment Quiz (Квиз за самоевалуација на знаењата) */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 font-black text-xl flex items-center justify-center shadow-[0_2px_0_0_#0f172a]">
              📝
            </span>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                Формативно следење • Formative Assessment
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                Квиз за самоевалуација на знаењата (10 Questions)
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {quizChecked && (
              <span className="text-sm font-black px-3 py-1 rounded-xl bg-emerald-100 text-emerald-950 border border-emerald-400">
                Quiz Result: {quizScore} / {quizTotal} pts
              </span>
            )}
          </div>
        </div>

        <p className="text-sm font-medium text-slate-600 leading-relaxed">
          Проверете го своето разбирање за сите 18 фразални глаголи пред официјалното поднесување. 
          Изберете го точниот одговор за секоја ситуација:
        </p>

        {/* Quiz Questions List */}
        <div className="space-y-4">
          {selfEvalQuestions.map((q, idx) => {
            const userChoice = quizAnswers[q.id];
            const isAnswered = userChoice !== undefined;
            const isCorrect = userChoice === q.correctIndex;

            return (
              <div
                key={q.id}
                className={`p-4 sm:p-5 rounded-2xl border-2 transition-all ${
                  quizChecked
                    ? isCorrect
                      ? 'bg-emerald-50/70 border-emerald-400'
                      : 'bg-rose-50/70 border-rose-400'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-slate-900 text-white font-mono">
                      Q{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {q.category} • Target: <span className="text-indigo-600 font-black">{q.targetVerb}</span>
                    </span>
                  </div>

                  {quizChecked && (
                    <span className="text-xs font-black">
                      {isCorrect ? (
                        <span className="text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Correct (+1)
                        </span>
                      ) : (
                        <span className="text-rose-700">Incorrect</span>
                      )}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-900 mb-3">
                  {q.question}
                </p>

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userChoice === optIdx;
                    const isTheCorrectOption = optIdx === q.correctIndex;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectQuizOption(q.id, optIdx)}
                        className={`p-2.5 rounded-xl text-xs sm:text-sm font-semibold text-left border-2 transition-all cursor-pointer flex items-center gap-2.5 ${
                          quizChecked
                            ? isTheCorrectOption
                              ? 'bg-emerald-400 text-slate-950 border-slate-900 font-black shadow-[0_2px_0_0_#0f172a]'
                              : isSelected
                              ? 'bg-rose-200 text-rose-950 border-rose-500 line-through'
                              : 'bg-white text-slate-500 border-slate-200 opacity-60'
                            : isSelected
                            ? 'bg-amber-300 text-slate-950 border-slate-900 font-black shadow-[0_2px_0_0_#0f172a]'
                            : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full border border-slate-900 flex items-center justify-center text-[10px] font-black shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="flex-1">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Explanation in checked mode */}
                {quizChecked && (
                  <div className="mt-3 p-3 rounded-xl bg-white/90 border border-slate-200 text-xs text-slate-700 space-y-1">
                    <p className="font-bold">
                      💡 Објаснување: {q.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quiz Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={handleResetQuiz}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Ресетирај одговори на квизот
          </button>

          {!quizChecked ? (
            <button
              type="button"
              onClick={handleCheckQuiz}
              disabled={Object.keys(quizAnswers).length === 0}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] transition-all cursor-pointer ${
                Object.keys(quizAnswers).length > 0
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 active:translate-y-0.5'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-70'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              Провери квиз ({Object.keys(quizAnswers).length}/{selfEvalQuestions.length})
            </button>
          ) : (
            <span className="text-xs font-black text-emerald-700">
              ✅ Квизот е проверен! Поените се додадени во вкупниот резултат.
            </span>
          )}
        </div>
      </div>

      {/* Formative Checklist (Чек-листа за фразални глаголи) */}
      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[0_6px_0_0_#0f172a] space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-teal-500 text-slate-950 font-black text-lg flex items-center justify-center shadow-[0_2px_0_0_#0f172a]">
            ✓
          </span>
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-teal-800 bg-teal-100 px-2 py-0.5 rounded-full">
              Чек-листа за следење на напредокот
            </span>
            <h3 className="text-lg font-black text-slate-900 mt-0.5">
              Phrasal Verbs Mastery Checklist
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {config?.checklistCriteria.map((crit) => {
            const isChecked = checkedCriteria[crit.id] ?? true;
            return (
              <label
                key={crit.id}
                className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) =>
                    setCheckedCriteria((prev) => ({
                      ...prev,
                      [crit.id]: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300 mt-0.5 cursor-pointer"
                />
                <div className="text-xs">
                  <span className="font-black text-slate-900 block">{crit.label}</span>
                  <span className="text-slate-500 font-medium">{crit.description}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Personal Sentence Review Box */}
      <div className="bg-indigo-50 border-2 border-indigo-400 rounded-3xl p-5 shadow-[0_4px_0_0_#312e81]">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-indigo-700 fill-indigo-600" />
            <h4 className="text-sm font-black text-indigo-950 uppercase tracking-wider">
              Завршна активност: Твојата реченица за пријателство или семејство
            </h4>
          </div>
          <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-indigo-200 text-indigo-900">
            Verb: {verbUsed}
          </span>
        </div>
        <p className="text-sm sm:text-base font-bold text-indigo-900 italic bg-white p-3.5 rounded-2xl border border-indigo-200 shadow-inner">
          "{personalSent}"
        </p>
      </div>

      {/* Printable Master Diploma Card */}
      <div
        id="lesson26-certificate"
        className="bg-linear-to-b from-amber-50 via-white to-amber-50 border-4 border-amber-500 rounded-3xl p-6 sm:p-8 text-center shadow-[0_8px_0_0_#b45309] space-y-4 relative overflow-hidden"
      >
        <div className="absolute top-2 left-2 text-3xl opacity-20">⭐</div>
        <div className="absolute top-2 right-2 text-3xl opacity-20">⭐</div>
        <div className="absolute bottom-2 left-2 text-3xl opacity-20">⭐</div>
        <div className="absolute bottom-2 right-2 text-3xl opacity-20">⭐</div>

        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider shadow-sm">
          <Award className="w-4 h-4" />
          <span>Certificate of Curriculum Achievement</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
          Phrasal Verbs & Relationships Champion Diploma
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
          This certifies that <strong>{studentName || 'The Student'}</strong> has successfully mastered all 18 phrasal verbs for family, friendship, emotions, and communication according to the standards of <strong>Gateway to the World B1+ (pp. 87, 106)</strong>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 py-2">
          <div className="text-center">
            <span className="block text-2xl font-black text-indigo-700">18 / 18</span>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Verbs Mastered</span>
          </div>
          <div className="w-px h-10 bg-slate-300 hidden sm:block" />
          <div className="text-center">
            <span className="block text-2xl font-black text-emerald-600">{percentage}%</span>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Accuracy Rate</span>
          </div>
          <div className="w-px h-10 bg-slate-300 hidden sm:block" />
          <div className="text-center">
            <span className="block text-2xl font-black text-amber-600">{grandTotal} pts</span>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Total Score</span>
          </div>
        </div>

        <div className="pt-2 text-xs text-slate-500 italic">
          Teacher: <strong>Marina Rambabova</strong> • English Language Curriculum • November 2026
        </div>

        <button
          type="button"
          onClick={handlePrintCertificate}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-black border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          Print / Save PDF Diploma
        </button>
      </div>

      {/* Google Form Submission Card */}
      <div className="bg-white border-3 border-slate-900 rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_#0f172a] space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center shadow-[0_3px_0_0_#1e3a8a]">
              📮
            </span>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                Official Submission • Поднесување на часот
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                Send Results to Teacher Marina
              </h3>
            </div>
          </div>

          <a
            href={currentUnit.googleFormConfig?.formUrl || prefillUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl border border-slate-300 text-slate-700 font-bold transition-colors inline-flex items-center gap-1"
          >
            Target Form: <strong>{formId.substring(0, 16)}...</strong>
          </a>
        </div>

        <p className="text-sm font-medium text-slate-600 leading-relaxed">
          Внесете го вашето име за прецизно евидентирање на резултатите од час 26 во Google Forms на наставничката Марина (<code>rambabova@gmail.com</code>):
        </p>

        {/* Student Name Input */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <User className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                onUpdateProfile({ name: e.target.value });
              }}
              placeholder="Enter your full name (e.g. Ана Стојановска)"
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border-2 border-slate-900 rounded-2xl font-black text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white shadow-[0_2px_0_0_#0f172a]"
            />
          </div>

          <button
            type="button"
            onClick={handleCopySummary}
            className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all flex items-center justify-center gap-1.5"
          >
            {isCopied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Summary Text</span>
              </>
            )}
          </button>
        </div>

        {/* Main Action Submit Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleSubmitGoogleForm}
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl bg-linear-to-r from-emerald-400 via-teal-400 to-emerald-300 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-black text-base sm:text-lg border-3 border-slate-900 shadow-[0_6px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-1 flex items-center justify-center gap-2 select-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Opening Google Form...</span>
              </>
            ) : submitSuccess ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Submitted to Teacher Marina! (Click to open again)</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Submit Lesson 26 to Teacher Marina ({grandTotal}/{maxGrandTotal} pts)</span>
              </>
            )}
          </button>
        </div>

        {submitSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-center text-xs sm:text-sm font-bold text-emerald-950 animate-in fade-in">
            🎉 Браво! Вашите резултати, дијалози и реченица со фразален глагол се подготвени во Google Form. Кликнете на копчето "Submit" во отворениот прозорец за да го комплетирате часот!
          </div>
        )}
      </div>
    </div>
  );
};
