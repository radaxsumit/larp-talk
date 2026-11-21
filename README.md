# LARP-Talk ✦ Impromptu Speaking & Critical Thinking Gym

> A single-page, zero-scroll web application built to train spontaneous thinking, articulation, and impromptu communication under a disciplined, gamified frame.

![LARP-Talk Preview](https://img.shields.io/badge/Status-Production%20Ready-7C6AE8?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Tailwind%20%7C%20Framer%20Motion-6ABED8?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-E8ECF0?style=for-the-badge)

---

## ⚡ Overview

**LARP-Talk** is an interactive verbal sparring and communication gym inspired by editorial typography and physics-based reels. It helps users:
- Conquer overthinking and hesitation through spontaneous speaking reps.
- Structure ideas on the fly using the universal **3-Part Speech Arc** (`01. What?` → `02. So What?` → `03. Now What?`).
- Build daily consistency through streak tracking and focused time constraints.

---

## ✨ Features

- **Physics-Based Reel Spinner**: Cubic ease-out ticker with real-time Web Audio API mechanical synthesis and landing chimes (zero external audio files).
- **Zero Scrolling / Single Viewport**: Engineered to fit strictly in `100vh` for complete focus with no distractions.
- **Interactive Orbital Particle Canvas**: Dual orbital ring particle system that starts scattered, converges into an orbiting ring, reacts fluidly to mouse proximity, and accelerates during spins.
- **Distraction-Free Speaking Timer**: Circular SVG countdown timer with smooth progress ring, speech arc prompts, and quick duration selectors (`30s`, `1m`, `1.5m`, `2m`).
- **Context Tooltips**: Hover over any topic heading to reveal relatable context explanations and talking angles.
- **Niche Categorization**: Filter topics across *Everyday & Relatable*, *Startups & Executive*, *Psychology & Stoicism*, *High-Stakes Friction*, and *Critical Thinking*.
- **Custom Scenario Forge**: Add your own custom practice topics and speech arcs dynamically.
- **Post-Session Audit**: Clean debrief modal detailing round metrics, streak count, and copyable session summaries.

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

## 🌐 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your `larp-talk` repository.
4. Framework Preset will auto-detect as **Vite**.
5. Click **"Deploy"** — your live site will be ready in seconds!

### Deploy to Netlify
1. Go to [Netlify](https://www.netlify.com/) and select **"Add new site"** > **"Import an existing project"**.
2. Connect your GitHub repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **"Deploy site"**.

---

## 👤 Author

**Sumit Prajapati**  
- Instagram: [@sumit_prajapati_3](https://www.instagram.com/sumit_prajapati_3)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
