import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Smile, ShieldCheck, Zap, Sparkles, MessageCircle, Mic2 } from 'lucide-react';

export default function PracticeFeatures() {
  const features = [
    {
      icon: '🧠',
      title: 'Neural Idea Retrieval',
      desc: 'Most people freeze because they edit their thoughts before speaking. LARP trains zero-latency idea generation so you never blank out in meetings or dates.'
    },
    {
      icon: '🫣',
      title: 'Cringe Desensitization',
      desc: 'By turning awkward situations and phobias into comedic roleplay, your brain stops treating social awkwardness as a physical threat.'
    },
    {
      icon: '🎯',
      title: 'Zero-Filler Muscle Memory',
      desc: 'Our real-time speech detector flags verbal buffering ("um", "like", "you know") so you learn to replace them with powerful, confident pauses.'
    },
    {
      icon: '🎭',
      title: 'Persona Shield',
      desc: 'Taking on goofy personas bypasses your inner perfectionist critic. Once you roleplay an absurd microwave, human conversations feel easy.'
    }
  ];

  return (
    <section id="features" className="max-w-6xl mx-auto px-4 py-16">
      <div className="bg-white dark:bg-larp-darkCard border-3 border-larp-ink dark:border-white rounded-3xl p-8 sm:p-12 shadow-neo-xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black tracking-widest uppercase bg-larp-pink text-white px-3 py-1 rounded-full border-2 border-larp-ink shadow-neo-sm">
            The Science of Play
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-larp-ink dark:text-white mt-4 mb-3">
            Why Traditional Toastmasters Fails (And LARP Works)
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
            Rigid corporate speaking drills make people anxious. Playful absurdism turns speaking into muscle memory.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl bg-larp-sand/40 dark:bg-white/5 border-2 border-larp-ink shadow-neo-sm flex flex-col justify-between"
            >
              <div>
                <div className="text-3xl mb-4 p-3 inline-block rounded-2xl bg-white dark:bg-larp-darkCard border-2 border-larp-ink shadow-neo-sm">
                  {feat.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-larp-ink dark:text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Motivational Gen Z Quote Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 dark:from-yellow-950/40 dark:via-pink-950/40 dark:to-purple-950/40 border-2 border-larp-ink text-center">
          <p className="font-display font-bold text-base sm:text-lg text-larp-ink dark:text-white">
            "You don't need a public speaking course. You just need 60 seconds a day of permission to say unhinged things with total conviction."
          </p>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mt-2">
            — The LARP Daily Philosophy
          </span>
        </div>
      </div>
    </section>
  );
}
