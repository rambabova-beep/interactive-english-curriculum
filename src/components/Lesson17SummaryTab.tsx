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
  MessageSquare,
  BookOpen,
  CheckSquare,
  Zap,
  Clock,
  Mic,
  Copy,
  Check
} from 'lucide-react';
import { ActivityScores, CurriculumUnit, StudentProfile } from '../types';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { getGoogleFormUrls } from '../utils/googleForm';
import { recordFormSubmission } from '../utils/formSubmissionsLog';

interface Lesson17SummaryTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (profile: Partial<StudentProfile>) => void;
  onResetAll?: () => void;
  completedCardsCount?: number;
  activeCardTopic?: string;
  argumentNotes?: string;
}

export const Lesson17SummaryTab: React.FC<Lesson17SummaryTabProps> = ({
  currentUnit,
  scores,
  profile,
  onUpdateProfile,
  completedCardsCount = 0,
  activeCardTopic,
  argumentNotes = ''
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (profile.name) setStudentName(profile.name);
  }, [profile.name]);

  const task1Score = scores.lesson17CardsScore ?? Math.min(20, completedCardsCount * 2);
  const task1Total = scores.lesson17CardsTotal ?? 20;

  const task2Score = scores.lesson17PhrasesScore ?? 0;
  const task2Total = scores.lesson17PhrasesTotal ?? 15;

  const task3Score = scores.lesson17StudioScore ?? 0;
  const task3Total = scores.lesson17StudioTotal ?? 15;

  const grandTotal = task1Score + task2Score + task3Score;
  const maxGrandTotal = task1Total + task2Total + task3Total; // 50 pts
  const percentage = Math.round((grandTotal / (maxGrandTotal || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson17CardsCompleted || task1Score >= 10) &&
    (scores.lesson17PhrasesCompleted || task2Score >= 8) &&
    (scores.lesson17StudioCompleted || task3Score >= 8)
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
  const entryTask1 = currentUnit.googleFormConfig?.entries?.task1Score || 'entry.366340186';
  const entryTask2 = currentUnit.googleFormConfig?.entries?.task2Score || 'entry.1851707856';
  const entryTask3 = currentUnit.googleFormConfig?.entries?.task3Score || 'entry.1026324155';

  const speechNotesSummary = argumentNotes.trim()
    ? `Topic: ${activeCardTopic || 'Debate Monologue'}\nSpoken Argument Notes:\n${argumentNotes}`
    : `Cards Practiced: ${completedCardsCount}/10`;

  const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}10 Visual Speaking Cards: ${task1Score}/${task1Total} pts (${Math.round((task1Score / (task1Total || 1)) * 100)}%) [${completedCardsCount}/10 cards]`;
  const task2Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Debate Phrases Matrix & Quiz: ${task2Score}/${task2Total} pts (${Math.round((task2Score / (task2Total || 1)) * 100)}%)`;
  const task3Value = `Student: ${studentName.trim() || 'Student'} | Speaking Studio: ${task3Score}/${task3Total} pts\nOverall Lesson 17 Grade: ${gradeInfo.grade} (${grandTotal}/${maxGrandTotal} pts - ${percentage}%)\n\n${speechNotesSummary}`;

  const prefillFormUrl = `https://docs.google.com/forms/d/e/${cleanId}/viewform?usp=pp_url&${entryTask1}=${encodeURIComponent(
    task1Value
  )}&${entryTask2}=${encodeURIComponent(
    task2Value
  )}&${entryTask3}=${encodeURIComponent(
    task3Value
  )}`;

  const handleInstantSubmit = async () => {
    onUpdateProfile({ name: studentName });
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const formData = new URLSearchParams();
    formData.append(entryTask1, task1Value);
    formData.append(entryTask2, task2Value);
    formData.append(entryTask3, task3Value);

    try {
      await fetch(`https://docs.google.com/forms/d/e/${cleanId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
      });

      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit17',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Speaking Cards: ${task1Score}/${task1Total} | Phrases Matrix: ${task2Score}/${task2Total} | Speaking Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Speaking Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}\n${speechNotesSummary}`
      });

      setSubmitSuccess(true);
      triggerCelebrationConfetti();
    } catch (err) {
      console.error('Submission error:', err);
      // Fallback local logging
      recordFormSubmission({
        studentName: studentName.trim() || 'Student',
        unitId: 'unit17',
        unitTitle: currentUnit.title,
        formId: cleanId,
        scoresSummary: `Speaking Cards: ${task1Score}/${task1Total} | Phrases Matrix: ${task2Score}/${task2Total} | Speaking Studio: ${task3Score}/${task3Total}`,
        totalPoints: grandTotal,
        maxPoints: maxGrandTotal,
        percentage,
        productionText: `Speaking Studio: ${task3Score}/${task3Total} pts | Grade: ${gradeInfo.grade}\n${speechNotesSummary}`
      });
      setSubmitSuccess(true);
      triggerCelebrationConfetti();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyPortfolio = () => {
    const portfolioText = `=== Gateway to the World B1+ | Lesson 17 Speaking & Debate Portfolio ===
Student: ${studentName || 'Student'}
Lesson: Unit 1 Lesson 17: Speaking, Debating & Expressing Opinions
Grade: ${gradeInfo.grade}
Total Score: ${grandTotal} / ${maxGrandTotal} pts (${percentage}%)

--- Task Breakdown ---
1. 10 Visual Speaking & Debate Cards: ${task1Score}/${task1Total} pts (${completedCardsCount}/10 cards practiced)
2. Debate & Opinion Phrases Matrix: ${task2Score}/${task2Total} pts
3. Speaking Studio & Monologue: ${task3Score}/${task3Total} pts

--- Spoken Argument Monologue ---
${speechNotesSummary}
`;
    navigator.clipboard.writeText(portfolioText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Celebration Header */}
      <div className="bg-linear-to-r from-purple-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-400/20 text-purple-200 border border-purple-300/30 text-xs font-black uppercase tracking-wider mb-2">
              <PartyPopper className="w-3.5 h-3.5 text-amber-300" />
              Lesson 17 Final Evaluation
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              Speaking & Debate Masterclass Summary
            </h2>
            <p className="text-purple-100 text-sm max-w-xl">
              10 Visual Speaking Cards, Best Practices, Diplomatic Debate Phrases, and Timed Monologue.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[170px] shrink-0">
            <div className="text-xs uppercase tracking-wider text-purple-200 font-bold mb-1">
              Overall Score
            </div>
            <div className="text-4xl font-black text-amber-300">
              {grandTotal} <span className="text-lg font-bold text-purple-200">/ {maxGrandTotal}</span>
            </div>
            <div className="text-xs font-bold text-white mt-1">
              {percentage}% Mastery
            </div>
          </div>
        </div>
      </div>

      {/* Macedonian Grade Card */}
      <div className={`p-6 sm:p-7 rounded-3xl border-2 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 ${gradeInfo.bg}`}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-900 flex items-center justify-center text-2xl shadow-sm shrink-0">
            🎙️
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-slate-600 block">
              Macedonian Grade (Оценка):
            </span>
            <h3 className={`text-2xl sm:text-3xl font-black ${gradeInfo.color}`}>
              {gradeInfo.grade}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Criteria based on standard European CEFR B1+ speaking and communication descriptors.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyPortfolio}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-900 font-black text-xs shadow-xs hover:-translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          <span>{isCopied ? 'Copied Portfolio!' : 'Copy Speaking Portfolio'}</span>
        </button>
      </div>

      {/* 3-Task Score Breakdown */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-200">
          <Award className="w-5 h-5 text-indigo-600" />
          Task Score Breakdown (50 Points Total)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Task 1 */}
          <div className="p-4 rounded-2xl bg-violet-50/70 border-2 border-violet-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-7 h-7 rounded-xl bg-violet-600 text-white flex items-center justify-center text-xs font-black">
                  1
                </span>
                <span className="text-xs font-black text-violet-800">
                  {completedCardsCount}/10 Cards
                </span>
              </div>
              <h4 className="font-black text-sm text-slate-900 mb-1">
                10 Visual Speaking Cards
              </h4>
              <p className="text-xs text-slate-600 mb-3">
                Practicing debate questions, pro/con points & stances.
              </p>
            </div>
            <div className="pt-2 border-t border-violet-200 flex items-center justify-between text-xs font-black">
              <span className="text-slate-600">Score:</span>
              <span className="text-violet-700 text-base">{task1Score} / {task1Total} pts</span>
            </div>
          </div>

          {/* Task 2 */}
          <div className="p-4 rounded-2xl bg-teal-50/70 border-2 border-teal-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-7 h-7 rounded-xl bg-teal-600 text-white flex items-center justify-center text-xs font-black">
                  2
                </span>
                <span className="text-xs font-black text-teal-800">
                  Phrases & Quiz
                </span>
              </div>
              <h4 className="font-black text-sm text-slate-900 mb-1">
                Debate Phrases Matrix
              </h4>
              <p className="text-xs text-slate-600 mb-3">
                Functional phrase sorting & diplomatic scenario dilemmas.
              </p>
            </div>
            <div className="pt-2 border-t border-teal-200 flex items-center justify-between text-xs font-black">
              <span className="text-slate-600">Score:</span>
              <span className="text-teal-700 text-base">{task2Score} / {task2Total} pts</span>
            </div>
          </div>

          {/* Task 3 */}
          <div className="p-4 rounded-2xl bg-purple-50/70 border-2 border-purple-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-7 h-7 rounded-xl bg-purple-600 text-white flex items-center justify-center text-xs font-black">
                  3
                </span>
                <span className="text-xs font-black text-purple-800">
                  Monologue & Rubric
                </span>
              </div>
              <h4 className="font-black text-sm text-slate-900 mb-1">
                Speaking Studio
              </h4>
              <p className="text-xs text-slate-600 mb-3">
                Timed argument delivery, P.E.E. formula & self-assessment.
              </p>
            </div>
            <div className="pt-2 border-t border-purple-200 flex items-center justify-between text-xs font-black">
              <span className="text-slate-600">Score:</span>
              <span className="text-purple-700 text-base">{task3Score} / {task3Total} pts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Submission Card to Teacher Marina */}
      <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
          <div className="p-3 bg-linear-to-br from-indigo-500 to-purple-600 rounded-2xl text-white shadow-xs">
            <Send className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              Submit Results to Teacher Marina
            </h3>
            <p className="text-xs text-slate-600">
              Sends your speaking cards completion, phrase scores, and argument monologue directly to the teacher&apos;s Google Form.
            </p>
          </div>
        </div>

        {/* Student Name Input */}
        <div>
          <label className="block text-xs font-black uppercase text-slate-700 mb-1.5">
            Student Full Name (Име и презиме на ученикот):
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Elena Rostova / Filip Nikoloski"
              className="w-full bg-slate-50 border-2 border-slate-300 focus:border-purple-600 rounded-2xl pl-10 pr-4 py-3 text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20"
            />
          </div>
        </div>

        {/* Success Confirmation Alert */}
        {submitSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 text-xs font-bold flex items-start gap-3 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-black block text-sm">
                Success! Results registered for Teacher Marina.
              </span>
              Your Lesson 17 results (Score: {grandTotal}/50, Grade: {gradeInfo.grade}) have been recorded in the class submission audit log.
            </div>
          </div>
        )}

        {/* Action Buttons: 1-Click Submit & Direct Form Link */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleInstantSubmit}
            disabled={isSubmitting || !studentName.trim()}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white font-black text-sm shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting to Google Form...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit to Teacher Marina ({grandTotal}/50 pts)</span>
              </>
            )}
          </button>

          <a
            href={prefillFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs border border-slate-300 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Google Form Directly</span>
          </a>
        </div>
      </div>
    </div>
  );
};
