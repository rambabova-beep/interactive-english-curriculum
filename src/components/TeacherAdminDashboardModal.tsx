import React, { useState, useMemo } from 'react';
import {
  X,
  GraduationCap,
  Users,
  Search,
  Download,
  Printer,
  Sparkles,
  Trophy,
  Award,
  Star,
  CheckCircle2,
  AlertCircle,
  Eye,
  RotateCcw,
  BookOpen,
  Filter,
  ArrowUpDown,
  UserCheck,
  ChevronRight,
  MessageSquare,
  FileSpreadsheet,
  PlusCircle,
  Layers,
  HeartHandshake,
  Zap,
  Compass,
  Hourglass,
  Building2,
  Palette,
  Mail,
  Check,
  Tag,
  Clock,
  Info,
  ExternalLink,
  ClipboardList,
  Trash2,
  Calendar,
  Send,
} from 'lucide-react';
import { UserProfileAccount, UnitBadgeStatus, OverallMastery, ActivityScores, StudentProfile } from '../types';
import { AvatarSvg } from './AvatarSvg';
import { calculateUnitBadges, calculateOverallMastery } from '../utils/progressBadges';
import {
  saveTeacherFeedback,
  downloadStudentsCsv,
  seedDemoStudents,
  resetProfileScores,
} from '../utils/userProfilesStorage';
import {
  loadFormSubmissions,
  deleteFormSubmission,
  downloadSubmissionsCsv,
  CURRICULUM_FORMS_REGISTRY,
  FormSubmissionRecord,
} from '../utils/formSubmissionsLog';

interface TeacherAdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  profiles: UserProfileAccount[];
  activeProfile: UserProfileAccount;
  onSwitchProfile: (userId: string) => void;
  onCreateProfile: (name: string) => void;
  onDeleteProfile: (userId: string) => void;
  onResetProfile: (userId: string) => void;
  onRefreshProfiles: () => void;
}

type FilterTier = 'all' | 'high' | 'medium' | 'low';
type SortOption = 'mastery_desc' | 'mastery_asc' | 'name_asc' | 'last_active';

export const TeacherAdminDashboardModal: React.FC<TeacherAdminDashboardModalProps> = ({
  isOpen,
  onClose,
  profiles,
  activeProfile,
  onSwitchProfile,
  onCreateProfile,
  onDeleteProfile,
  onResetProfile,
  onRefreshProfiles,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTier, setFilterTier] = useState<FilterTier>('all');
  const [sortOption, setSortOption] = useState<SortOption>('mastery_desc');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(activeProfile?.id || null);

  // Top view tab: Student Roster vs Google Forms Submissions
  const [activeTab, setActiveTab] = useState<'roster' | 'forms'>('roster');
  // Responsive subtab for mobile & constrained viewports (Roster list vs Student Deep Dive)
  const [mobileSubTab, setMobileSubTab] = useState<'roster' | 'inspector'>('roster');
  const [submissions, setSubmissions] = useState<FormSubmissionRecord[]>(() => loadFormSubmissions());
  const [formSearchQuery, setFormSearchQuery] = useState('');
  const [formUnitFilter, setFormUnitFilter] = useState<string>('all');

  // Teacher feedback editing state
  const [teacherNoteInput, setTeacherNoteInput] = useState('');
  const [teacherRatingInput, setTeacherRatingInput] = useState<number>(5);
  const [teacherTagsInput, setTeacherTagsInput] = useState<string[]>([]);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);
  const [newTagInput, setNewTagInput] = useState('');
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null);

  // Reload latest form submissions whenever modal opens
  React.useEffect(() => {
    if (isOpen) {
      setSubmissions(loadFormSubmissions());
    }
  }, [isOpen]);

  // Calculate badges and mastery for all student profiles with complete defensive fallbacks
  const studentStats = useMemo(() => {
    if (!profiles || !Array.isArray(profiles) || profiles.length === 0) return [];
    return profiles
      .filter((p) => Boolean(p && typeof p === 'object' && p.id))
      .map((p) => {
        const safeScores = p.scores || ({} as ActivityScores);
        const safeUnitScores = p.unitScores || {};
        const safeProfile: StudentProfile = p.profile || {
          name: p.name || 'Student',
          dominantTrait: 'cheerful',
          justification: 'Dedicated learner participating in classroom exercises.',
          avatar: {
            skinTone: '#ffd1b3',
            hairStyle: 'straight',
            hairColor: '#1c1917',
            trait: 'cheerful',
            clothingColor: '#0284c7',
            hasGlasses: false,
          },
          unit2Reflection: { habits: ['', '', ''], rightNow: ['', '', ''] },
          unit3Reflection: { completion1: '', completion2: '', extensionText: '' },
        };
        const badges = calculateUnitBadges(safeScores, safeUnitScores, safeProfile, p.activeUnitId);
        const mastery = calculateOverallMastery(badges);
        return {
          account: p,
          badges,
          mastery,
        };
      });
  }, [profiles]);

  // Selected student record
  const selectedStudent = useMemo(() => {
    if (studentStats.length === 0) return null;
    if (!selectedStudentId) return studentStats[0];
    return studentStats.find((s) => s.account.id === selectedStudentId) || studentStats[0];
  }, [selectedStudentId, studentStats]);

  // Sync selected student ID if current ID becomes invalid
  React.useEffect(() => {
    if (studentStats.length > 0) {
      if (!selectedStudentId || !studentStats.some((s) => s.account.id === selectedStudentId)) {
        setSelectedStudentId(studentStats[0].account.id);
      }
    }
  }, [studentStats, selectedStudentId]);

  // Sync teacher note input when selected student changes
  React.useEffect(() => {
    if (selectedStudent) {
      setTeacherNoteInput(selectedStudent.account.teacherNote || '');
      setTeacherRatingInput(selectedStudent.account.teacherRating || 5);
      setTeacherTagsInput(selectedStudent.account.teacherTags || []);
      setNoteSavedFeedback(false);
    }
  }, [selectedStudent]);

  // Class-wide Aggregate Metrics
  const classSummary = useMemo(() => {
    if (studentStats.length === 0) {
      return {
        totalStudents: 0,
        averageMastery: 0,
        averagePoints: 0,
        totalMasteredBadges: 0,
        topUnit: 'Unit 1',
        weakestUnit: 'Unit 5',
      };
    }

    const totalStudents = studentStats.length;
    const avgMastery = Math.round(
      studentStats.reduce((sum, s) => sum + s.mastery.percentage, 0) / totalStudents
    );
    const avgPoints = Math.round(
      studentStats.reduce((sum, s) => sum + s.mastery.totalPoints, 0) / totalStudents
    );

    let totalMasteredBadges = 0;
    const unitCompletionCounts: Record<string, number> = {
      unit1: 0,
      unit2: 0,
      unit3: 0,
      unit4: 0,
      unit5: 0,
      unit6: 0,
      unit7: 0,
      unit9: 0,
      unitRevision: 0,
    };

    studentStats.forEach((s) => {
      s.badges.forEach((b) => {
        if (b.tokenAwarded) {
          totalMasteredBadges++;
          unitCompletionCounts[b.unitId] = (unitCompletionCounts[b.unitId] || 0) + 1;
        }
      });
    });

    const sortedUnits = Object.entries(unitCompletionCounts).sort((a, b) => b[1] - a[1]);
    const topUnitId = sortedUnits[0]?.[0] || 'unit1';
    const weakestUnitId = sortedUnits[sortedUnits.length - 1]?.[0] || 'unit5';

    const unitTitles: Record<string, string> = {
      unit1: 'Unit 1: Personality & Appearance',
      unit2: 'Unit 2: Habit Patterns & Rules',
      unit3: 'Unit 3: Friendship Dynamics',
      unit4: 'Unit 4: Describing People',
      unit5: 'Unit 5: Time Indicators & Tenses',
      unit6: 'Unit 6: City Skies & Social Dialogue',
      unit7: 'Unit 7: Personality Portraits',
      unit9: 'Unit 1 Lesson 9: Invitations & Register',
      unitRevision: 'Lessons 1–17 Milestone Exam & Portfolio',
    };

    return {
      totalStudents,
      averageMastery: avgMastery,
      averagePoints: avgPoints,
      totalMasteredBadges,
      topUnit: unitTitles[topUnitId] || topUnitId,
      weakestUnit: unitTitles[weakestUnitId] || weakestUnitId,
    };
  }, [studentStats]);

  // Filter and Sort Students with zero chance of undefined crashes
  const filteredStudents = useMemo(() => {
    let list = studentStats.filter((s) => {
      const studentName = s?.account?.name || '';
      const dominantTrait = s?.account?.profile?.dominantTrait || '';
      const teacherNote = s?.account?.teacherNote || '';
      const q = searchQuery.toLowerCase().trim();

      const matchesSearch =
        !q ||
        studentName.toLowerCase().includes(q) ||
        dominantTrait.toLowerCase().includes(q) ||
        teacherNote.toLowerCase().includes(q);

      if (!matchesSearch) return false;

      if (filterTier === 'high') return s.mastery.percentage >= 80;
      if (filterTier === 'medium') return s.mastery.percentage >= 50 && s.mastery.percentage < 80;
      if (filterTier === 'low') return s.mastery.percentage < 50;
      return true;
    });

    list.sort((a, b) => {
      if (sortOption === 'mastery_desc') return b.mastery.percentage - a.mastery.percentage;
      if (sortOption === 'mastery_asc') return a.mastery.percentage - b.mastery.percentage;
      if (sortOption === 'name_asc') return (a.account?.name || '').localeCompare(b.account?.name || '');
      if (sortOption === 'last_active') return (b.account?.lastActiveAt || 0) - (a.account?.lastActiveAt || 0);
      return 0;
    });

    return list;
  }, [studentStats, searchQuery, filterTier, sortOption]);

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      const matchSearch =
        !formSearchQuery.trim() ||
        sub.studentName.toLowerCase().includes(formSearchQuery.toLowerCase()) ||
        sub.unitTitle.toLowerCase().includes(formSearchQuery.toLowerCase()) ||
        (sub.productionText && sub.productionText.toLowerCase().includes(formSearchQuery.toLowerCase()));

      const matchUnit =
        formUnitFilter === 'all' || sub.unitId === formUnitFilter;

      return matchSearch && matchUnit;
    });
  }, [submissions, formSearchQuery, formUnitFilter]);

  const handleSaveTeacherNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    saveTeacherFeedback(selectedStudent.account.id, teacherNoteInput, teacherRatingInput, teacherTagsInput);
    onRefreshProfiles();
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 3000);
  };

  const handleAddTag = (tag: string) => {
    const clean = tag.trim();
    if (clean && !teacherTagsInput.includes(clean)) {
      setTeacherTagsInput([...teacherTagsInput, clean]);
    }
    setNewTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTeacherTagsInput(teacherTagsInput.filter((t) => t !== tagToRemove));
  };

  const handleSeedDemoClass = () => {
    seedDemoStudents();
    onRefreshProfiles();
  };

  const handleExportCsv = () => {
    downloadStudentsCsv(profiles || []);
  };

  const handleDeleteSubmission = (id: string) => {
    const updated = deleteFormSubmission(id);
    setSubmissions(updated);
  };

  const handleExportSubmissionsCsv = () => {
    downloadSubmissionsCsv(filteredSubmissions);
  };

  const handlePrint = () => {
    window.print();
  };

  const getUnitIcon = (unitId: string) => {
    switch (unitId) {
      case 'unit1':
        return Sparkles;
      case 'unit2':
        return Zap;
      case 'unit3':
        return HeartHandshake;
      case 'unit4':
        return Compass;
      case 'unit5':
        return Hourglass;
      case 'unit6':
        return Building2;
      case 'unit7':
        return Palette;
      case 'unit9':
        return Mail;
      case 'unitRevision':
        return Trophy;
      default:
        return Palette;
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-dashboard-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-6xl bg-white rounded-[28px] border-3 border-slate-900 shadow-[0_16px_0_0_#0f172a] overflow-hidden my-auto h-[92vh] max-h-[95vh] flex flex-col">
        {/* Top Teacher Navigation & Header */}
        <div className="bg-linear-to-r from-slate-900 via-indigo-950 to-blue-950 text-white p-5 sm:p-6 border-b-3 border-slate-900 shrink-0">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {/* Illustrated Teacher Marina Icon */}
              <div className="relative w-12 h-12 rounded-2xl bg-amber-300 border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] flex items-center justify-center shrink-0 overflow-hidden">
                <GraduationCap className="w-7 h-7 text-slate-950" />
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border border-slate-950 rounded-full" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase text-amber-300 tracking-wider font-display">
                    Teacher & Admin Portal
                  </span>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-emerald-400/30">
                    Live Gradebook
                  </span>
                </div>
                <h2
                  id="teacher-dashboard-modal-title"
                  className="text-xl sm:text-2xl font-black text-white font-display tracking-tight flex items-center gap-2"
                >
                  <span>Classroom Knowledge & Student Mastery Tracker</span>
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Lead Instructor: <strong className="text-white">Teacher Marina</strong> (rambabova@gmail.com) • Gateway B1+ Curriculum
                </p>
              </div>
            </div>

            {/* Top Quick Actions */}
            <div className="flex items-center gap-2 flex-wrap self-end md:self-auto">
              <button
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
                title="Download full gradebook spreadsheet in CSV format"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
                title="Print class summary report"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Report</span>
              </button>

              <button
                onClick={handleSeedDemoClass}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
                title="Populate/refresh full Gateway B1+ classroom roster with test scores and reflections"
              >
                <Users className="w-3.5 h-3.5" />
                <span>{(profiles?.length || 0) <= 1 ? 'Load Class Roster' : 'Reload Class'}</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] cursor-pointer transition-colors"
                aria-label="Close teacher portal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Aggregate Performance Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3">
              <div className="text-[10px] font-black uppercase text-indigo-200 tracking-wider flex items-center gap-1">
                <Users className="w-3 h-3 text-indigo-300" />
                <span>Enrolled Students</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-display mt-0.5">
                {classSummary.totalStudents} <span className="text-xs font-semibold text-slate-300">active</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3">
              <div className="text-[10px] font-black uppercase text-emerald-200 tracking-wider flex items-center gap-1">
                <Trophy className="w-3 h-3 text-emerald-300" />
                <span>Class Average</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-emerald-300 font-display mt-0.5">
                {classSummary.averageMastery}%{' '}
                <span className="text-xs font-semibold text-slate-300">({classSummary.averagePoints} pts)</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3">
              <div className="text-[10px] font-black uppercase text-amber-200 tracking-wider flex items-center gap-1">
                <Award className="w-3 h-3 text-amber-300" />
                <span>Badges Awarded</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-amber-300 font-display mt-0.5">
                {classSummary.totalMasteredBadges}{' '}
                <span className="text-xs font-semibold text-slate-300">tokens earned</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3">
              <div className="text-[10px] font-black uppercase text-rose-200 tracking-wider flex items-center gap-1">
                <AlertCircle className="w-3 h-3 text-rose-300" />
                <span>Reinforcement Focus</span>
              </div>
              <div className="text-xs sm:text-sm font-black text-rose-200 truncate mt-1" title={classSummary.weakestUnit}>
                {classSummary.weakestUnit}
              </div>
            </div>
          </div>
        </div>

        {/* Top Mode Navigation Tabs */}
        <div className="bg-slate-900 border-b-2 border-slate-950 px-4 sm:px-6 flex items-center justify-between gap-3 overflow-x-auto shrink-0 py-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('roster')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black border-2 cursor-pointer transition-all ${
                activeTab === 'roster'
                  ? 'bg-amber-300 text-slate-950 border-slate-900 shadow-[0_3px_0_0_#000]'
                  : 'bg-slate-800 text-slate-300 border-transparent hover:bg-slate-700 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Student Roster & Gradebook ({studentStats.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('forms')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black border-2 cursor-pointer transition-all ${
                activeTab === 'forms'
                  ? 'bg-amber-300 text-slate-950 border-slate-900 shadow-[0_3px_0_0_#000]'
                  : 'bg-slate-800 text-slate-300 border-transparent hover:bg-slate-700 hover:text-white'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Google Forms & Submitted Entries ({submissions.length})</span>
            </button>
          </div>

          {activeTab === 'forms' && (
            <button
              onClick={handleExportSubmissionsCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs border-2 border-slate-900 shadow-[0_2px_0_0_#000] cursor-pointer transition-all shrink-0"
              title="Download all form submissions to CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Form Entries CSV</span>
            </button>
          )}
        </div>

        {activeTab === 'roster' ? (
          <>
            {/* Search, Filters, and Controls Bar */}
            <div className="bg-slate-50 border-b-2 border-slate-200 p-3 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-3 shrink-0">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student by name, trait or notes..."
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium placeholder-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filters & Sorters */}
          <div className="flex items-center gap-2 flex-wrap w-full md:w-auto justify-start md:justify-end">
            <div className="flex items-center gap-1 bg-white border-2 border-slate-900 rounded-xl p-1 shadow-2xs">
              <button
                onClick={() => setFilterTier('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-colors ${
                  filterTier === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                All ({studentStats.length})
              </button>
              <button
                onClick={() => setFilterTier('high')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-colors ${
                  filterTier === 'high'
                    ? 'bg-emerald-600 text-white'
                    : 'text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                Mastered (≥80%)
              </button>
              <button
                onClick={() => setFilterTier('medium')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-colors ${
                  filterTier === 'medium'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-amber-700 hover:bg-amber-50'
                }`}
              >
                Progressing (50-79%)
              </button>
              <button
                onClick={() => setFilterTier('low')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-colors ${
                  filterTier === 'low'
                    ? 'bg-rose-600 text-white'
                    : 'text-rose-700 hover:bg-rose-50'
                }`}
              >
                Needs Review (&lt;50%)
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="bg-white border-2 border-slate-900 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-2xs"
              >
                <option value="mastery_desc">Highest Mastery</option>
                <option value="mastery_asc">Lowest Mastery</option>
                <option value="name_asc">Name (A-Z)</option>
                <option value="last_active">Most Recently Active</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile & Constrained Viewport Sub-tab Switcher */}
        <div className="lg:hidden flex items-center bg-slate-100 p-1.5 border-b-2 border-slate-200 gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSubTab('roster')}
            className={`flex-1 py-1.5 px-2 text-xs font-black rounded-lg transition-all cursor-pointer ${
              mobileSubTab === 'roster'
                ? 'bg-white text-slate-900 shadow-xs border border-slate-300'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Student Roster ({filteredStudents.length})
          </button>
          <button
            type="button"
            onClick={() => setMobileSubTab('inspector')}
            className={`flex-1 py-1.5 px-2 text-xs font-black rounded-lg transition-all cursor-pointer ${
              mobileSubTab === 'inspector'
                ? 'bg-white text-slate-900 shadow-xs border border-slate-300'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Student Details ({selectedStudent?.account.name || 'Deep Dive'})
          </button>
        </div>

        {/* Main Body: Split View - Left: Roster Table / Right: Student Deep Dive */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-0">
          {/* Left Column: Student Roster Gradebook Table (7 cols on lg) */}
          <div className={`lg:col-span-7 border-r-0 lg:border-r-2 border-slate-200 overflow-y-auto p-4 sm:p-5 space-y-3 ${mobileSubTab === 'inspector' ? 'hidden lg:block' : 'block'}`}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black uppercase text-slate-500 tracking-wider">
                Student Roster ({filteredStudents.length})
              </span>
              <span className="text-[11px] font-semibold text-slate-400">
                Click any row to inspect complete exercise answers
              </span>
            </div>

            {filteredStudents.length === 0 ? (
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-6 sm:p-8 text-center space-y-3">
                <Users className="w-8 h-8 text-slate-400 mx-auto" />
                <div>
                  <p className="text-sm font-black text-slate-700">No students found matching your search filter.</p>
                  <p className="text-xs text-slate-400 mt-0.5">Clear search or click below to reload the Gateway B1+ class roster.</p>
                </div>
                <button
                  type="button"
                  onClick={handleSeedDemoClass}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[0_3px_0_0_#0f172a] cursor-pointer transition-all"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Populate Gateway B1+ Class Roster</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredStudents.map(({ account, badges, mastery }) => {
                  const isSelected = selectedStudent?.account.id === account.id;
                  const isActiveNow = activeProfile?.id === account.id;

                  return (
                    <div
                      key={account.id}
                      onClick={() => {
                        setSelectedStudentId(account.id);
                        setMobileSubTab('inspector');
                      }}
                      className={`relative p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-indigo-50/80 border-indigo-600 shadow-[0_4px_0_0_#4f46e5]'
                          : 'bg-white border-slate-900/20 hover:border-slate-900/60 hover:bg-slate-50/60 shadow-2xs'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        {/* Student Avatar + Identity */}
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-11 h-11 rounded-full border-2 border-slate-900 bg-amber-100 overflow-hidden shrink-0 shadow-2xs">
                            <AvatarSvg config={account.profile?.avatar} className="w-full h-full" />
                            {isActiveNow && (
                              <div
                                className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-white rounded-full border border-slate-900 flex items-center justify-center text-[9px] font-black"
                                title="Currently loaded student"
                              >
                                ✓
                              </div>
                            )}
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-black text-slate-900 truncate font-display">
                                {account.name}
                              </h3>
                              {isActiveNow && (
                                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full border border-emerald-300 shrink-0">
                                  Current Active
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded-md bg-indigo-100 text-indigo-800 border border-indigo-200">
                                {account.profile?.dominantTrait || 'Student'}
                              </span>
                              <span className="text-[10px] font-medium text-slate-400">
                                Active {new Date(account.lastActiveAt || Date.now()).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Mastery Score & Badges Summary */}
                        <div className="flex items-center gap-3 shrink-0 text-right">
                          <div>
                            <div className="flex items-center justify-end gap-1.5">
                              <span className="text-sm font-black text-slate-900 font-display">
                                {mastery.percentage}%
                              </span>
                              <span className="text-[10px] font-bold text-slate-500">
                                ({mastery.totalPoints} pts)
                              </span>
                            </div>

                            {/* Mini progress bar */}
                            <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden mt-1 border border-slate-300">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  mastery.percentage >= 80
                                    ? 'bg-emerald-500'
                                    : mastery.percentage >= 50
                                    ? 'bg-amber-400'
                                    : 'bg-rose-500'
                                }`}
                                style={{ width: `${Math.min(100, mastery.percentage)}%` }}
                              />
                            </div>
                          </div>

                          {/* Quick Badge Tokens Ribbon */}
                          <div className="hidden sm:flex items-center gap-1 bg-slate-100 border border-slate-200 px-2 py-1 rounded-xl">
                            {badges.map((b) => (
                              <span
                                key={b.unitId}
                                className={`text-xs ${
                                  b.tokenAwarded
                                    ? 'opacity-100 scale-110 drop-shadow-xs'
                                    : b.score > 0
                                    ? 'opacity-60 grayscale-50'
                                    : 'opacity-20 grayscale'
                                }`}
                                title={`${b.unitTitle}: ${b.score}/${b.maxScore} (${b.percentage}%) - ${
                                  b.tokenAwarded ? 'Token Awarded' : 'In Progress'
                                }`}
                              >
                                {b.tokenEmoji}
                              </span>
                            ))}
                          </div>

                          <Eye className={`w-4 h-4 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                        </div>
                      </div>

                      {/* Teacher Note preview if any */}
                      {account.teacherNote && (
                        <div className="mt-2 text-[11px] font-medium text-slate-600 bg-amber-50 border border-amber-200/80 rounded-xl px-2.5 py-1 flex items-center gap-1.5">
                          <MessageSquare className="w-3 h-3 text-amber-600 shrink-0" />
                          <span className="truncate italic">"{account.teacherNote}"</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Selected Student Deep Dive Knowledge Inspector (5 cols on lg) */}
          <div className={`lg:col-span-5 bg-slate-50/60 overflow-y-auto p-4 sm:p-5 flex flex-col space-y-4 ${mobileSubTab === 'roster' ? 'hidden lg:flex' : 'flex'}`}>
            {selectedStudent ? (
              <>
                {/* Back to roster on mobile */}
                <button
                  type="button"
                  onClick={() => setMobileSubTab('roster')}
                  className="lg:hidden inline-flex items-center gap-1 text-xs font-black text-indigo-700 hover:text-indigo-900 pb-1 cursor-pointer"
                >
                  ← Back to Student Roster
                </button>

                {/* Student Header Card */}
                <div className="bg-white border-2 border-slate-900 rounded-2xl p-4 shadow-[0_4px_0_0_#0f172a]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl border-2 border-slate-900 bg-amber-100 overflow-hidden shrink-0 shadow-2xs">
                        <AvatarSvg config={selectedStudent.account.profile?.avatar} className="w-full h-full" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-base sm:text-lg font-black text-slate-900 font-display">
                            {selectedStudent.account.name}
                          </h3>
                          <span className="text-xs">{selectedStudent.mastery.rankEmoji}</span>
                        </div>
                        <span className="text-xs font-extrabold text-indigo-700 font-display">
                          {selectedStudent.mastery.rankTitle}
                        </span>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          Student ID: <code className="font-mono text-[9px] bg-slate-100 px-1 py-0.5 rounded">{selectedStudent.account.id.slice(0, 16)}</code>
                        </div>
                      </div>
                    </div>

                    {/* Switch to this student button */}
                    <button
                      onClick={() => {
                        onSwitchProfile(selectedStudent.account.id);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
                      title="Load this student's view and continue learning"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>View as Student</span>
                    </button>
                  </div>

                  {/* Trait & Self-Justification */}
                  <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed bg-slate-50/80 rounded-xl p-2.5 border border-slate-200">
                    <span className="font-black text-slate-800 uppercase tracking-wider text-[10px] block mb-0.5">
                      Dominant Trait: {selectedStudent.account.profile?.dominantTrait || 'Dedicated Learner'}
                    </span>
                    <p className="italic">
                      "{selectedStudent.account.profile?.justification || 'No justification provided yet.'}"
                    </p>
                  </div>
                </div>

                {/* Unit-by-Unit Knowledge Breakdown */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-slate-700 tracking-wider">
                      Unit Knowledge & Scores
                    </span>
                    <span className="text-[11px] font-bold text-indigo-600">
                      {selectedStudent.mastery.totalPoints} / {selectedStudent.mastery.maxPossiblePoints} Points ({selectedStudent.mastery.percentage}%)
                    </span>
                  </div>

                  {selectedStudent.badges.map((badge) => {
                    const Icon = getUnitIcon(badge.unitId);
                    return (
                      <div
                        key={badge.unitId}
                        className={`p-3 rounded-2xl border-2 transition-all ${
                          badge.tokenAwarded
                            ? 'bg-amber-50/50 border-amber-400 shadow-2xs'
                            : badge.score > 0
                            ? 'bg-white border-slate-900/30'
                            : 'bg-white/60 border-slate-200 opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div
                              className={`w-7 h-7 rounded-xl border border-slate-900 flex items-center justify-center shrink-0 ${
                                badge.tokenAwarded ? 'bg-amber-300 text-amber-950' : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-xs font-black text-slate-900 truncate">
                                {badge.unitTitle}
                              </h4>
                              <div className="text-[10px] text-slate-500 flex items-center gap-1">
                                <span>Token:</span>
                                <span className="font-bold text-slate-700">{badge.tokenName} {badge.tokenEmoji}</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="text-xs font-black text-slate-900">
                              {badge.score}/{badge.maxScore}
                            </span>
                            <span
                              className={`block text-[9px] font-black uppercase tracking-wider ${
                                badge.tokenAwarded ? 'text-emerald-700' : 'text-slate-500'
                              }`}
                            >
                              {badge.percentage}%
                            </span>
                          </div>
                        </div>

                        {/* Exercise level progress items */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2.5 pt-2 border-t border-slate-100">
                          {badge.exercises.map((ex) => (
                            <div
                              key={ex.id}
                              className="text-[11px] bg-white/80 border border-slate-200 rounded-lg px-2 py-1 flex items-center justify-between"
                            >
                              <span className="text-slate-600 truncate mr-1">{ex.title}</span>
                              <span
                                className={`font-mono font-bold shrink-0 ${
                                  ex.completed ? 'text-emerald-600' : 'text-slate-400'
                                }`}
                              >
                                {ex.score}/{ex.total} {ex.completed ? '✓' : ''}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Teacher Pedagogical Assessment & Private Feedback Form */}
                <div className="bg-white border-2 border-slate-900 rounded-2xl p-4 shadow-[0_4px_0_0_#0f172a]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black uppercase text-indigo-700 tracking-wider flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4" />
                      Teacher Notes & Assessment
                    </span>
                    {noteSavedFeedback && (
                      <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-300 animate-in fade-in">
                        ✓ Assessment Saved!
                      </span>
                    )}
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <span className="text-[11px] font-bold text-slate-600 mr-1">Rating:</span>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setTeacherRatingInput(star)}
                        className="cursor-pointer transition-transform hover:scale-110 p-0.5"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            star <= teacherRatingInput
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-[10px] font-bold text-slate-500 ml-1">
                      ({teacherRatingInput} / 5 stars)
                    </span>
                  </div>

                  {/* Quick Tags */}
                  <div className="mb-2.5">
                    <span className="text-[11px] font-bold text-slate-600 block mb-1">
                      Teacher Tags:
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                      {teacherTagsInput.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1 text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-md px-2 py-0.5"
                        >
                          <span>{t}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(t)}
                            className="text-indigo-400 hover:text-indigo-700"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>

                    {/* Pre-made tag pills to click */}
                    <div className="flex items-center gap-1 flex-wrap">
                      {['Grammar Ace', 'Needs Tense Review', 'Oral Fluency Strong', 'Homework Complete', 'Ready for B2'].map(
                        (tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => handleAddTag(tag)}
                            className="text-[9px] font-extrabold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded px-1.5 py-0.5 cursor-pointer transition-colors"
                          >
                            + {tag}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <form onSubmit={handleSaveTeacherNote} className="space-y-2.5">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        Pedagogical Feedback & Learning Plan:
                      </label>
                      <textarea
                        rows={3}
                        value={teacherNoteInput}
                        onChange={(e) => setTeacherNoteInput(e.target.value)}
                        placeholder="e.g. Excellent work on personality adjectives. Needs more practice with for/since time indicators before Unit 5 quiz."
                        className="w-full p-2.5 text-xs bg-slate-50 border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium placeholder-slate-400"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      {/* Reset Scores Option for Student */}
                      {confirmResetId === selectedStudent.account.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onResetProfile(selectedStudent.account.id);
                              setConfirmResetId(null);
                              onRefreshProfiles();
                            }}
                            className="px-2 py-1 rounded-lg bg-rose-600 text-white font-black text-[10px] border border-slate-900 cursor-pointer"
                          >
                            Confirm Reset
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmResetId(null)}
                            className="px-2 py-1 rounded-lg bg-slate-200 text-slate-700 font-bold text-[10px]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmResetId(selectedStudent.account.id)}
                          className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reset Test Scores</span>
                        </button>
                      )}

                      <button
                        type="submit"
                        className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs border-2 border-slate-900 shadow-[0_2px_0_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all"
                      >
                        Save Assessment
                      </button>
                    </div>
                  </form>
                </div>
              </>
            ) : (
              <div className="text-center py-10 text-slate-400">
                <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-xs font-bold">Select a student from the roster to inspect knowledge</p>
              </div>
            )}
          </div>
        </div>
      </>
    ) : (
      /* Google Forms Hub & Form Submissions View */
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Informational Guidance Banner */}
        <div className="bg-linear-to-r from-blue-950 via-indigo-950 to-slate-900 rounded-2xl p-5 border-2 border-slate-900 text-white shadow-[0_4px_0_0_#0f172a]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold font-mono">
                <ClipboardList className="w-3.5 h-3.5" />
                Google Forms Submission System
              </div>
              <h3 className="text-lg sm:text-xl font-black font-display text-white">
                Live Form Submissions & Spreadsheet Records
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                When students complete lessons and submit the embedded Google Forms, submissions are transmitted directly to your official Google Forms account (<strong className="text-white">rambabova@gmail.com</strong>) and simultaneously mirrored here in this log for quick tracking, tallying, and offline grading.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3 text-center shrink-0 w-full sm:w-auto">
              <div className="text-2xl font-black text-amber-300 font-display">{submissions.length}</div>
              <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Total Form Entries</div>
            </div>
          </div>
        </div>

        {/* Section 1: Official Curriculum Google Forms Hub */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-indigo-600" />
                <span>Curriculum Google Forms Registry (5 Active Forms)</span>
              </h4>
              <p className="text-xs text-slate-500 font-medium">
                Direct one-click access to each form's Responses tab in Google Forms and linked Google Sheets.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {CURRICULUM_FORMS_REGISTRY.map((form) => (
              <div
                key={form.formId}
                className="bg-white rounded-2xl border-2 border-slate-900 p-4 shadow-[0_4px_0_0_#0f172a] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {form.unitId.toUpperCase()}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400 truncate max-w-[120px]" title={form.formId}>
                      ID: {form.formId.slice(0, 8)}...
                    </span>
                  </div>

                  <h5 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                    {form.unitTitle}
                  </h5>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {form.description}
                  </p>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 text-[11px] text-slate-600 font-medium">
                    <strong className="text-slate-900">Graded Tasks:</strong> {form.targetExercises}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-2">
                  <a
                    href={form.responsesEditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs border-2 border-slate-900 shadow-[0_2px_0_0_#000] hover:-translate-y-0.5 transition-all text-center"
                    title="Open Google Forms Response Dashboard & Sheets"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Google Responses</span>
                  </a>

                  <a
                    href={form.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border-2 border-slate-900 hover:-translate-y-0.5 transition-all"
                    title="Preview public submission form"
                  >
                    <span>Form</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Previous Form Submissions Table & Search */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 border-2 border-slate-900 p-3 sm:p-4 rounded-2xl shadow-2xs">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={formSearchQuery}
                onChange={(e) => setFormSearchQuery(e.target.value)}
                placeholder="Filter submissions by student name, unit, or reflection..."
                className="bg-white border-2 border-slate-900 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-medium w-full sm:w-72 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={formUnitFilter}
                onChange={(e) => setFormUnitFilter(e.target.value)}
                aria-label="Filter submissions by unit"
                className="bg-white border-2 border-slate-900 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="all">All Units ({submissions.length})</option>
                <option value="unit1">Unit 1: Lessons 1 & 2</option>
                <option value="unit3">Unit 1: Lesson 3</option>
                <option value="unit4">Unit 1: Lesson 4</option>
                <option value="unit5">Unit 2: Lessons 5 & 6</option>
                <option value="unit7">Lessons 7 & 8</option>
                <option value="unit9">Lessons 9 & 10 (Invitations)</option>
              </select>

              <button
                onClick={handleExportSubmissionsCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs border-2 border-slate-900 shadow-[0_2px_0_0_#000] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CSV</span>
              </button>
            </div>
          </div>

          {/* List of Previous Entries */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-black uppercase text-slate-500 tracking-wider">
                Logged Entries with Names & Results ({filteredSubmissions.length})
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                Sorted newest first
              </span>
            </div>

            {filteredSubmissions.length === 0 ? (
              <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center">
                <ClipboardList className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700">No form entries matching this criteria.</p>
                <p className="text-xs text-slate-400 mt-1">
                  When students click "Submit" on any unit summary tab, their entry will instantly register here!
                </p>
              </div>
            ) : (
              filteredSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-2xl border-2 border-slate-900 p-4 shadow-[0_3px_0_0_#0f172a] hover:shadow-[0_4px_0_0_#0f172a] transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    {/* Student & Unit Info */}
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 border-2 border-slate-900 flex items-center justify-center font-black font-display text-indigo-900 text-sm shrink-0 shadow-2xs">
                        {sub.studentName.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h5 className="text-sm font-black text-slate-900">
                            {sub.studentName}
                          </h5>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 border border-slate-300 text-slate-700">
                            {sub.unitTitle}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            {new Date(sub.timestamp).toLocaleString()}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">
                            Form ID: {sub.formId.slice(0, 10)}...
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Score & Action Buttons */}
                    <div className="flex items-center gap-3 self-end md:self-auto">
                      <div className="text-right">
                        <div className="text-sm sm:text-base font-black font-display text-slate-900">
                          {sub.totalPoints} / {sub.maxPoints} pts
                        </div>
                        <span
                          className={`inline-block text-[10px] font-black px-2 py-0.5 rounded-full border ${
                            sub.percentage >= 85
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : sub.percentage >= 65
                              ? 'bg-amber-100 text-amber-800 border-amber-300'
                              : 'bg-rose-100 text-rose-800 border-rose-300'
                          }`}
                        >
                          {sub.percentage}% Mastery
                        </span>
                      </div>

                      <button
                        onClick={() => handleDeleteSubmission(sub.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
                        title="Delete submission record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Breakdown & Production Work Details */}
                  <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <strong className="text-slate-800 font-bold block mb-0.5">Tasks Breakdown:</strong>
                      <span className="text-slate-600 font-medium">{sub.scoresSummary}</span>
                    </div>

                    {sub.productionText && (
                      <div className="bg-indigo-50/50 p-2.5 rounded-xl border border-indigo-100">
                        <strong className="text-indigo-900 font-bold block mb-0.5">Student Reflection / Production:</strong>
                        <span className="text-slate-700 italic line-clamp-2">{sub.productionText}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    )}

        {/* Footer info */}
        <div className="bg-slate-100 border-t-2 border-slate-200 px-5 py-2.5 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <div className="flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-indigo-600" />
            <span>All student progress and assessments are saved securely in browser storage.</span>
          </div>
          <button
            onClick={onClose}
            className="font-bold text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
