import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, RotateCcw, X, Target, Zap, Clock, Flame, Award } from 'lucide-react';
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
    duration = 60,
    targetDuration = 60,
    naturalFinish = true
  } = sessionData;

  const shareText = `[LARP-TALK IMPROMPTU SESSION]\nTopic: "${topic?.word || 'Practice'}"\nDelivered: ${duration}s / ${targetDuration}s\nFramework: 3-Stage Arc (What? So What? Now What?)\nPractice Gym: LARP-Talk`;

  const handleCopy = () => {
    playPop();
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0D0F]/85 backdrop-blur-2xl select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-[#12161A]/95 border border-white/[0.12] rounded-3xl p-6 sm:p-7 shadow-2xl text-[#E8ECF0] select-none"
        >
          {/* Close button */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-[#E8ECF0] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-2xl bg-[#7C6AE8]/15 border border-[#7C6AE8]/30 text-[#7C6AE8]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#7C6AE8] block">
                ROUND COMPLETE
              </span>
              <h3 className="font-serif text-2xl text-white font-normal">
                Session Debrief
              </h3>
            </div>
          </div>

          {/* Verdict Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#7C6AE8]/15 via-[#6ABED8]/10 to-transparent border border-[#7C6AE8]/30 mb-5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-mono font-bold tracking-widest text-[#9B8DF0]">
                TOPIC: {topic?.word || 'Practice Topic'}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.08] text-white font-semibold">
                STREAK +1
              </span>
            </div>
            <p className="text-xs font-sans text-[#E8ECF0]/80 leading-relaxed">
              "{topic?.prompt || 'Great practice rep completed without verbal hesitation.'}"
            </p>
          </div>

          {/* Telemetry Metrics */}
          <div className="grid grid-cols-3 gap-2.5 mb-5 text-center">
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-[#E8ECF0]/40 block mb-1">Duration</span>
              <div className="text-2xl font-mono font-bold text-[#6ABED8]">{duration}s</div>
              <span className="text-[10px] font-mono text-[#E8ECF0]/50">of {targetDuration}s</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-[#E8ECF0]/40 block mb-1">Framework</span>
              <div className="text-2xl font-mono font-bold text-[#7C6AE8]">3-Part</div>
              <span className="text-[10px] font-mono text-[#E8ECF0]/50">Arc Complete</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase text-[#E8ECF0]/40 block mb-1">Cadence</span>
              <div className="text-2xl font-mono font-bold text-[#5CB88A]">Elite</div>
              <span className="text-[10px] font-mono text-[#E8ECF0]/50">Target Met</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[#E8ECF0]/70 hover:text-white border border-white/[0.1] text-xs font-mono transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#5CB88A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'SUMMARY COPIED' : 'COPY SUMMARY'}</span>
            </button>

            <button
              onClick={() => {
                playPop();
                onNextRound();
                onClose();
              }}
              className="btn-shine relative overflow-hidden flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-b from-[#9B8DF0] to-[#7C6AE8] hover:from-[#ADA0F5] hover:to-[#8E7FF0] text-[#0A0D0F] font-sans font-semibold text-xs tracking-wider transition-all shadow-accent-glow active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>SPIN NEXT TOPIC</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
