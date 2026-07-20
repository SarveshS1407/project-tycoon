const STEPS = [
  {
    icon: '👥',
    title: 'Build Your Team',
    text: 'Add team members. Each one gets random Speed and Bug-Proneness stats — faster teammates finish tasks quicker, but bug-prone ones trigger more random setbacks.',
  },
  {
    icon: '🎯',
    title: 'Create Milestones',
    text: 'Break your project into milestones (tasks). Set an effort level for each one and assign it to a team member.',
  },
  {
    icon: '📅',
    title: 'Set a Deadline',
    text: 'Choose how many days you have. This is the number to beat.',
  },
  {
    icon: '▶️',
    title: 'Run the Simulation',
    text: 'Watch the timeline play out day-by-day. Random events (bugs, outages, great focus days) will speed up or slow down your milestones.',
  },
  {
    icon: '📊',
    title: 'Watch Your Meters',
    text: 'Morale, Budget, and Tech Debt shift as the simulation runs. Run out of budget, or miss your deadline, and the project crashes.',
  },
];

export default function HowToPlay({ onBack }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '3rem 1.5rem',
      gap: '2rem',
    }}>
      <h1 style={{ fontSize: '1.6rem' }}>How To Play</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxWidth: 560, width: '100%' }}>
        {STEPS.map((step, i) => (
          <div key={i} className="howto-card">
            <div style={{ fontSize: '1.8rem' }}>{step.icon}</div>
            <div>
              <h3 style={{ margin: '0 0 0.4rem 0', fontSize: '0.85rem', color: 'var(--accent-green)' }}>
                {i + 1}. {step.title}
              </h3>
              <p style={{ margin: 0, opacity: 0.8, lineHeight: 1.6, fontSize: '0.85rem' }}>{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="menu-btn" onClick={onBack}>← Back to Menu</button>
    </div>
  );
}