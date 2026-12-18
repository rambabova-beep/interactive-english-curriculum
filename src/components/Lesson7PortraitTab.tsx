import React, { useState, useRef } from 'react';
import { Camera, Upload, CheckCircle2, RotateCcw, Volume2, Sparkles, Image as ImageIcon, Trash2, Eye, Award, FileText, ArrowRight, CheckSquare } from 'lucide-react';
import { Lesson7PortraitConfig, StudentProfile } from '../types';

interface Lesson7PortraitTabProps {
  config: Lesson7PortraitConfig;
  profile: StudentProfile;
  onUpdateProfile: (updated: Partial<StudentProfile>) => void;
  onComplete: (score: number, total: number) => void;
  onNextTab: () => void;
}

export const Lesson7PortraitTab: React.FC<Lesson7PortraitTabProps> = ({
  config,
  profile,
  onUpdateProfile,
  onComplete,
  onNextTab,
}) => {
  const initialReflection = profile.unit7Reflection || {
    selectedAppearance: ['shoulder-length hair', 'dark-haired'],
    selectedCharacter: ['open-minded', 'a people person', 'persistent'],
    essayTitle: 'Portrait of My Best Friend',
    essayText: '',
    essayPhotoUrl: '',
    peerChecklist: {},
    personalNotes: '',
  };

  const [selectedAppearance, setSelectedAppearance] = useState<string[]>(
    initialReflection.selectedAppearance || ['shoulder-length hair', 'dark-haired']
  );
  const [selectedCharacter, setSelectedCharacter] = useState<string[]>(
    initialReflection.selectedCharacter || ['open-minded', 'a people person', 'persistent']
  );
  const [essayTitle, setEssayTitle] = useState(initialReflection.essayTitle || 'Portrait of My Best Friend');
  const [essayText, setEssayText] = useState(initialReflection.essayText || '');
  const [essayPhotoUrl, setEssayPhotoUrl] = useState<string>(initialReflection.essayPhotoUrl || '');
  const [peerChecklist, setPeerChecklist] = useState<Record<string, boolean>>(
    initialReflection.peerChecklist || {}
  );
  const [isCompleted, setIsCompleted] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Toggle selection
  const toggleAppearance = (item: string) => {
    if (selectedAppearance.includes(item)) {
      setSelectedAppearance(selectedAppearance.filter((x) => x !== item));
    } else {
      if (selectedAppearance.length < 3) {
        setSelectedAppearance([...selectedAppearance, item]);
      }
    }
  };

  const toggleCharacter = (item: string) => {
    if (selectedCharacter.includes(item)) {
      setSelectedCharacter(selectedCharacter.filter((x) => x !== item));
    } else {
      if (selectedCharacter.length < 4) {
        setSelectedCharacter([...selectedCharacter, item]);
      }
    }
  };

  const toggleCriterion = (critId: string) => {
    setPeerChecklist((prev) => ({
      ...prev,
      [critId]: !prev[critId],
    }));
  };

  // Image Upload / Camera Handling
  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const resultUrl = uploadEvent.target?.result as string;
        setEssayPhotoUrl(resultUrl);
        // Persist to profile
        onUpdateProfile({
          unit7Reflection: {
            selectedAppearance,
            selectedCharacter,
            essayTitle,
            essayText,
            essayPhotoUrl: resultUrl,
            peerChecklist,
          },
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setEssayPhotoUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    onUpdateProfile({
      unit7Reflection: {
        selectedAppearance,
        selectedCharacter,
        essayTitle,
        essayText,
        essayPhotoUrl: '',
        peerChecklist,
      },
    });
  };

  // Word count & scoring
  const wordCount = essayText.trim().split(/\s+/).filter(Boolean).length;
  const hasMinWords = wordCount >= 35;
  const hasPhoto = Boolean(essayPhotoUrl);
  const hasValidSubmission = hasMinWords || hasPhoto;

  const calculateScore = () => {
    let score = 0;
    // 2 appearance traits picked
    if (selectedAppearance.length >= 2) score += 2;
    // 3 character traits picked
    if (selectedCharacter.length >= 3) score += 2;
    // Written text or photo attached
    if (hasValidSubmission) score += 4;
    // Rubric criteria checked
    const criteriaCount = Object.values(peerChecklist).filter(Boolean).length;
    if (criteriaCount >= 2) score += 2;
    return Math.min(10, score);
  };

  const handleSaveAndScore = () => {
    const finalScore = calculateScore();
    setIsCompleted(true);
    onUpdateProfile({
      unit7Reflection: {
        selectedAppearance,
        selectedCharacter,
        essayTitle,
        essayText,
        essayPhotoUrl,
        peerChecklist,
      },
    });
    onComplete(finalScore, 10);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-12">
      {/* Hidden File Inputs for Camera & Gallery */}
      <input
        type="file"
        ref={cameraInputRef}
        accept="image/*"
        capture="environment"
        onChange={handlePhotoCapture}
        className="hidden"
      />
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        onChange={handlePhotoCapture}
        className="hidden"
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 rounded-[28px] p-6 sm:p-8 text-white shadow-[0_8px_0_0_#065f46] border-2 border-slate-900 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/25 backdrop-blur-xs text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-4 h-4 text-amber-300" />
            Gateway to the World B1+ • Lesson 7 & 8 Production
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white mb-2">
            {config.title}
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base font-medium max-w-3xl leading-relaxed">
            {config.instructions}
          </p>
        </div>
      </div>

      {/* STEP 1: Trait Selection Workshop */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-100 mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
              Step 1: Planning
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-2">
              Select Your Portrait Ingredients
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              Choose 2 compound adjectives for physical appearance and 3 adjectives/terms for personality.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-500">Selected</span>
            <div className="text-sm font-black text-teal-700">
              {selectedAppearance.length}/2 Appearance • {selectedCharacter.length}/3 Character
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Appearance Selection */}
          <div className="bg-sky-50/60 border-2 border-sky-200 rounded-2xl p-5">
            <span className="text-xs font-black uppercase tracking-wider text-sky-900 block mb-2">
              1. Physical Appearance (Pick 2):
            </span>
            <div className="flex flex-wrap gap-2">
              {config.appearanceOptions.map((opt) => {
                const isSelected = selectedAppearance.includes(opt);
                return (
                  <button
                    key={opt}
                    onClick={() => toggleAppearance(opt)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-950 shadow-[0_3px_0_0_#075985] -translate-y-0.5'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-sky-500'
                    }`}
                  >
                    {opt} {isSelected && '✓'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Character Selection */}
          <div className="bg-emerald-50/60 border-2 border-emerald-200 rounded-2xl p-5">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-900 block mb-2">
              2. Personality & Character Traits (Pick 3):
            </span>
            <div className="flex flex-wrap gap-2">
              {config.characterOptions.map((opt) => {
                const isSelected = selectedCharacter.includes(opt);
                return (
                  <button
                    key={opt}
                    onClick={() => toggleCharacter(opt)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all ${
                      isSelected
                        ? 'bg-emerald-600 text-white border-emerald-950 shadow-[0_3px_0_0_#065f46] -translate-y-0.5'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500'
                    }`}
                  >
                    {opt} {isSelected && '✓'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Model Essay Accordion */}
        <div className="mt-6 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Teacher Marina's Exemplar Model Portrait
            </span>
            <span className="text-xs text-slate-500 font-bold">{config.modelEssay.title}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200">
            {config.modelEssay.text}
          </p>
        </div>
      </div>

      {/* STEP 2: Writing & Photo Capture Submission */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100 mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
              Step 2: Production & Photo Snap
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-2">
              Write Your Essay or Snap a Photo of Your Notebook Work
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              You can type your descriptive portrait directly or use the camera button to take a photo of your handwritten page.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-500">Submission Status</span>
            <div className={`text-sm font-black ${hasValidSubmission ? 'text-emerald-600' : 'text-amber-600'}`}>
              {hasPhoto ? 'Photo Attached' : hasMinWords ? `${wordCount} words typed` : 'Writing in progress'}
            </div>
          </div>
        </div>

        {/* PHOTO CAPTURE HERO AREA */}
        <div className="mb-6 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/50 border-2 border-amber-300 rounded-2xl p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-amber-500 text-white shadow-[0_2px_0_0_#b45309]">
                  <Camera className="w-5 h-5" />
                </span>
                <h4 className="text-base sm:text-lg font-black text-slate-900">
                  Take a Photo of Your Handwritten Notebook Essay
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 max-w-xl">
                Wrote your essay in your school notebook? Tap below to snap a photo with your phone camera or upload an image file.
              </p>
            </div>

            {/* Camera Buttons */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="flex-1 md:flex-none px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm bg-amber-500 hover:bg-amber-400 text-slate-950 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                Snap with Camera
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 md:flex-none px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white hover:bg-slate-100 text-slate-800 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Upload File
              </button>
            </div>
          </div>

          {/* Photo Preview if Attached */}
          {essayPhotoUrl && (
            <div className="mt-4 pt-4 border-t border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-amber-200">
              <div className="flex items-center gap-3">
                <img
                  src={essayPhotoUrl}
                  alt="Handwritten Essay Preview"
                  className="w-16 h-16 object-cover rounded-lg border-2 border-slate-900 shadow-xs cursor-pointer hover:opacity-90"
                  onClick={() => setPreviewModalOpen(true)}
                />
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    Handwritten Essay Photo Attached!
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                    Click the thumbnail to view full image before submitting.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewModalOpen(true)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View Full
                </button>
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="px-3 py-1.5 rounded-lg border border-rose-200 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Digital Text Editor */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-wider text-slate-700">
              Or Type / Polish Your Essay Here:
            </label>
            <span className="text-xs text-slate-500 font-medium">
              Word count: <strong className="text-slate-900">{wordCount}</strong> / 60-120 words
            </span>
          </div>

          <input
            type="text"
            value={essayTitle}
            onChange={(e) => setEssayTitle(e.target.value)}
            placeholder="Title of your portrait (e.g., Portrait of My Classmate Petar)"
            className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 font-bold text-sm text-slate-900 focus:outline-none focus:border-teal-500"
          />

          <textarea
            value={essayText}
            onChange={(e) => setEssayText(e.target.value)}
            rows={5}
            placeholder="Write your personality portrait here. Describe their physical appearance using your 2 compound adjectives, then describe their character traits with concrete examples..."
            className="w-full p-4 rounded-xl border-2 border-slate-300 text-sm font-medium text-slate-800 focus:outline-none focus:border-teal-500 leading-relaxed"
          />
        </div>
      </div>

      {/* STEP 3: Peer Review & Self-Assessment Rubric */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 sm:p-8 shadow-[0_6px_0_0_#0f172a]">
        <div className="pb-4 border-b-2 border-slate-100 mb-6">
          <span className="text-xs font-black uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
            Step 3: Assessment Rubric
          </span>
          <h3 className="text-xl font-black text-slate-900 mt-2">
            Peer Assessment & Formative Tracking Rubric
          </h3>
          <p className="text-sm text-slate-500 font-medium">
            Evaluate your portrait against Teacher Marina's standards before submitting.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {config.rubricCriteria.map((crit) => {
            const isChecked = Boolean(peerChecklist[crit.id]);
            return (
              <div
                key={crit.id}
                onClick={() => toggleCriterion(crit.id)}
                className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-start gap-3 ${
                  isChecked
                    ? 'bg-blue-50/70 border-blue-500'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-400'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleCriterion(crit.id)}
                  className="mt-1 w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <h4 className="text-xs font-black text-slate-900">{crit.label}</h4>
                  <p className="text-[11px] text-slate-600 font-medium mt-0.5 leading-normal">
                    {crit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Controls & Navigation */}
      <div className="bg-white rounded-2xl border-2 border-slate-900 p-5 shadow-[0_5px_0_0_#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={handleSaveAndScore}
            className={`px-6 py-2.5 rounded-xl font-black text-sm border-2 flex items-center gap-2 transition-all ${
              hasValidSubmission
                ? 'bg-emerald-500 hover:bg-emerald-400 text-white border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer'
                : 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-slate-900 shadow-[0_4px_0_0_#0f172a] cursor-pointer'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            Save & Score Portrait ({calculateScore()}/10 pts)
          </button>
        </div>

        <button
          onClick={() => {
            handleSaveAndScore();
            onNextTab();
          }}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-black text-sm bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-indigo-950 shadow-[0_4px_0_0_#1e1b4b] flex items-center justify-center gap-2 transition-all"
        >
          Continue to Summary & Submit
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Full Photo Preview Modal */}
      {previewModalOpen && essayPhotoUrl && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border-2 border-slate-900 max-w-2xl w-full p-4 shadow-2xl relative animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
              <span className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Camera className="w-4 h-4 text-indigo-600" />
                Handwritten Essay Photo Preview
              </span>
              <button
                onClick={() => setPreviewModalOpen(false)}
                className="text-slate-400 hover:text-slate-900 font-black p-1 text-base"
              >
                ✕
              </button>
            </div>
            <div className="max-h-[70vh] overflow-auto flex items-center justify-center bg-slate-100 rounded-xl p-2 border border-slate-200">
              <img
                src={essayPhotoUrl}
                alt="Full preview"
                className="max-h-[65vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="mt-3 flex justify-end">
              <button
                onClick={() => setPreviewModalOpen(false)}
                className="px-4 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
