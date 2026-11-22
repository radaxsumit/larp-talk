# LarpTalk ✦ Impromptu Speaking & Articulation Simulator

> A single-page, zero-scroll web application built to train spontaneous thinking, clear articulation, and impromptu public speaking under an engaging, distraction-free frame.

![LarpTalk Preview](https://img.shields.io/badge/Status-Production%20Ready-7C6AE8?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Tailwind%20%7C%20Framer%20Motion-6ABED8?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-E8ECF0?style=for-the-badge)

---

## ⚡ What is LarpTalk?

**LarpTalk** is an interactive verbal sparring and articulation simulator. It eliminates stage fright and verbal hesitation by providing surprise topics, a rapid countdown timer, and structured speaking frameworks:
- **Zero Preparation**: Spin a topic and start speaking aloud immediately for 60 seconds.
- **Master Thinking on Your Feet**: Structure your ideas spontaneously with the **3-Part Speech Arc** (`01. What?` → `02. So What?` → `03. Now What?`).
- **Eliminate Verbal Fillers**: Repetitive short reps train your brain to speak smoothly without "um", "uh", or awkward pauses.

---

## ✨ Features

- **Iconic Speaking Person Logo (🗣️)**: Custom SVG identity representing impromptu voice and verbal resonance.
- **Physics-Based Reel Spinner**: Cubic ease-out ticker with real-time Web Audio API mechanical synthesis and landing chimes (zero external audio files).
- **Zero Scrolling / Single Viewport**: Clean vertical alignment with elevated, comfortable action controls and breathing room on all screen resolutions.
- **Celestial Orbital Particle System**: Dynamic responsive multi-layered orbits with counter-rotating astrolabe rings, core breathing nebula aura, quantum particles, and spin shockwaves.
- **Interactive "How It Works" Onboarding**: Instant 3-step walkthrough explaining what LarpTalk is and how to practice.
- **Clean Round Complete Debrief**: Straightforward post-session card with time spoken, practice confirmation, and actionable articulation tips (zero confusing jargon).
- **Speaking Countdown Timer**: Circular SVG timer with progress ring and instant arc guidance.
- **Niche Categorization**: Filter topics across *Everyday & Relatable*, *Startups & Executive*, *Psychology & Stoicism*, *High-Stakes Friction*, and *Critical Thinking*.


---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/) + HTML5 Canvas
- **Typography**: Fraunces (Variable Display Serif), Outfit (Geometric Sans), JetBrains Mono
- **Icons**: [Lucide React](https://lucide.dev/)
- **Audio Engine**: Pure Web Audio API synthesis (oscillators, white noise buffers, bandpass filters)

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` or `pnpm`

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/larp-talk.git

# Navigate into the project folder
cd larp-talk

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Visit `http://localhost:5173` (or `http://localhost:3000`) in your browser.

### Production Build

```bash
# Build optimized static production bundle
npm run build

# Preview production build locally
npm run preview
```

The output will be generated inside the `dist/` directory.

---

## 📁 Project Structure

```text
larp-talk/
├── index.html                   # HTML entry point with fonts & meta tags
├── package.json                 # Project dependencies & build scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Custom color tokens & typography
├── vite.config.js               # Vite bundler configuration
├── src/
│   ├── main.jsx                 # React root DOM mount
│   ├── App.jsx                  # Master viewport layout & modal state
│   ├── index.css                # Tailwind directives & global utility rules
│   ├── components/
│   │   ├── UnpromptedHeader.jsx       # Header, brand, streak, niche filter, and modes
│   │   ├── UnpromptedReel.jsx         # Central topic reel, spin physics, & widgets
│   │   ├── UnpromptedTimerOverlay.jsx # Circular countdown speaking timer overlay
│   │   ├── InteractiveOrbitalDots.jsx # Interactive HTML5 canvas particle background
│   │   ├── ExecutiveAuditModal.jsx    # Post-round debrief & performance summary
│   │   └── CustomScenarioModal.jsx    # Custom topic builder modal
│   ├── data/
│   │   └── topics.js            # Curated speaking prompts across 5 niches
│   └── utils/
│       └── soundEffects.js      # Web Audio API procedural sound synthesizer
```

---

## 👤 Author

**Sumit Prajapati**  
- Instagram: [@sumit_prajapati_3](https://www.instagram.com/sumit_prajapati_3)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
