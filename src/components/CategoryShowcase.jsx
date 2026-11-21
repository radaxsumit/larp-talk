import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Search, Sparkles, Check, ArrowRight, Play, Bookmark } from 'lucide-react';
import { TOPICS, CATEGORIES } from '../data/topics';
import { playPop, playClick } from '../utils/soundEffects';

export default function CategoryShowcase({ onSelectTopic, onAddCustomTopic }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [customPersona, setCustomPersona] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

  const filteredTopics = TOPICS.filter(topic => {
    const matchesCategory = activeTab === 'all' || topic.category === activeTab;
    const matchesSearch = searchQuery === '' || 
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCreateCustom = (e) => {
    e.preventDefault();
    if (!customTitle.trim() || !customPrompt.trim()) return;

    playPop();
    const newTopic = {
      id: `custom-${Date.now()}`,
      category: 'personal_fears',
      title: customTitle,
      prompt: customPrompt,
      difficulty: 'Custom',
      recommendedTime: 60,
      bulletPoints: [
        'State your authentic point with punchy energy',
        'Share a real or hilarious story supporting it',
        'Finish with a strong, definitive takeaway'
      ],
      roleplayPersona: customPersona.trim() || 'Yourself, unfiltered'
    };

    onAddCustomTopic(newTopic);
    setCustomTitle('');
    setCustomPrompt('');
    setCustomPersona('');
    setShowCustomForm(false);
  };

  return (
    <section id="library" className="max-w-6xl mx-auto px-4 py-16">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-xs font-black tracking-widest uppercase bg-larp-yellow text-larp-ink px-3 py-1 rounded-full border-2 border-larp-ink shadow-neo-sm">
            Topic Library
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-larp-ink dark:text-white mt-3">
            Pick Your Battle Ground
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium mt-1">
            Browse through 20+ curated challenges or forge your own custom fear.
          </p>
        </div>

        {/* Search & Custom Button */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword..."
              className="pl-10 pr-4 py-2 bg-white dark:bg-larp-darkCard border-2 border-larp-ink rounded-full text-xs font-semibold text-larp-ink dark:text-white shadow-neo-sm focus:outline-none focus:ring-2 focus:ring-larp-yellow w-48 sm:w-60"
            />
          </div>

          <button
            onClick={() => { playClick(); setShowCustomForm(!showCustomForm); }}
            className="flex items-center gap-1.5 bg-larp-pink hover:bg-rose-400 text-white font-bold text-xs px-4 py-2 rounded-full border-2 border-larp-ink shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Custom Topic</span>
          </button>
        </div>
      </div>

      {/* Custom Topic Form Drawer */}
      {showCustomForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white dark:bg-larp-darkCard border-3 border-larp-ink dark:border-white rounded-3xl p-6 shadow-neo-lg mb-10 text-larp-ink dark:text-larp-darkInk"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-lg">
              ✨ Forge Your Custom Speaking Challenge
            </h3>
            <span className="text-xs text-slate-400">Takes 20 seconds</span>
          </div>

          <form onSubmit={handleCreateCustom} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-600 dark:text-slate-300">
                Topic Title
              </label>
              <input
                type="text"
                required
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g., Why waking up before 8 AM is an unnatural psychological experiment"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-larp-ink bg-larp-sand/30 dark:bg-white/5 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-larp-pink"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-600 dark:text-slate-300">
                Detailed Challenge Prompt
              </label>
              <textarea
                required
                rows={2}
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Give instructions or background: e.g. You are speaking to early morning runners. Defend sleeping until noon with 3 scientific-sounding reasons."
                className="w-full px-4 py-2.5 rounded-xl border-2 border-larp-ink bg-larp-sand/30 dark:bg-white/5 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-larp-pink"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-600 dark:text-slate-300">
                Optional Roleplay Persona
              </label>
              <input
                type="text"
                value={customPersona}
                onChange={(e) => setCustomPersona(e.target.value)}
                placeholder="e.g., A sleepy koala bear defending sleep cycles"
                className="w-full px-4 py-2 rounded-xl border-2 border-larp-ink bg-larp-sand/30 dark:bg-white/5 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-larp-pink"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCustomForm(false)}
                className="px-4 py-2 rounded-xl border-2 border-larp-ink font-bold text-xs hover:bg-slate-100 dark:hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-larp-green hover:bg-emerald-400 font-bold text-xs text-larp-ink border-2 border-larp-ink shadow-neo-sm"
              >
                Launch Into Arena 🚀
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Category Tabs */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => { playClick(); setActiveTab(cat.id); }}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border-2 border-larp-ink ${
              activeTab === cat.id
                ? 'bg-larp-ink text-white dark:bg-white dark:text-larp-ink shadow-neo-sm'
                : 'bg-white dark:bg-larp-darkCard text-slate-700 dark:text-slate-300 hover:bg-larp-sand/40'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTopics.map((topic) => (
          <motion.div
            key={topic.id}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between bg-white dark:bg-larp-darkCard border-3 border-larp-ink dark:border-white rounded-3xl p-5 shadow-neo transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-larp-ink bg-larp-cream dark:bg-white/10 text-slate-700 dark:text-slate-300">
                  {topic.difficulty}
                </span>
                <span className="text-xs text-slate-400 font-semibold">
                  ⏱️ {topic.recommendedTime}s
                </span>
              </div>

              <h4 className="font-display font-bold text-lg text-larp-ink dark:text-white mb-2 leading-snug">
                {topic.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed mb-4">
                "{topic.prompt}"
              </p>
            </div>

            <button
              onClick={() => {
                playPop();
                onSelectTopic(topic);
                document.getElementById('arena')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full flex items-center justify-center gap-2 bg-larp-sand hover:bg-larp-yellow dark:bg-white/10 dark:hover:bg-larp-yellow text-larp-ink dark:text-white dark:hover:text-larp-ink text-xs font-bold py-2.5 rounded-xl border-2 border-larp-ink shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5 transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Practice This Prompt</span>
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
