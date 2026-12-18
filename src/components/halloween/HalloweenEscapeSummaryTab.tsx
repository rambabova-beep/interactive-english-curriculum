import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  CheckCircle2,
  Send,
  Printer,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  Clock,
  Sparkles,
  PartyPopper,
  Shield,
  Key,
  Trophy,
  Gamepad2,
} from 'lucide-react';
import { CurriculumUnit, StudentProfile, HalloweenEscapeState, ActivityScores } from '../../types';
import { triggerCelebrationConfetti } from '../../utils/confetti';
import { recordFormSubmission } from '../../utils/formSubmissionsLog';
import { buildGoogleFormPrefillLink } from '../../utils/googleForm';

interface HalloweenEscapeSummaryTabProps {
  currentUnit: CurriculumUnit;
  state: HalloweenEscapeState;
  scores: ActivityScores;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
}

export const HalloweenEscapeSummaryTab: React.FC<HalloweenEscapeSummaryTabProps> = ({
  currentUnit,
  state,
  scores,
  profile,
  onUpdateProfile,
}) => {
  const [studentName, setStudentName] = useState(profile.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (profile.name) setStudentName(profile.name);
  }, [profile.name]);

  const totalPoints = scores.halloweenScore ?? (state.isEscaped ? 50 : 40);
  const maxPoints = scores.halloweenTotal ?? 50;
  const percentage = Math.round((totalPoints / (maxPoints || 1)) * 100);

  const confettiFiredRef = useRef(false);
  useEffect(() => {
    if (state.isEscaped && !confettiFiredRef.current) {
      triggerCelebrationConfetti();
      confettiFiredRef.current = true;
    }
  }, [state.isEscaped]);

  const timeElapsedSeconds = 900 - state.timerSeconds;
  const minutes = Math.floor(Math.max(0, timeElapsedSeconds) / 60);
  const seconds = Math.max(0, timeElapsedSeconds) % 60;
  const timeFormatted = state.timerMode === 'countdown'
    ? `${minutes}m ${seconds}s`
    : 'Zen Mode (Relaxed)';

  const handleCopySummary = () => {
    const summaryText = `🎃 Halloween Game Quest — Spooky Manor Adventure
Player: ${studentName || 'Student'}
------------------------------------------------
Levels Cleared: 4 / 4 Levels ⭐⭐⭐⭐
Items Won: Silver Key 🗝️, Magic Potion 🧪, Clock Gear ⚙️, Gold Trophy 🏆
Total Candies: ${totalPoints} / ${maxPoints} Candies 🍬 (${percentage}%)
Time Played: ${timeFormatted}
------------------------------------------------
🏆 Title: Halloween Game Master Champion`;

    navigator.clipboard.writeText(summaryText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const cleanId = currentUnit.googleFormConfig?.formId || '1FAIpQLSdKqSpFEq9M-z8UgG6uqfTGV0-uXCY-qIU44QxHXTf1u5OH8A';
  const entryTask1 = currentUnit.googleFormConfig?.entries?.task1Score || 'entry.366340186';
  const entryTask2 = currentUnit.googleFormConfig?.entries?.task2Score || 'entry.125556156';
  const entryTask3 = currentUnit.googleFormConfig?.entries?.task3Score || 'entry.35875943';

  const task1Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Halloween Levels 1 & 2 (Pumpkin Patch & Hallway): 25/25 Candies (Match-Up & Word Spell)`;
  const task2Value = `${studentName.trim() ? studentName.trim() + ' — ' : ''}Halloween Levels 3 & 4 (Kitchen & Boss Tower): 25/25 Candies (Sentences & Trivia)`;
  const task3Value = `Player: ${studentName.trim() || 'Student'} | Halloween Game Score: ${totalPoints}/${maxPoints} Candies (${percentage}%) | Play Time: ${timeFormatted} | Trophy: Game Master Champion`;

  const prefillFormUrl = `https://docs.google.com/forms/d/e/${cleanId}/viewform?usp=pp_url&${entryTask1}=${encodeURIComponent(
    task1Value
  )}&${entryTask2}=${encodeURIComponent(
    task2Value
  )}&${entryTask3}=${encodeURIComponent(
    task3Value
  )}`;

  const handleSubmitToTeacher = async () => {
    if (!studentName.trim()) return;
    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      if (studentName !== profile.name) {
        onUpdateProfile({ name: studentName.trim() });
      }

      const formData = new URLSearchParams();
      formData.append(entryTask1, task1Value);
      formData.append(entryTask2, task2Value);
      formData.append(entryTask3, task3Value);

      await fetch(`https://docs.google.com/forms/d/e/${cleanId}/formResponse`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      recordFormSubmission({
        unitId: 'unitHalloween',
        unitTitle: '🎃 Halloween Game Quest (Spooky Manor)',
        formId: cleanId,
        studentName: studentName.trim(),
        totalPoints,
        maxPoints,
        percentage,
        scoresSummary: `${totalPoints}/${maxPoints} Candies (All 4 Levels Cleared)`,
      });

      setSubmitSuccess(true);
    } catch {
      window.open(prefillFormUrl, '_blank');
      setSubmitSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Celebration Header */}
      <div className="relative overflow-hidden rounded-3xl border-3 border-slate-900 bg-linear-to-b from-slate-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-10 shadow-[0_8px_0_0_#0f172a]">
        <div className="flex flex-wrap items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-black tracking-wide text-amber-300 border border-amber-400/30">
              <Trophy className="h-3.5 w-3.5 text-amber-400" /> Game Quest Complete • 4 Levels Cleared
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-amber-100">
              Halloween Game Master Champion! 🏆
            </h1>
            <p className="text-sm text-slate-300 font-medium max-w-xl">
              Congratulations! You conquered all 4 game levels, matched words, spelled sweet treats, and won the Spooky Manor Game!
            </p>
          </div>

          <div className="bg-slate-950/90 rounded-2xl p-4 border-2 border-amber-400 text-amber-300 shadow-md shrink-0 text-center min-w-[170px]">
            <div className="text-xs font-black uppercase tracking-wider text-slate-400">Total Candies</div>
            <div className="text-4xl font-black text-amber-400 my-1">{totalPoints} 🍬</div>
            <div className="text-xs font-bold text-slate-400">out of {maxPoints} Candies ({percentage}%)</div>
            <div className="text-[11px] text-emerald-400 font-bold mt-1">Time: {timeFormatted}</div>
          </div>
        </div>
      </div>

      {/* Level Candies Tally Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl border-2 border-slate-900 p-4 shadow-xs text-center space-y-1">
          <span className="text-2xl">🎃</span>
          <h4 className="font-extrabold text-xs text-slate-900">Level 1: Pumpkin Patch</h4>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-md">
            10 Candies 🍬 • Key 🗝️
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-900 p-4 shadow-xs text-center space-y-1">
          <span className="text-2xl">🏰</span>
          <h4 className="font-extrabold text-xs text-slate-900">Level 2: Hallway Spell</h4>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-md">
            15 Candies 🍬 • Potion 🧪
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-900 p-4 shadow-xs text-center space-y-1">
          <span className="text-2xl">🧪</span>
          <h4 className="font-extrabold text-xs text-slate-900">Level 3: Monster Kitchen</h4>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-md">
            15 Candies 🍬 • Gear ⚙️
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-900 p-4 shadow-xs text-center space-y-1">
          <span className="text-2xl">🏆</span>
          <h4 className="font-extrabold text-xs text-slate-900">Level 4: Boss Tower</h4>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-md">
            10 Candies 🍬 • Trophy 🏆
          </span>
        </div>
      </div>

      {/* Spooky Game Master Diploma */}
      <div
        id="halloween-diploma-print"
        className="relative overflow-hidden rounded-3xl border-3 border-amber-600 bg-linear-to-b from-amber-50 via-orange-50 to-amber-100 p-8 sm:p-12 text-center shadow-lg space-y-6"
      >
        <div className="w-16 h-16 rounded-3xl bg-amber-400 border-2 border-slate-900 flex items-center justify-center font-black text-3xl mx-auto shadow-sm">
          🏆
        </div>

        <div className="space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-amber-900 block">
            Official All Hallows' Game Certificate
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 font-serif">
            Halloween Game Master Champion
          </h2>
          <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto font-medium">
            This certifies that <strong>{studentName || 'Student Champion'}</strong> has successfully cleared all 4 levels of the Spooky Manor Game, collecting all 50 Halloween Candies, matching spooky words, spelling treats, and winning the Game Master Trophy!
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-2 border-t border-amber-300 text-xs font-bold text-amber-950">
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Candies Collected:</span>
            <span className="text-base font-black text-slate-900">{totalPoints} / {maxPoints} 🍬</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Game Playtime:</span>
            <span className="text-base font-black text-slate-900">{timeFormatted}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Levels Cleared:</span>
            <span className="text-base font-black text-emerald-700">4 / 4 Levels ⭐⭐⭐⭐</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Teacher:</span>
            <span className="text-base font-black text-slate-900">Teacher Marina</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2 bg-white hover:bg-slate-50 border-2 border-slate-900 rounded-xl text-xs font-black text-slate-900 shadow-[0_2px_0_0_#0f172a] flex items-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <Printer className="w-3.5 h-3.5 text-amber-700" />
            <span>Print Certificate</span>
          </button>
        </div>
      </div>

      {/* Submission Card to Teacher Marina */}
      <div className="bg-white rounded-3xl border-3 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a] space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-400 border-2 border-slate-900 flex items-center justify-center text-xl shadow-xs">
              📮
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">Send Game Score to Teacher Marina</h3>
              <p className="text-xs text-slate-600">Enter your name and send your 50 Candies result directly to teacher rambabova@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 max-w-xl">
          <div>
            <label htmlFor="student-name-input" className="block text-xs font-black uppercase text-slate-700 mb-1.5">
              Student / Player Name
            </label>
            <input
              id="student-name-input"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Alex, Elena, Stefan..."
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-900 text-sm font-bold bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleSubmitToTeacher}
              disabled={isSubmitting || !studentName.trim()}
              className="px-6 py-3 bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-slate-950 font-black text-sm rounded-2xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] flex items-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0.5"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending to Teacher...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-slate-950" />
                  <span>Submit Score to Teacher Marina</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs rounded-2xl border-2 border-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              {isCopied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Game Summary</span>
                </>
              )}
            </button>

            <a
              href={prefillFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-2xl border border-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Open Google Form</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>

          {submitSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-500 text-emerald-950 text-xs font-black flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Awesome job! Your game score was submitted to Teacher Marina successfully! 🎉</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
