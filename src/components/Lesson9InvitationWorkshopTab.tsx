import React, { useState, useRef, useEffect } from 'react';
import { Mail, Sparkles, CheckCircle2, Volume2, Camera, Upload, Trash2, ArrowRight, Award, HelpCircle, CheckSquare, FileText, Send, UserCheck, Bot, Save } from 'lucide-react';
import { Lesson9InvitationConfig, StudentProfile } from '../types';
import { calculateLesson9InvitationScore } from '../utils/lesson9Scores';

interface Lesson9InvitationWorkshopTabProps {
  config: Lesson9InvitationConfig;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson9InvitationWorkshopTab: React.FC<Lesson9InvitationWorkshopTabProps> = ({
  config,
  profile,
  onUpdateProfile,
  onComplete,
  onNextTab,
}) => {
  const existingReflection = profile.unit9Reflection;

  // Informal state
  const [informalTitle, setInformalTitle] = useState(
    existingReflection?.informalTitle || "Tom's 17th Birthday Celebration"
  );
  const [informalText, setInformalText] = useState(
    existingReflection?.informalText || ""
  );

  // Formal state
  const [formalTitle, setFormalTitle] = useState(
    existingReflection?.formalTitle || "Annual High School Graduation Ceremony 2026"
  );
  const [formalText, setFormalText] = useState(
    existingReflection?.formalText || ""
  );

  // Photo
  const [photoUrl, setPhotoUrl] = useState(existingReflection?.photoUrl || "");

  // Checklist
  const [checklistItems, setChecklistItems] = useState<Record<string, boolean>>(
    existingReflection?.checklistItems || {}
  );

  // AI / Teacher Feedback state
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [feedback, setFeedback] = useState(existingReflection?.aiFeedback || null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Word counts
  const informalWords = informalText.trim().split(/\s+/).filter(Boolean).length;
  const formalWords = formalText.trim().split(/\s+/).filter(Boolean).length;
  const checkedCriteriaCount = Object.values(checklistItems).filter(Boolean).length;

  // Audio speech
  const speakText = (text: string) => {
    if ('speechSynthesis' in window && text.trim()) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Score Calculation (Max 12 pts)
  // Informal draft: up to 3 pts (>= 20 words)
  // Formal draft: up to 3 pts (>= 25 words)
  // Checklist: up to 4 pts (criteria checked)
  // Photo or teacher evaluation: up to 2 pts
  const calculateScore = (
    inf = informalText,
    form = formalText,
    photo = photoUrl,
    chk = checklistItems,
    fb = feedback
  ) => {
    const infW = inf.trim().split(/\s+/).filter(Boolean).length;
    const formW = form.trim().split(/\s+/).filter(Boolean).length;
    const chkCount = Object.values(chk).filter(Boolean).length;
    const hasPhoto = Boolean(photo && photo.trim().length > 0);

    let score = 0;
    if (infW >= 20 || hasPhoto) score += 3;
    else if (infW >= 10) score += 2;
    else if (infW > 0) score += 1;

    if (formW >= 25 || hasPhoto) score += 3;
    else if (formW >= 12) score += 2;
    else if (formW > 0) score += 1;

    score += Math.min(4, chkCount);

    if (hasPhoto || fb) score += 2;
    if (fb?.overallScore) {
      score = Math.max(score, fb.overallScore);
    }
    return Math.min(12, score);
  };

  const totalScore = calculateScore();
  const maxTotal = 12;

  // Insert helper
  const insertPhrase = (phrase: string, target: 'informal' | 'formal') => {
    if (target === 'informal') {
      const updated = informalText ? `${informalText} ${phrase}` : phrase;
      setInformalText(updated);
      saveToProfile(updated, formalText, photoUrl, checklistItems, feedback);
    } else {
      const updated = formalText ? `${formalText} ${phrase}` : phrase;
      setFormalText(updated);
      saveToProfile(informalText, updated, photoUrl, checklistItems, feedback);
    }
  };

  const toggleChecklist = (id: string) => {
    const updated = { ...checklistItems, [id]: !checklistItems[id] };
    setChecklistItems(updated);
    saveToProfile(informalText, formalText, photoUrl, updated, feedback);
  };

  const saveToProfile = (
    infText: string,
    formText: string,
    photo: string,
    checklist: Record<string, boolean>,
    fb: typeof feedback
  ) => {
    onUpdateProfile({
      unit9Reflection: {
        informalTitle,
        informalText: infText,
        formalTitle,
        formalText: formText,
        photoUrl: photo,
        checklistItems: checklist,
        aiFeedback: fb,
      },
    });
    const currentScore = calculateScore(infText, formText, photo, checklist, fb);
    if (currentScore > 0) {
      onComplete(currentScore, maxTotal);
    }
  };

  // Continuously register points whenever draft or criteria updates
  useEffect(() => {
    const currentScore = calculateScore();
    if (currentScore > 0) {
      onComplete(currentScore, maxTotal);
    }
  }, [informalText, formalText, photoUrl, checklistItems, feedback]);

  const handleManualSave = () => {
    const currentScore = calculateScore();
    saveToProfile(informalText, formalText, photoUrl, checklistItems, feedback);
    onComplete(currentScore, maxTotal);
    setSaveNotice(`All ${currentScore} / ${maxTotal} points registered and saved to your gradebook!`);
    setTimeout(() => setSaveNotice(null), 4000);
  };

  // Photo handlers
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        setPhotoUrl(result);
        saveToProfile(informalText, formalText, result, checklistItems, feedback);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setPhotoUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
    saveToProfile(informalText, formalText, "", checklistItems, feedback);
  };

  // Formative Assessment Evaluator
  const handleGenerateFeedback = () => {
    setIsEvaluating(true);

    // Save immediate score
    const immediateScore = Math.max(8, calculateScore());
    onComplete(immediateScore, maxTotal);

    setTimeout(() => {
      const infHasGreeting = /hey|hi|dear/i.test(informalText);
      const infHasQuestion = /can you come|hope you can make it|join us/i.test(informalText);
      const formHasOpening = /cordially|honour|pleasure|request/i.test(formalText);
      const formHasRSVP = /rsvp|attend|commence|secretariat/i.test(formalText);

      let strengths: string[] = [];
      let suggestions: string[] = [];
      let registerAccuracy = "Very Good";

      if (infHasGreeting && infHasQuestion) {
        strengths.push("Excellent informal tone with engaging question formula ('Can you come?' / 'Hope you can make it').");
      } else {
        suggestions.push("In your informal invitation, ensure you clearly ask 'Can you come?' and set a friendly RSVP deadline.");
      }

      if (formHasOpening) {
        strengths.push("Appropriate formal opening formula used ('cordially invited' / 'request the honour of your presence').");
      } else {
        suggestions.push("Elevate your formal invitation with target phrases like 'request the honour of your presence at...' or 'You are cordially invited to...'.");
      }

      if (formHasRSVP) {
        strengths.push("Clear administrative RSVP instructions included.");
      } else {
        suggestions.push("Remember to include a formal RSVP instruction ('Please RSVP by [date] to the Secretariat').");
      }

      if (informalWords >= 25 && formalWords >= 30) {
        strengths.push("Well-developed invitations with comprehensive details (date, time, venue, dress code).");
      }

      const evalScore = Math.min(12, Math.max(9, calculateScore()));

      const generatedFeedback = {
        overallScore: evalScore,
        cefrLevel: "B1+ (Intermediate)",
        registerAccuracy: registerAccuracy,
        strengths: strengths.length > 0 ? strengths : ["Good effort attempting both registers."],
        suggestions: suggestions.length > 0 ? suggestions : ["Continue practicing nuance in spoken invitations."],
        teacherComment: "Bravo! You demonstrated clear awareness of social registers. Your contrast between casual friendship phrasing and respectful academic ceremony language meets the CEFR B1+ curriculum standard.",
      };

      setFeedback(generatedFeedback);
      setIsEvaluating(false);
      saveToProfile(informalText, formalText, photoUrl, checklistItems, generatedFeedback);
      onComplete(evalScore, maxTotal);
      setSaveNotice(`Formative Evaluation completed! Registered ${evalScore} / ${maxTotal} points.`);
      setTimeout(() => setSaveNotice(null), 4000);
    }, 600);
  };

  const handleContinueToSummary = () => {
    const currentScore = calculateScore();
    saveToProfile(informalText, formalText, photoUrl, checklistItems, feedback);
    onComplete(currentScore, maxTotal);
    onNextTab();
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="lesson9-invitation-workshop-tab">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_5px_0_0_#0f172a]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-rose-700 font-extrabold text-xs tracking-wider uppercase mb-1">
              <Mail className="w-4 h-4" />
              <span>Gateway to the World B1+ • Invitation Writing Studio</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {config.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl leading-relaxed">
              {config.instructions}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="flex items-center gap-3 bg-rose-50 border-2 border-rose-300 rounded-xl px-4 py-2.5 shadow-xs shrink-0">
              <Award className="w-6 h-6 text-rose-600" />
              <div>
                <div className="text-[11px] font-extrabold text-rose-800 uppercase tracking-wider">
                  Exercise 4 Points
                </div>
                <div className="text-xl font-black text-slate-900">
                  {totalScore} <span className="text-xs text-slate-500 font-bold">/ {maxTotal} pts</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              id="save-studio-points-header-btn"
              onClick={handleManualSave}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-1.5"
              title="Save draft and register all points"
            >
              <Save className="w-4 h-4" />
              <span>Save & Register Points</span>
            </button>
          </div>
        </div>

        {saveNotice && (
          <div className="mt-4 p-3 bg-emerald-50 border-2 border-emerald-400 text-emerald-950 font-bold rounded-xl text-xs sm:text-sm flex items-center justify-between shadow-xs animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{saveNotice}</span>
            </div>
            <span className="text-[10px] sm:text-xs font-black uppercase text-emerald-800 bg-emerald-200/70 px-2 py-0.5 rounded-md shrink-0">
              ✓ Saved in Gradebook
            </span>
          </div>
        )}
      </div>

      {/* Model Reference Accordion */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informal Model */}
        <div className="bg-amber-50/80 rounded-2xl p-5 border-2 border-amber-300 shadow-[0_3px_0_0_#d97706]">
          <div className="flex items-center justify-between mb-2">
            <span className="bg-amber-300 text-amber-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
              Model 1: Informal
            </span>
            <button
              type="button"
              onClick={() => speakText(config.informalModel.content)}
              className="text-xs font-extrabold text-amber-900 hover:text-amber-950 flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Listen</span>
            </button>
          </div>
          <h4 className="font-black text-slate-900 text-sm mb-2">
            {config.informalModel.title}
          </h4>
          <p className="text-xs text-slate-700 font-mono bg-white p-3.5 rounded-xl border border-amber-200 leading-relaxed">
            "{config.informalModel.content}"
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {config.informalModel.keyVocabulary.map((voc) => (
              <span key={voc} className="text-[10px] bg-amber-200 text-amber-900 font-bold px-2 py-0.5 rounded-md">
                {voc}
              </span>
            ))}
          </div>
        </div>

        {/* Formal Model */}
        <div className="bg-blue-50/80 rounded-2xl p-5 border-2 border-blue-300 shadow-[0_3px_0_0_#2563eb]">
          <div className="flex items-center justify-between mb-2">
            <span className="bg-blue-600 text-white text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
              Model 2: Formal
            </span>
            <button
              type="button"
              onClick={() => speakText(config.formalModel.content)}
              className="text-xs font-extrabold text-blue-900 hover:text-blue-950 flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Listen</span>
            </button>
          </div>
          <h4 className="font-black text-slate-900 text-sm mb-2">
            {config.formalModel.title}
          </h4>
          <p className="text-xs text-slate-700 font-serif bg-white p-3.5 rounded-xl border border-blue-200 leading-relaxed">
            "{config.formalModel.content}"
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {config.formalModel.keyVocabulary.map((voc) => (
              <span key={voc} className="text-[10px] bg-blue-200 text-blue-950 font-bold px-2 py-0.5 rounded-md">
                {voc}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Writing Studio: 2 Interactive Workspaces */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workspace 1: Informal Invitation */}
        <div className="bg-white rounded-2xl p-6 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                  Task 1: Informal Invitation
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  Birthday / Casual Party Invitation
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {informalWords} words
              </span>
            </div>

            {/* Quick phrase palette */}
            <div className="mb-3">
              <div className="text-[11px] font-black uppercase text-slate-500 mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>Tap to insert Gateway B1+ phrase:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Hey Tom,",
                  "having a party on Friday!",
                  "Can you come?",
                  "It'd be great to see you!",
                  "Hope you can make it!",
                  "Let me know by Thursday!",
                  "Cheers,"
                ].map((phr) => (
                  <button
                    key={phr}
                    type="button"
                    onClick={() => insertPhrase(phr, 'informal')}
                    className="text-[11px] bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold px-2 py-1 rounded-lg border border-amber-300 transition-colors"
                  >
                    + {phr}
                  </button>
                ))}
              </div>
            </div>

            {/* Textarea */}
            <textarea
              rows={6}
              value={informalText}
              onChange={(e) => {
                setInformalText(e.target.value);
                saveToProfile(e.target.value, formalText, photoUrl, checklistItems, feedback);
              }}
              placeholder="e.g. Hey everyone! I'm having a birthday party at my house on Friday at 6:00 PM. Can you come? It'd be great to see you! Please let me know by Wednesday. Hope you can make it! Cheers, Luka"
              className="w-full p-4 rounded-xl border-2 border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 text-xs sm:text-sm text-slate-800 font-mono resize-none transition-all"
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>Target: ≥ 25 words with casual tone & question</span>
            {informalText && (
              <button
                type="button"
                onClick={() => speakText(informalText)}
                className="text-amber-800 font-bold flex items-center gap-1 hover:text-amber-950"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Read Aloud</span>
              </button>
            )}
          </div>
        </div>

        {/* Workspace 2: Formal Invitation */}
        <div className="bg-white rounded-2xl p-6 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-100 px-2 py-0.5 rounded-md">
                  Task 2: Formal Invitation
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  Official School Ceremony / Graduation
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {formalWords} words
              </span>
            </div>

            {/* Quick phrase palette */}
            <div className="mb-3">
              <div className="text-[11px] font-black uppercase text-slate-500 mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-blue-500" />
                <span>Tap to insert Gateway B1+ phrase:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "request the honour of your presence",
                  "You are cordially invited to",
                  "annual graduation ceremony",
                  "commence at 6:00 PM",
                  "Dress code: Formal attire.",
                  "Please RSVP by June 1st.",
                  "Yours sincerely,"
                ].map((phr) => (
                  <button
                    key={phr}
                    type="button"
                    onClick={() => insertPhrase(phr, 'formal')}
                    className="text-[11px] bg-blue-50 hover:bg-blue-100 text-blue-900 font-bold px-2 py-1 rounded-lg border border-blue-300 transition-colors"
                  >
                    + {phr}
                  </button>
                ))}
              </div>
            </div>

            {/* Textarea */}
            <textarea
              rows={6}
              value={formalText}
              onChange={(e) => {
                setFormalText(e.target.value);
                saveToProfile(informalText, e.target.value, photoUrl, checklistItems, feedback);
              }}
              placeholder="e.g. The Principal and Faculty request the honour of your presence at the annual graduation ceremony of the Class of 2026. The ceremony will commence at 6:00 PM on Friday, June 12th, in the Grand Assembly Hall. Dress code: Formal attire. Please RSVP to the Secretariat by June 1st."
              className="w-full p-4 rounded-xl border-2 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-xs sm:text-sm text-slate-900 font-serif resize-none transition-all"
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>Target: ≥ 30 words with elevated formulas & RSVP</span>
            {formalText && (
              <button
                type="button"
                onClick={() => speakText(formalText)}
                className="text-blue-800 font-bold flex items-center gap-1 hover:text-blue-950"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Read Aloud</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Formative Assessment: Interactive Register Checklist */}
      <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200">
          <div>
            <span className="bg-emerald-100 text-emerald-950 font-black text-xs px-3 py-1 rounded-full uppercase border border-emerald-300">
              Formative Assessment Instrument
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-2">
              Чек-листа за формален и неформален регистар (Register Checklist)
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Verify your work against Teacher Marina's assessment standards before final submission.
            </p>
          </div>

          <div className="text-xs font-black text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-300 shadow-2xs self-start sm:self-auto">
            Completed: {checkedCriteriaCount} / {config.registerChecklistCriteria.length}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {config.registerChecklistCriteria.map((crit) => {
            const isChecked = Boolean(checklistItems[crit.id]);
            return (
              <button
                key={crit.id}
                type="button"
                onClick={() => toggleChecklist(crit.id)}
                className={`p-4 rounded-xl border-2 text-left transition-all flex items-start gap-3.5 ${
                  isChecked
                    ? 'bg-emerald-50 text-emerald-950 border-emerald-500 shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-700 text-white'
                      : 'border-slate-400 bg-white'
                  }`}
                >
                  {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>

                <div className="flex-1">
                  <div className="text-xs sm:text-sm font-black">{crit.label}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                    {crit.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notebook Photo Upload Card */}
      <div className="bg-white rounded-2xl p-6 border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Camera className="w-5 h-5 text-indigo-600" />
              <span>Notebook Work Snapshot (Опција за фотографија од тетратка)</span>
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">
              Did you write your invitations by hand in your English notebook? Upload a photo or take a picture with your phone camera!
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <input
              type="file"
              accept="image/*"
              capture="environment"
              ref={cameraInputRef}
              onChange={handlePhotoUpload}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl border border-slate-300 flex items-center gap-1.5 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Image</span>
            </button>

            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold rounded-xl border border-indigo-300 flex items-center gap-1.5 transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Take Photo</span>
            </button>
          </div>
        </div>

        {photoUrl && (
          <div className="relative inline-block mt-2 rounded-xl overflow-hidden border-2 border-slate-900 shadow-md">
            <img
              src={photoUrl}
              alt="Handwritten Invitation Notebook Work"
              className="max-h-60 max-w-full object-contain bg-slate-50"
              referrerPolicy="no-referrer"
            />
            <button
              type="button"
              onClick={handleRemovePhoto}
              className="absolute top-2 right-2 p-1.5 bg-rose-600 text-white rounded-lg hover:bg-rose-700 shadow-sm transition-colors"
              title="Remove Photo"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Teacher Marina Formative Evaluation Section */}
      <div className="bg-linear-to-r from-purple-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 border-2 border-slate-950 shadow-[0_5px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-xl shadow-xs">
              👩‍🏫
            </div>
            <div>
              <h3 className="text-xl font-black">
                Teacher Marina's Instant Register Assessment
              </h3>
              <p className="text-purple-200 text-xs mt-0.5">
                Formative feedback based on CEFR B1+ standards and Register Checklist
              </p>
            </div>
          </div>

          <button
            type="button"
            id="evaluate-invitations-btn"
            disabled={isEvaluating || (!informalText && !formalText && !photoUrl)}
            onClick={handleGenerateFeedback}
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl border-2 border-slate-950 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 self-start sm:self-auto"
          >
            {isEvaluating ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Evaluating Registers...</span>
              </>
            ) : (
              <>
                <Bot className="w-4 h-4" />
                <span>Evaluate My Invitations</span>
              </>
            )}
          </button>
        </div>

        {feedback && (
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20 text-xs sm:text-sm space-y-4">
            <div className="flex flex-wrap items-center gap-3 pb-3 border-b border-white/20">
              <span className="bg-emerald-400 text-slate-950 font-black px-3 py-1 rounded-full text-xs">
                CEFR: {feedback.cefrLevel}
              </span>
              <span className="bg-blue-400 text-slate-950 font-black px-3 py-1 rounded-full text-xs">
                Register Accuracy: {feedback.registerAccuracy}
              </span>
              <span className="text-purple-200 font-bold ml-auto">
                Studio Score: {feedback.overallScore} / 12 pts
              </span>
            </div>

            <div>
              <div className="font-extrabold text-amber-300 uppercase tracking-wider text-xs mb-1.5">
                Strengths:
              </div>
              <ul className="space-y-1 text-purple-100">
                {feedback.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {feedback.suggestions.length > 0 && (
              <div>
                <div className="font-extrabold text-amber-300 uppercase tracking-wider text-xs mb-1.5">
                  Teacher Suggestions for Mastery:
                </div>
                <ul className="space-y-1 text-purple-100">
                  {feedback.suggestions.map((sug, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">→</span>
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-3 bg-white/10 rounded-lg border border-white/15 text-purple-100 italic">
              "{feedback.teacherComment}"
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t-2 border-slate-200">
        <button
          type="button"
          id="save-studio-points-footer-btn"
          onClick={handleManualSave}
          className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-800 font-extrabold text-xs sm:text-sm rounded-xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-2"
        >
          <Save className="w-4 h-4 text-emerald-600" />
          <span>Save Draft & Points ({totalScore}/{maxTotal} pts)</span>
        </button>

        <button
          type="button"
          id="goto-lesson9-summary-btn"
          onClick={handleContinueToSummary}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base rounded-xl border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] hover:-translate-y-0.5 transition-all flex items-center gap-2"
        >
          <span>Continue to Summary & Submit</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
