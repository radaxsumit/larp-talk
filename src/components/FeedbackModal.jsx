import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Check, Lightbulb, Target, Palette, MessageSquare, ExternalLink } from 'lucide-react';
import { playClick, playPop } from '../utils/soundEffects';

const CATEGORIES = [
  { id: 'feature', label: 'New Feature', Icon: Lightbulb },
  { id: 'topic', label: 'Topic Request', Icon: Target },
  { id: 'ui', label: 'UI & Polish', Icon: Palette },
  { id: 'other', label: 'General Suggestion', Icon: MessageSquare }
];

export default function FeedbackModal({ isOpen, onClose }) {
  const [category, setCategory] = useState('feature');
  const [suggestion, setSuggestion] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!suggestion.trim()) return;

    playPop();

    try {
      const existing = JSON.parse(localStorage.getItem('larptalk_feedback') || '[]');
      existing.push({
        id: Date.now(),
        category,
        suggestion: suggestion.trim(),
        contact: contact.trim(),
        date: new Date().toISOString()
      });
      localStorage.setItem('larptalk_feedback', JSON.stringify(existing));
    } catch (err) {
      console.warn('Could not save feedback to localStorage:', err);
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSuggestion('');
    setContact('');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-[#111519] border border-white/[0.12] rounded-3xl p-6 sm:p-8 shadow-2xl text-[#E8ECF0]"
        >
          {/* Close button */}
          <button
            onClick={() => {
              playClick();
              onClose();
            }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-[#E8ECF0] transition-colors"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {!submitted ? (
            <>
              {/* Header */}
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-2xl bg-[#6ABED8]/15 border border-[#6ABED8]/30 flex items-center justify-center text-[#6ABED8]">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#6ABED8] font-semibold block">
                    COMMUNITY FEEDBACK
                  </span>
                  <h2 className="font-serif text-2xl text-white font-normal">
                    Suggest an Improvement
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-sans text-[#E8ECF0]/70 mb-5 leading-relaxed">
                Have a topic idea, a feature request, or feedback on how we can make LarpTalk better? We'd love to hear from you.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Category Pills (Using Lucide Icons, No Emojis) */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E8ECF0]/50 mb-2">
                    Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map((c) => {
                      const Icon = c.Icon;
                      const isSelected = category === c.id;
                      return (
                        <button
                          type="button"
                          key={c.id}
                          onClick={() => {
                            playClick();
                            setCategory(c.id);
                          }}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-sans text-left transition-all ${
                            isSelected
                              ? 'bg-[#7C6AE8]/25 text-white border border-[#7C6AE8]/50 shadow-sm font-medium'
                              : 'bg-white/[0.03] text-[#E8ECF0]/70 hover:bg-white/[0.06] border border-white/[0.08]'
                          }`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#9B8DF0]' : 'text-[#E8ECF0]/50'}`} />
                          <span>{c.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Textarea */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E8ECF0]/50 mb-1.5">
                    Your Suggestion or Idea *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={suggestion}
                    onChange={(e) => setSuggestion(e.target.value)}
                    placeholder="e.g. Add more startup debate prompts, or add a pace indicator..."
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#0B0E11] border border-white/[0.1] text-xs sm:text-sm font-sans text-white placeholder-[#E8ECF0]/30 focus:outline-none focus:border-[#7C6AE8] transition-colors resize-none"
                  />
                </div>

                {/* Optional Contact */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E8ECF0]/50 mb-1.5">
                    Your Name or Handle (Optional)
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="e.g. @username or email"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#0B0E11] border border-white/[0.1] text-xs sm:text-sm font-sans text-white placeholder-[#E8ECF0]/30 focus:outline-none focus:border-[#7C6AE8] transition-colors"
                  />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <a
                    href="https://www.instagram.com/sumit_prajapati_3?knvt=MWczZW93dnN5anUyag=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E8ECF0]/50 hover:text-[#9B8DF0] transition-colors"
                  >
                    <span>DM @sumit_prajapati_3</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#7C6AE8] hover:bg-[#8E7FF0] text-white font-sans font-semibold text-xs tracking-wider transition-colors flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>SEND SUGGESTION</span>
                  </button>
                </div>
              </form>
            </>
          ) : (
            /* Success confirmation */
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-2xl bg-[#5CB88A]/15 border border-[#5CB88A]/30 flex items-center justify-center text-[#5CB88A] mx-auto mb-3">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl text-white font-normal mb-1.5">
                Thank You for the Idea!
              </h3>
              <p className="text-xs sm:text-sm font-sans text-[#E8ECF0]/75 max-w-sm mx-auto mb-6 leading-relaxed">
                Your suggestion has been logged. Feedback from real speakers helps shape the future of LarpTalk.
              </p>

              <button
                onClick={handleReset}
                className="px-7 py-2.5 rounded-full bg-[#7C6AE8] hover:bg-[#8E7FF0] text-white font-sans font-semibold text-xs tracking-wider transition-colors"
              >
                BACK TO PRACTICE
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
