'use client'
import { useAuth } from '@/hooks/useAuth'
import { NeuralField } from '@/components/webgl/NeuralField'
import Link from 'next/link'

const stats = [
  { label: 'Active sessions', value: '0', color: '#C8FF00' },
  { label: 'Solutions built', value: '0', color: '#00E5FF' },
  { label: 'Team members', value: '—', color: '#FF3D57' },
  { label: 'Framework stage', value: '1/5', color: '#7B5CFF' },
]

const quickActions = [
  { title: 'New framework session', desc: 'Drop a problem. Find the invisible.', href: '/workspace', accent: '#C8FF00', tag: 'Engine' },
  { title: 'View portfolio', desc: 'Every revelation your team has built.', href: '/portfolio', accent: '#00E5FF', tag: 'Showcase' },
]

const framework = [
  { num: '01', label: 'Find the invisible', color: '#C8FF00' },
  { num: '02', label: 'Break the assumption', color: '#00E5FF' },
  { num: '03', label: 'Build the loop', color: '#7B5CFF' },
  { num: '04', label: 'Show the cost', color: '#FF3D57' },
  { num: '05', label: 'The revelation', color: '#C8FF00' },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const name = user?.displayName?.split(' ')[0] ?? 'there'

  return (
    <div className="min-h-screen bg-bg relative overflow-hidden">

      {/* Neural field background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <NeuralField className="w-full h-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 overflow-y-auto min-h-screen">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="mb-10">
            <div className="font-mono text-xs text-muted uppercase tracking-widest mb-2">Dashboard</div>
            <h1 className="font-display font-800 text-4xl">
              Hey {name} <span className="text-lime">—</span>
            </h1>
            <p className="text-muted mt-2 text-sm">The neural field behind you is thinking. So should you.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3 mb-8">
            {stats.map(s => (
              <div key={s.label} className="card-dark p-5 backdrop-blur-sm"
                style={{ borderTopColor: s.color, borderTopWidth: '2px' }}>
                <div className="font-display font-800 text-3xl" style={{ color: s.color }}>{s.value}</div>
                <div className="font-mono text-[11px] text-muted mt-1 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {quickActions.map(a => (
              <Link key={a.href} href={a.href}
                className="card-dark p-6 block hover:border-white/15 transition-all duration-200 group backdrop-blur-sm">
                <div className="flex items-start justify-between mb-4">
                  <span className="tag font-mono text-[10px]"
                    style={{ borderColor: a.accent + '40', color: a.accent }}>{a.tag}</span>
                  <span className="text-muted group-hover:text-lime transition-colors text-lg">→</span>
                </div>
                <div className="font-display font-700 text-lg mb-2">{a.title}</div>
                <div className="text-muted text-sm leading-relaxed">{a.desc}</div>
              </Link>
            ))}
          </div>

          {/* Framework tracker */}
          <div className="card-dark p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="font-mono text-xs text-muted uppercase tracking-widest mb-1">
                  Framework engine
                </div>
                <div className="font-display font-700 text-lg">5-stage thinking model</div>
              </div>
              <Link href="/workspace" className="btn-lime py-2 px-5 text-xs">Start session →</Link>
            </div>
            <div className="space-y-1">
              {framework.map((f, i) => (
                <div key={i} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
                  <div className="font-display font-800 text-xl text-white/10 w-9 shrink-0">{f.num}</div>
                  <div className="flex-1 text-sm text-muted">{f.label}</div>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: f.color + '30' }} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
