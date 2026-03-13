'use client'

export default function AdminPage() {
  const stats = [
    { label: 'Total users', value: '—', color: '#C8FF00' },
    { label: 'Active teams', value: '—', color: '#00E5FF' },
    { label: 'Sessions today', value: '—', color: '#7B5CFF' },
    { label: 'Solutions published', value: '—', color: '#FF3D57' },
  ]

  return (
    <div className="min-h-screen bg-bg p-8">
      <div className="max-w-5xl mx-auto">
        <div className="font-mono text-xs text-muted uppercase tracking-widest mb-2">Admin</div>
        <h1 className="font-display font-800 text-4xl mb-10">Control panel</h1>
        <div className="grid grid-cols-4 gap-3">
          {stats.map(s => (
            <div key={s.label} className="card-dark p-5" style={{ borderTopColor: s.color, borderTopWidth: '2px' }}>
              <div className="font-display font-800 text-3xl" style={{ color: s.color }}>{s.value}</div>
              <div className="font-mono text-[11px] text-muted mt-1 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
