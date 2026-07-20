import { useState } from 'react';

export const THEMES = {
  gold: { name: 'Gold Rush', accent: '#daa520', accent2: '#f5deb3' },
  purple: { name: 'Neon Purple', accent: '#a855f7', accent2: '#4ade80' },
  cyan: { name: 'Cyber Cyan', accent: '#22d3ee', accent2: '#a3e635' },
  red: { name: 'Crimson Alert', accent: '#f87171', accent2: '#facc15' },
};

export default function ThemeCustomizer({ theme, onThemeChange, mode, onModeChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="text-xs tracking-wider rounded-full px-4 py-2 cursor-pointer transition-all"
        style={{ background: 'var(--panel)', border: '1px solid var(--panel-border)', color: 'var(--text)' }}
      >
        ⚙ THEME {open ? '▲' : '▼'}
      </button>

      {open && (
        <div
          className="absolute top-[calc(100%+0.6rem)] right-0 w-60 rounded-2xl p-4 flex flex-col gap-4 z-10"
          style={{ background: 'var(--panel)', border: '1px solid var(--panel-border)', backdropFilter: 'blur(16px)', boxShadow: '0 8px 30px var(--panel-shadow)' }}
        >
          <div>
            <p className="text-[0.6rem] tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>PRIMARY · MODE</p>
            <div className="flex gap-2">
              {[{ key: 'dark', label: '🌙 Dark' }, { key: 'light', label: '☀️ Light' }].map(m => (
                <button
                  key={m.key}
                  onClick={() => onModeChange(m.key)}
                  className="flex-1 text-[0.68rem] py-2 px-2 rounded-lg border transition-all"
                  style={
                    mode === m.key
                      ? { background: 'var(--accent)', color: 'white', borderColor: 'var(--accent)' }
                      : { background: 'transparent', color: 'var(--text)', borderColor: 'var(--panel-border)' }
                  }
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[0.6rem] tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>SECONDARY · ACCENT</p>
            <div className="flex flex-col gap-2">
              {Object.entries(THEMES).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => onThemeChange(key)}
                  className="flex items-center gap-2 text-[0.68rem] py-2 px-3 rounded-lg border justify-start transition-all"
                  style={
                    theme === key
                      ? { borderColor: t.accent, boxShadow: `0 0 10px -2px ${t.accent}`, color: 'var(--text)' }
                      : { borderColor: 'var(--panel-border)', color: 'var(--text)' }
                  }
                >
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: t.accent }} />
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}