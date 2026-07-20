import { useState, useEffect } from 'react';
import ThemeCustomizer from './ThemeCustomizer';
import AnimatedBackground from './AnimatedBackground';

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

      <div className="fixed top-5 right-5 z-30">
        <ThemeCustomizer theme={theme} onThemeChange={onThemeChange} mode={mode} onModeChange={onModeChange} />
      </div>

      <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-[1fr_1.3fr_1fr] gap-6 items-center p-6 md:p-12">

        <div className="glass-panel p-6">
          <div className="text-[0.7rem] tracking-wider mb-4 pb-2" style={{ color: 'var(--accent)', borderBottom: '1px solid var(--panel-border)' }}>
            ◉ DIAGNOSTIC TERMINAL
          </div>
          {[
            ['SIMULATION ENGINE:', 'ONLINE'],
            ['CPU LOAD:', `${cpuLoad}%`],
            ['CURRENT SEED:', `#${8086 + tickerOffset}`],
            ['STATUS:', 'STANDBY'],
          ].map(([label, val]) => (
            <div key={label} className="text-[0.75rem] flex justify-between mb-2">
              <span style={{ color: 'var(--text-muted)' }}>{label}</span>
              <span style={{ color: 'var(--success)' }}>{val}</span>
            </div>
          ))}

          <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--panel-border)' }}>
            <p className="text-[0.75rem] mb-2" style={{ color: 'var(--text-muted)' }}>RISK FACTOR</p>
            <input
              type="range" min="0" max="100" value={risk}
              onChange={e => setRisk(Number(e.target.value))}
              className="w-full mb-2"
              style={{ accentColor: 'var(--accent)' }}
            />
            <div className="inline-block text-[0.65rem] tracking-wide border rounded-full px-3 py-1"
                 style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
              {riskLabel} · {risk}%
            </div>
          </div>
        </div>

        <div className="glass-panel p-8 md:p-10 flex flex-col items-center text-center gap-4"
             style={{ borderColor: 'var(--accent)', boxShadow: '0 0 30px -6px var(--accent)' }}>
          <div className="text-4xl">🏙️</div>
          <h1 className="font-bold text-3xl md:text-4xl leading-snug tracking-widest"
              style={{ color: 'var(--accent)', textShadow: '0 0 20px var(--accent)' }}>
            PROJECT<br />TYCOON
          </h1>
          <p className="text-[0.85rem] tracking-widest" style={{ color: 'var(--accent-2)' }}>
            {typed}<span className="blink-cursor">▌</span>
          </p>
          <p className="text-[0.7rem] max-w-xs leading-relaxed mt-2" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text)' }}>WELCOME TO PROJECT TYCOON</strong> — a gamified project
            simulation engine. Manage variables, overcome edge cases, and deliver the project on time.
          </p>

          <div className="flex flex-col gap-3 w-full max-w-xs mt-3">
            <button onClick={onPlay} className="btn-primary w-full text-sm">▶ NEW GAME</button>
            <button onClick={onContinue} disabled={!hasSave} className="btn-secondary w-full text-sm">
              ⏵ CONTINUE {!hasSave && '(NO SAVE)'}
            </button>
            <button onClick={onHowTo} className="btn-secondary w-full text-sm">❓ HOW TO PLAY</button>
          </div>
        </div>

        <div className="glass-panel p-6">
          <div className="text-[0.7rem] tracking-wider mb-4 pb-2" style={{ color: 'var(--accent-2)', borderBottom: '1px solid var(--panel-border)' }}>
            ▣ LIVE SIMULATION FEED
          </div>
          <div className="h-64 overflow-hidden flex flex-col gap-2">
            {visibleLog.map((line, i) => (
              <div key={i} className="text-[0.72rem] whitespace-nowrap overflow-hidden text-ellipsis transition-opacity duration-500"
                   style={{ color: 'var(--accent-2)', opacity: 1 - i * 0.09 }}>
                &gt; {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}