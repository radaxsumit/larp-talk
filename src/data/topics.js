export const NICHES = [
  { id: 'all', label: 'All Niches' },
  { id: 'everyday', label: 'Everyday & Relatable' },
  { id: 'executive', label: 'Startups & Executive' },
  { id: 'psychology', label: 'Psychology & Stoicism' },
  { id: 'negotiation', label: 'High-Stakes Friction' },
  { id: 'critical', label: 'Critical Thinking & Wit' }
];

export const TOPICS = [
  // ===== EVERYDAY & RELATABLE =====
  {
    id: 'e-1',
    niche: 'everyday',
    word: 'Imposter Syndrome',
    prompt: 'That nagging feeling you don\'t deserve your seat at the table — and why everyone around you probably feels it too.',
    tooltip: 'The persistent belief that you\'re a fraud despite evidence of competence. Extremely common.',
    arc: {
      what: 'Describe a moment where you felt like a complete fraud despite actually being qualified.',
      soWhat: 'Explain why high-performers ironically suffer from this more than the genuinely incompetent.',
      nowWhat: 'Share one reframe that instantly neutralizes the "I don\'t belong here" spiral.'
    }
  },
  {
    id: 'e-2',
    niche: 'everyday',
    word: 'Sunday Scaries',
    prompt: 'Why Sunday evenings feel heavier than Monday mornings — and what that dread is actually trying to tell you.',
    tooltip: 'The anxiety or dread felt on Sunday evenings about the upcoming work week.',
    arc: {
      what: 'Describe the physical sensation of Sunday dread: the tight chest, the doom-scroll, the clock-watching.',
      soWhat: 'Argue whether Sunday Scaries are a lifestyle problem or a career misalignment signal.',
      nowWhat: 'Share a Sunday evening ritual that actually works to defuse the anxiety.'
    }
  },
  {
    id: 'e-3',
    niche: 'everyday',
    word: 'People Pleasing',
    prompt: 'Why saying "yes" to everyone is actually saying "no" to yourself — and how to stop without feeling guilty.',
    tooltip: 'Chronic accommodation of others at the expense of your own needs and boundaries.',
    arc: {
      what: 'Describe the cycle: agree, resent, burn out, repeat.',
      soWhat: 'Explain why people-pleasers are often the angriest people in the room.',
      nowWhat: 'Give the exact script for a guilt-free "no" that preserves the relationship.'
    }
  },
  {
    id: 'e-4',
    niche: 'everyday',
    word: 'Comparison Trap',
    prompt: 'You\'re comparing your behind-the-scenes to everyone else\'s highlight reel. Talk about why this destroys progress.',
    tooltip: 'The habit of measuring your worth against curated versions of other people\'s lives.',
    arc: {
      what: 'Describe the dopamine crash of scrolling through someone\'s "perfect life" posts.',
      soWhat: 'Explain why comparison is biologically wired but socially poisonous in the social media age.',
      nowWhat: 'Name one metric you should compare against instead: your own yesterday.'
    }
  },
  {
    id: 'e-5',
    niche: 'everyday',
    word: 'Overthinking',
    prompt: 'Your brain running 47 scenarios at 3AM about something you said 6 hours ago. Why we do this and how to stop.',
    tooltip: 'Excessive rumination and mental replay of events, decisions, or conversations.',
    arc: {
      what: 'Describe the 3AM thought spiral: replaying a conversation and "winning" it differently each time.',
      soWhat: 'Explain the neurological loop that makes overthinking feel productive when it\'s actually paralyzing.',
      nowWhat: 'Share a technique to break the loop within 60 seconds.'
    }
  },
  {
    id: 'e-6',
    niche: 'everyday',
    word: 'Setting Boundaries',
    prompt: 'Why boundaries aren\'t walls — they\'re doors with locks that you control. And why people get angry when you install them.',
    tooltip: 'Defining and communicating your personal limits in relationships and work.',
    arc: {
      what: 'Explain the difference between a boundary and an ultimatum.',
      soWhat: 'Why the people who resist your boundaries the most are the ones who benefited most from you having none.',
      nowWhat: 'State one boundary you need to set this week and the exact words to use.'
    }
  },
  {
    id: 'e-7',
    niche: 'everyday',
    word: 'Comfort Zone',
    prompt: 'That invisible cage you built yourself — and why the door has always been open.',
    tooltip: 'The psychological space where activities feel familiar and safe, limiting growth.',
    arc: {
      what: 'Describe your comfort zone in vivid detail: what does it look, sound, and feel like?',
      soWhat: 'Argue whether comfort zones protect you or slowly suffocate your potential.',
      nowWhat: 'Name one specific thing you\'d do tomorrow if fear wasn\'t a factor.'
    }
  },
  {
    id: 'e-8',
    niche: 'everyday',
    word: 'Phone Addiction',
    prompt: 'You check your phone 96 times a day. That\'s not a habit — it\'s a leash.',
    tooltip: 'Compulsive smartphone use that fragments attention and hijacks your time.',
    arc: {
      what: 'Describe the phantom vibration, the mindless unlock, the "just checking" that becomes 40 minutes.',
      soWhat: 'Calculate the actual hours lost per week and what you could build with that time instead.',
      nowWhat: 'Propose a 7-day phone detox protocol that\'s actually realistic.'
    }
  },
  {
    id: 'e-9',
    niche: 'everyday',
    word: 'Fear of Judgment',
    prompt: 'Everyone is too busy worrying about themselves to judge you — but your brain refuses to believe that.',
    tooltip: 'The anxiety about how others perceive you, often wildly overestimated.',
    arc: {
      what: 'Describe the last time you held back from doing something because "people might think..."',
      soWhat: 'Explain the spotlight effect: why we massively overestimate how much others notice or care.',
      nowWhat: 'Challenge yourself to do one mildly embarrassing thing this week on purpose.'
    }
  },
  {
    id: 'e-10',
    niche: 'everyday',
    word: 'Procrastination',
    prompt: 'It\'s not laziness — it\'s emotional avoidance wearing a "I\'ll do it later" disguise.',
    tooltip: 'Delaying tasks not from lack of ability but from emotional discomfort with the task.',
    arc: {
      what: 'Describe the anatomy of procrastination: the dread, the distraction, the guilt loop.',
      soWhat: 'Explain why procrastination is an emotion regulation problem, not a time management one.',
      nowWhat: 'Share the "2-minute start" technique and why beginning is 90% of finishing.'
    }
  },
  {
    id: 'e-11',
    niche: 'everyday',
    word: 'Small Talk',
    prompt: 'You hate it, everyone hates it, but it\'s the gateway drug to every meaningful connection you\'ll ever make.',
    tooltip: 'Light, casual conversation that serves as a social bridge to deeper connection.',
    arc: {
      what: 'Describe why small talk feels painful for introverts and thinkers.',
      soWhat: 'Make the case that every deep friendship you have started with awkward small talk.',
      nowWhat: 'Give 3 conversation starters that skip weather and go straight to interesting.'
    }
  },
  {
    id: 'e-12',
    niche: 'everyday',
    word: 'Decision Fatigue',
    prompt: 'By 4PM your brain has made 35,000 decisions and now it can\'t even choose what to eat for dinner.',
    tooltip: 'The deterioration of decision quality after a long session of decision making.',
    arc: {
      what: 'Explain why CEOs wear the same outfit and why Steve Jobs only owned black turtlenecks.',
      soWhat: 'Show how micro-decisions silently drain the energy needed for the decisions that actually matter.',
      nowWhat: 'List 3 daily decisions you can automate or eliminate starting tomorrow.'
    }
  },

  // ===== EXECUTIVE & STARTUPS =====
  {
    id: 't-1',
    niche: 'executive',
    word: 'Asymmetric Upside',
    prompt: 'Why high-performers actively seek opportunities with capped downside and unlimited upside.',
    tooltip: 'Bets where you can\'t lose much but can win big — the core of smart risk-taking.',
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
    prompt: 'Why withholding critical feedback is an act of cowardice disguised as politeness.',
    tooltip: 'Caring personally while challenging directly — honest feedback without being a jerk.',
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
    prompt: 'How to draw an unmovable boundary with a demanding client without flinching.',
    tooltip: 'When a project\'s requirements keep expanding beyond the original agreement.',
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
    prompt: 'Work expands to fill the time allotted — and how artificial constraints unlock elite output.',
    tooltip: 'The observation that work grows to fill whatever time is available for it.',
    arc: {
      what: 'Explain Parkinson\'s Law and the myth of the 40-hour knowledge work week.',
      soWhat: 'Break down how urgency forces ruthless prioritization of the essential 20%.',
      nowWhat: 'Issue a challenge to cut upcoming meeting and project deadlines in half.'
    }
  },

  // ===== PSYCHOLOGY & STOICISM =====
  {
    id: 't-6',
    niche: 'psychology',
    word: 'Hedonic Treadmill',
    prompt: 'Why acquiring the luxury car or promotion only resets your baseline happiness to zero within 60 days.',
    tooltip: 'The tendency to return to a baseline level of happiness regardless of positive changes.',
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
    prompt: 'Why physical and mental friction are essential armor against the fragility of modern comfort.',
    tooltip: 'Deliberately choosing difficulty to build resilience — cold showers, fasting, hard workouts.',
    arc: {
      what: 'Contrast the biological design of humans with the padded comfort of modern existence.',
      soWhat: 'How self-imposed duress inoculates the nervous system against real panic.',
      nowWhat: 'Prescribe three daily micro-adversities to reclaim mental toughness.'
    }
  },
  {
    id: 't-8',
    niche: 'psychology',
    word: 'Status Games',
    prompt: 'Why intelligent people waste decades playing zero-sum prestige games instead of creating sovereign wealth.',
    tooltip: 'Competing for social rank rather than building lasting value — a losing game.',
    arc: {
      what: 'Contrast status games (zero-sum, hierarchy) with wealth games (positive-sum, creation).',
      soWhat: 'Expose the psychological trap of needing approval from peers you don\'t respect.',
      nowWhat: 'Define what stepping entirely off the status treadmill looks like.'
    }
  },
  {
    id: 't-9',
    niche: 'psychology',
    word: 'Over-Explaining',
    prompt: 'Why justifying your decisions with paragraphs signals weakness, and how silence establishes instant leverage.',
    tooltip: 'The insecure habit of defending every choice with excessive detail nobody asked for.',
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
    prompt: 'Losing your emotional temper in conflict is an admission that you\'ve run out of strategic options.',
    tooltip: 'When anger takes over, you\'ve lost control of both the conversation and yourself.',
    arc: {
      what: 'Deconstruct the illusion that rage projects strength.',
      soWhat: 'Demonstrate how calculated stillness unnerves emotional opponents.',
      nowWhat: 'Explain how to convert sudden adrenaline into surgical analytical precision.'
    }
  },

  // ===== HIGH-STAKES FRICTION & NEGOTIATION =====
  {
    id: 't-11',
    niche: 'negotiation',
    word: 'Anchor Pricing',
    prompt: 'How setting an audacious first number permanently shifts the reality of the room.',
    tooltip: 'The cognitive bias where the first number mentioned becomes the reference point for all negotiation.',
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
    prompt: 'Why waiting two full seconds before answering any question makes you sound significantly more intelligent.',
    tooltip: 'A deliberate pause before responding that signals composure and authority.',
    arc: {
      what: 'Describe the common panic of answering before your brain has formed the thesis.',
      soWhat: 'How a deliberate pause signals composure, emotional control, and authority.',
      nowWhat: 'Adopt the habit: inhale, maintain eye contact, then speak.'
    }
  },
  {
    id: 't-13',
    niche: 'negotiation',
    word: 'Strategic Silence',
    prompt: 'The person who speaks first after the offer has been made... loses.',
    tooltip: 'Using deliberate silence as a negotiation tool to create pressure and extract concessions.',
    arc: {
      what: 'Explain why humans are psychologically compelled to fill silence.',
      soWhat: 'Show how silence after a bold statement forces the other party to negotiate against themselves.',
      nowWhat: 'Practice the "state and stare" technique in your next difficult conversation.'
    }
  },

  // ===== CRITICAL THINKING & WIT =====
  {
    id: 't-14',
    niche: 'critical',
    word: 'First Principles',
    prompt: 'Strip problems down to fundamental truths rather than reasoning by analogy.',
    tooltip: 'Breaking down complex problems into basic elements and reasoning up from there.',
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
    prompt: 'Short-form dopamine loops are quietly dismantling your capacity for sustained thought.',
    tooltip: 'The cognitive decline from excessive consumption of low-effort, high-stimulation content.',
    arc: {
      what: 'Define brainrot: neural pruning under rapid hyper-stimulation.',
      soWhat: 'Why someone with unbroken 4-hour focus will outperform 99% of peers.',
      nowWhat: 'Declare intentional boredom as the most valuable cognitive asset of this decade.'
    }
  },
  {
    id: 't-16',
    niche: 'critical',
    word: 'Sunk Cost Fallacy',
    prompt: 'You\'ve invested 3 years into something that isn\'t working. Walking away feels like failure — but staying is the real failure.',
    tooltip: 'Continuing something because of past investment rather than future value.',
    arc: {
      what: 'Explain why "I\'ve already put so much into this" is the most expensive sentence in human decision-making.',
      soWhat: 'Show how sunk costs trap people in bad relationships, dead-end jobs, and failing businesses.',
      nowWhat: 'Ask yourself: "If I were starting fresh today, would I choose this?" If no, leave.'
    }
  },
  {
    id: 't-17',
    niche: 'critical',
    word: 'Echo Chambers',
    prompt: 'You think you\'re well-informed. You\'re actually in a carefully curated bubble that only confirms what you already believe.',
    tooltip: 'Environments where you only encounter information or opinions that reinforce your existing views.',
    arc: {
      what: 'Describe how algorithms and social circles create invisible information silos.',
      soWhat: 'Explain why confident ignorance is more dangerous than acknowledged uncertainty.',
      nowWhat: 'Commit to regularly consuming one source that makes you genuinely uncomfortable.'
    }
  },
  {
    id: 't-18',
    niche: 'critical',
    word: 'Muscle Memory',
    prompt: 'Communication is not a theory — it\'s a physical muscle conditioned through low-stakes verbal sparring.',
    tooltip: 'Building speaking skills through repetition until they become automatic reflexes.',
    arc: {
      what: 'Why reading books on speaking never prevents you from freezing under pressure.',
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
