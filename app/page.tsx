'use client'
import Link from 'next/link'
import { Tesseract4D } from '@/components/webgl/Tesseract4D'

const tracks = [
  { name: 'Immersive 3D', color: '#C8FF00', desc: 'OpenGL rendering pipelines that make the invisible tangible' },
  { name: 'AI — ML', color: '#00E5FF', desc: 'Models that see what human eyes miss entirely' },
  { name: 'Open Innovation', color: '#FF3D57', desc: 'The unexpected truth living inside any problem' },
]

const stages = [
  { num: '01', label: 'Find the invisible', sub: 'ML sees what humans stopped questioning' },
  { num: '02', label: 'Break the assumption', sub: 'OpenGL makes the hidden impossible to ignore' },
  { num: '03', label: 'Build the loop', sub: 'The system watches itself think' },
  { num: '04', label: 'Show the cost', sub: 'The revelation nobody else presents' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg overflow-x-hidden">

      {/* ─── HERO with live 4D tesseract ─── */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">

        {/* Full-screen WebGL canvas */}
        <div className="absolute inset-0 z-0">
          <Tesseract4D className="w-full h-full" />
        </div>

        {/* Vignette overlay */}
        <div className="absolute inset-0 z-[1]"
          style={{ background: 'radial-gradient(ellipse at center, transparent 30%, #08080F 80%)' }} />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 z-[2]"
          style={{ background: 'linear-gradient(to bottom, transparent, #08080F)' }} />

        {/* Nav */}
        <nav className="relative z-10 flex items-center justify-between px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-lime flex items-center justify-center">
              <span className="font-display font-800 text-bg text-xs">T</span>
            </div>
            <span className="font-display font-700 text-base tracking-tight">TESSERACT</span>
            <span className="tag border-white/10 text-muted ml-2 font-mono text-[10px]">&apos;26</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="btn-ghost text-sm py-2 px-5">Sign in</Link>
            <Link href="/auth/signup" className="btn-lime py-2 px-5 text-sm">Get started →</Link>
          </div>
        </nav>

        {/* Hero text — centered, over the tesseract */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-8 pb-20">
          <div className="inline-flex items-center gap-2 mb-8">
            <div className="w-2 h-2 bg-lime rounded-full animate-pulse" />
            <span className="font-mono text-xs text-lime tracking-widest uppercase">
              VIT Pune · SIG Reality Spectra · 24h hackathon
            </span>
          </div>

          <h1 className="font-display font-800 text-[clamp(48px,9vw,108px)] leading-[0.88] tracking-tight">
            THE FRAMEWORK<br />
            <span className="text-lime" style={{ textShadow: '0 0 80px rgba(200,255,0,0.4)' }}>
              THAT THINKS
            </span><br />
            BACK
          </h1>

          <p className="mt-8 text-muted text-lg max-w-lg leading-relaxed animate-fade-up-3">
            ML finds what is invisible. OpenGL makes it impossible to ignore.
            The system watches itself evolve.
          </p>

          <div className="flex items-center gap-4 mt-10">
            <Link href="/auth/signup" className="btn-lime text-base px-10 py-4">
              Start building →
            </Link>
            <Link href="/auth/login" className="btn-ghost text-base px-10 py-4">
              Sign in
            </Link>
          </div>

          {/* Hint */}
          <p className="mt-12 font-mono text-[11px] text-white/20 tracking-widest uppercase">
            Move your mouse to rotate the 4th dimension
          </p>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="relative z-10 px-8 pb-6">
        <div className="max-w-5xl mx-auto grid grid-cols-4 gap-px">
          {[
            { val: '₹75K', label: 'Prize pool' },
            { val: '24H', label: 'Sprint' },
            { val: '3', label: 'Tracks' },
            { val: '≤6', label: 'Team size' },
          ].map((s, i) => (
            <div key={i} className="card-dark px-6 py-5">
              <div className="font-display font-800 text-2xl text-lime">{s.val}</div>
              <div className="font-mono text-[11px] text-muted mt-1 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Tracks ─── */}
      <section className="px-8 py-20 max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display font-700 text-3xl">Hackathon tracks</h2>
          <span className="font-mono text-xs text-muted">Pick your battlefield</span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {tracks.map((t, i) => (
            <div key={i} className="card-dark p-7 hover:border-white/20 transition-all duration-200"
              style={{ borderTopColor: t.color, borderTopWidth: '2px' }}>
              <div className="font-mono text-xs mb-4 uppercase tracking-widest" style={{ color: t.color }}>
                Track {String(i + 1).padStart(2, '0')}
              </div>
              <div className="font-display font-700 text-xl mb-3">{t.name}</div>
              <div className="text-muted text-sm leading-relaxed">{t.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Framework ─── */}
      <section className="px-8 py-20 max-w-5xl mx-auto">
        <div className="mb-10">
          <span className="font-mono text-xs text-coral uppercase tracking-widest">The 5-stage framework</span>
          <h2 className="font-display font-700 text-3xl mt-2">How we attack any problem</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {stages.map((s, i) => (
            <div key={i} className="card-dark p-6 flex items-start gap-5">
              <div className="font-display font-800 text-5xl text-white/8 leading-none shrink-0">{s.num}</div>
              <div>
                <div className="font-display font-700 text-lg mb-1">{s.label}</div>
                <div className="text-muted text-sm leading-relaxed">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="px-8 py-24">
        <div className="max-w-5xl mx-auto card-dark p-14 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="blob w-[500px] h-[500px] bg-lime/6 top-[-150px] right-[-100px]" />
          </div>
          <div className="relative z-10">
            <div className="font-mono text-xs text-lime uppercase tracking-widest mb-4">Ready?</div>
            <h2 className="font-display font-800 text-5xl leading-tight mb-6">
              You didn&apos;t solve the problem.<br />
              <span className="text-lime">You showed what<br />was living inside it.</span>
            </h2>
            <Link href="/auth/signup" className="btn-lime text-base px-10 py-4">
              Enter Tesseract →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-6 border-t border-white/5 flex items-center justify-between">
        <span className="font-mono text-xs text-muted">© 2026 Tesseract · SIG Reality Spectra · VIT Pune</span>
        <span className="font-mono text-xs text-muted">Bibwewadi Campus</span>
      </footer>

    </main>
  )
}
