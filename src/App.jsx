import React, { useState, useEffect } from 'react';
import UnpromptedHeader from './components/UnpromptedHeader';
import UnpromptedReel from './components/UnpromptedReel';
import UnpromptedTimerOverlay from './components/UnpromptedTimerOverlay';
import ExecutiveAuditModal from './components/ExecutiveAuditModal';
import CustomScenarioModal from './components/CustomScenarioModal';
import InteractiveOrbitalDots from './components/InteractiveOrbitalDots';
import { TOPICS } from './data/topics';
import { getMuted, setMuted, playPop } from './utils/soundEffects';

export default function App() {
  const [mode, setMode] = useState('off_cuff'); // 'off_cuff' | 'deep_thinker' | 'larp'
  const [niche, setNiche] = useState('all');
  const [isMuted, setIsMutedState] = useState(getMuted());
  const [streak, setStreak] = useState(7);
  const [isSpinning, setIsSpinning] = useState(false);

  // Active Timer / Speaking State
  const [isTimerOpen, setIsTimerOpen] = useState(false);
  const [activeTimerTopic, setActiveTimerTopic] = useState(null);
  const [activeTimerDuration, setActiveTimerDuration] = useState(60);

  // Audit Report State
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [sessionAuditData, setSessionAuditData] = useState(null);

  // Custom Scenario Modal
  const [isCustomOpen, setIsCustomOpen] = useState(false);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMutedState(next);
    setMuted(next);
    if (!next) playPop();
  };

  const handleStartTimer = (topic, duration) => {
    setActiveTimerTopic(topic);
    setActiveTimerDuration(duration);
    setIsTimerOpen(true);
  };

  const handleTimerComplete = (sessionData) => {
    setIsTimerOpen(false);
    setSessionAuditData(sessionData);
    setIsAuditOpen(true);
    setStreak((prev) => prev + 1);
  };

  const handleCreateCustom = (newTopic) => {
    TOPICS.unshift(newTopic);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0A0D0F] text-[#E8ECF0] flex flex-col relative select-none">
      {/* 1. Cinematic Gradient Mesh Background */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 65% 55% at 15% 18%, rgba(124, 106, 232, 0.10), transparent 70%),
            radial-gradient(ellipse 55% 45% at 85% 18%, rgba(106, 190, 216, 0.06), transparent 70%),
            radial-gradient(ellipse 50% 50% at 50% 90%, rgba(255, 255, 255, 0.015), transparent 70%)
          `
        }}
        aria-hidden="true"
      />

      {/* 2. Interactive Orbital Particle Dots Background */}
      <InteractiveOrbitalDots isSpinning={isSpinning} />

      {/* 3. Top Header & Mode / Niche Switcher */}
      <UnpromptedHeader
        mode={mode}
        onModeChange={(m) => setMode(m)}
        niche={niche}
        onNicheChange={(n) => setNiche(n)}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        streak={streak}
      />

      {/* 4. The Unprompted Centerpiece Spin Reel (Single Window Size, Zero Scroll) */}
      <main className="flex-1 flex flex-col justify-between items-center relative z-10 overflow-hidden">
        <UnpromptedReel
          mode={mode}
          niche={niche}
          onNicheChange={(n) => setNiche(n)}
          onStartTimer={handleStartTimer}
          onOpenCustomModal={() => setIsCustomOpen(true)}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onSpinStateChange={(spinning) => setIsSpinning(spinning)}
        />
      </main>

      {/* 5. Speaking Mode Circular Countdown Overlay */}
      <UnpromptedTimerOverlay
        isOpen={isTimerOpen}
        onClose={() => setIsTimerOpen(false)}
        topic={activeTimerTopic}
        duration={activeTimerDuration}
        onComplete={handleTimerComplete}
      />

      {/* 6. Performance Audit & Debrief Modal */}
      <ExecutiveAuditModal
        isOpen={isAuditOpen}
        onClose={() => setIsAuditOpen(false)}
        sessionData={sessionAuditData}
        onNextRound={() => {
          setIsAuditOpen(false);
        }}
      />

      {/* 7. Custom Scenario Modal */}
      <CustomScenarioModal
        isOpen={isCustomOpen}
        onClose={() => setIsCustomOpen(false)}
        onCreateScenario={handleCreateCustom}
      />
    </div>
  );
}
