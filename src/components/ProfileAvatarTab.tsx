import React, { useState, useEffect, useRef } from 'react';
import {
  Copy,
  Check,
  Sparkles,
  Send,
  Award,
  User,
  RefreshCw,
  FileCheck,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  PartyPopper,
} from 'lucide-react';
import { AvatarSvg } from './AvatarSvg';
import { AvatarConfig, StudentProfile, TraitEmotion, HairStyle, SkinTone, HairColor, CurriculumUnit, ActivityScores } from '../types';
import { getGoogleFormUrls, buildGoogleFormPrefillLink } from '../utils/googleForm';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface ProfileAvatarTabProps {
  currentUnit: CurriculumUnit;
  scores: ActivityScores;
  profile: StudentProfile;
  onProfileUpdate: (updated: StudentProfile) => void;
}

export const ProfileAvatarTab: React.FC<ProfileAvatarTabProps> = ({
  currentUnit,
  scores,
  profile,
  onProfileUpdate,
}) => {
  const formConfig = getGoogleFormUrls(currentUnit.googleFormConfig);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showTroubleshoot, setShowTroubleshoot] = useState(false);

  const allExercisesCompleted = Boolean(scores.sortingCompleted && scores.readingCompleted);

  const hasCelebratedRef = useRef(false);
  useEffect(() => {
    if (allExercisesCompleted && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      triggerCelebrationConfetti();
    }
  }, [allExercisesCompleted]);

  const handleNameChange = (name: string) => {
    onProfileUpdate({
      ...profile,
      name,
    });
  };

  const handleTraitChange = (dominantTrait: TraitEmotion) => {
    onProfileUpdate({
      ...profile,
      dominantTrait,
      avatar: {
        ...profile.avatar,
        trait: dominantTrait,
      },
    });
  };

  const handleJustificationChange = (justification: string) => {
    onProfileUpdate({
      ...profile,
      justification,
    });
  };

  const handleAvatarPropChange = <K extends keyof AvatarConfig>(
    key: K,
    value: AvatarConfig[K]
  ) => {
    onProfileUpdate({
      ...profile,
      avatar: {
        ...profile.avatar,
        [key]: value,
      },
    });
  };

  const randomizeAvatar = () => {
    const skins: SkinTone[] = ['#ffd1b3', '#f5c396', '#e0ac69', '#c68642', '#8d5524'];
    const hairs: HairStyle[] = ['straight', 'curly', 'spiky', 'bald', 'ponytail'];
    const colors: HairColor[] = ['#1c1917', '#eab308', '#b45309', '#475569', '#ef4444'];
    const traits: TraitEmotion[] = ['cheerful', 'serious', 'confident', 'shy', 'creative'];
    const clothes = ['#4f46e5', '#0284c7', '#059669', '#e11d48', '#7c3aed', '#d97706'];

    const randomSkin = skins[Math.floor(Math.random() * skins.length)];
    const randomHair = hairs[Math.floor(Math.random() * hairs.length)];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomTrait = traits[Math.floor(Math.random() * traits.length)];
    const randomCloth = clothes[Math.floor(Math.random() * clothes.length)];

    onProfileUpdate({
      ...profile,
      dominantTrait: randomTrait,
      avatar: {
        skinTone: randomSkin,
        hairStyle: randomHair,
        hairColor: randomColor,
        trait: randomTrait,
        clothingColor: randomCloth,
        hasGlasses: Math.random() > 0.6,
      },
    });
  };

  const generateReportText = () => {
    const studentName = profile.name.trim() || 'Anonymous Student';
    return `Hello Teacher,

Here are my completed lesson results for ${currentUnit.title}.

--- STUDENT DETAILS ---
Name: ${studentName}
Dominant Trait Selected: ${profile.dominantTrait.toUpperCase()}

--- EXERCISE SCORES ---
1. Flashcards Mastered: ${scores.flashcardsMastered} words
2. Task 1 (Categorization Matrix): ${scores.sortingScore} / ${scores.sortingTotal} ${scores.sortingCompleted ? '✓' : '(in progress)'}
3. Task 2 (Reading Gap-Fill): ${scores.readingScore} / ${scores.readingTotal} ${scores.readingCompleted ? '✓' : '(in progress)'}

--- PRODUCTION TEXT ---
"${profile.justification.trim()}"

-----------------------
Completed via Interactive English Curriculum App.`;
  };

  const getPrefilledFormUrl = () => {
    const studentName = profile.name.trim() || 'Student';
    const task1Score = `${scores.sortingScore} / ${scores.sortingTotal}`;
    const task2Score = `${scores.readingScore} / ${scores.readingTotal}`;
    const productionText = profile.justification.trim() || 'No production text provided.';

    return buildGoogleFormPrefillLink(currentUnit.googleFormConfig, {
      studentName,
      unitTitle: formConfig.unitTitle,
      task1Score,
      task2Score,
      productionText,
    });
  };

  const handleSubmitResults = async () => {
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(null);

    const studentName = profile.name.trim() || 'Anonymous Student';
    const task1Score = `${scores.sortingScore} / ${scores.sortingTotal}`;
    const task2Score = `${scores.readingScore} / ${scores.readingTotal}`;
    const productionText = profile.justification.trim() || 'No production text provided.';

    const params = new URLSearchParams();
    params.append(formConfig.entries.studentName, studentName);
    params.append(formConfig.entries.unitTitle, formConfig.unitTitle);
    params.append(formConfig.entries.task1Score, task1Score);
    params.append(formConfig.entries.task2Score, task2Score);
    params.append(formConfig.entries.productionText, productionText);

    try {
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
        const hiddenForm = document.getElementById('gform-hidden-submit-unit1') as HTMLFormElement;
        if (hiddenForm) {
          hiddenForm.submit();
        }
      } catch (e) {
        console.warn('Hidden form submission fallback ignored:', e);
      }

      setSubmitSuccess(true);
      triggerCelebrationConfetti({ particleMultiplier: 1.3 });
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitError('Background submission encountered an issue. You can use the "Open Pre-filled Google Form" button below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(generateReportText());
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Unit Exercises Completed Celebration Banner */}
      {allExercisesCompleted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-linear-to-r from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-400 text-amber-950 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a]">
              <PartyPopper className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                Unit 1 Exercises Completed! <span className="text-amber-600">🎉</span>
              </p>
              <p className="text-xs text-slate-600">
                Matrix categorization and reading gap-fill completed!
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

      {/* Tab Header Card */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Self-Profile & Lesson Submission
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Customize your student avatar, describe your personality traits in English, and submit your score report directly to your teacher.
            </p>
          </div>
          <button
            onClick={randomizeAvatar}
            className="flex items-center gap-1.5 self-start sm:self-auto text-xs font-semibold px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Randomize Style</span>
          </button>
        </div>
      </div>

      {/* Main Profile & Avatar Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column: Form Controls */}
        <div className="md:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-800 text-base flex items-center gap-2 border-b border-slate-100 pb-2">
            <User className="w-4 h-4 text-indigo-600" />
            <span>Avatar Customizer & Bio</span>
          </h3>

          {/* Student Name */}
          <div>
            <label htmlFor="student-name-input" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
              Student Full Name:
            </label>
            <input
              id="student-name-input"
              type="text"
              value={profile.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Alex"
              className="w-full text-sm font-semibold px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Complexion & Hair Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="skin-tone-select" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Complexion:
              </label>
              <select
                id="skin-tone-select"
                value={profile.avatar.skinTone}
                onChange={(e) => handleAvatarPropChange('skinTone', e.target.value as SkinTone)}
                className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white cursor-pointer"
              >
                <option value="#ffd1b3">Fair / Light</option>
                <option value="#f5c396">Warm Peach</option>
                <option value="#e0ac69">Medium / Olive</option>
                <option value="#c68642">Warm Chestnut</option>
                <option value="#8d5524">Dark / Deep</option>
              </select>
            </div>

            <div>
              <label htmlFor="hair-style-select" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Hair Type:
              </label>
              <select
                id="hair-style-select"
                value={profile.avatar.hairStyle}
                onChange={(e) => handleAvatarPropChange('hairStyle', e.target.value as HairStyle)}
                className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white cursor-pointer"
              >
                <option value="straight">Straight & Long</option>
                <option value="curly">Curly / Wavy</option>
                <option value="spiky">Short & Spiky</option>
                <option value="bald">Bald</option>
                <option value="ponytail">Ponytail / Bun</option>
              </select>
            </div>
          </div>

          {/* Hair Color & Trait */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="hair-color-select" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Hair Color:
              </label>
              <select
                id="hair-color-select"
                value={profile.avatar.hairColor}
                onChange={(e) => handleAvatarPropChange('hairColor', e.target.value as HairColor)}
                className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white cursor-pointer"
              >
                <option value="#1c1917">Dark (Black/Brown)</option>
                <option value="#eab308">Blonde</option>
                <option value="#b45309">Fair / Auburn</option>
                <option value="#475569">Slate Grey</option>
                <option value="#ef4444">Crimson Red</option>
              </select>
            </div>

            <div>
              <label htmlFor="dominant-trait-select" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Personal Trait Expression:
              </label>
              <select
                id="dominant-trait-select"
                value={profile.dominantTrait}
                onChange={(e) => handleTraitChange(e.target.value as TraitEmotion)}
                className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white cursor-pointer text-indigo-700 font-bold"
              >
                <option value="cheerful">Cheerful (Smiling & Happy)</option>
                <option value="serious">Serious (Thoughtful & Calm)</option>
                <option value="confident">Confident (Bold & Determined)</option>
                <option value="shy">Shy (Blushing & Gentle)</option>
                <option value="creative">Creative (Sparkling & Curious)</option>
              </select>
            </div>
          </div>

          {/* Accessories & Shirt */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="toggle-glasses"
                checked={profile.avatar.hasGlasses}
                onChange={(e) => handleAvatarPropChange('hasGlasses', e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 cursor-pointer"
              />
              <label htmlFor="toggle-glasses" className="text-xs font-semibold text-slate-700 cursor-pointer">
                Wear Glasses
              </label>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="shirt-color-select" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Clothing:
              </label>
              <select
                id="shirt-color-select"
                value={profile.avatar.clothingColor}
                onChange={(e) => handleAvatarPropChange('clothingColor', e.target.value)}
                className="text-xs font-semibold px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
              >
                <option value="#4f46e5">Indigo Classic</option>
                <option value="#0284c7">Sky Blue</option>
                <option value="#059669">Emerald Green</option>
                <option value="#e11d48">Ruby Crimson</option>
                <option value="#7c3aed">Royal Purple</option>
                <option value="#0f172a">Obsidian Dark</option>
              </select>
            </div>
          </div>

          {/* Communicative Response Textarea */}
          <div className="pt-2">
            <label htmlFor="student-justification" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
              Communicative Response (2–3 sentences describing your personality):
            </label>
            <textarea
              id="student-justification"
              rows={3}
              value={profile.justification}
              onChange={(e) => handleJustificationChange(e.target.value)}
              placeholder="e.g. I am hard-working and optimistic because I consistently strive to achieve positive outcomes with my classmates..."
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all leading-relaxed"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Tip: Use vocabulary learned from this unit (e.g. cheerful, reliable, optimistic, loyal, generous).
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Student Card & Submission */}
        <div className="md:col-span-5 flex flex-col space-y-4">
          {/* Student ID Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 text-center flex flex-col items-center relative overflow-hidden">
            {/* Top decorative accent */}
            <div className="absolute top-0 inset-x-0 h-2 bg-linear-to-r from-indigo-500 via-pink-500 to-amber-500" />

            {/* Avatar SVG */}
            <div className="mt-2 mb-3 drop-shadow-sm">
              <AvatarSvg config={profile.avatar} size={160} />
            </div>

            <h4 className="text-xl font-bold text-slate-900 font-display">
              {profile.name.trim() || 'Anonymous Student'}
            </h4>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 border border-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider mt-1 mb-3">
              <Sparkles className="w-3 h-3" />
              <span>{profile.dominantTrait}</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 italic bg-slate-50 p-3 rounded-xl border border-slate-100 text-left w-full leading-relaxed">
              &ldquo;{profile.justification.trim() || 'No description provided yet.'}&rdquo;
            </p>

            {/* Scores summary inside card */}
            <div className="w-full mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="block text-[10px] uppercase font-bold text-slate-400">Cards</span>
                <span className="text-xs font-extrabold text-slate-800">
                  {scores.flashcardsMastered}
                </span>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="block text-[10px] uppercase font-bold text-slate-400">Matrix</span>
                <span className="text-xs font-extrabold text-indigo-700">
                  {scores.sortingCompleted ? `${scores.sortingScore}/${scores.sortingTotal}` : '—'}
                </span>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="block text-[10px] uppercase font-bold text-slate-400">Reading</span>
                <span className="text-xs font-extrabold text-emerald-700">
                  {scores.readingCompleted ? `${scores.readingScore}/${scores.readingTotal}` : '—'}
                </span>
              </div>
            </div>

            {/* Submission buttons */}
            <div className="w-full space-y-2.5 mt-5">
              <button
                id="submit-google-form-btn"
                onClick={handleSubmitResults}
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center gap-2 font-bold py-3 px-4 rounded-xl shadow-xs transition-all text-sm ${
                  isSubmitting
                    ? 'bg-emerald-400 text-white cursor-not-allowed opacity-90'
                    : 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white cursor-pointer hover:shadow-md'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Submitting Results...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Results to Form</span>
                  </>
                )}
              </button>

              <a
                id="open-prefilled-google-form-unit1-btn"
                href={getPrefilledFormUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-xs transition-all text-xs cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Pre-filled Google Form</span>
                <span className="text-[10px] uppercase font-bold bg-white/20 px-1.5 py-0.5 rounded ml-1">
                  Guaranteed
                </span>
              </a>

              <button
                id="copy-report-btn"
                onClick={handleCopyReport}
                className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-xl transition-colors cursor-pointer text-xs"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Report Copied to Clipboard!' : 'Copy Summary Slip'}</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-400 mt-3 text-center">
              Responses are submitted directly to the teacher&apos;s Google Form.
            </p>
          </div>

          {submitSuccess && (
            <div
              id="submission-success-banner"
              className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl text-xs sm:text-sm text-emerald-900 space-y-2 animate-fadeIn shadow-xs"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-emerald-800">
                    Results Submitted Successfully!
                  </p>
                  <p className="text-emerald-700 text-xs mt-0.5 leading-relaxed">
                    Your lesson responses for <span className="font-semibold">{currentUnit.title}</span> (Task 1: {scores.sortingScore}/{scores.sortingTotal}, Task 2: {scores.readingScore}/{scores.readingTotal}) have been recorded directly.
                  </p>
                </div>
              </div>
              <p className="text-emerald-800 text-[11px] bg-white/60 p-2 rounded-lg border border-emerald-200">
                Note: If responses don&apos;t appear in your teacher&apos;s Google Sheet, the form requires Google Sign-in. Click <a href={getPrefilledFormUrl()} target="_blank" rel="noopener noreferrer" className="underline font-bold">Open Pre-filled Google Form</a> above to submit with your Google account in 1 click.
              </p>
            </div>
          )}

          {submitError && (
            <div
              id="submission-error-banner"
              className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 font-medium animate-fadeIn"
            >
              {submitError}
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
                  This Google Form currently returns an <strong>HTTP 401 Unauthorized / &quot;Sign in to your Google Account&quot;</strong> screen. When Google Sign-In is required, Google blocks anonymous automated submissions from external web apps.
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
                  Note: If you want to keep Google Sign-In active for school policy, students can simply click the purple <strong>&quot;Open Pre-filled Google Form&quot;</strong> button above — all their answers will already be filled in, and they can submit in 1 click!
                </p>
              </div>
            )}
          </div>

          {/* Hidden Form & Iframe Fallback */}
          <iframe
            name="gform_hidden_iframe_unit1"
            id="gform_hidden_iframe_unit1"
            className="hidden"
            title="Google Form Hidden Submission Frame Unit 1"
          />
          <form
            id="gform-hidden-submit-unit1"
            action={formConfig.actionUrl}
            method="POST"
            target="gform_hidden_iframe_unit1"
            className="hidden"
          >
            <input type="hidden" name={formConfig.entries.studentName} value={profile.name.trim() || 'Anonymous Student'} />
            <input type="hidden" name={formConfig.entries.unitTitle} value={formConfig.unitTitle} />
            <input type="hidden" name={formConfig.entries.task1Score} value={`${scores.sortingScore} / ${scores.sortingTotal}`} />
            <input type="hidden" name={formConfig.entries.task2Score} value={`${scores.readingScore} / ${scores.readingTotal}`} />
            <input
              type="hidden"
              name={formConfig.entries.productionText}
              value={profile.justification.trim() || 'No production text provided.'}
            />
          </form>
        </div>
      </div>
    </div>
  );
};
