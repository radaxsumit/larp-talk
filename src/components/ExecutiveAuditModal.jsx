import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RotateCw, X, Clock, Sparkles } from 'lucide-react';
import { playPop, playClick } from '../utils/soundEffects';

const SPEAKING_TIPS = [
  "Silence is powerful — take a breath instead of saying 'um' or 'like'.",
  "Commit to an angle in your first sentence; the rest will flow naturally.",
  "Simple structure that works every time: 1. The Point, 2. The Example, 3. The Takeaway.",
  "Don't worry about being perfect — the goal is eliminating hesitation and thinking on your feet.",
  "Speak with rhythm: vary your pace to keep listeners engaged."
];

export default function ExecutiveAuditModal({
  isOpen,
  onClose,
  sessionData,
  onNextRound
}) {
  if (!isOpen || !sessionData) return null;

  const {
    topic,
    duration = 60,
    targetDuration = 60
  } = sessionData;

  // Pick a friendly reflection tip based on topic id
  const tipIndex = (topic?.id?.length || 3) % SPEAKING_TIPS.length;
  const tip = SPEAKING_TIPS[tipIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0D0F]/85 backdrop-blur-2xl select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-md bg-[#12161A]/95 border border-white/[0.14] rounded-3xl p-6 sm:p-7 shadow-2xl text-[#E8ECF0]"
        >
          {/* Close button */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-[#E8ECF0] transition-colors"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header with Celebration Badge */}
          <div className="flex flex-col items-center text-center mb-5">
            <div className="w-14 h-14 rounded-2xl bg-[#7C6AE8]/15 border border-[#7C6AE8]/30 flex items-center justify-center text-[#9B8DF0] mb-3 shadow-[0_0_20px_rgba(124,106,232,0.25)]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#9B8DF0] font-semibold mb-1">
              ROUND COMPLETE
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
              Well Spoken!
            </h3>
            <p className="text-xs font-sans text-[#E8ECF0]/60 mt-1">
              You just practiced thinking & speaking on your feet.
            </p>
          </div>

          {/* Clean Topic Summary Card */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.1] mb-5 text-center">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#E8ECF0]/40 block mb-1">
              TOPIC
            </span>
            <div className="font-serif text-xl sm:text-2xl text-[#E8ECF0] font-normal mb-1">
              {topic?.word || 'Practice Topic'}
            </div>
            <p className="text-xs font-sans text-[#E8ECF0]/70 italic leading-snug">
              "{topic?.prompt || 'Great practice rep completed!'}"
            </p>
          </div>

          {/* Simple Clean Stats */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-center">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono uppercase text-[#E8ECF0]/50 mb-1">
                <Clock className="w-3 h-3 text-[#6ABED8]" />
                <span>Time Spoken</span>
              </div>
              <div className="text-2xl font-mono font-bold text-[#6ABED8]">
                {duration}s
              </div>
              <span className="text-[10px] font-mono text-[#E8ECF0]/40">
                of {targetDuration}s goal
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-center">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono uppercase text-[#E8ECF0]/50 mb-1">
                <Sparkles className="w-3 h-3 text-[#7C6AE8]" />
                <span>Rep Status</span>
              </div>
              <div className="text-2xl font-mono font-bold text-[#9B8DF0]">
                Logged
              </div>
              <span className="text-[10px] font-mono text-[#E8ECF0]/40">
                Zero-prep speech
              </span>
            </div>
          </div>

          {/* Quick Speaker Tip */}
          <div className="p-3 rounded-xl bg-[#7C6AE8]/10 border border-[#7C6AE8]/20 mb-6 text-xs text-[#E8ECF0]/80 leading-relaxed text-center">
            <span className="text-[#9B8DF0] font-semibold">Speaking Tip: </span>
            {tip}
          </div>

          {/* Clear Call to Action */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              className="px-5 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[#E8ECF0]/70 hover:text-white border border-white/[0.1] text-xs font-sans transition-all active:scale-95"
            >
              Done
            </button>

            <button
              onClick={() => {
                playPop();
                onNextRound();
                onClose();
              }}
              className="flex-1 py-3 px-6 rounded-full bg-[#7C6AE8] hover:bg-[#8E7FF0] text-white font-sans font-semibold text-xs tracking-wider transition-colors active:scale-95 flex items-center justify-center gap-2 shadow-sm"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>SPIN NEXT TOPIC</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
