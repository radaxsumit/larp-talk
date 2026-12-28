<div align="center">

# LarpTalk

**Draw a surprise topic. Speak out loud. Get better at thinking on your feet.**

[![Live site](https://img.shields.io/badge/Live-larptalk.sumitdev.xyz-4aa8f5?style=flat-square)](https://larptalk.sumitdev.xyz/)
![React 18](https://img.shields.io/badge/React-18-000?style=flat-square&logo=react)
![WebGL](https://img.shields.io/badge/WebGL-hand--written_shaders-000?style=flat-square&logo=webgl)
![Vite 6](https://img.shields.io/badge/Vite-6-000?style=flat-square&logo=vite)
![Docker](https://img.shields.io/badge/Docker-ready-000?style=flat-square&logo=docker)

<a href="https://larptalk.sumitdev.xyz/">
  <img src="docs/demo.webp" alt="LarpTalk demo: flicking the star draws a topic in LED letters, then the wave drains as the speaking time runs out" width="820">
</a>

### [Try it live](https://larptalk.sumitdev.xyz/)

No sign-up. No recording. Works on your phone.

</div>

## Why LarpTalk

Most people practise what they will say. Few practise having nothing prepared. LarpTalk gives you a topic you didn't choose and a clock, so you get used to starting before you feel ready.

## How it works

1. **Flick the star** to draw one of 29 topics.
2. **Start speaking.** Say it out loud, to the room or to a friend.
3. **Watch the light.** The wave drains from the screen as your time runs out.

Stuck? Say **what** it is, **so what** (why it matters), then **now what** (what to do about it).

| Draw a topic | Speak until the light runs out | On your phone |
|:---:|:---:|:---:|
| <img src="docs/topic.jpg" alt="A topic on the LED wave" height="190"> | <img src="docs/speaking.jpg" alt="The speaking timer with a three-part plan" height="190"> | <img src="docs/mobile.jpg" alt="LarpTalk on a phone" height="190"> |

## Features

| | |
|---|---|
| **A wave you can touch** | Push the dots with your pointer, or click to send a ripple through them |
| **LED topic draw** | Topics race across the wave in dots, then settle into sharp type. A harder flick means a longer draw |
| **Three modes** | *Off the cuff*, *Deep thinker* (30 seconds to plan three parts) and *LARP persona* (pitch like the executive in the room) |
| **Five categories** | Everyday, startups, psychology, high-stakes friction and critical thinking |
| **Your pace** | 1, 5, 10 or 15 minutes, with pause and resume |
| **Sound** | Ticks and chimes made live in the browser, with no audio files |
| **Private** | No recording, accounts, cookies or browser storage |

**Shortcuts:** <kbd>Space</kbd> draw, <kbd>T</kbd> start, <kbd>M</kbd> mute, <kbd>?</kbd> help

## Run it yourself

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/radaxsumit/larp-talk.git
cd larp-talk
npm install
npm run dev
```

Open `http://localhost:3000`. To make a production build, run `npm run build`; the files go to `dist/`.

### Docker

```bash
docker compose up -d --build
```

Serves the site at `http://localhost:8080` from a small non-root nginx container.

## Under the hood

LarpTalk is a static site. React and React DOM are its only runtime packages.

The wave is drawn in two WebGL passes. The first works out one colour per dot in a tiny texture, and the second draws the dots at full resolution. That keeps it smooth on integrated graphics.

```
src/
├── App.jsx                 Screen layout, topic drawing, shortcuts
├── components/
│   ├── StarControl.jsx     The star and orbit you flick
│   └── HelpDialog.jsx      How it works and the invite link
├── hooks/useRound.js       Think, speak, done timer
├── wave/
│   ├── createWave.js       Wave engine: pointer push, ripples, headline fit
│   └── shaders.js          WebGL shaders
├── data/topics.js          The 29 topics
└── utils/soundEffects.js   Synthesised sounds
```

## Author

Made by **Sumit Prajapati**. Topic ideas and feedback are welcome on [Instagram](https://www.instagram.com/sumit_prajapati_3).

## License

MIT
