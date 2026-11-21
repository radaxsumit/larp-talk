import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Flame, 
  Sliders, 
  Moon, 
  Sun, 
  Users, 
  HelpCircle,
  Keyboard
} from 'lucide-react';
import LarpLogo from './LarpLogo';
import { setMuted, getMuted, playPop } from '../utils/soundEffects';

export default function Navbar({ 
  darkMode, 
  onToggleDarkMode, 
  onOpenAccessibility, 
  charactersVisible, 
  onToggleCharacters,
  streak = 4
}) {
  const [muted, setLocalMuted] = useState(getMuted());

  const handleToggleMute = () => {
    const next = !muted;
    setLocalMuted(next);
    setMuted(next);
    if (!next) playPop();
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-8 py-3 bg-larp-bg/80 dark:bg-larp-darkBg/80 backdrop-blur-md border-b-2 border-larp-ink/10 dark:border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); playPop(); }}
          className="flex items-center gap-2.5 group"
        >
          <LarpLogo size={42} />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-2xl tracking-tight text-larp-ink dark:text-white">
                LARP
              </span>
              <span className="text-[10px] bg-larp-pink text-white font-bold px-1.5 py-0.5 rounded-full border border-larp-ink shadow-neo-sm">
                V2.0
              </span>
            </div>
            <p className="hidden sm:block text-[10px] font-semibold text-slate-500 tracking-wide uppercase">
              Targeted Speaking Gym
            </p>
          </div>
        </a>

        {/* Center / Right Control Icons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Daily Streak Counter */}
          <div 
            className="flex items-center gap-1.5 bg-white dark:bg-larp-darkCard px-3 py-1.5 rounded-full border-2 border-larp-ink text-xs font-bold text-larp-ink dark:text-white shadow-neo-sm"
            title="Daily Practice Streak"
          >
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span>{streak} Day Streak</span>
          </div>

          {/* Toggle Moveable Characters */}
          <button
            onClick={() => { playPop(); onToggleCharacters(); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-larp-ink text-xs font-bold transition-all shadow-neo-sm ${
              charactersVisible 
                ? 'bg-larp-green text-larp-ink' 
                : 'bg-white dark:bg-larp-darkCard text-slate-400'
            }`}
            title="Toggle moveable doodle companions"
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{charactersVisible ? 'Friends On' : 'Friends Off'}</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={handleToggleMute}
            className="p-2 rounded-full bg-white dark:bg-larp-darkCard border-2 border-larp-ink text-larp-ink dark:text-white shadow-neo-sm hover:scale-105 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            title={muted ? 'Unmute Web Audio (M)' : 'Mute Web Audio (M)'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-emerald-500" />}
          </button>

          {/* Accessibility Settings */}
          <button
            onClick={() => { playPop(); onOpenAccessibility(); }}
            className="p-2 rounded-full bg-white dark:bg-larp-darkCard border-2 border-larp-ink text-larp-ink dark:text-white shadow-neo-sm hover:scale-105 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            title="Accessibility Preferences"
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={() => { playPop(); onToggleDarkMode(); }}
            className="p-2 rounded-full bg-white dark:bg-larp-darkCard border-2 border-larp-ink text-larp-ink dark:text-white shadow-neo-sm hover:scale-105 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            title="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
          </button>
        </div>
      </div>
    </header>
  );
}
