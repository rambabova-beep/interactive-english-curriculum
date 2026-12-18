import React, { useState } from 'react';
import {
  X,
  Users,
  UserPlus,
  Check,
  Edit2,
  Trash2,
  RotateCcw,
  Sparkles,
  Trophy,
  Award,
  ShieldCheck,
  User,
  GraduationCap,
} from 'lucide-react';
import { UserProfileAccount } from '../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profiles: UserProfileAccount[];
  activeProfile: UserProfileAccount;
  onSwitchProfile: (userId: string) => void;
  onCreateProfile: (name: string) => void;
  onUpdateName: (newName: string) => void;
  onDeleteProfile: (userId: string) => void;
  onResetProfile: (userId: string) => void;
  onOpenMasteryShowcase: () => void;
  onOpenTeacherDashboard?: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  profiles,
  activeProfile,
  onSwitchProfile,
  onCreateProfile,
  onUpdateName,
  onDeleteProfile,
  onResetProfile,
  onOpenMasteryShowcase,
  onOpenTeacherDashboard,
}) => {
  const [newStudentName, setNewStudentName] = useState('');
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(activeProfile.name);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateName(nameInput.trim());
      setEditingName(false);
    }
  };

  const handleCreateNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStudentName.trim()) {
      onCreateProfile(newStudentName.trim());
      setNewStudentName('');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-profile-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-[28px] border-3 border-slate-900 shadow-[0_12px_0_0_#0f172a] p-5 sm:p-7 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-100 mb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center justify-center text-white shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] font-black uppercase text-indigo-600 tracking-wider">
                Individual Student Storage
              </div>
              <h2 id="user-profile-modal-title" className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                Student Profiles & Scores
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto pr-1 space-y-5 flex-1">
          {/* Teacher / Admin Access Banner */}
          {onOpenTeacherDashboard && (
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shrink-0 border border-slate-900 shadow-2xs">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase text-amber-300 tracking-wider">
                    Teacher & Admin Access
                  </div>
                  <div className="text-xs font-black text-white">
                    Classroom Gradebook & Knowledge Tracker
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Track all {profiles.length} students' answers, scores & unit mastery
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTeacherDashboard();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs border border-slate-900 shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all self-end sm:self-auto shrink-0"
              >
                <span>Open Teacher Portal</span>
              </button>
            </div>
          )}

          {/* Active Student Card */}
          <div className="rounded-2xl bg-gradient-to-r from-sky-50 to-indigo-50 border-2 border-slate-900/20 p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-14 h-14 rounded-2xl border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center justify-center text-white text-xl font-black shrink-0"
                  style={{ backgroundColor: activeProfile.profile?.avatar?.clothingColor || '#4f46e5' }}
                >
                  {activeProfile.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-300">
                      Active Profile
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      ID: {activeProfile.id.slice(0, 10)}
                    </span>
                  </div>

                  {editingName ? (
                    <form onSubmit={handleSaveName} className="flex items-center gap-2 mt-1.5">
                      <input
                        type="text"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="px-3 py-1 text-sm font-bold text-slate-900 bg-white border-2 border-indigo-600 rounded-xl focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="px-3 py-1 bg-indigo-600 text-white rounded-xl text-xs font-black border border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setNameInput(activeProfile.name);
                          setEditingName(false);
                        }}
                        className="px-2 py-1 text-xs text-slate-600 hover:text-slate-900"
                      >
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <div className="flex items-center gap-2 mt-1">
                      <h3 className="text-xl font-black text-slate-900 font-display">
                        {activeProfile.name}
                      </h3>
                      <button
                        onClick={() => {
                          setNameInput(activeProfile.name);
                          setEditingName(true);
                        }}
                        className="p-1 rounded-lg hover:bg-white text-slate-500 hover:text-indigo-600 transition-colors"
                        title="Edit Name"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    onClose();
                    onOpenMasteryShowcase();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Badges & Score</span>
                </button>

                {onOpenTeacherDashboard && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenTeacherDashboard();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center gap-1.5 cursor-pointer transition-all"
                    title="Open Teacher Marina's Classroom Gradebook & Knowledge Tracker"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
                    <span>Teacher Portal</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Switch Profiles List */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-4 h-4 text-indigo-600" />
                <span>All Registered Students ({profiles.length})</span>
              </h4>
              <span className="text-xs text-slate-500 font-medium">
                Click any profile to load their individual scores
              </span>
            </div>

            <div className="space-y-2.5">
              {profiles.map((p) => {
                const isActive = p.id === activeProfile.id;

                return (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border-2 transition-all ${
                      isActive
                        ? 'bg-indigo-50/70 border-indigo-600 shadow-[0_3px_0_0_#4338ca]'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl border border-slate-900 flex items-center justify-center text-white font-black text-sm shrink-0"
                        style={{ backgroundColor: p.profile?.avatar?.clothingColor || '#6366f1' }}
                      >
                        {p.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-slate-900 font-display">
                            {p.name}
                          </span>
                          {isActive && (
                            <span className="text-[10px] font-black uppercase bg-indigo-600 text-white px-2 py-0.5 rounded-full">
                              Active
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-500 font-medium">
                          Created {new Date(p.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isActive ? (
                        <button
                          onClick={() => onSwitchProfile(p.id)}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs border border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer transition-all"
                        >
                          Switch
                        </button>
                      ) : (
                        <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Current</span>
                        </span>
                      )}

                      {/* Reset Scores confirmation */}
                      {confirmResetId === p.id ? (
                        <div className="flex items-center gap-1 bg-amber-50 p-1 rounded-lg border border-amber-300">
                          <span className="text-[10px] text-amber-900 font-bold px-1">Reset?</span>
                          <button
                            onClick={() => {
                              onResetProfile(p.id);
                              setConfirmResetId(null);
                            }}
                            className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-bold"
                          >
                            Yes
                          </button>
                          <button
                            onClick={() => setConfirmResetId(null)}
                            className="text-[10px] text-slate-600 px-1 font-bold"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmResetId(p.id)}
                          className="p-1.5 text-slate-400 hover:text-amber-700 rounded-lg hover:bg-amber-50 transition-colors"
                          title="Reset scores for this student"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Delete profile (disabled if only 1 profile) */}
                      {profiles.length > 1 && (
                        confirmDeleteId === p.id ? (
                          <div className="flex items-center gap-1 bg-rose-50 p-1 rounded-lg border border-rose-300">
                            <span className="text-[10px] text-rose-900 font-bold px-1">Delete?</span>
                            <button
                              onClick={() => {
                                onDeleteProfile(p.id);
                                setConfirmDeleteId(null);
                              }}
                              className="text-[10px] bg-rose-600 text-white px-2 py-0.5 rounded font-bold"
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-[10px] text-slate-600 px-1 font-bold"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(p.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                            title="Delete student profile"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Create New Profile Form */}
          <div className="rounded-2xl border-2 border-dashed border-slate-300 p-4 bg-slate-50/70">
            <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider mb-2 flex items-center gap-1.5">
              <UserPlus className="w-4 h-4 text-indigo-600" />
              <span>Add New Student Profile</span>
            </h4>
            <p className="text-xs text-slate-600 mb-3 font-medium">
              Create a fresh profile for another student in Teacher Marina&apos;s class. Each student starts with zero points and their own independent progress badges.
            </p>

            <form onSubmit={handleCreateNew} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Enter student full or first name (e.g., Elena, Marko)"
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                className="flex-1 px-3.5 py-2 text-xs sm:text-sm font-medium bg-white border-2 border-slate-300 rounded-xl focus:border-indigo-600 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!newStudentName.trim()}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center justify-center gap-1.5 cursor-pointer transition-all active:translate-y-0.5"
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Profile</span>
              </button>
            </form>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t-2 border-slate-100 mt-4 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            All student progress is isolated and saved in local storage.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all active:translate-y-0.5"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
