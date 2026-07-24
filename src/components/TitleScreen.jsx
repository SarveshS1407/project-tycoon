import React, { useState, useEffect } from 'react';
import { 
  GitBranch, Activity, Code, Server, Users, GitMerge, AlertTriangle, Play, Save, Settings, PlayCircle, BookOpen, Info, Trophy, BarChart3, TrendingUp, Target, LogOut, CheckCircle2, Shield, Flame, Sparkles, User
} from 'lucide-react';
import { Card, CardContent, CardHeader, Button, Separator, Chip, Tooltip } from '@heroui/react';
import AnimatedBackground from './AnimatedBackground';
import GameButton from './GameButton';

const THEMES = [
  { id: 'gold', name: 'Gold', color: '#ffd700', bgClass: 'bg-yellow-400', borderClass: 'border-yellow-400/50', glowClass: 'shadow-[0_0_12px_rgba(255,215,0,0.5)]' },
  { id: 'purple', name: 'Purple', color: '#9d00ff', bgClass: 'bg-purple-500', borderClass: 'border-purple-500/50', glowClass: 'shadow-[0_0_12px_rgba(157,0,255,0.5)]' },
  { id: 'cyan', name: 'Cyan', color: '#00ffff', bgClass: 'bg-cyan-400', borderClass: 'border-cyan-400/50', glowClass: 'shadow-[0_0_12px_rgba(0,255,255,0.5)]' },
  { id: 'red', name: 'Red', color: '#ff0033', bgClass: 'bg-red-500', borderClass: 'border-red-500/50', glowClass: 'shadow-[0_0_12px_rgba(255,0,51,0.5)]' }
];

const DOCK_ITEMS = [
  { 
    key: 'settings', 
    label: 'SETTINGS', 
    title: 'System Settings', 
    desc: 'Audio, graphics & simulation engine parameters', 
    icon: Settings, 
    color: 'text-purple-400', 
    activeGlow: 'shadow-[0_0_30px_rgba(168,85,247,0.8)] border-purple-400/80 bg-purple-500/20' 
  },
  { 
    key: 'achievements', 
    label: 'ACHIEVEMENTS', 
    title: 'Player Trophies', 
    desc: 'Unlocked badges & milestone achievements', 
    icon: Trophy, 
    color: 'text-amber-400', 
    activeGlow: 'shadow-[0_0_30px_rgba(251,191,36,0.8)] border-amber-400/80 bg-amber-500/20' 
  },
  { 
    key: 'stats', 
    label: 'STATISTICS', 
    title: 'Global Telemetry', 
    desc: 'Project success rates & simulation metrics', 
    icon: BarChart3, 
    color: 'text-cyan-400', 
    activeGlow: 'shadow-[0_0_30px_rgba(34,211,238,0.8)] border-cyan-400/80 bg-cyan-500/20' 
  },
  { 
    key: 'leaderboard', 
    label: 'LEADERBOARD', 
    title: 'High Scores', 
    desc: 'Global developer rankings & top scores', 
    icon: TrendingUp, 
    color: 'text-emerald-400', 
    activeGlow: 'shadow-[0_0_30px_rgba(52,211,153,0.8)] border-emerald-500/80 bg-emerald-500/20' 
  },
  { 
    key: 'daily', 
    label: 'DAILY CHALLENGE', 
    title: 'Daily Scenario', 
    desc: 'Limited-time mission with bonus XP', 
    icon: Target, 
    color: 'text-rose-400', 
    activeGlow: 'shadow-[0_0_30px_rgba(244,63,94,0.8)] border-rose-400/80 bg-rose-500/20' 
  },
  { 
    key: 'credits', 
    label: 'CREDITS', 
    title: 'Game Engine Info', 
    desc: 'Tech stack, specs & developer credits', 
    icon: Info, 
    color: 'text-blue-400', 
    activeGlow: 'shadow-[0_0_30px_rgba(96,165,250,0.8)] border-blue-400/80 bg-blue-500/20' 
  },
];

export default function TitleScreen({ onPlay, onContinue, onAbout, onHowTo, hasSave, theme, onThemeChange }) {
  const [typedText, setTypedText] = useState('');
  const [logs, setLogs] = useState([]);
  const [riskLevel, setRiskLevel] = useState(40);
  const [cpuLoad, setCpuLoad] = useState(14);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [userAuth, setUserAuth] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [hoveredDock, setHoveredDock] = useState(null);
  
  const currentTheme = THEMES.find(t => t.id === theme) || THEMES[1];
  const fullText = "BUILD. SHIP. DON'T CRASH.";
  
  // Typewriter effect
  useEffect(() => {
    let i = 0;
    setTypedText('');
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 90);
    return () => clearInterval(typingInterval);
  }, []);

  // Clock & CPU ticker
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      setCpuLoad(8 + Math.floor(Math.random() * 18));
    }, 1200);
    return () => clearInterval(timeInterval);
  }, []);

  // Simulation log feeder (crash-free)
  useEffect(() => {
    const logMessages = [
      "[SYS] Initializing core simulation engine...",
      "[AUTH] Developer session verified",
      "[NET] Synchronized with dependency matrix",
      "[DB] Connected to persistent storage cluster",
      "[WARN] High latency detected on ap-south-1",
      "[SYS] Memory usage nominal at 38%",
      "[DEPLOY] Environment isolated successfully",
      "[LOG] Simulation parameters loaded"
    ];
    
    let index = 0;
    const logInterval = setInterval(() => {
      const msg = logMessages[index % logMessages.length];
      if (msg) {
        const isWarn = msg.includes('[WARN]');
        setLogs(prev => [
          ...prev.slice(-7), 
          { id: Date.now() + Math.random(), text: msg, type: isWarn ? 'warn' : 'info' }
        ]);
      }
      index++;
    }, 2200);
    return () => clearInterval(logInterval);
  }, []);

  const handleGoogleSignIn = () => {
    setUserAuth({ provider: 'Google', name: 'Alex Rivera (Google)' });
  };

  const handleGitHubConnect = () => {
    setUserAuth({ provider: 'GitHub', name: '@dev_lead (GitHub)' });
  };

  const handleSignOut = () => {
    setUserAuth(null);
  };

  const riskLabel = riskLevel < 33 ? 'CAUTIOUS' : riskLevel < 66 ? 'BALANCED' : 'AGGRESSIVE';
  const activeHoverItem = DOCK_ITEMS.find(item => item.key === hoveredDock);

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-mono flex flex-col" style={{ color: 'var(--text)' }}>
      {/* Animated Background canvas reactively styled by theme */}
      <AnimatedBackground mode="dark" accentKey={theme} />
      
      {/* Sleek Top Navigation & Status Header */}
      <header className="relative z-30 w-full h-16 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 flex items-center justify-between shadow-2xl">
        {/* Brand Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-lg shadow-inner">
            🏙️
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-widest text-white flex items-center gap-2">
              PROJECT TYCOON
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-slate-300 font-normal">
                v3.0 PRO
              </span>
            </h1>
          </div>
        </div>

        {/* Center Theme Selector Pills */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/10 shadow-inner">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mr-2">Theme:</span>
          {THEMES.map(t => (
            <button 
              key={t.id} 
              onClick={() => onThemeChange(t.id)}
              type="button"
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                theme === t.id 
                  ? `bg-white/20 text-white border border-white/30 ${t.glowClass}` 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${t.bgClass}`} />
              <span className="capitalize">{t.name}</span>
            </button>
          ))}
        </div>

        {/* Right Auth & Clock Controls */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-slate-400 hidden sm:inline">{time}</span>

          {userAuth ? (
            <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-white/20 text-xs shadow-md">
              <CheckCircle2 size={14} className="text-emerald-400" />
              <span className="text-white font-medium">{userAuth.name}</span>
              <button onClick={handleSignOut} className="text-slate-400 hover:text-rose-400 ml-1" title="Sign out">
                <LogOut size={12} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-white/15 text-xs text-slate-300 shadow-md">
              <User size={13} className="text-slate-400" />
              <span className="font-medium">Guest Operator</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)_300px] gap-6 px-6 sm:px-8 py-6 items-stretch pb-28">
        
        {/* Left Diagnostic Panel */}
        <aside className="glass-panel p-6 flex flex-col order-2 lg:order-1" style={{ '--panel-delay': '0s' }}>
          <div className="panel-heading font-bold" style={{ color: 'var(--accent)' }}>
            ◉ DIAGNOSTIC TERMINAL
          </div>
          
          <div className="space-y-3 flex-1">
            {[
              ['SIMULATION ENGINE:', 'ONLINE'],
              ['CPU LOAD:', `${cpuLoad}%`],
              ['SYS INTEGRITY:', '99.9%'],
              ['STATUS:', 'STANDBY'],
            ].map(([label, val]) => (
              <div key={label} className="text-[0.75rem] flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                <span style={{ color: 'var(--success)' }}>{val}</span>
              </div>
            ))}

            <div className="mt-6 pt-4" style={{ borderTop: '1px solid var(--panel-border)' }}>
              <p className="text-[0.72rem] mb-2 font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                RISK FACTOR: <span style={{ color: 'var(--accent)' }}>{riskLabel} ({riskLevel}%)</span>
              </p>
              <div className="risk-track-wrap">
                <input
                  type="range" min="0" max="100" value={riskLevel}
                  onChange={e => setRiskLevel(Number(e.target.value))}
                  className="w-full accent-white"
                  style={{ '--risk-fill': `${riskLevel}%` }}
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Center Mission Control Hero Panel */}
        <section className="glass-panel px-8 py-8 sm:py-10 flex flex-col items-center justify-center text-center gap-4 order-1 lg:order-2"
             style={{ '--panel-delay': '-2.3s', borderColor: 'var(--accent)', boxShadow: '0 0 35px -6px var(--accent)' }}>
          <span className="eyebrow" style={{ color: 'var(--accent-2)' }}>MISSION CONTROL</span>

          <h1 className="title-wordmark text-6xl sm:text-7xl font-black tracking-tighter" style={{ color: 'var(--accent)', textShadow: '0 0 28px var(--accent)' }}>
            PROJECT<br />TYCOON
          </h1>

          <p className="text-[0.9rem] font-bold tracking-widest h-6" style={{ color: 'var(--accent-2)' }}>
            {typedText}<span className="blink-cursor">▌</span>
          </p>

          <p className="text-[0.75rem] max-w-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text)' }}>WELCOME TO PROJECT TYCOON</strong> — a gamified project
            simulation engine. Manage variables, overcome edge cases, and deliver the project on time.
          </p>

          {/* Core Action Buttons */}
          <div className="flex flex-col gap-3.5 w-full max-w-xs mt-2">
            <GameButton 
              variant="primary" 
              icon={<PlayCircle size={20} />} 
              label="START NEW GAME" 
              onClick={onPlay} 
              className="w-full" 
            />
            <GameButton
              variant="secondary"
              icon={<Save size={20} />}
              label="CONTINUE MISSION"
              caption={!hasSave ? '(NO SAVE)' : null}
              onClick={onContinue}
              disabled={!hasSave}
              className="w-full"
            />
            <GameButton 
              variant="secondary" 
              icon={<BookOpen size={20} />} 
              label="HOW TO PLAY" 
              onClick={onHowTo} 
              className="w-full" 
            />
            <GameButton 
              variant="secondary" 
              icon={<Info size={20} />} 
              label="ABOUT THE GAME" 
              onClick={onAbout} 
              className="w-full" 
            />
          </div>

          {/* Social Auth Options */}
          <div className="w-full max-w-xs flex items-center justify-center gap-3 mt-1">
            <Separator className="flex-1 bg-white/10" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Connect</span>
            <Separator className="flex-1 bg-white/10" />
          </div>

          <div className="flex gap-3 w-full max-w-xs justify-center">
            <button 
              type="button"
              onClick={handleGoogleSignIn}
              className="flex-1 flex items-center justify-center gap-2 bg-white text-slate-900 px-3 py-2 rounded-xl font-bold text-xs shadow hover:bg-slate-100 transition-all"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>

            <button 
              type="button"
              onClick={handleGitHubConnect}
              className="flex-1 flex items-center justify-center gap-2 bg-transparent text-white border border-white/20 px-3 py-2 rounded-xl font-bold text-xs shadow hover:bg-white/10 transition-all"
            >
              <GitBranch size={16} />
              GitHub
            </button>
          </div>
        </section>

        {/* Right Live Simulation Feed Panel */}
        <aside className="glass-panel p-6 flex flex-col order-3" style={{ '--panel-delay': '-4.6s' }}>
          <div className="panel-heading flex items-center gap-2 font-bold" style={{ color: 'var(--accent-2)' }}>
            ▣ LIVE SIMULATION FEED
            <span className="live-dot ml-auto" title="Live" />
          </div>
          <div className="feed-scroll flex-1 min-h-[14rem] overflow-hidden flex flex-col gap-2.5">
            {logs.map((log, i) => (
              <div 
                key={log.id} 
                className={`text-[0.72rem] leading-relaxed transition-opacity duration-500 ${
                  log.type === 'warn' ? 'text-amber-400' : ''
                }`}
                style={{ color: log.type === 'warn' ? undefined : 'var(--accent-2)', opacity: 1 - i * 0.08 }}
              >
                &gt; {log.text}
              </div>
            ))}
          </div>
        </aside>
      </main>

      {/* Pure Circular Icon Dock - Wordings Only Appear On Hover/Touch */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-full px-4 flex flex-col items-center">
        {/* Dynamic Floating Label/Badge (Appears ONLY on hover/touch) */}
        {activeHoverItem ? (
          <div className="mb-3 px-4 py-1.5 rounded-full bg-slate-900/95 border border-white/25 text-center shadow-[0_0_30px_rgba(0,0,0,0.9)] backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-2 duration-200 pointer-events-none flex items-center gap-2">
            <activeHoverItem.icon size={15} className={activeHoverItem.color} />
            <span className="text-xs font-black tracking-widest text-white uppercase font-mono">{activeHoverItem.label}</span>
            <span className="text-[11px] text-slate-400 border-l border-white/15 pl-2 font-sans">{activeHoverItem.title}</span>
          </div>
        ) : (
          <div className="h-8 mb-3" /> /* Fixed height placeholder prevents layout jump */
        )}

        {/* Circular Dock Container */}
        <div className="flex items-center gap-3 sm:gap-4 bg-slate-950/85 backdrop-blur-2xl border border-white/20 rounded-full px-4 py-3 shadow-[0_0_40px_rgba(0,0,0,0.85)]">
          {DOCK_ITEMS.map((item) => {
            const IconComp = item.icon;
            const isHovered = hoveredDock === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveModal(item.key)}
                onMouseEnter={() => setHoveredDock(item.key)}
                onMouseLeave={() => setHoveredDock(null)}
                onTouchStart={() => setHoveredDock(item.key)}
                onTouchEnd={() => setTimeout(() => setHoveredDock(null), 1500)}
                className={`group relative w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/15 transition-all duration-200 ease-out transform cursor-pointer ${
                  isHovered 
                    ? `-translate-y-2 scale-125 ${item.activeGlow}` 
                    : 'hover:-translate-y-1 hover:scale-110 hover:bg-white/10 hover:border-white/30'
                }`}
                title={item.label}
              >
                <IconComp size={20} className={`${item.color} transition-transform duration-200 ${isHovered ? 'scale-110' : ''}`} />
                {isHovered && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white animate-ping" />
                )}
              </button>
            );
          })}
        </div>
      </footer>

      {/* Interactive Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/20 p-6 rounded-2xl max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                {activeModal === 'settings' && <><Settings className="text-purple-400" size={18} /> System Settings</>}
                {activeModal === 'achievements' && <><Trophy className="text-amber-400" size={18} /> Achievements</>}
                {activeModal === 'stats' && <><BarChart3 className="text-cyan-400" size={18} /> Statistics</>}
                {activeModal === 'leaderboard' && <><TrendingUp className="text-emerald-400" size={18} /> Leaderboard</>}
                {activeModal === 'daily' && <><Target className="text-rose-400" size={18} /> Daily Challenge</>}
                {activeModal === 'credits' && <><Info className="text-blue-400" size={18} /> Credits</>}
              </h3>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white font-bold">✕</button>
            </div>

            <div className="text-xs text-slate-300 space-y-3 py-2">
              {activeModal === 'settings' && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center bg-white/5 p-2.5 rounded-xl">
                    <span>Sound Effects</span>
                    <Chip color="success" size="sm" variant="flat">ENABLED</Chip>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-2.5 rounded-xl">
                    <span>Deterministic Engine</span>
                    <Chip color="secondary" size="sm" variant="flat">MATH v3.0</Chip>
                  </div>
                </div>
              )}

              {activeModal === 'achievements' && (
                <div className="space-y-2">
                  <div className="p-2.5 bg-white/5 rounded-xl flex items-center gap-3">
                    <Trophy className="text-amber-400" size={20} />
                    <div>
                      <div className="font-bold text-white">First Product Shipped</div>
                      <div className="text-[10px] text-slate-400">Complete simulation before deadline</div>
                    </div>
                  </div>
                </div>
              )}

              {activeModal === 'stats' && (
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3 bg-white/5 rounded-xl">
                    <div className="text-xl font-bold text-cyan-400">1,420</div>
                    <div className="text-[10px] text-slate-400">Projects Shipped</div>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl">
                    <div className="text-xl font-bold text-emerald-400">89.4%</div>
                    <div className="text-[10px] text-slate-400">Success Rate</div>
                  </div>
                </div>
              )}

              {activeModal === 'leaderboard' && (
                <div className="space-y-2">
                  <div className="p-2 bg-white/5 rounded-xl flex justify-between">
                    <span className="font-bold text-amber-400">1. @dev_god</span>
                    <span>98,400 pts</span>
                  </div>
                  <div className="p-2 bg-white/5 rounded-xl flex justify-between">
                    <span className="font-bold text-slate-300">2. @tech_lead_99</span>
                    <span>84,100 pts</span>
                  </div>
                </div>
              )}

              {activeModal === 'daily' && (
                <div className="p-3 bg-gradient-to-r from-rose-500/20 to-purple-500/20 border border-rose-500/30 rounded-xl space-y-1">
                  <div className="font-bold text-white">Today's Mission: Hardcore Crunch</div>
                  <div className="text-[11px] text-slate-300">Deliver 5 milestones with only 1 developer in under 15 days.</div>
                </div>
              )}

              {activeModal === 'credits' && (
                <div className="space-y-1 text-xs">
                  <p><strong>Project Tycoon v3.0</strong></p>
                  <p className="text-slate-400">Built with React 19, Tailwind CSS v4, HeroUI v3, and Framer Motion.</p>
                </div>
              )}
            </div>

            <Button color="primary" size="sm" onClick={() => setActiveModal(null)} className="w-full font-bold">
              CLOSE
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}