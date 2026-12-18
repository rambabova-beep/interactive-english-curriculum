import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  CheckCircle2,
  Send,
  ExternalLink,
  Sparkles,
  BookOpen,
  Building2,
  MessageSquare,
  Wand2,
  Mail,
  Star,
  Copy,
  Check,
  PartyPopper,
} from 'lucide-react';
import { CurriculumUnit, StudentProfile, ActivityScores } from '../types';
import { TEACHER_EMAIL } from '../data/curriculumData';
import { getGoogleFormUrls, buildGoogleFormPrefillLink } from '../utils/googleForm';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface Lesson6SummaryTabProps {
  currentUnit: CurriculumUnit;
  profile: StudentProfile;
  onProfileUpdate: (profile: StudentProfile) => void;
  scores: ActivityScores;
}

export const Lesson6SummaryTab: React.FC<Lesson6SummaryTabProps> = ({
  currentUnit,
  profile,
  onProfileUpdate,
  scores,
}) => {
  const [studentName, setStudentName] = useState(profile.name || 'Alex');
  const [personalNotes, setPersonalNotes] = useState(profile.unit6Reflection?.personalNotes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);

  const formConfig = getGoogleFormUrls(currentUnit.googleFormConfig);
  const resultsFormUrl =
    currentUnit.googleFormConfig?.formUrl ||
    'https://docs.google.com/forms/d/e/1FAIpQLSfWtR54bMw-iTbEOKHJE0q7isBKe0T-kZwODOcdAYgNwNkC8w/viewform?usp=publish-editor';

  // Task 1: City Skies (Exercise 4)
  const citySkiesScore = scores.lesson6CitySkiesScore || 0;
  const citySkiesTotal = scores.lesson6CitySkiesTotal || 8;

  // Task 2: Chester Dialogue (Exercise 5)
  const dialogueScore = scores.lesson6DialogueScore || 0;
  const dialogueTotal = scores.lesson6DialogueTotal || 9;

  // Task 3: Speaking & Creativity (Exercise 6)
  const speakingScore = scores.lesson6SpeakingScore || 0;
  const speakingTotal = scores.lesson6SpeakingTotal || 7;

  // Total Scores
  const totalPoints = citySkiesScore + dialogueScore + speakingScore;
  const maxPoints = citySkiesTotal + dialogueTotal + speakingTotal; // 24 points
  const percentage = Math.round((totalPoints / (maxPoints || 1)) * 100);

  const allExercisesCompleted = Boolean(
    (scores.lesson6CitySkiesCompleted || citySkiesScore > 0) &&
    (scores.lesson6DialogueCompleted || dialogueScore > 0) &&
    (scores.lesson6SpeakingCompleted || speakingScore > 0)
  );

  const hasCelebratedRef = useRef(false);
  useEffect(() => {
    if (allExercisesCompleted && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      triggerCelebrationConfetti();
    }
  }, [allExercisesCompleted]);

  const speakingResponses = profile.unit6Reflection?.speakingResponses || {};
  const favoritePromptId = profile.unit6Reflection?.mostImaginativeIndex
    ? `sp-${profile.unit6Reflection.mostImaginativeIndex}`
    : 'sp-1';

  const handleNotesChange = (notes: string) => {
    setPersonalNotes(notes);
    onProfileUpdate({
      ...profile,
      unit6Reflection: {
        speakingResponses: profile.unit6Reflection?.speakingResponses || {},
        mostImaginativeIndex: profile.unit6Reflection?.mostImaginativeIndex || 1,
        personalNotes: notes,
      },
    });
  };

  const handleGoogleFormSubmit = async () => {
    if (!formConfig.actionUrl) return;

    setIsSubmitting(true);

    const formData = new URLSearchParams();
    if (formConfig.entries.citySkies) {
      formData.append(
        formConfig.entries.citySkies,
        `${citySkiesScore}/${citySkiesTotal} (${Math.round((citySkiesScore / (citySkiesTotal || 1)) * 100)}%)`
      );
    }
    if (formConfig.entries.dialogue) {
      formData.append(
        formConfig.entries.dialogue,
        `${dialogueScore}/${dialogueTotal} (${Math.round((dialogueScore / (dialogueTotal || 1)) * 100)}%)`
      );
    }
    if (formConfig.entries.speaking) {
      formData.append(
        formConfig.entries.speaking,
        `${speakingScore}/${speakingTotal} (${Math.round((speakingScore / (speakingTotal || 1)) * 100)}%)`
      );
    }
    if (formConfig.entries.productionPractice) {
      formData.append(
        formConfig.entries.productionPractice,
        `Student: ${studentName.trim() || 'Alex'}\nTotal Score: ${totalPoints}/${maxPoints} (${percentage}%)\nNotes: ${personalNotes || '(none)'}`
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
      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } catch {
      // Quiet failover as user opens form directly
      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } finally {
      setIsSubmitting(false);
    }
  };

  const prefillLink = buildGoogleFormPrefillLink(currentUnit.googleFormConfig, {
    customEntries: {
      'entry.366340186': `${citySkiesScore}/${citySkiesTotal} (${Math.round((citySkiesScore / (citySkiesTotal || 1)) * 100)}%)`,
      'entry.1483914245': `${dialogueScore}/${dialogueTotal} (${Math.round((dialogueScore / (dialogueTotal || 1)) * 100)}%)`,
      'entry.1473394623': `${speakingScore}/${speakingTotal} (${Math.round((speakingScore / (speakingTotal || 1)) * 100)}%)`,
      'entry.1414892335': `Student: ${studentName.trim() || 'Alex'}\nLesson 6 City Skies: ${totalPoints}/${maxPoints} (${percentage}%)\nNotes: ${personalNotes || '(none)'}`,
    },
  });

  const reportText = `=== GATEWAY TO THE WORLD B1+ • LESSON 6 REPORT ===
Student: ${studentName}
Lesson: ${currentUnit.title} (Page 39)
Teacher: Marina (${TEACHER_EMAIL})

SCORE SUMMARY:
• Exercise 4 - Travelling Through City Skies: ${citySkiesScore}/${citySkiesTotal} pts
• Exercise 5 - Kate & Elena Chester Dialogue: ${dialogueScore}/${dialogueTotal} pts
• Exercise 6 - Imaginative Speaking Prompts: ${speakingScore}/${speakingTotal} pts
• TOTAL SCORE: ${totalPoints}/${maxPoints} pts (${percentage}%)

STUDENT REFLECTION & NOTES:
${personalNotes || 'Completed with great imaginative responses!'}

Google Form Link: ${resultsFormUrl}
=================================================`;

  const mailtoLink = `mailto:${TEACHER_EMAIL}?subject=${encodeURIComponent(
    `Gateway B1+ Lesson 6 Submission - ${studentName}`
  )}&body=${encodeURIComponent(reportText)}`;

  const handleCopyReport = () => {
    navigator.clipboard.writeText(reportText);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Unit Exercises Completed Celebration Banner */}
      {allExercisesCompleted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-linear-to-r from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-400 text-amber-950 shadow-[0_4px_0_0_#d97706] animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <PartyPopper className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                Unit 6 Exercises Completed! <span className="text-amber-600">🎉</span>
              </p>
              <p className="text-xs text-slate-600">
                City Skies reading, Chester dialogue, and speaking portfolio finished! Score: <strong>{totalPoints}/{maxPoints} pts</strong> ({percentage}%)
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

      {/* Title & Celebration Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white rounded-[24px] p-6 sm:p-8 shadow-[0_8px_0_0_#2e1065] border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-purple-400/20 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase mb-3 border border-purple-200/30">
            <Award className="w-3.5 h-3.5 text-purple-200" />
            Gateway to the World B1+ • Unit 3 (p. 39)
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            Lesson 6 Progress & Portfolio
          </h2>
          <p className="text-purple-100 text-sm sm:text-base leading-relaxed font-medium">
            Review your scores for Urban Cable Cars, the Chester Dialogue, and your imaginative spoken explanations before sending to Teacher Marina.
          </p>
        </div>

        {/* Big Overall Score Circle */}
        <div className="mt-4 sm:mt-0 sm:absolute sm:top-8 sm:right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center">
          <span className="text-xs uppercase tracking-wider text-purple-200 font-bold block">
            Overall Score
          </span>
          <span className="text-3xl sm:text-4xl font-black text-white">
            {totalPoints} <span className="text-lg text-purple-200 font-semibold">/ {maxPoints}</span>
          </span>
          <div className="mt-1">
            <span
              className={`inline-block font-black text-xs px-2.5 py-0.5 rounded-full ${
                percentage >= 80
                  ? 'bg-emerald-400 text-slate-950'
                  : percentage >= 60
                  ? 'bg-amber-300 text-slate-950'
                  : 'bg-white/20 text-white'
              }`}
            >
              {percentage}% Mastery
            </span>
          </div>
        </div>
      </div>

      {/* Student Name & Avatar Bar */}
      <div className="bg-white border-2 border-slate-900 rounded-[20px] p-5 shadow-[0_5px_0_0_#0f172a] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 border-2 border-slate-900 flex items-center justify-center text-white font-black text-lg shadow-sm">
            {studentName.charAt(0).toUpperCase()}
          </div>
          <div>
            <label className="text-xs font-black uppercase text-slate-500 block">
              Student Name
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                onProfileUpdate({ ...profile, name: e.target.value });
              }}
              placeholder="Enter your name"
              className="text-base font-black text-slate-900 bg-slate-50 px-3 py-1 rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <span className="bg-purple-100 text-purple-900 font-extrabold text-xs px-3 py-1 rounded-full border border-purple-200">
            Teacher: Marina
          </span>
          <span className="bg-blue-100 text-blue-900 font-extrabold text-xs px-3 py-1 rounded-full border border-blue-200">
            Level: B1+ Intermediate
          </span>
        </div>
      </div>

      {/* Detailed Tasks Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Task 1: City Skies */}
        <div className="bg-white border-2 border-slate-900 rounded-[20px] p-5 shadow-[0_4px_0_0_#0f172a] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-sky-700 mb-2">
              <span className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4" />
                Exercise 4
              </span>
              <span className="bg-sky-100 px-2 py-0.5 rounded text-sky-800">
                City Skies
              </span>
            </div>
            <h3 className="font-extrabold text-base text-slate-900 mb-1">
              Urban Cable Cars
            </h3>
            <p className="text-xs text-slate-600 mb-3 font-medium">
              Gap-fill reading text on transit systems in Medellin, La Paz & Santorini.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Score</span>
            <span className="text-xl font-black text-sky-600">
              {citySkiesScore} / {citySkiesTotal}
            </span>
          </div>
        </div>

        {/* Task 2: Chester Dialogue */}
        <div className="bg-white border-2 border-slate-900 rounded-[20px] p-5 shadow-[0_4px_0_0_#0f172a] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-indigo-700 mb-2">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4" />
                Exercise 5
              </span>
              <span className="bg-indigo-100 px-2 py-0.5 rounded text-indigo-800">
                Dialogue
              </span>
            </div>
            <h3 className="font-extrabold text-base text-slate-900 mb-1">
              Kate & Elena in Chester
            </h3>
            <p className="text-xs text-slate-600 mb-3 font-medium">
              Present perfect simple vs continuous in everyday student conversation.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Score</span>
            <span className="text-xl font-black text-indigo-600">
              {dialogueScore} / {dialogueTotal}
            </span>
          </div>
        </div>

        {/* Task 3: Imaginative Speaking */}
        <div className="bg-white border-2 border-slate-900 rounded-[20px] p-5 shadow-[0_4px_0_0_#0f172a] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-emerald-700 mb-2">
              <span className="flex items-center gap-1.5">
                <Wand2 className="w-4 h-4" />
                Exercise 6
              </span>
              <span className="bg-emerald-100 px-2 py-0.5 rounded text-emerald-800">
                Speaking
              </span>
            </div>
            <h3 className="font-extrabold text-base text-slate-900 mb-1">
              Imaginative Explanations
            </h3>
            <p className="text-xs text-slate-600 mb-3 font-medium">
              Creative answers explaining visible evidence (red eyes, dirty hands, etc.).
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Score</span>
            <span className="text-xl font-black text-emerald-600">
              {speakingScore} / {speakingTotal}
            </span>
          </div>
        </div>
      </div>

      {/* Student Personal Reflection / Note to Teacher */}
      <div className="bg-white border-2 border-slate-900 rounded-[20px] p-5 shadow-[0_4px_0_0_#0f172a]">
        <label className="text-xs font-black uppercase text-slate-600 block mb-2">
          Notes or Questions for Teacher Marina:
        </label>
        <textarea
          rows={3}
          value={personalNotes}
          onChange={(e) => handleNotesChange(e.target.value)}
          placeholder="Share your favorite imaginative response or any questions about Present Perfect Simple vs Continuous..."
          className="w-full p-3 text-sm font-medium rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600 bg-slate-50 text-slate-900"
        />
      </div>

      {/* Teacher Marina Submission Card - Only submission button, no live form iframe */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-slate-900 rounded-[24px] p-6 sm:p-7 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-200 text-slate-900 text-xs font-black uppercase px-3 py-1 rounded-full mb-1 border border-slate-900/30">
              <Send className="w-3.5 h-3.5 text-amber-700" />
              Direct Results Submission
            </div>
            <h3 className="text-xl font-black text-slate-900">
              Submit Your Lesson 6 Results
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
              Click below to send your completed work to Teacher Marina's official form or send directly via email.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyReport}
              className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 text-xs font-extrabold px-3.5 py-2 rounded-xl border-2 border-slate-900 shadow-xs cursor-pointer transition-all hover:-translate-y-0.5"
            >
              {copiedReport ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-600" />
                  Copy Report
                </>
              )}
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={prefillLink || resultsFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleGoogleFormSubmit}
            className="flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm sm:text-base px-6 py-3 rounded-full border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send Results to Teacher Marina (Google Form)
            <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
          </a>

          <a
            href={mailtoLink}
            className="flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-sm px-5 py-3 rounded-full border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
          >
            <Mail className="w-4 h-4 text-slate-700" />
            Email Teacher Marina
          </a>
        </div>

        {submitSuccess && (
          <div className="mt-4 p-3 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              Results submitted successfully! Your teacher will review your creative answers.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
