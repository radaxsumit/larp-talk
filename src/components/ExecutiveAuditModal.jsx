import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, AlertTriangle, Check, Copy, RotateCcw, X, Target, Zap } from 'lucide-react';
import { playPop, playClick } from '../utils/soundEffects';

export default function ExecutiveAuditModal({
  isOpen,
  onClose,
  sessionData,
  onNextRound
}) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !sessionData) return null;

  const {
    topic,
    duration,
    targetDuration,
    wordCount,
    wpm,
    totalFillers,
    fillerCounts,
    transcript,
    authorityScore
  } = sessionData;

  // Tactical verdict
  let verdict = 'UNCOMPROMISING COMMAND';
  let critique = 'You framed the premise with conviction, maintained calm cadence, and eliminated verbal buffering.';
  let rank = 'TIER-1 OPERATOR';

  if (totalFillers === 0 && wordCount > 25) {
    verdict = 'LETHAL PRECISION';
    critique = 'Zero verbal crutches detected. Absolute clarity, disciplined pacing, and sovereign authority.';
    rank = 'STRATEGIC MASTER';
  } else if (totalFillers > 4) {
    verdict = 'BUFFERING VULNERABILITY';
    critique = `Detected ${totalFillers} verbal crutches. Replace "like" and "um" with silence. Pauses project power; crutches project hesitation.`;
    rank = 'NEEDS HARDENING';
  } else if (wpm > 165) {
    verdict = 'RUSHED CADENCE';
    critique = 'Cadence exceeded 165 WPM. Slow your pacing by 20% to let your core directives anchor in the room.';
    rank = 'TACTICAL CALIBRATION';
  }

  const shareText = `[LARP EXECUTIVE AUDIT]\nScenario: "${topic?.title}"\nAuthority Score: ${authorityScore}/100 ✦ Cadence: ${wpm} WPM ✦ Fillers: ${totalFillers}\nVerdict: ${verdict} (${rank})\nExecutive Verbal Sparring System`;

  const handleCopy = () => {
    playPop();
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg bg-[#0E1118] border border-white/[0.12] rounded-2xl p-6 sm:p-7 shadow-glass text-slate-100 select-none"
        >
          {/* Close button */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-400 block">
                POST-SPARRING TELEMETRY
              </span>
              <h3 className="font-display font-bold text-xl text-white">
                Executive Audit Report
              </h3>
            </div>
          </div>

          {/* Verdict Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-transparent border border-cyan-500/30 mb-5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-300">
                VERDICT: {verdict}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.08] text-white font-bold">
                {rank}
              </span>
            </div>
            <p className="text-xs font-mono text-zinc-300 leading-relaxed">
              "{critique}"
            </p>
          </div>

          {/* Telemetry Metrics */}
          <div className="grid grid-cols-3 gap-2.5 mb-5 text-center">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Score</span>
              <div className="text-2xl font-mono font-bold text-cyan-400">{authorityScore}</div>
              <span className="text-[10px] font-mono text-zinc-500">/ 100</span>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Cadence</span>
              <div className="text-2xl font-mono font-bold text-emerald-400">{wpm}</div>
              <span className="text-[10px] font-mono text-zinc-500">WPM</span>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Crutches</span>
              <div className={`text-2xl font-mono font-bold ${totalFillers === 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {totalFillers}
              </div>
              <span className="text-[10px] font-mono text-zinc-500">DETECTED</span>
            </div>
          </div>

          {/* Transcript Excerpt */}
          <div className="p-3.5 rounded-xl bg-black/50 border border-white/[0.08] mb-5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
              VOICE TELEMETRY LOG:
            </span>
            <p className="text-xs font-mono text-zinc-300 italic max-h-20 overflow-y-auto leading-relaxed">
              "{transcript}"
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white border border-white/[0.1] text-xs font-mono transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'AUDIT COPIED' : 'COPY SUMMARY'}</span>
            </button>

            <button
              onClick={() => {
                playPop();
                onNextRound();
                onClose();
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-black font-display font-bold text-xs tracking-wider transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5 fill-current" />
              <span>NEXT SCENARIO ROUND</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
