import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, Palette, RefreshCw, X, Volume2 } from 'lucide-react';
import { playPop, playWobble, playColorSwap } from '../utils/soundEffects';

const PALETTES = [
  { name: 'Classic Retro', primary: '#FFDE59', secondary: '#FF70A6', accent: '#4D96FF', outline: '#18181B' },
  { name: 'Bubblegum', primary: '#FF70A6', secondary: '#9B51E0', accent: '#FFDE59', outline: '#18181B' },
  { name: 'Mint Dream', primary: '#6BCB77', secondary: '#4D96FF', accent: '#FFDE59', outline: '#18181B' },
  { name: 'Electric Lilac', primary: '#9B51E0', secondary: '#FF6B5E', accent: '#6BCB77', outline: '#18181B' },
  { name: 'Warm Honey', primary: '#FF6B5E', secondary: '#FFDE59', accent: '#4D96FF', outline: '#18181B' }
];

export const INITIAL_CHARACTERS = [
  {
    id: 'juan',
    name: 'Juan',
    title: 'The Chill Philosopher Caterpillar',
    initialPos: { x: 40, y: 340 },
    paletteIdx: 0,
    quote: "Hello! I'm Juan. Take a 2-second pause before speaking. Pauses make people think you're deeply intellectual.",
    quotes: [
      "Hello! I'm Juan. Take a 2-second pause. Pausing makes you look mysterious and intellectual.",
      "Never rush your punchline. Let the silence do the heavy lifting.",
      "A filler word is just your brain hitting the buffering icon. Let it buffer in silence!",
      "You don't need 100 words when 12 good ones will blow their minds."
    ],
    avatarType: 'caterpillar',
    promptCategory: 'critical_thinking'
  },
  {
    id: 'mimi',
    name: 'Mimi',
    title: 'The Groovy Peace Glove',
    initialPos: { x: window.innerWidth > 1024 ? window.innerWidth - 180 : 320, y: 220 },
    paletteIdx: 1,
    quote: "Peace, bestie! Say 'like' or 'literally' one more time and I will peace out. Kidding, you're slaying!",
    quotes: [
      "Peace, bestie! Say 'like' one more time and I swear... kidding, you're slaying!",
      "Energy is 80% of communication. If you believe your take, they will too.",
      "Drop your shoulders. Unclench your jaw. Now give me pure main character energy.",
      "Nobody remembers the stumble if you finish with a confident grin!"
    ],
    avatarType: 'peace_hand',
    promptCategory: 'genz_trending'
  },
  {
    id: 'pip',
    name: 'Pip',
    title: 'The Overthinking Hound',
    initialPos: { x: 60, y: 680 },
    paletteIdx: 2,
    quote: "Breathe! I have a PhD in Overthinking. Tip: Speak your worst idea first, the good ones are hiding right behind it.",
    quotes: [
      "Breathe! I have a PhD in Overthinking. Speak first, polish later!",
      "Imposter syndrome is just spicy self-awareness. Use it as fuel.",
      "The crowd isn't judging you as harshly as your inner critic with a clipboard.",
      "If you lose your train of thought, just say 'Which brings me to my core point' and pivot!"
    ],
    avatarType: 'doodle_dog',
    promptCategory: 'personal_fears'
  },
  {
    id: 'sunny',
    name: 'Sunny',
    title: 'The 70s Radiant Daisy',
    initialPos: { x: window.innerWidth > 1024 ? window.innerWidth - 220 : 280, y: 720 },
    paletteIdx: 3,
    quote: "Your thoughts deserve airtime! Radiate warmth and don't apologize for taking up space in the room.",
    quotes: [
      "Your thoughts deserve airtime! Radiate warmth and speak up!",
      "Smiling while speaking physically changes the resonance in your voice. Try it!",
      "A warm tone can deliver the spiciest hot take without creating enemies.",
      "You got through 100% of your most awkward conversations so far. You're undefeated!"
    ],
    avatarType: 'retro_flower',
    promptCategory: 'larp_roles'
  }
];

export default function MoveableCharacters({ onSelectCategory, onTriggerPrompt, isVisible = true }) {
  const [characters, setCharacters] = useState(INITIAL_CHARACTERS);
  const [activeSpeechId, setActiveSpeechId] = useState('juan');
  const [resetKey, setResetKey] = useState(0);

  const handleDragStart = () => {
    playWobble();
  };

  const handleClickCharacter = (char) => {
    playPop();
    setActiveSpeechId(prev => prev === char.id ? null : char.id);
  };

  const handleNextQuote = (charId, e) => {
    e.stopPropagation();
    playPop();
    setCharacters(prev => prev.map(c => {
      if (c.id === charId) {
        const nextIdx = (c.quotes.indexOf(c.quote) + 1) % c.quotes.length;
        return { ...c, quote: c.quotes[nextIdx] };
      }
      return c;
    }));
  };

  const handleColorSwap = (charId, e) => {
    e.stopPropagation();
    playColorSwap();
    setCharacters(prev => prev.map(c => {
      if (c.id === charId) {
        const nextPalette = (c.paletteIdx + 1) % PALETTES.length;
        return { ...c, paletteIdx: nextPalette };
      }
      return c;
    }));
  };

  const resetAllPositions = () => {
    playPop();
    setResetKey(k => k + 1);
    setCharacters(INITIAL_CHARACTERS);
    setActiveSpeechId(null);
  };

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="false">
      {/* Reset Floating Friends Bar */}
      <div className="pointer-events-auto absolute top-20 right-6 flex items-center gap-2 bg-white/90 dark:bg-larp-darkCard/90 backdrop-blur-md px-3 py-1.5 rounded-full border-2 border-larp-ink shadow-neo-sm text-xs font-semibold text-larp-ink dark:text-larp-darkInk transition-all hover:scale-105">
        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="hidden sm:inline">4 Moveable Companions</span>
        <button
          onClick={resetAllPositions}
          className="flex items-center gap-1 ml-1 text-slate-500 hover:text-larp-ink dark:hover:text-white underline decoration-wavy transition-colors"
          title="Reset character locations"
        >
          <RefreshCw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Render Each Character */}
      {characters.map((char) => {
        const palette = PALETTES[char.paletteIdx];
        const isSpeaking = activeSpeechId === char.id;

        return (
          <motion.div
            key={`${char.id}-${resetKey}`}
            drag
            dragMomentum={false}
            dragElastic={0.1}
            onDragStart={handleDragStart}
            initial={{ x: char.initialPos.x, y: char.initialPos.y, scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.15, cursor: 'grabbing' }}
            className="pointer-events-auto absolute cursor-grab select-none touch-none focus:outline-none"
            style={{ touchAction: 'none' }}
          >
            {/* Speech Bubble */}
            <AnimatePresence>
              {isSpeaking && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.9 }}
                  transition={{ duration: 0.18 }}
                  className="absolute bottom-full mb-3 -left-12 sm:-left-20 w-64 sm:w-72 bg-white dark:bg-larp-darkCard border-3 border-larp-ink dark:border-white rounded-2xl p-3.5 shadow-neo-lg z-50 text-larp-ink dark:text-larp-darkInk"
                >
                  <div className="flex items-center justify-between border-b-2 border-larp-ink/10 dark:border-white/10 pb-1.5 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-bold text-sm tracking-wide">{char.name}</span>
                      <span className="text-[10px] bg-larp-sand dark:bg-white/10 px-1.5 py-0.5 rounded-full font-medium text-slate-600 dark:text-slate-300">
                        Friend
                      </span>
                    </div>
                    <button
                      onClick={() => setActiveSpeechId(null)}
                      className="p-0.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-larp-ink dark:hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed font-medium mb-3">
                    "{char.quote}"
                  </p>

                  {/* Character Action Buttons inspired by Woset's [Color] button! */}
                  <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-larp-ink/10 dark:border-white/10">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => handleColorSwap(char.id, e)}
                        className="flex items-center gap-1 bg-larp-yellow hover:bg-amber-300 text-larp-ink border-2 border-larp-ink px-2 py-0.5 rounded-md text-[11px] font-bold shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5 transition-transform"
                        title="Change character skin palette"
                      >
                        <Palette className="w-3 h-3" /> Color
                      </button>
                      <button
                        onClick={(e) => handleNextQuote(char.id, e)}
                        className="flex items-center gap-1 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 text-larp-ink dark:text-white border border-larp-ink/20 px-2 py-0.5 rounded-md text-[11px] font-medium"
                      >
                        <RefreshCw className="w-2.5 h-2.5" /> More
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        playPop();
                        if (onSelectCategory) onSelectCategory(char.promptCategory);
                        if (onTriggerPrompt) onTriggerPrompt(char.promptCategory);
                      }}
                      className="flex items-center gap-1 bg-larp-pink hover:bg-pink-400 text-white font-bold border-2 border-larp-ink px-2 py-0.5 rounded-md text-[11px] shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5"
                    >
                      <Sparkles className="w-3 h-3" /> Spin Prompt
                    </button>
                  </div>

                  {/* Speech bubble arrow pointer */}
                  <div className="absolute -bottom-2.5 left-16 sm:left-24 w-4 h-4 bg-white dark:bg-larp-darkCard border-r-3 border-b-3 border-larp-ink dark:border-white transform rotate-45" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Character Visual SVG */}
            <div
              onClick={() => handleClickCharacter(char)}
              className="relative group transition-transform"
            >
              {/* Click / Drag Tooltip Badge */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-larp-ink text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap shadow-neo-sm pointer-events-none">
                Drag or Click me!
              </div>

              {/* Render Selected Character Avatar */}
              {char.avatarType === 'caterpillar' && (
                <CaterpillarSVG palette={palette} isSpeaking={isSpeaking} />
              )}
              {char.avatarType === 'peace_hand' && (
                <PeaceHandSVG palette={palette} isSpeaking={isSpeaking} />
              )}
              {char.avatarType === 'doodle_dog' && (
                <DoodleDogSVG palette={palette} isSpeaking={isSpeaking} />
              )}
              {char.avatarType === 'retro_flower' && (
                <RetroFlowerSVG palette={palette} isSpeaking={isSpeaking} />
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// 1. JUAN THE CATERPILLAR (Inspired by Woset)
function CaterpillarSVG({ palette, isSpeaking }) {
  return (
    <svg width="100" height="75" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
      {/* Antennae */}
      <path d="M 28 35 Q 20 15 12 18" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="12" cy="18" r="4" fill={palette.primary} stroke={palette.outline} strokeWidth="2.5" />
      <path d="M 38 35 Q 42 12 50 14" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="50" cy="14" r="4" fill={palette.secondary} stroke={palette.outline} strokeWidth="2.5" />

      {/* Segments */}
      <circle cx="95" cy="58" r="16" fill={palette.secondary} stroke={palette.outline} strokeWidth="3.5" />
      <circle cx="76" cy="54" r="17" fill={palette.primary} stroke={palette.outline} strokeWidth="3.5" />
      <circle cx="56" cy="52" r="18" fill={palette.accent} stroke={palette.outline} strokeWidth="3.5" />
      <circle cx="34" cy="48" r="21" fill={palette.primary} stroke={palette.outline} strokeWidth="3.5" />

      {/* Little shoes/legs */}
      <path d="M 30 69 L 28 80 L 36 80" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 52 70 L 50 80 L 58 80" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 72 71 L 70 80 L 78 80" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 92 74 L 90 82 L 97 82" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Face details */}
      <circle cx="28" cy="42" r="3" fill={palette.outline} />
      <path d="M 22 53 Q 28 58 35 52" stroke={palette.outline} strokeWidth="3" strokeLinecap="round" />
      {/* Blush */}
      <circle cx="22" cy="48" r="3" fill={palette.secondary} />
      {/* Curly tail */}
      <path d="M 108 52 Q 116 45 112 38 Q 106 36 104 42" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

// 2. MIMI THE PEACE GLOVE (Inspired by Reference Image 1)
function PeaceHandSVG({ palette, isSpeaking }) {
  return (
    <svg width="85" height="110" viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
      {/* Wrist Cuff */}
      <rect x="28" y="102" width="44" height="18" rx="6" fill={palette.secondary} stroke={palette.outline} strokeWidth="3.5" />
      <line x1="38" y1="106" x2="38" y2="116" stroke={palette.outline} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="50" y1="106" x2="50" y2="116" stroke={palette.outline} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="62" y1="106" x2="62" y2="116" stroke={palette.outline} strokeWidth="2.5" strokeLinecap="round" />

      {/* Palm and Folded Fingers */}
      <path
        d="M 26 102 C 20 90 22 75 24 65 C 25 55 35 52 40 60 C 42 62 45 68 45 72"
        fill="#FFFFFF"
        stroke={palette.outline}
        strokeWidth="3.5"
      />
      {/* Ring & Pinky folded */}
      <path d="M 54 62 C 58 60 68 62 68 70 C 68 76 60 78 54 75" fill="#FFFFFF" stroke={palette.outline} strokeWidth="3.5" />
      <path d="M 52 75 C 58 75 66 78 66 84 C 66 90 58 92 50 88" fill="#FFFFFF" stroke={palette.outline} strokeWidth="3.5" />

      {/* Thumb folded in front */}
      <path d="M 32 75 C 30 70 36 64 44 68 C 50 72 52 82 46 88 C 40 92 34 88 32 75 Z" fill="#FFFFFF" stroke={palette.outline} strokeWidth="3.5" />

      {/* Index Finger (V shape) */}
      <path
        d="M 38 60 L 34 22 C 34 14 46 14 46 22 L 48 55"
        fill="#FFFFFF"
        stroke={palette.outline}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Middle Finger (V shape) */}
      <path
        d="M 50 55 L 56 16 C 56 8 68 8 68 16 L 62 60"
        fill="#FFFFFF"
        stroke={palette.outline}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Retro sparkles around the glove */}
      <path d="M 14 36 Q 18 36 18 32 Q 18 36 22 36 Q 18 36 18 40 Q 18 36 14 36 Z" fill={palette.primary} stroke={palette.outline} strokeWidth="1.5" />
      <path d="M 80 40 Q 84 40 84 36 Q 84 40 88 40 Q 84 40 84 44 Q 84 40 80 40 Z" fill={palette.accent} stroke={palette.outline} strokeWidth="1.5" />
      <circle cx="78" cy="22" r="3" fill={palette.primary} />
    </svg>
  );
}

// 3. PIP THE DOODLE HOUND (Inspired by Woset dog with spectacles & scarf)
function DoodleDogSVG({ palette, isSpeaking }) {
  return (
    <svg width="90" height="110" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
      {/* Droopy Long Ears */}
      <path d="M 32 30 C 18 26 12 48 16 66 C 18 74 26 72 26 62 Z" fill={palette.secondary} stroke={palette.outline} strokeWidth="3.5" />
      <path d="M 68 30 C 82 26 88 48 84 66 C 82 74 74 72 74 62 Z" fill={palette.secondary} stroke={palette.outline} strokeWidth="3.5" />

      {/* Head */}
      <ellipse cx="50" cy="46" rx="24" ry="22" fill="#FFFFFF" stroke={palette.outline} strokeWidth="3.5" />

      {/* Round Nerd Glasses */}
      <circle cx="42" cy="42" r="9" fill="none" stroke={palette.outline} strokeWidth="3" />
      <circle cx="58" cy="42" r="9" fill="none" stroke={palette.outline} strokeWidth="3" />
      <line x1="51" y1="42" x2="49" y2="42" stroke={palette.outline} strokeWidth="3" />
      <line x1="33" y1="42" x2="28" y2="40" stroke={palette.outline} strokeWidth="2.5" />
      <line x1="67" y1="42" x2="72" y2="40" stroke={palette.outline} strokeWidth="2.5" />

      {/* Eyes & Big Dog Snout */}
      <circle cx="42" cy="42" r="3" fill={palette.outline} />
      <circle cx="58" cy="42" r="3" fill={palette.outline} />
      <ellipse cx="50" cy="54" rx="6" ry="4" fill={palette.outline} />
      <path d="M 50 58 L 50 63 M 45 62 Q 50 66 55 62" stroke={palette.outline} strokeWidth="3" strokeLinecap="round" />

      {/* Groovy Scarf */}
      <path d="M 30 68 C 40 64 60 64 70 68 C 65 74 35 74 30 68 Z" fill={palette.primary} stroke={palette.outline} strokeWidth="3" />
      <path d="M 36 71 L 32 94 L 44 92 L 42 72 Z" fill={palette.primary} stroke={palette.outline} strokeWidth="3" />

      {/* Body & Paws */}
      <rect x="34" y="72" width="32" height="34" rx="12" fill="#FFFFFF" stroke={palette.outline} strokeWidth="3.5" />
      <path d="M 38 106 L 38 114 L 46 114" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 62 106 L 62 114 L 54 114" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" />

      {/* Happy Wagging Tail */}
      <path d="M 66 90 Q 82 86 80 74" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

// 4. SUNNY THE RETRO DAISY (Inspired by Reference Image 1)
function RetroFlowerSVG({ palette, isSpeaking }) {
  return (
    <svg width="95" height="95" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
      {/* Rotating Petals Group */}
      <g className="animate-spin-slow origin-center" style={{ transformOrigin: '55px 55px' }}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <ellipse
            key={angle}
            cx="55"
            cy="22"
            rx="12"
            ry="18"
            fill={i % 2 === 0 ? palette.primary : palette.secondary}
            stroke={palette.outline}
            strokeWidth="3.5"
            transform={`rotate(${angle} 55 55)`}
          />
        ))}
      </g>

      {/* Center Smiley Face */}
      <circle cx="55" cy="55" r="24" fill={palette.accent} stroke={palette.outline} strokeWidth="4" />
      
      {/* Groovy 70s Cartoon Eyes */}
      <circle cx="47" cy="50" r="4.5" fill={palette.outline} />
      <circle cx="45.5" cy="48.5" r="1.5" fill="#FFFFFF" />
      
      <circle cx="63" cy="50" r="4.5" fill={palette.outline} />
      <circle cx="61.5" cy="48.5" r="1.5" fill="#FFFFFF" />

      {/* Rosy Cheeks */}
      <ellipse cx="43" cy="58" rx="3.5" ry="2" fill={palette.secondary} />
      <ellipse cx="67" cy="58" rx="3.5" ry="2" fill={palette.secondary} />

      {/* Big Smile */}
      <path d="M 47 57 Q 55 68 63 57" stroke={palette.outline} strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
