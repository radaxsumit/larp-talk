import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Share2, Sparkles, Check } from 'lucide-react';
import { playClick, playPop } from '../utils/soundEffects';

export default function HowItWorksModal({ isOpen, onClose, onStartSpin }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    playPop();
    const shareUrl = window.location.origin || 'https://larp-talk.vercel.app';
    const shareMsg = `Join me on LarpTalk — the impromptu speaking gym! Spin a random topic and speak for 60s without hesitation: ${shareUrl}`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareMsg);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md select-none overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="relative w-full max-w-5xl bg-[#111519] border border-white/[0.12] rounded-3xl p-6 sm:p-9 shadow-2xl text-[#E8ECF0] my-auto overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={() => {
              playClick();
              onClose();
            }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-[#E8ECF0] transition-colors z-20"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-9 pr-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-[11px] font-mono text-[#9B8DF0] mb-2.5">
                <Sparkles className="w-3.5 h-3.5 text-[#7C6AE8]" />
                <span>HOW LARPTALK WORKS</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight">
                How we sharpen your voice efficiently
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-sans text-[#E8ECF0]/65 max-w-sm leading-relaxed">
              We proactively train spontaneous thinking, eliminate verbal hesitation, and build boardroom-level confidence through rapid zero-prep reps.
            </p>
          </div>

          {/* 3-Card Grid (Clean Matte Editorial Design with Animated Geometric Art) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-7">
            {/* CARD 1: HOW IT WORKS */}
            <div className="group rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] hover:border-[#7C6AE8]/40 p-5 sm:p-6 flex flex-col justify-between transition-all duration-200">
              {/* Animated Geometric Art 1: Stacked 3D Isometric Helical Rings */}
              <div className="w-full h-32 flex items-center justify-center mb-4 rounded-xl bg-[#0B0E11] border border-white/[0.05]">
                <svg className="w-20 h-20 text-[#9B8DF0]" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.3" className="animate-[spin_24s_linear_infinite]" />
                  <g className="transition-transform duration-300 group-hover:scale-105">
                    {[24, 34, 44, 54, 64, 74].map((y, idx) => (
                      <ellipse
                        key={y}
                        cx="50"
                        cy={y}
                        rx="28"
                        ry="9"
                        stroke={idx % 2 === 0 ? '#7C6AE8' : '#6ABED8'}
                        strokeWidth="1.6"
                        fill="none"
                        opacity={0.3 + (idx / 6) * 0.7}
                      />
                    ))}
                    <line x1="22" y1="24" x2="22" y2="74" stroke="#7C6AE8" strokeWidth="1.2" opacity="0.4" />
                    <line x1="78" y1="24" x2="78" y2="74" stroke="#6ABED8" strokeWidth="1.2" opacity="0.4" />
                  </g>
                </svg>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#7C6AE8] block mb-1">
                  01 · The Workflow
                </span>
                <h3 className="font-sans text-base sm:text-lg font-semibold text-white mb-1.5 tracking-tight">
                  Spin & Speak Unfiltered
                </h3>
                <p className="text-xs font-sans text-[#E8ECF0]/70 leading-relaxed mb-4">
                  Draw an unpredictable topic or executive persona. When the countdown starts, speak continuously out loud with zero preparation or overthinking.
                </p>
              </div>

              <button
                onClick={() => {
                  playPop();
                  onClose();
                  if (onStartSpin) onStartSpin();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9B8DF0] hover:text-white transition-colors group/link mt-auto pt-2 border-t border-white/[0.06]"
              >
                <span>Try a practice rep</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
              </button>
            </div>

            {/* CARD 2: WHAT IT SOLVES */}
            <div className="group rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] hover:border-[#6ABED8]/40 p-5 sm:p-6 flex flex-col justify-between transition-all duration-200">
              {/* Animated Geometric Art 2: Radial Particle Starburst */}
              <div className="w-full h-32 flex items-center justify-center mb-4 rounded-xl bg-[#0B0E11] border border-white/[0.05]">
                <svg className="w-20 h-20 text-[#6ABED8]" viewBox="0 0 100 100" fill="none">
                  <g className="animate-[spin_40s_linear_infinite] origin-center">
                    {[10, 18, 26, 34].map((rad, rIdx) => {
                      const count = (rIdx + 1) * 8;
                      return Array.from({ length: count }).map((_, cIdx) => {
                        const ang = (cIdx / count) * Math.PI * 2;
                        const cx = 50 + Math.cos(ang) * rad;
                        const cy = 50 + Math.sin(ang) * rad;
                        return (
                          <circle
                            key={`${rIdx}-${cIdx}`}
                            cx={cx}
                            cy={cy}
                            r={rIdx === 3 ? 1.3 : 1.0}
                            fill={cIdx % 3 === 0 ? '#6ABED8' : '#ADA0F5'}
                            opacity={0.4 + (rIdx / 4) * 0.5}
                          />
                        );
                      });
                    })}
                  </g>
                  <circle cx="50" cy="50" r="3.5" fill="#E8ECF0" />
                </svg>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6ABED8] block mb-1">
                  02 · The Solution
                </span>
                <h3 className="font-sans text-base sm:text-lg font-semibold text-white mb-1.5 tracking-tight">
                  Kills Verbal Hesitation
                </h3>
                <p className="text-xs font-sans text-[#E8ECF0]/70 leading-relaxed mb-4">
                  Eliminates "um", "like", and debilitating mental freezes. Just 3 reps a day rewires your neural pathways for instant structuring and conversational command.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6ABED8] mt-auto pt-2 border-t border-white/[0.06]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Zero filler words</span>
              </div>
            </div>

            {/* CARD 3: SHARE WITH YOUR LARP FRIENDS */}
            <div className="group rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] hover:border-[#ADA0F5]/40 p-5 sm:p-6 flex flex-col justify-between transition-all duration-200">
              {/* Animated Geometric Art 3: Connected Constellation Lattice */}
              <div className="w-full h-32 flex items-center justify-center mb-4 rounded-xl bg-[#0B0E11] border border-white/[0.05]">
                <svg className="w-20 h-20 text-[#ADA0F5]" viewBox="0 0 100 100" fill="none">
                  <line x1="25" y1="35" x2="50" y2="20" stroke="#7C6AE8" strokeWidth="1.2" opacity="0.6" />
                  <line x1="50" y1="20" x2="75" y2="35" stroke="#6ABED8" strokeWidth="1.2" opacity="0.6" />
                  <line x1="75" y1="35" x2="75" y2="65" stroke="#7C6AE8" strokeWidth="1.2" opacity="0.6" />
                  <line x1="75" y1="65" x2="50" y2="80" stroke="#6ABED8" strokeWidth="1.2" opacity="0.6" />
                  <line x1="50" y1="80" x2="25" y2="65" stroke="#7C6AE8" strokeWidth="1.2" opacity="0.6" />
                  <line x1="25" y1="65" x2="25" y2="35" stroke="#6ABED8" strokeWidth="1.2" opacity="0.6" />
                  <line x1="25" y1="35" x2="50" y2="50" stroke="#E8ECF0" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
                  <line x1="75" y1="35" x2="50" y2="50" stroke="#E8ECF0" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
                  <line x1="50" y1="80" x2="50" y2="50" stroke="#E8ECF0" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
                  {[
                    [50, 20], [75, 35], [75, 65], [50, 80], [25, 65], [25, 35], [50, 50]
                  ].map(([nx, ny], nIdx) => (
                    <circle key={nIdx} cx={nx} cy={ny} r={nIdx === 6 ? 3.5 : 2.5} fill={nIdx % 2 === 0 ? '#9B8DF0' : '#6ABED8'} />
                  ))}
                </svg>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9B8DF0] block mb-1">
                  03 · Community
                </span>
                <h3 className="font-sans text-base sm:text-lg font-semibold text-white mb-1.5 tracking-tight">
                  Share with LARP Friends
                </h3>
                <p className="text-xs font-sans text-[#E8ECF0]/70 leading-relaxed mb-4">
                  Challenge your friends, founders, or debate partners to a rapid 60-second verbal showdown. Compare perspectives or spar on any topic!
                </p>
              </div>

              {/* Interactive Copy Invite Link Button */}
              <button
                onClick={handleCopyLink}
                className="w-full py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] text-xs font-mono text-[#E8ECF0] hover:text-white transition-all flex items-center justify-center gap-2 mt-auto active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#5CB88A]" />
                    <span className="text-[#5CB88A] font-bold">INVITE LINK COPIED!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-[#9B8DF0]" />
                    <span>SHARE WITH FRIENDS</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-2 text-xs font-mono text-[#E8ECF0]/50">
              <span className="w-2 h-2 rounded-full bg-[#5CB88A]" />
              <span>Free & open gym · Practice anytime</span>
            </div>

            <button
              onClick={() => {
                playPop();
                onClose();
                if (onStartSpin) onStartSpin();
              }}
              className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-[#7C6AE8] hover:bg-[#8E7FF0] text-white font-sans font-semibold text-xs tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>START PRACTICING NOW</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
