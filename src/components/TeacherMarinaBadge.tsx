import React from 'react';
import { Star, Sparkles, GraduationCap, Users } from 'lucide-react';

interface TeacherMarinaBadgeProps {
  className?: string;
  onClick?: () => void;
  studentCount?: number;
}

export const TeacherMarinaBadge: React.FC<TeacherMarinaBadgeProps> = ({
  className = '',
  onClick,
  studentCount,
}) => {
  const isClickable = Boolean(onClick);

  return (
    <button
      type="button"
      id="teacher-marina-badge"
      onClick={onClick}
      disabled={!isClickable}
      className={`inline-flex items-center gap-2.5 bg-white/95 backdrop-blur-xs pl-1.5 pr-3 py-1.5 rounded-full border-2 border-slate-900 shadow-[0_4px_0_0_#0f172a] transition-all select-none text-left ${
        isClickable
          ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#0f172a] active:translate-y-0 active:shadow-[0_2px_0_0_#0f172a] hover:bg-amber-50/50 group'
          : ''
      } ${className}`}
      title={
        isClickable
          ? 'Teacher Marina • Click to Open Classroom Knowledge Tracker & Gradebook'
          : 'Teacher Marina • Lead English Language Instructor'
      }
    >
      {/* Illustrated Teacher Marina Avatar with Headphones */}
      <div className="relative w-9 h-9 rounded-full bg-linear-to-b from-amber-200 to-amber-300 border-2 border-slate-900 flex items-center justify-center shrink-0 overflow-hidden shadow-2xs group-hover:scale-105 transition-transform">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          {/* Hair background (back of hair/bun) */}
          <circle cx="24" cy="22" r="14" fill="#6B3012" />
          <path
            d="M10 24C10 16.268 16.268 10 24 10C31.732 10 38 16.268 38 24C38 27 36.5 30 35 32C33.5 28 32 23 24 23C16 23 14.5 28 13 32C11.5 30 10 27 10 24Z"
            fill="#8B4513"
          />

          {/* Neck & Shoulders */}
          <path d="M21 34H27V42H21V34Z" fill="#F7D0B2" />
          {/* Teacher Turtleneck/Blazer */}
          <path
            d="M14 44C14 38 19 36 24 36C29 36 34 38 34 44H14Z"
            fill="#2563EB"
            stroke="#0F172A"
            strokeWidth="1.5"
          />
          <path d="M22 36L24 39L26 36H22Z" fill="#FBBF24" />

          {/* Head & Face */}
          <ellipse cx="24" cy="25" rx="8" ry="9" fill="#FDE2C6" />

          {/* Cheeks */}
          <circle cx="19" cy="27" r="1.5" fill="#F472B6" opacity="0.6" />
          <circle cx="29" cy="27" r="1.5" fill="#F472B6" opacity="0.6" />

          {/* Eyes (friendly smiling eyes) */}
          <path
            d="M19 23.5C19.5 22.5 21 22.5 21.5 23.5"
            stroke="#0F172A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M26.5 23.5C27 22.5 28.5 22.5 29 23.5"
            stroke="#0F172A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Smile */}
          <path
            d="M21.5 28.5C22.5 30 25.5 30 26.5 28.5"
            stroke="#0F172A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Stylish front bangs */}
          <path
            d="M16 20C18 16 22 17 24 19C26 17 30 16 32 20C29 17.5 26 18 24 19C22 18 19 17.5 16 20Z"
            fill="#8B4513"
          />

          {/* DJ / Educational Over-Ear Headphones */}
          {/* Headband */}
          <path
            d="M13 22C13 15.5 17.5 11 24 11C30.5 11 35 15.5 35 22"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M15 20C15 16 18.5 12.5 24 12.5C29.5 12.5 33 16 33 20"
            stroke="#EC4899"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Left Ear Cushion */}
          <rect
            x="11"
            y="20"
            width="4"
            height="8"
            rx="2"
            fill="#EC4899"
            stroke="#0F172A"
            strokeWidth="1.5"
          />
          <rect x="12" y="22" width="2" height="4" rx="1" fill="#F472B6" />

          {/* Right Ear Cushion */}
          <rect
            x="33"
            y="20"
            width="4"
            height="8"
            rx="2"
            fill="#EC4899"
            stroke="#0F172A"
            strokeWidth="1.5"
          />
          <rect x="34" y="22" width="2" height="4" rx="1" fill="#F472B6" />

          {/* Headphone microphone wire */}
          <path
            d="M14 27C15 31 18 32 20 31.5"
            stroke="#0F172A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="20.5" cy="31.5" r="1" fill="#10B981" />
        </svg>

        {/* Small sparkling badge dot */}
        <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border border-slate-900 rounded-full" />
      </div>

      {/* Teacher Label with Star */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-black tracking-wider text-slate-900 uppercase font-display leading-tight group-hover:text-indigo-600 transition-colors">
            TEACHER MARINA
          </span>
          {/* Small Gold Star Badge */}
          <span
            className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-linear-to-b from-amber-300 to-amber-400 border border-slate-900 shadow-2xs shrink-0"
            aria-label="Certified Instructor Star"
          >
            <Star className="w-2.5 h-2.5 text-amber-900 fill-amber-900" />
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-widest leading-none">
            Admin & Gradebook
          </span>
          {studentCount !== undefined && (
            <span className="text-[9px] font-mono font-bold bg-indigo-100 text-indigo-800 px-1.5 py-0.2 rounded-full border border-indigo-200">
              {studentCount} {studentCount === 1 ? 'student' : 'students'}
            </span>
          )}
        </div>
      </div>
    </button>
  );
};
