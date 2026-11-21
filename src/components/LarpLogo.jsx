import React from 'react';

/**
 * Razor-Sharp Goal-Focused LARP Logo
 * Features:
 * - Precision target reticle & goal bullseye (Goal-Focused, Hitting the Mark)
 * - Sharp geometric directional arrow / stylized 'L' cutting into the center
 * - High-contrast neo-geometric angles with laser focus crosshairs
 */
export default function LarpLogo({ size = 42, className = '' }) {
  return (
    <div 
      className={`relative flex items-center justify-center rounded-xl bg-larp-ink dark:bg-black border-2 border-larp-ink dark:border-white shadow-neo-sm transition-transform duration-200 group-hover:scale-105 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 48 48" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full p-1"
      >
        <defs>
          {/* Laser Goal Gradient */}
          <linearGradient id="goalGrad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4B72" />
            <stop offset="0.5" stopColor="#FF7A00" />
            <stop offset="1" stopColor="#FFD200" />
          </linearGradient>

          {/* Sharp Steel / Neon Glow */}
          <linearGradient id="arrowGrad" x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E2E8F0" />
          </linearGradient>

          {/* Core Target Glow filter */}
          <filter id="laserGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="glow" />
            <feComposite in="SourceGraphic" in2="glow" operator="over" />
          </filter>
        </defs>

        {/* 1. Precision Corner Target Brackets (Camera / HUD Goal Lock) */}
        <path d="M 10 16 L 10 10 L 16 10" stroke="#FF7A00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        <path d="M 32 10 L 38 10 L 38 16" stroke="#FF7A00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        <path d="M 10 32 L 10 38 L 16 38" stroke="#FF7A00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        <path d="M 38 32 L 38 38 L 32 38" stroke="#FF7A00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />

        {/* 2. Concentric Goal Rings (The Target / Bullseye) */}
        <circle cx="24" cy="24" r="13" stroke="url(#goalGrad)" strokeWidth="1.8" strokeDasharray="3 2" opacity="0.75" />
        <circle cx="24" cy="24" r="7.5" stroke="url(#goalGrad)" strokeWidth="2" opacity="0.9" />

        {/* 3. Crosshair Axis Ticks (Laser Alignment) */}
        <line x1="24" y1="7" x2="24" y2="11" stroke="#FFD200" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="37" x2="24" y2="41" stroke="#FFD200" strokeWidth="2" strokeLinecap="round" />
        <line x1="7" y1="24" x2="11" y2="24" stroke="#FFD200" strokeWidth="2" strokeLinecap="round" />
        <line x1="37" y1="24" x2="41" y2="24" stroke="#FFD200" strokeWidth="2" strokeLinecap="round" />

        {/* 4. Sharp Razor-Slanted Geometric 'L' Arrow striking dead-center at the bullseye */}
        {/* Dynamic faceted arrow: forms a razor-sharp modern L that locks onto the target */}
        <path 
          d="M 14 13 L 23 22 L 23 29 L 34 29 L 36 25 L 30 25 L 20 15 L 14 13 Z" 
          fill="url(#arrowGrad)"
          stroke="#0F172A"
          strokeWidth="1.2"
        />

        {/* 5. Razor Dart Head piercing into bullseye */}
        <polygon 
          points="24,24 18,18 25,19" 
          fill="#FF4B72" 
        />
        <polygon 
          points="24,24 29,25 28,18" 
          fill="#FFD200" 
        />

        {/* 6. Glowing Bullseye Focal Core */}
        <circle cx="24" cy="24" r="2.8" fill="#FFFFFF" filter="url(#laserGlow)" />
        <circle cx="24" cy="24" r="1.5" fill="#FF4B72" />
      </svg>
    </div>
  );
}
