import React from 'react';
import { Volume2, Sparkles, Heart, Zap, ArrowUp } from 'lucide-react';
import LarpLogo from './LarpLogo';
import { playPop, playDing, playFanfare, playWobble, playColorSwap } from '../utils/soundEffects';

export default function Footer() {
  const scrollToTop = () => {
    playPop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-3 border-larp-ink dark:border-white bg-larp-sand/40 dark:bg-larp-darkCard/50 pt-12 pb-16 px-4 text-larp-ink dark:text-larp-darkInk transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        {/* Brand & mission */}
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
            <LarpLogo size={34} />
            <span className="font-display font-black text-2xl tracking-tight text-larp-ink dark:text-white">
              LARP
            </span>
            <span className="text-xs bg-larp-yellow font-bold px-2 py-0.5 rounded-full border border-larp-ink shadow-neo-sm text-larp-ink">
              Table Topics for Gen Z
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-sm">
            Live Action Roleplay for real-world confidence, impromptu speaking fluency, and turning social anxiety into comedic gold.
          </p>
        </div>

        {/* Fun Mini Sound Tester */}
        <div className="bg-white dark:bg-larp-darkCard p-3 rounded-2xl border-2 border-larp-ink shadow-neo-sm">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5 text-center">
            🎮 Retro Sound Test
          </span>
          <div className="flex items-center gap-1.5 justify-center">
            <button
              onClick={playPop}
              className="px-2 py-1 bg-larp-yellow hover:bg-amber-300 text-larp-ink rounded-lg border border-larp-ink text-xs font-bold shadow-neo-sm active:translate-x-0.5"
            >
              Pop
            </button>
            <button
              onClick={playDing}
              className="px-2 py-1 bg-larp-pink hover:bg-rose-400 text-white rounded-lg border border-larp-ink text-xs font-bold shadow-neo-sm active:translate-x-0.5"
            >
              Chime
            </button>
            <button
              onClick={playWobble}
              className="px-2 py-1 bg-larp-blue hover:bg-sky-400 text-white rounded-lg border border-larp-ink text-xs font-bold shadow-neo-sm active:translate-x-0.5"
            >
              Spring
            </button>
            <button
              onClick={playFanfare}
              className="px-2 py-1 bg-larp-green hover:bg-emerald-400 text-larp-ink rounded-lg border border-larp-ink text-xs font-bold shadow-neo-sm active:translate-x-0.5"
            >
              Fanfare
            </button>
          </div>
        </div>

        {/* Scroll To Top & Legal */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 bg-white dark:bg-larp-darkCard hover:bg-larp-yellow dark:hover:bg-amber-300 text-larp-ink dark:text-white dark:hover:text-larp-ink text-xs font-bold px-4 py-2 rounded-full border-2 border-larp-ink shadow-neo-sm transition-all"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <div className="text-[11px] text-slate-500 font-medium">
            Designed for fearless communicators & lovable overthinkers ✦ 2026
          </div>
        </div>
      </div>
    </footer>
  );
}
