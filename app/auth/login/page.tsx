'use client'
import { useState } from 'react'
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '@/lib/firebase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
      router.push('/dashboard')
    } catch (err: any) {
      setError('Invalid email or password')
      setLoading(false)
    }
  }

  async function handleGoogle() {
    try {
      await signInWithPopup(auth, googleProvider)
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message.replace('Firebase: ', '').replace(/\(auth.*\)/, '').trim())
    }
  }

  return (
    <div className="min-h-screen bg-bg grid-bg flex relative overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-lime/8 top-[-100px] left-[-100px]" />
      <div className="blob w-[300px] h-[300px] bg-purple/10 bottom-0 right-0" />

      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] shrink-0 border-r border-white/5 p-12 relative z-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-7 h-7 bg-lime flex items-center justify-center">
            <span className="font-display font-800 text-bg text-xs">T</span>
          </div>
          <span className="font-display font-700 tracking-tight">TESSERACT</span>
        </Link>
        <div>
          <div className="font-mono text-xs text-lime uppercase tracking-widest mb-6">The revelation framework</div>
          <blockquote className="font-display font-700 text-3xl leading-tight text-white/90">
            &ldquo;You are not solving the problem. You are revealing what was living inside it.&rdquo;
          </blockquote>
          <div className="mt-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-lime/20 rounded-full flex items-center justify-center">
              <span className="font-display font-800 text-lime text-xs">T</span>
            </div>
            <div>
              <div className="text-sm font-600">Tesseract &apos;26</div>
              <div className="font-mono text-xs text-muted">VIT Pune · SIG Reality Spectra</div>
            </div>
          </div>
        </div>
        <div className="font-mono text-xs text-muted">Round 1: Mar 21–25 · Round 2: Apr 4–5</div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-8 py-12 relative z-10">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <Link href="/" className="font-display font-700 tracking-tight text-lg lg:hidden">TESSERACT</Link>
            <h1 className="font-display font-800 text-3xl mt-4">Welcome back</h1>
            <p className="text-muted text-sm mt-2">Sign in to continue building</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="font-mono text-xs text-muted uppercase tracking-wider block mb-2">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="input-dark" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="font-mono text-xs text-muted uppercase tracking-wider block mb-2">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="input-dark" placeholder="••••••••" required />
            </div>

            {error && (
              <div className="border border-coral/30 bg-coral/10 text-coral text-xs font-mono px-4 py-3">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-lime w-full justify-center py-3 text-sm">
              {loading ? 'Signing in...' : 'Sign in →'}
            </button>
          </form>

          <div className="flex items-center gap-4 my-5">
            <div className="flex-1 h-px bg-white/5" />
            <span className="font-mono text-xs text-muted">or</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          <button onClick={handleGoogle} className="btn-ghost w-full justify-center py-3 text-sm gap-3">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <p className="text-center font-mono text-xs text-muted mt-6">
            No account? <Link href="/auth/signup" className="text-lime hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
