import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  Sparkles, 
  Flame, 
  CheckCircle, 
  Copy, 
  Share2, 
  RotateCcw, 
  X, 
  TrendingUp, 
  ShieldAlert,
  ThumbsUp,
  MessageSquare
} from 'lucide-react';
import { playPop, playFanfare, playClick } from '../utils/soundEffects';

export default function VibeReportModal({ isOpen, onClose, sessionData, onPracticeAgain }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Fire vibrant confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFDE59', '#FF70A6', '#4D96FF', '#6BCB77', '#9B51E0']
        });
      } catch (e) {}
    }
  }, [isOpen]);

  if (!isOpen || !sessionData) return null;

  const { topic, duration, targetDuration, wordCount, wpm, totalFillers, fillerCounts, transcript } = sessionData;

  // Calculate Clarity / Fluency Score out of 100
  let calculatedScore = 85;
  // Penalty for excessive fillers
  calculatedScore -= Math.min(totalFillers * 5, 30);
  // Reward for good pacing (110 - 150 WPM)
  if (wpm >= 110 && wpm <= 160) {
    calculatedScore += 10;
  } else if (wpm < 80) {
    calculatedScore -= 10;
  }
  // Clamp between 50 and 99
  const score = Math.max(52, Math.min(99, calculatedScore));

  // Determine Badge & Roast Verdict
  let badge = 'Main Character Energy 🌟';
  let roast = "You spoke with authentic confidence and conquered the silence like a legend.";

  if (totalFillers === 0 && wordCount > 20) {
    badge = 'Zero-Cap Orator 🏆';
    roast = "Literally ZERO filler words. Are you a diplomat or an undercover podcast host?";
  } else if (totalFillers > 5) {
    badge = 'Certified Yapper 🎙️';
    roast = `Caught using ${totalFillers} filler words! Swap those "likes" for dramatic pauses next time.`;
  } else if (wpm > 165) {
    badge = 'Rap God Speed ⚡';
    roast = "Speedy flow! Slow down by 15% to let your profound wisdom actually marinate.";
  } else if (score > 90) {
    badge = 'Galaxy Brain Persuader 🧠';
    roast = "Impeccable structure, razor-sharp points, and zero overthinking freeze.";
  }

  const shareText = `⚡ Just crushed a ${duration}s impromptu talk on LARP!\nTopic: "${topic?.title}"\nClarity Score: ${score}/100 ✦ Badge: ${badge}\nPractice your speaking at LARP!`;

  const handleCopy = () => {
    playPop();
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-larp-ink/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-xl bg-white dark:bg-larp-darkCard border-3 border-larp-ink dark:border-white rounded-3xl p-6 sm:p-8 shadow-neo-xl max-h-[90vh] overflow-y-auto text-larp-ink dark:text-larp-darkInk"
        >
          {/* Close button */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-larp-ink dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Trophy & Title */}
          <div className="text-center mb-6">
            <div className="inline-flex p-3 rounded-2xl bg-larp-yellow border-2 border-larp-ink shadow-neo mb-3 animate-wiggle">
              <Trophy className="w-8 h-8 text-larp-ink fill-current" />
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl">
              Vibe Report & Debrief
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Topic: <span className="font-bold text-larp-ink dark:text-white">{topic?.title}</span>
            </p>
          </div>

          {/* Badge & Score Card */}
          <div className="bg-gradient-to-r from-amber-100 via-rose-100 to-indigo-100 dark:from-amber-950/40 dark:via-rose-950/40 dark:to-indigo-950/40 p-5 rounded-2xl border-2 border-larp-ink shadow-neo-sm mb-6 text-center">
            <span className="inline-block px-3 py-1 bg-white dark:bg-larp-darkCard text-xs font-bold rounded-full border border-larp-ink shadow-neo-sm mb-2">
              Earned Badge
            </span>
            <div className="text-xl sm:text-2xl font-display font-bold text-larp-ink dark:text-white mb-2">
              {badge}
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
              "{roast}"
            </p>
          </div>

          {/* 3 Metric Pillars */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {/* Score */}
            <div className="bg-larp-cream dark:bg-white/5 p-3.5 rounded-2xl border-2 border-larp-ink text-center shadow-neo-sm">
              <span className="text-[11px] font-bold text-slate-500 block uppercase">Clarity Score</span>
              <span className="font-display font-bold text-2xl text-larp-green">{score}</span>
              <span className="text-[10px] text-slate-400 block">/ 100</span>
            </div>

            {/* Pacing WPM */}
            <div className="bg-larp-cream dark:bg-white/5 p-3.5 rounded-2xl border-2 border-larp-ink text-center shadow-neo-sm">
              <span className="text-[11px] font-bold text-slate-500 block uppercase">Pace</span>
              <span className="font-display font-bold text-2xl text-larp-blue">{wpm}</span>
              <span className="text-[10px] text-slate-400 block">WPM</span>
            </div>

            {/* Fillers */}
            <div className="bg-larp-cream dark:bg-white/5 p-3.5 rounded-2xl border-2 border-larp-ink text-center shadow-neo-sm">
              <span className="text-[11px] font-bold text-slate-500 block uppercase">Filler Words</span>
              <span className={`font-display font-bold text-2xl ${totalFillers === 0 ? 'text-emerald-500' : 'text-larp-pink'}`}>
                {totalFillers}
              </span>
              <span className="text-[10px] text-slate-400 block">Detected</span>
            </div>
          </div>

          {/* Filler Breakdown if any */}
          {totalFillers > 0 && (
            <div className="mb-6 p-3.5 bg-rose-50 dark:bg-rose-950/20 rounded-2xl border border-rose-300 dark:border-rose-900">
              <span className="text-xs font-bold text-rose-700 dark:text-rose-300 block mb-1.5 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" /> Filler Breakdown:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(fillerCounts).map(([word, count]) => (
                  <span key={word} className="px-2.5 py-1 bg-white dark:bg-larp-darkCard rounded-lg text-xs font-bold border border-rose-200 shadow-neo-sm text-slate-800 dark:text-slate-200">
                    "{word}" × {count}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Transcript Snippet */}
          <div className="mb-6 p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-larp-ink/10">
            <span className="text-xs font-bold text-slate-500 block mb-1">
              Your Speech Transcript:
            </span>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic max-h-24 overflow-y-auto">
              "{transcript}"
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 bg-white dark:bg-larp-darkCard hover:bg-slate-100 text-larp-ink dark:text-white text-xs font-bold px-4 py-2.5 rounded-xl border-2 border-larp-ink shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5"
            >
              {copied ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Share Brag Card'}</span>
            </button>

            <button
              onClick={() => {
                playPop();
                onPracticeAgain();
                onClose();
              }}
              className="flex items-center gap-2 bg-larp-yellow hover:bg-amber-300 text-larp-ink font-display font-bold text-sm px-5 py-2.5 rounded-xl border-2 border-larp-ink shadow-neo transition-all active:translate-x-0.5 active:translate-y-0.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Next Topic Round</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
