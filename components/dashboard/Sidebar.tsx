'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useAuth } from '@/hooks/useAuth'
import { LayoutDashboard, FlaskConical, BookOpen, Settings, LogOut, Zap } from 'lucide-react'

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/workspace', label: 'Workspace', icon: FlaskConical },
  { href: '/portfolio', label: 'Portfolio', icon: BookOpen },
  { href: '/admin', label: 'Admin', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useAuth()
  const name = user?.displayName ?? user?.email?.split('@')[0] ?? 'User'
  const initials = name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)

  async function handleLogout() {
    await signOut(auth)
    router.push('/auth/login')
  }

  return (
    <aside className="w-[220px] bg-bg2 border-r border-white/5 flex flex-col h-full shrink-0">
      <div className="px-5 py-5 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-lime flex items-center justify-center shrink-0">
            <span className="font-display font-800 text-bg text-[10px]">T</span>
          </div>
          <span className="font-display font-700 text-sm tracking-tight">TESSERACT</span>
        </Link>
        <div className="font-mono text-[10px] text-muted mt-1 ml-[34px] uppercase tracking-widest">Platform</div>
      </div>

      <div className="px-3 py-4 flex-1">
        <div className="font-mono text-[10px] text-muted uppercase tracking-widest px-3 mb-2">Navigation</div>
        {links.map(({ href, label, icon: Icon }) => {
          const isActive = href === '/dashboard' ? pathname === href : pathname.startsWith(href)
          return (
            <Link key={href} href={href} className={`sidebar-item ${isActive ? 'active' : ''}`}>
              <Icon size={14} />
              {label}
            </Link>
          )
        })}
      </div>

      <div className="px-3 py-4 border-t border-white/5">
        <div className="flex items-center gap-2.5 px-3 py-2 mb-1">
          <div className="w-7 h-7 bg-lime/15 border border-lime/20 flex items-center justify-center shrink-0">
            <span className="font-display font-800 text-lime text-[10px]">{initials}</span>
          </div>
          <div className="min-w-0">
            <div className="text-xs font-600 truncate">{name}</div>
            <div className="font-mono text-[10px] text-muted truncate">{user?.email}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="sidebar-item w-full text-left text-coral hover:text-coral hover:bg-coral/5">
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  )
}
