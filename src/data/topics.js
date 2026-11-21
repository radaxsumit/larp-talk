export const NICHES = [
  { id: 'all', label: 'All Niches' },
  { id: 'executive', label: 'Startups & Executive' },
  { id: 'psychology', label: 'Psychology & Stoicism' },
  { id: 'negotiation', label: 'High-Stakes Friction' },
  { id: 'critical', label: 'Critical Thinking & Wit' }
];

export const TOPICS = [
  // 1. Executive & Startups
  {
    id: 't-1',
    niche: 'executive',
    word: 'Asymmetric Upside',
    prompt: 'Why high-performers actively seek opportunities with capped downside and unlimited upside, while average operators play not to lose.',
    arc: {
      what: 'Define asymmetric upside vs conventional safe linear career paths.',
      soWhat: 'Explain the mathematical compounding that occurs when you embrace calculated risk.',
      nowWhat: 'Challenge the listener to identify one asymmetric bet they are avoiding today.'
    }
  },
  {
    id: 't-2',
    niche: 'executive',
    word: 'Radical Candor',
    prompt: 'Deliver a masterclass on why withholding critical feedback is an act of cowardice disguised as politeness.',
    arc: {
      what: 'Distinguish authentic caring with direct challenge from ruinous empathy.',
      soWhat: 'Describe how unaddressed mediocrity spreads across an organization like a contagion.',
      nowWhat: 'State the one conversation you would have today if you possessed zero fear.'
    }
  },
  {
    id: 't-3',
    niche: 'executive',
    word: 'Scope Creep',
    prompt: 'How to draw an unmovable commercial boundary with a demanding tier-1 enterprise client without flinching.',
    arc: {
      what: 'Define how small concessions cumulatively destroy team morale and profitability.',
      soWhat: 'Frame the boundary not as hostility, but as fidelity to exceptional quality.',
      nowWhat: 'Deliver the exact script you use to say an elegant, irreversible "No".'
    }
  },
  {
    id: 't-4',
    niche: 'executive',
    word: 'Parkinson\'s Law',
    prompt: 'Why work expands to fill the time allotted, and how artificial 4-hour constraints unlock elite output.',
    arc: {
      what: 'Explain Parkinson\'s Law and the myth of the 40-hour knowledge work week.',
      soWhat: 'Break down how urgency forces ruthless prioritization of the essential 20%.',
      nowWhat: 'Issue a challenge to cut upcoming meeting and project deadlines in half.'
    }
  },
  {
    id: 't-5',
    niche: 'executive',
    word: 'The Cold Termination',
    prompt: 'You are letting go of an entitled high-earner who disrespects culture. Speak with lethal, composed professionalism.',
    arc: {
      what: 'Deliver the decision in the opening 10 seconds: the decision is final.',
      soWhat: 'Refuse to litigate past grievances; standards are absolute and non-negotiable.',
      nowWhat: 'Outline the clean separation protocol with dignified finality.'
    }
  },

  // 2. Psychology & Stoicism
  {
    id: 't-6',
    niche: 'psychology',
    word: 'The Hedonic Treadmill',
    prompt: 'Why acquiring the luxury car or promotion only resets your baseline happiness to zero within 60 days.',
    arc: {
      what: 'Unpack hedonic adaptation and the human tendency to normalize abundance.',
      soWhat: 'Why seeking fulfillment in external accumulation guarantees chronic discontent.',
      nowWhat: 'Reframe true wealth as the elimination of unnecessary desires.'
    }
  },
  {
    id: 't-7',
    niche: 'psychology',
    word: 'Voluntary Hardship',
    prompt: 'Defend why physical and mental friction are essential armor against the existential fragility of modern comfort.',
    arc: {
      what: 'Contrast the biological design of men with the padded comfort of modern existence.',
      soWhat: 'How self-imposed duress inoculates the central nervous system against real panic.',
      nowWhat: 'Prescribe three daily micro-adversities to reclaim mental toughness.'
    }
  },
  {
    id: 't-8',
    niche: 'psychology',
    word: 'Status Games',
    prompt: 'Deconstruct why intelligent men waste decades playing zero-sum prestige games instead of creating sovereign wealth.',
    arc: {
      what: 'Contrast status games (zero-sum, hierarchy) with wealth games (positive-sum, creation).',
      soWhat: 'Expose the psychological trap of needing the approval of peers you don\'t respect.',
      nowWhat: 'Define what stepping entirely off the status treadmill looks like.'
    }
  },
  {
    id: 't-9',
    niche: 'psychology',
    word: 'The Over-Explaining Trap',
    prompt: 'Why justifying your decisions with paragraphs signals weakness, and how silence establishes instant leverage.',
    arc: {
      what: 'Identify the subconscious insecurity that drives over-explaining and pleading.',
      soWhat: 'Notice how concise, unadorned statements force the other party to lean in.',
      nowWhat: 'Practice stating your conclusion in one sentence and holding the pause.'
    }
  },
  {
    id: 't-10',
    niche: 'psychology',
    word: 'Anger as Surrender',
    prompt: 'Prove why losing your emotional temper in conflict is an overt admission that you have run out of strategic options.',
    arc: {
      what: 'Deconstruct the illusion that rage projects strength.',
      soWhat: 'Demonstrate how calculated stillness unnerves emotional opponents.',
      nowWhat: 'Explain how to convert sudden adrenaline into surgical analytical precision.'
    }
  },

  // 3. High-Stakes Friction & Negotiation
  {
    id: 't-11',
    niche: 'negotiation',
    word: 'Anchor Pricing',
    prompt: 'How setting an audacious first number in a negotiation permanently shifts the reality of the room.',
    arc: {
      what: 'Explain cognitive anchoring and how reference points bias human valuation.',
      soWhat: 'Why starting conservatively guarantees leaving 40% of value on the table.',
      nowWhat: 'Explain how to defend an aggressive anchor without flinching.'
    }
  },
  {
    id: 't-12',
    niche: 'negotiation',
    word: 'The 2-Second Rule',
    prompt: 'Why waiting two full seconds before answering any challenging question makes you sound 5x more intelligent.',
    arc: {
      what: 'Describe the common panic of answering before your brain has formed the thesis.',
      soWhat: 'How a deliberate pause signals composure, emotional control, and authority.',
      nowWhat: 'Adopt the habit: inhale, maintain eye contact, then speak.'
    }
  },
  {
    id: 't-13',
    niche: 'negotiation',
    word: 'Zero-Apology Compensation',
    prompt: 'You generated \$2M in gross efficiency. Request a 35% equity adjustment without a shred of awkwardness.',
    arc: {
      what: 'Anchor immediately with verifiable, empirical business ROI.',
      soWhat: 'Frame the adjustment as logical market alignment rather than a personal favor.',
      nowWhat: 'Stop speaking immediately after stating the figure. Let silence do the work.'
    }
  },

  // 4. Critical Thinking & Wit
  {
    id: 't-14',
    niche: 'critical',
    word: 'First Principles',
    prompt: 'How Elon Musk and Aristotle strip problems down to fundamental truths rather than reasoning by analogy.',
    arc: {
      what: 'Contrast reasoning by analogy (copying) with reasoning from first principles (physics).',
      soWhat: 'Why conventional wisdom in most industries is just inherited laziness.',
      nowWhat: 'Break down an everyday problem into its irreducible axioms.'
    }
  },
  {
    id: 't-15',
    niche: 'critical',
    word: 'Brainrot',
    prompt: 'Analyze how fragmented short-form dopamine loops are quietly dismantling the human capacity for sustained thought.',
    arc: {
      what: 'Define brainrot in physiological terms: neural synaptic pruning under rapid hyper-stimulation.',
      soWhat: 'Why someone with unbroken 4-hour cognitive focus will easily outperform 99% of peers.',
      nowWhat: 'Declare intentional boredom as the single most valuable cognitive asset of this decade.'
    }
  },
  {
    id: 't-16',
    niche: 'critical',
    word: 'The Compromise Effect',
    prompt: 'Why middle-of-the-road compromises in product and strategy usually produce mediocre garbage that pleases nobody.',
    arc: {
      what: 'Explain how design-by-committee dilutes bold vision into bland neutrality.',
      soWhat: 'Why polarized love-or-hate positioning wins out against lukewarm universal acceptance.',
      nowWhat: 'Defend taking an uncompromising stance on your next strategic decision.'
    }
  },
  {
    id: 't-17',
    niche: 'critical',
    word: 'Muscle Memory',
    prompt: 'Why communication is not an intellectual theory, but a physical muscle conditioned through low-stakes verbal sparring.',
    arc: {
      what: 'Why reading books on public speaking never prevents you from freezing under pressure.',
      soWhat: 'How daily 60-second impromptu reps wire rapid neural retrieval into subconscious reflexes.',
      nowWhat: 'Commit to one unprompted sparring session every single morning.'
    }
  }
];

export const FILLER_WORDS = [
  'um',
  'uh',
  'like',
  'literally',
  'basically',
  'actually',
  'you know',
  'kinda',
  'sort of',
  'so yeah',
  'honestly',
  'i mean'
];
