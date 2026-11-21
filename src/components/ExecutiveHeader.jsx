import React from 'react';
import { Volume2, VolumeX, Mic, Shield, Flame, Terminal, HelpCircle, Plus } from 'lucide-react';
import LarpLogo from './LarpLogo';
import { getMuted, setMuted, playPop, playClick } from '../utils/soundEffects';

export default function ExecutiveHeader({
  streak = 7,
  micActive,
  onOpenCustomScenario,
  onOpenShortcuts
}) {
  const [muted, setLocalMuted] = React.useState(getMuted());

  const handleToggleMute = () => {
    const next = !muted;
    setLocalMuted(next);
    setMuted(next);
    if (!next) playPop();
  };

  return (
    <header className="h-16 w-full px-6 flex items-center justify-between border-b border-white/[0.08] bg-[#08090D]/80 backdrop-blur-xl z-30 select-none">
      {/* Brand & System Tagline */}
      <div className="flex items-center gap-3">
        <LarpLogo size={36} />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-xl tracking-wider text-white">
              LARP
            </span>
            <span className="text-[10px] font-mono tracking-widest uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded">
              TACTICAL v2.4
            </span>
          </div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
            Executive Verbal Sparring System
          </p>
        </div>
      </div>

      {/* Center Real-Time Status Telemetry */}
      <div className="hidden lg:flex items-center gap-3 bg-white/[0.03] border border-white/[0.07] px-4 py-1.5 rounded-full">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-300">
            PROTOCOL: ZERO-HESITATION SPARRING
          </span>
        </div>
        <span className="text-zinc-600">|</span>
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-300">
          <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span className="text-white font-bold">{streak}</span>
          <span className="text-zinc-400">HARDENED STREAK</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        {/* Custom Scenario Button */}
        <button
          onClick={() => { playClick(); onOpenCustomScenario(); }}
          className="hidden sm:flex items-center gap-1.5 bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 border border-white/[0.12] px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-colors"
          title="Forge Custom High-Stakes Scenario"
        >
          <Plus className="w-3.5 h-3.5 text-cyan-400" />
          <span>NEW SCENARIO</span>
        </button>

        {/* Audio Mute Toggle */}
        <button
          onClick={handleToggleMute}
          className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-300 hover:text-white transition-colors"
          title={muted ? 'Unmute Web Audio (M)' : 'Mute Web Audio (M)'}
        >
          {muted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        </button>

        {/* Shortcuts / System info */}
        <button
          onClick={() => { playClick(); onOpenShortcuts(); }}
          className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-400 hover:text-zinc-200 transition-colors"
          title="System Instructions & Shortcuts"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
