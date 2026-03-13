'use client'
import { useAuth } from '@/hooks/useAuth'

export default function PortfolioPage() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-bg p-8">
      <div className="max-w-5xl mx-auto">
        <div className="font-mono text-xs text-muted uppercase tracking-widest mb-2">Portfolio</div>
        <h1 className="font-display font-800 text-4xl mb-2">Your revelations</h1>
        <p className="text-muted text-sm mb-10">Every solution your team has built lives here.</p>

        <div className="card-dark p-16 flex flex-col items-center justify-center text-center border-dashed">
          <div className="font-display font-800 text-6xl text-white/5 mb-4">✦</div>
          <div className="font-display font-700 text-xl mb-2">No revelations yet</div>
          <p className="text-muted text-sm mb-6 max-w-xs leading-relaxed">Complete a framework session in the Workspace to save your first solution here.</p>
          <a href="/workspace" className="btn-lime text-sm py-2.5 px-6">Open workspace →</a>
        </div>
      </div>
    </div>
  )
}
