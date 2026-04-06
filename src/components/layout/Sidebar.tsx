'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Settings, TrendingUp, TrendingDown, Receipt, LayoutDashboard, CreditCard, Sparkles, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn, formatCurrency } from '@/lib/utils'
import { useDashboard } from '@/lib/dashboard-context'
import { Logo } from '@/components/ui/logo'

const navItems = [
  { href: '/dashboard', label: 'Vue d\'ensemble', icon: LayoutDashboard },
  { href: '/invoices',  label: 'Factures', icon: Receipt },
  { href: '/insights',  label: 'IA Insights', icon: Sparkles },
  { href: '/settings',  label: 'Paramètres', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { org: mockOrg, kpis: mockKPIs } = useDashboard()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <aside className="w-[240px] flex-shrink-0 flex flex-col h-screen sticky top-0 border-r border-border bg-card z-20">

      {/* ── Logo ── */}
      <div className="px-6 pt-7 pb-6">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <Logo 
            containerClassName="w-12 h-12" 
            className="group-hover:scale-110 transition-transform duration-300"
            fallbackText="I"
          />
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-foreground leading-none">InnovWave</span>
            <span className="text-[10px] font-bold text-primary tracking-[0.2em] mt-1">AS</span>
          </div>
        </Link>
      </div>

      {/* ── Org pill ── */}
      <div className="px-4 mb-8">
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-muted/50 border border-border">
          <div className="w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-primary">
            {mockOrg.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-foreground truncate leading-tight">{mockOrg.name}</p>
          </div>
        </div>
      </div>

      {/* ── Nav ── */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <nav className="px-4 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
            return (
              <Link key={href} href={href}>
                <div
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all relative group cursor-pointer',
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <Icon size={18} className={cn(active ? 'text-primary' : 'text-muted-foreground')} />
                  <span className="font-medium">{label}</span>
                  {active && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
              </Link>
            )
          })}
        </nav>

        {/* ── Quick stats ── */}
        <div className="px-4 mt-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground px-3 mb-3">
            Aperçu Rapide
          </p>
          <div className="space-y-2">
            <div className="px-3 py-2 rounded-lg bg-muted/30 border border-border/50">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp size={12} className="text-green-500" />
                <p className="text-[10px] text-muted-foreground font-medium">Trésorerie</p>
              </div>
              <p className="text-sm font-bold mono text-foreground">
                {formatCurrency(mockKPIs.totalCashPosition, 'EUR', true)}
              </p>
            </div>
            <div className="px-3 py-2 rounded-lg bg-muted/30 border border-border/50">
              <div className="flex items-center gap-2 mb-1">
                <TrendingDown size={12} className="text-red-500" />
                <p className="text-[10px] text-muted-foreground font-medium">Brûlage Mensuel</p>
              </div>
              <p className="text-sm font-bold mono text-foreground">
                {formatCurrency(mockKPIs.monthlyBurn, 'EUR', true)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="px-4 pb-5 border-t border-border pt-4">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-all text-xs"
        >
          {mounted && theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          <span>{mounted && theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}</span>
        </button>
      </div>
    </aside>
  )
}
