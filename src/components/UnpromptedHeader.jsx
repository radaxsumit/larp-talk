import React from 'react';
import { Volume2, VolumeX, Flame, ChevronDown, Sparkles } from 'lucide-react';
import { NICHES } from '../data/topics';
import { playClick } from '../utils/soundEffects';

export default function UnpromptedHeader({
  mode,
  onModeChange,
  niche,
  onNicheChange,
  isMuted,
  onToggleMute,
  streak = 7
}) {
  return (
    <header className="w-full pt-6 pb-4 px-4 flex flex-col items-center justify-center text-center select-none z-20">
      {/* Top Brand & Sound bar */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-4">
        {/* Streak indicator */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#F4E8D6]/70 bg-white/[0.03] border border-[#F4E8D6]/10 px-3 py-1 rounded-full">
          <Flame className="w-3.5 h-3.5 text-[#C47A4A] fill-[#C47A4A]" />
          <span>{streak} DAY STREAK</span>
        </div>

        {/* Center Title in Fraunces Serif */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-[#F4E8D6]">
              LARP
            </span>
            <span className="text-[10px] font-mono tracking-widest uppercase bg-[#C47A4A]/20 text-[#C47A4A] border border-[#C47A4A]/40 px-2 py-0.5 rounded-full">
              UNPROMPTED
            </span>
          </div>
        </div>

        {/* Mute button */}
        <button
          onClick={onToggleMute}
          className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-[#F4E8D6]/10 text-[#F4E8D6]/70 hover:text-[#F4E8D6] transition-colors"
          title={isMuted ? 'Unmute Sound (M)' : 'Mute Sound (M)'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[#5CB88A]" />}
        </button>
      </div>

      {/* Mode Segment Bar & Niche Dropdown */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {/* Mode Toggle Pills */}
        <div className="flex items-center bg-white/[0.04] border border-[#F4E8D6]/10 p-1 rounded-full text-xs font-sans">
          <button
            onClick={() => { playClick(); onModeChange('off_cuff'); }}
            className={`px-3.5 py-1.5 rounded-full transition-all ${
              mode === 'off_cuff'
                ? 'bg-white/[0.15] text-[#F4E8D6] font-medium shadow-sm'
                : 'text-[#F4E8D6]/60 hover:text-[#F4E8D6]'
            }`}
          >
            🧠 Off the cuff
          </button>
          <button
            onClick={() => { playClick(); onModeChange('deep_thinker'); }}
            className={`px-3.5 py-1.5 rounded-full transition-all ${
              mode === 'deep_thinker'
                ? 'bg-white/[0.15] text-[#F4E8D6] font-medium shadow-sm'
                : 'text-[#F4E8D6]/60 hover:text-[#F4E8D6]'
            }`}
          >
            🔍 Deep Thinker (30s)
          </button>
          <button
            onClick={() => { playClick(); onModeChange('larp'); }}
            className={`px-3.5 py-1.5 rounded-full transition-all ${
              mode === 'larp'
                ? 'bg-white/[0.15] text-[#F4E8D6] font-medium shadow-sm'
                : 'text-[#F4E8D6]/60 hover:text-[#F4E8D6]'
            }`}
          >
            🎭 LARP Persona
          </button>
        </div>

        {/* Niche Dropdown Selector */}
        <div className="relative">
          <select
            value={niche}
            onChange={(e) => { playClick(); onNicheChange(e.target.value); }}
            className="appearance-none bg-white/[0.04] hover:bg-white/[0.08] border border-[#F4E8D6]/10 text-xs font-sans text-[#F4E8D6] px-4 py-2 pr-8 rounded-full focus:outline-none cursor-pointer"
          >
            {NICHES.map((n) => (
              <option key={n.id} value={n.id} className="bg-[#141A18] text-[#F4E8D6]">
                {n.label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#F4E8D6]/50 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </header>
  );
}
