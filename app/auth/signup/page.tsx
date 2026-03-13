'use client'
import { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(cred.user, { displayName: name })
      router.push('/dashboard')
    } catch (err: any) {
      const msg = err.code === 'auth/email-already-in-use' ? 'Email already in use' :
        err.code === 'auth/weak-password' ? 'Password must be at least 6 characters' :
        'Something went wrong. Try again.'
      setError(msg)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg grid-bg flex relative overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-cyan/8 top-[-100px] right-[-100px]" />
      <div className="blob w-[300px] h-[300px] bg-coral/8 bottom-0 left-0" />

      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] shrink-0 border-r border-white/5 p-12 relative z-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-7 h-7 bg-lime flex items-center justify-center">
            <span className="font-display font-800 text-bg text-xs">T</span>
          </div>
          <span className="font-display font-700 tracking-tight">TESSERACT</span>
        </Link>
        <div className="space-y-6">
          {[
            { icon: '01', title: 'Framework engine', desc: 'Run any problem statement through the 5-stage thinking model' },
            { icon: '02', title: 'Team workspace', desc: 'Collaborate in real-time with your hackathon team' },
            { icon: '03', title: 'Solution portfolio', desc: 'Showcase revelations that judges cannot unsee' },
          ].map(f => (
            <div key={f.icon} className="flex items-start gap-4">
              <div className="font-display font-800 text-2xl text-white/10 shrink-0 w-10">{f.icon}</div>
              <div>
                <div className="font-display font-700 text-base mb-1">{f.title}</div>
                <div className="text-muted text-sm leading-relaxed">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="font-mono text-xs text-muted">Prize pool: ₹75,000 · 24-hour hackathon</div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-8 py-12 relative z-10">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <Link href="/" className="font-display font-700 tracking-tight text-lg lg:hidden">TESSERACT</Link>
            <h1 className="font-display font-800 text-3xl mt-4">Create account</h1>
            <p className="text-muted text-sm mt-2">Join the platform. Build the revelation.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="font-mono text-xs text-muted uppercase tracking-wider block mb-2">Full name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                className="input-dark" placeholder="Your name" required />
            </div>
            <div>
              <label className="font-mono text-xs text-muted uppercase tracking-wider block mb-2">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="input-dark" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="font-mono text-xs text-muted uppercase tracking-wider block mb-2">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="input-dark" placeholder="Min. 6 characters" minLength={6} required />
            </div>

            {error && (
              <div className="border border-coral/30 bg-coral/10 text-coral text-xs font-mono px-4 py-3">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-lime w-full justify-center py-3 text-sm">
              {loading ? 'Creating account...' : 'Create account →'}
            </button>
          </form>

          <p className="text-center font-mono text-xs text-muted mt-6">
            Already have an account? <Link href="/auth/login" className="text-lime hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
