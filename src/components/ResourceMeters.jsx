function Meter({ label, value, color }) {
  return (
    <div style={{ marginBottom: '0.6rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.2rem' }}>
        <span>{label}</span>
        <span>{Math.round(value)}%</span>
      </div>
      <div style={{ background: '#0d0d1a', borderRadius: 4, height: 14, overflow: 'hidden', border: '1px solid #6d28d9' }}>
        <div style={{
          width: `${value}%`,
          height: '100%',
          background: color,
          transition: 'width 0.4s ease',
        }} />
      </div>
    </div>
  );
}

export default function ResourceMeters({ morale, budget, techDebt }) {
  return (
    <div>
      <Meter label="Morale" value={morale} color="#4ade80" />
      <Meter label="Budget" value={budget} color="#facc15" />
      <Meter label="Tech Debt" value={techDebt} color="#f87171" />
    </div>
  );
}