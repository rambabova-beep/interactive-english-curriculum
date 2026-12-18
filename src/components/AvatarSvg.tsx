import React from 'react';
import { AvatarConfig } from '../types';

interface AvatarSvgProps {
  config: AvatarConfig;
  className?: string;
  size?: number;
}

export const AvatarSvg: React.FC<AvatarSvgProps> = ({
  config,
  className = "w-48 h-48",
  size = 190
}) => {
  const safeConfig = config || {
    skinTone: '#e0ac69',
    hairStyle: 'curly',
    hairColor: '#1c1917',
    trait: 'cheerful',
    clothingColor: '#4f46e5',
    hasGlasses: false,
  };
  const {
    skinTone = '#e0ac69',
    hairStyle = 'curly',
    hairColor = '#1c1917',
    trait = 'cheerful',
    clothingColor = '#4f46e5',
    hasGlasses = false,
  } = safeConfig;

  // Mouth & eyebrow expressions
  let mouthSvg = (
    <path
      d="M 38 70 Q 50 78 62 70"
      stroke="#4a0404"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
  );
  let eyeLeft = <circle cx="38" cy="48" r="3.5" fill="#1e293b" />;
  let eyeRight = <circle cx="62" cy="48" r="3.5" fill="#1e293b" />;
  let eyebrows = (
    <>
      <path d="M 32 40 Q 40 38 45 42" stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 55 42 Q 60 38 68 40" stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  );
  let blush = null;

  if (trait === 'serious') {
    mouthSvg = (
      <line
        x1="40"
        y1="72"
        x2="60"
        y2="72"
        stroke="#4a0404"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    );
    eyebrows = (
      <>
        <line x1="33" y1="41" x2="45" y2="43" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
        <line x1="55" y1="43" x2="67" y2="41" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  } else if (trait === 'confident') {
    mouthSvg = (
      <path
        d="M 40 70 Q 52 76 60 68"
        stroke="#4a0404"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    );
    eyebrows = (
      <>
        <path d="M 33 39 Q 40 35 45 40" stroke="#334155" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 55 40 Q 60 35 67 39" stroke="#334155" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    );
  } else if (trait === 'shy') {
    mouthSvg = (
      <path
        d="M 42 72 Q 50 74 58 72"
        stroke="#4a0404"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    );
    blush = (
      <>
        <circle cx="32" cy="58" r="4.5" fill="#fda4af" opacity="0.65" />
        <circle cx="68" cy="58" r="4.5" fill="#fda4af" opacity="0.65" />
      </>
    );
  } else if (trait === 'creative') {
    mouthSvg = (
      <path
        d="M 39 69 Q 50 78 61 68"
        stroke="#4a0404"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    );
    // Wink right eye
    eyeRight = (
      <path
        d="M 59 48 Q 62 44 65 48"
        stroke="#1e293b"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    );
    eyebrows = (
      <>
        <path d="M 32 38 Q 40 34 45 38" stroke="#334155" strokeWidth="2" fill="none" />
        <path d="M 55 42 Q 60 39 68 42" stroke="#334155" strokeWidth="2" fill="none" />
      </>
    );
  }

  // Hair paths
  let hairSvg = null;
  if (hairStyle === 'straight') {
    hairSvg = (
      <path
        d="M 28 45 Q 26 20 50 18 Q 74 20 72 45 C 72 65 74 85 70 90 Q 66 70 66 40 Q 50 26 34 40 Q 34 70 30 90 C 26 85 28 65 28 45 Z"
        fill={hairColor}
      />
    );
  } else if (hairStyle === 'curly') {
    hairSvg = (
      <path
        d="M 25 45 C 20 30 30 15 50 15 C 70 15 80 30 75 45 C 80 55 75 70 72 75 C 70 60 70 35 50 30 C 30 35 30 60 28 75 C 25 70 20 55 25 45 Z"
        fill={hairColor}
      />
    );
  } else if (hairStyle === 'spiky') {
    hairSvg = (
      <path
        d="M 26 38 L 32 20 L 40 28 L 50 14 L 60 28 L 68 20 L 74 38 Q 50 24 26 38 Z"
        fill={hairColor}
      />
    );
  } else if (hairStyle === 'ponytail') {
    hairSvg = (
      <>
        <path
          d="M 28 42 Q 30 20 50 18 Q 70 20 72 42 Q 50 25 28 42 Z"
          fill={hairColor}
        />
        {/* Bun / ponytail to the side */}
        <circle cx="72" cy="24" r="10" fill={hairColor} />
      </>
    );
  }

  return (
    <svg
      id="avatar-svg-canvas"
      viewBox="0 0 100 100"
      className={className}
      style={{ width: size, height: size }}
      role="img"
      aria-label="Student profile avatar"
    >
      {/* Background circle */}
      <circle cx="50" cy="50" r="48" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />

      {/* Shoulders / Clothing */}
      <path
        d="M 20 100 C 20 85 32 82 50 82 C 68 82 80 85 80 100 Z"
        fill={clothingColor || '#4f46e5'}
      />
      {/* Neck */}
      <path d="M 42 74 L 42 88 L 58 88 L 58 74 Z" fill={skinTone} opacity="0.9" />

      {/* Head / Face */}
      <ellipse cx="50" cy="54" rx="24" ry="27" fill={skinTone} />

      {/* Features */}
      {blush}
      {eyebrows}
      {eyeLeft}
      {eyeRight}

      {/* Nose */}
      <path
        d="M 50 50 L 48 59 L 53 59"
        stroke="#9a3412"
        strokeWidth="1.5"
        fill="none"
        opacity="0.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Mouth */}
      {mouthSvg}

      {/* Glasses (optional) */}
      {hasGlasses && (
        <g stroke="#0f172a" strokeWidth="1.5" fill="none">
          <circle cx="38" cy="48" r="7.5" stroke="#0f172a" />
          <circle cx="62" cy="48" r="7.5" stroke="#0f172a" />
          <line x1="45.5" y1="48" x2="54.5" y2="48" />
        </g>
      )}

      {/* Hair */}
      {hairSvg}
    </svg>
  );
};
