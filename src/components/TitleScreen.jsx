import { useState, useEffect } from 'react';
import ThemeCustomizer from './ThemeCustomizer';
import AnimatedBackground from './AnimatedBackground';
import GameButton from './GameButton';

const TAGLINE = "BUILD. SHIP. DON'T CRASH.";

const FAKE_LOG = [
  'Day 1: Initialized core engine...',
  'Day 1: Team roster synced.',
  'Day 2: Memory leak detected in module 7.',
  'Day 2: Patch deployed successfully.',
  'Day 3: Milestone "Auth Flow" completed.',
  'Day 4: Unexpected server outage.',
  'Day 4: Failover recovered in 4s.',
  'Day 5: Budget threshold nominal.',
  'Day 6: Client requirements updated.',
  'Day 7: Deployment successful!',
];

// Command dock entries. None of these have real destinations yet —
// Settings / Achievements / Statistics / Leaderboard / Daily Challenge /
// Credits were never built as screens in App.jsx, so they render as
// inert (disabled) slots for now. Exit has nowhere meaningful to go in
// a browser tab, so it's inert too. Disabled buttons are automatically
// skipped in tab order, so keyboard nav degrades correctly on its own —
// no extra tabIndex plumbing needed until these are wired to real screens.
const DOCK_ITEMS = [
  { key: 'settings', label: 'SETTINGS', icon: '⚙' },
  { key: 'achievements', label: 'ACHIEVEMENTS', icon: '🏆' },
  { key: 'stats', label: 'STATISTICS', icon: '📊' },
  { key: 'leaderboard', label: 'LEADERBOARD', icon: '📈' },
  { key: 'daily', label: 'DAILY CHALLENGE', icon: '🎯' },
  { key: 'credits', label: 'CREDITS', icon: 'ⓘ' },
  { key: 'exit', label: 'EXIT', icon: '⏻' },
];

function useTypewriter(text, speed = 55) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return displayed;
}

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function StatusBar({ theme, onThemeChange, mode, onModeChange }) {
  const now = useClock();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  return (
    <div className="status-bar">
      <div className="flex items-center gap-2.5">
        <span className="text-xl leading-none">🏙️</span>
        <span className="text-[0.68rem] tracking-[0.3em] font-bold" style={{ color: 'var(--text)' }}>
          PROJECT TYCOON
        </span>
        <span className="status-bar-divider" />
        <span className="eyebrow hidden sm:inline">SIMULATION OS · v1.0</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="status-clock hidden sm:inline">{time}</span>
        <ThemeCustomizer theme={theme} onThemeChange={onThemeChange} mode={mode} onModeChange={onModeChange} />
        <div className="profile-chip" title="Guest Operator">
          <span className="profile-avatar">G</span>
          <span className="hidden md:inline text-[0.62rem] tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            GUEST OPERATOR
          </span>
        </div>
      </div>
    </div>
  );
}

function CommandDock() {
  return (
    <div className="command-dock">
      {DOCK_ITEMS.map(item => (
        <button key={item.key} className="dock-item" disabled title="Coming soon">
          <span className="dock-icon" aria-hidden="true">{item.icon}</span>
          <span className="dock-label">{item.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function TitleScreen({ onPlay, onContinue, onHowTo, hasSave, theme, onThemeChange, mode, onModeChange }) {
  const typed = useTypewriter(TAGLINE);
  const [risk, setRisk] = useState(40);
  const [cpuLoad, setCpuLoad] = useState(12);
  const [tickerOffset, setTickerOffset] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCpuLoad(8 + Math.floor(Math.random() * 20)), 1800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTickerOffset(o => o + 1), 2200);
    return () => clearInterval(id);
  }, []);

  const riskLabel = risk < 33 ? 'CAUTIOUS' : risk < 66 ? 'BALANCED' : 'AGGRESSIVE';
  const visibleLog = [...FAKE_LOG.slice(tickerOffset % FAKE_LOG.length), ...FAKE_LOG.slice(0, tickerOffset % FAKE_LOG.length)];

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col" style={{ color: 'var(--text)' }}>
      <AnimatedBackground mode={mode} accentKey={theme} />

      <div className="relative z-20">
        <StatusBar theme={theme} onThemeChange={onThemeChange} mode={mode} onModeChange={onModeChange} />
      </div>

      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)_300px] gap-5 px-5 sm:px-8 py-6 lg:py-8 items-stretch pb-32">

        <div className="glass-panel p-6 flex flex-col order-2 lg:order-1" style={{ '--panel-delay': '0s' }}>
          <div className="panel-heading" style={{ color: 'var(--accent)' }}>
            ◉ DIAGNOSTIC TERMINAL
          </div>
          {[
            ['SIMULATION ENGINE:', 'ONLINE'],
            ['CPU LOAD:', `${cpuLoad}%`],
            ['CURRENT SEED:', `#${8086 + tickerOffset}`],
            ['STATUS:', 'STANDBY'],
          ].map(([label, val]) => (
            <div key={label} className="text-[0.75rem] flex justify-between mb-2.5">
              <span style={{ color: 'var(--text-muted)' }}>{label}</span>
              <span style={{ color: 'var(--success)' }}>{val}</span>
            </div>
          ))}

          <div className="mt-auto pt-5" style={{ borderTop: '1px solid var(--panel-border)' }}>
            <p className="text-[0.75rem] mb-2" style={{ color: 'var(--text-muted)' }}>RISK FACTOR</p>
            <div className="risk-track-wrap">
              <input
                type="range" min="0" max="100" value={risk}
                onChange={e => setRisk(Number(e.target.value))}
                className="w-full"
                style={{ '--risk-fill': `${risk}%` }}
              />
            </div>
            <div className="inline-block text-[0.65rem] tracking-wide border rounded-full px-3 py-1 mt-2"
                 style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
              {riskLabel} · {risk}%
            </div>
          </div>
        </div>

        <div className="glass-panel px-8 py-10 md:py-14 flex flex-col items-center justify-center text-center gap-5 order-1 lg:order-2"
             style={{ '--panel-delay': '-2.3s', borderColor: 'var(--accent)', boxShadow: '0 0 30px -6px var(--accent)' }}>
          <span className="eyebrow" style={{ color: 'var(--accent-2)' }}>MISSION CONTROL</span>

          <h1 className="title-wordmark" style={{ color: 'var(--accent)', textShadow: '0 0 24px var(--accent)' }}>
            PROJECT<br />TYCOON
          </h1>

          <p className="text-[0.85rem] tracking-widest" style={{ color: 'var(--accent-2)' }}>
            {typed}<span className="blink-cursor">▌</span>
          </p>

          <p className="text-[0.72rem] max-w-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text)' }}>WELCOME TO PROJECT TYCOON</strong> — a gamified project
            simulation engine. Manage variables, overcome edge cases, and deliver the project on time.
          </p>

          <div className="flex flex-col gap-3.5 w-full max-w-xs mt-2">
            <GameButton variant="primary" icon="▶" label="NEW GAME" onClick={onPlay} className="w-full" />
            <GameButton
              variant="secondary"
              icon="⏵"
              label="CONTINUE"
              caption={!hasSave ? '(NO SAVE)' : null}
              onClick={onContinue}
              disabled={!hasSave}
              className="w-full"
            />
            <GameButton variant="secondary" icon="❓" label="HOW TO PLAY" onClick={onHowTo} className="w-full" />
          </div>
        </div>

        <div className="glass-panel p-6 flex flex-col order-3" style={{ '--panel-delay': '-4.6s' }}>
          <div className="panel-heading flex items-center gap-2" style={{ color: 'var(--accent-2)' }}>
            ▣ LIVE SIMULATION FEED
            <span className="live-dot ml-auto" title="Live" />
          </div>
          <div className="feed-scroll flex-1 min-h-[14rem] overflow-hidden flex flex-col gap-2.5">
            {visibleLog.map((line, i) => (
              <div key={i} className="text-[0.72rem] whitespace-nowrap overflow-hidden text-ellipsis transition-opacity duration-500"
                   style={{ color: 'var(--accent-2)', opacity: 1 - i * 0.09 }}>
                &gt; {line}
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-30 px-4 pb-4 pt-2 dock-wrap">
        <CommandDock />
      </div>
    </div>
  );
}