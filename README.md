# LarpTalk ✦ Impromptu Speaking & Articulation Simulator

> A single-page, zero-scroll web application built to train spontaneous thinking, clear articulation, and impromptu public speaking under an engaging, distraction-free frame.

![LarpTalk Preview](https://img.shields.io/badge/Status-Production%20Ready-7C6AE8?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20WebGL-6ABED8?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-E8ECF0?style=for-the-badge)

---

## ⚡ What is LarpTalk?

**LarpTalk** is an interactive verbal sparring and articulation simulator. It eliminates stage fright and verbal hesitation by providing surprise topics, a rapid countdown timer, and structured speaking frameworks:
- **Zero Preparation**: Draw a topic and start speaking aloud immediately for 60 seconds.
- **Master Thinking on Your Feet**: Structure your ideas spontaneously with the **3-Part Speech Arc** (`01. What?` → `02. So What?` → `03. Now What?`).
- **Eliminate Verbal Fillers**: Repetitive short reps train your brain to speak smoothly without "um", "uh", or awkward pauses.

---

## ✨ Features

- **Living LED wave**: A full-screen WebGL dot wave that the pointer pushes around and clicks ripple through.
- **Flick to draw**: Flick the star's orbit, click it, or press `Space`. Topics run across the wave as LED letters, then settle into sharp type.
- **The wave is the clock**: While you speak, the light drains from the screen as your 1, 5, 10 or 15 minutes run out.
- **Three modes**: *Off the cuff*, *Deep thinker* (30 seconds to plan a What / So what / Now what arc) and *LARP persona*.
- **Topic categories**: *Everyday & Relatable*, *Startups & Executive*, *Psychology & Stoicism*, *High-Stakes Friction* and *Critical Thinking & Wit*.
- **Shortcuts**: `Space` draw, `T` start the timer, `M` mute, `?` help.
- **Private by design**: No server code, no cookies, no browser storage, no recording.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Graphics**: Hand-written WebGL shaders, no graphics library
- **Styling**: Plain CSS
- **Typography**: Archivo (expanded) + IBM Plex Mono
- **Audio**: Web Audio API synthesis, no audio files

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

Visit `http://localhost:3000` in your browser.

### Production Build

```bash
# Build optimized static production bundle
npm run build

# Preview production build locally
npm run preview
```

The output will be generated inside the `dist/` directory.

### Docker

```bash
docker compose up -d --build
```

Serves the site at `http://localhost:8080` from a small non-root nginx container. Change the first number in `docker-compose.yml` (`"8080:8080"`) to use another port.

---

## 📁 Project Structure

```text
larp-talk/
├── index.html                 # Page shell, fonts & meta tags
├── public/favicon.jpg
└── src/
    ├── App.jsx                # Screen layout, topic drawing, shortcuts
    ├── constants.js           # Modes, durations, links
    ├── index.css              # All styles
    ├── components/
    │   ├── StarControl.jsx    # The star and orbit you flick
    │   └── HelpDialog.jsx     # How it works & invite link
    ├── hooks/useRound.js      # Think -> speak -> done timer
    ├── wave/
    │   ├── createWave.js      # Wave engine: drawing, pointer push, headline fit
    │   └── shaders.js         # WebGL shaders
    ├── data/topics.js         # Speaking prompts across 5 categories
    └── utils/soundEffects.js  # Synthesised sounds
```

---

## 👤 Author

**Sumit Prajapati**  
- Instagram: [@sumit_prajapati_3](https://www.instagram.com/sumit_prajapati_3)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
