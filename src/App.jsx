import { useState, useRef, useEffect } from 'react';
import { createTeamMember, createMilestone, runSimulation } from './engine/simulate';
import ResourceMeters from './components/ResourceMeters';
import TitleScreen from './components/TitleScreen';
import HowToPlay from './components/HowToPlay';

function App() {
  const [screen, setScreen] = useState('title');

  const [theme, setTheme] = useState(() => localStorage.getItem('project-tycoon-theme') || 'purple');
  const [mode, setMode] = useState(() => localStorage.getItem('project-tycoon-mode') || 'dark');

  // Accent colors live in CSS now (see [data-theme] blocks in index.css),
  // the same way dark/light already works via [data-mode]. Flipping an
  // attribute is a single synchronous DOM write the browser repaints
  // immediately — there's no JS-timing window where a stale value can
  // hang around until the next reload re-reads localStorage on mount.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('project-tycoon-theme', theme);
  }, [theme]);

useEffect(() => {
  document.documentElement.setAttribute('data-mode', mode);
  document.documentElement.classList.toggle('dark', mode === 'dark');
  localStorage.setItem('project-tycoon-mode', mode);
}, [mode]);

  const [team, setTeam] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [deadline, setDeadline] = useState(10);
  const [result, setResult] = useState(null);

  const [visibleLog, setVisibleLog] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const timeoutRef = useRef(null);

  const [memberName, setMemberName] = useState('');

  const [milestoneName, setMilestoneName] = useState('');
  const [milestoneEffort, setMilestoneEffort] = useState(5);
  const [milestoneAssignee, setMilestoneAssignee] = useState('');

  useEffect(() => {
    if (team.length > 0 || milestones.length > 0) {
      localStorage.setItem('project-tycoon-save', JSON.stringify({ team, milestones }));
    }
  }, [team, milestones]);

  const hasSave = !!localStorage.getItem('project-tycoon-save');

  function startNewGame() {
    setTeam([]);
    setMilestones([]);
    setResult(null);
    setVisibleLog([]);
    setScreen('game');
  }

  function continueGame() {
    const saved = localStorage.getItem('project-tycoon-save');
    if (saved) {
      const data = JSON.parse(saved);
      setTeam(data.team || []);
      setMilestones(data.milestones || []);
    }
    setScreen('game');
  }

  function handleAddMember() {
    if (!memberName.trim()) return;
    setTeam([...team, createTeamMember(memberName, {
      speed: Math.floor(Math.random() * 6) + 3,
      bugProneness: Math.floor(Math.random() * 4) + 1,
    })]);
    setMemberName('');
  }

  function handleAddMilestone() {
    if (!milestoneName.trim() || !milestoneAssignee) return;
    setMilestones([...milestones, createMilestone(milestoneName, {
      effort: Number(milestoneEffort),
      assignedTo: milestoneAssignee,
    })]);
    setMilestoneName('');
  }

  function handleSimulate() {
    const outcome = runSimulation(milestones, team, Number(deadline));
    setResult(outcome);
    setVisibleLog([]);
    setIsPlaying(true);

    outcome.log.forEach((entry, i) => {
      timeoutRef.current = setTimeout(() => {
        setVisibleLog(prev => [...prev, entry]);
        if (i === outcome.log.length - 1) setIsPlaying(false);
      }, i * 300);
    });
  }

  if (screen === 'title') {
    return (
      <TitleScreen
        onPlay={startNewGame}
        onContinue={continueGame}
        onHowTo={() => setScreen('howto')}
        hasSave={hasSave}
        theme={theme}
        onThemeChange={setTheme}
        mode={mode}
        onModeChange={setMode}
      />
    );
  }

  if (screen === 'howto') {
    return <HowToPlay onBack={() => setScreen('title')} />;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 700, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>🎮 Project Tycoon</h1>
        <button className="menu-btn small" onClick={() => setScreen('title')}>⏸ Menu</button>
      </div>

      <section>
        <h2>Team</h2>
        <input
          placeholder="Team member name"
          value={memberName}
          onChange={e => setMemberName(e.target.value)}
        />
        <button onClick={handleAddMember}>Add Member</button>
        <ul>
          {team.map(m => (
            <li key={m.name}>
              {m.name} — Speed: {m.speed}, Bug-proneness: {m.bugProneness}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Milestones</h2>
        <input
          placeholder="Milestone name"
          value={milestoneName}
          onChange={e => setMilestoneName(e.target.value)}
        />
        <input
          type="number"
          value={milestoneEffort}
          onChange={e => setMilestoneEffort(e.target.value)}
          style={{ width: 60 }}
        />
        <select value={milestoneAssignee} onChange={e => setMilestoneAssignee(e.target.value)}>
          <option value="">Assign to...</option>
          {team.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
        </select>
        <button onClick={handleAddMilestone}>Add Milestone</button>
        <ul>
          {milestones.map((m, i) => (
            <li key={i}>{m.name} (effort {m.effort}) → {m.assignedTo}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Simulate</h2>
        <label>Deadline (days): </label>
        <input
          type="number"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
          style={{ width: 60 }}
        />
        <br /><br />
        <button onClick={handleSimulate} disabled={isPlaying}>
          {isPlaying ? '⏳ Simulating...' : '▶ Run Simulation'}
        </button>

        {result && (
          <div style={{ marginTop: '1rem' }}>
            {!isPlaying && (
              <h3 style={{ color: result.success ? 'lightgreen' : 'salmon' }}>
                {result.success ? '✅ Success' : '💥 Crashed'} — {result.totalDays} days
              </h3>
            )}
            {!isPlaying && (
              <ResourceMeters morale={result.morale} budget={result.budget} techDebt={result.techDebt} />
            )}
            <div style={{ background: '#111', padding: '1rem', maxHeight: 300, overflowY: 'auto' }}>
              {visibleLog.map((entry, i) => (
                <div key={i} style={{ animation: 'fadeIn 0.3s ease' }}>Day {entry.day}: {entry.text}</div>
              ))}
              {isPlaying && <div style={{ opacity: 0.5 }}>▌</div>}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;