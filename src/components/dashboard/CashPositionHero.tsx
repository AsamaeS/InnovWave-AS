'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { TrendingUp, RefreshCw, ArrowUpRight, Building2 } from 'lucide-react'
import { formatCurrency, formatTimeAgo } from '@/lib/utils'
import { useDashboard } from '@/lib/dashboard-context'

export default function CashPositionHero() {
  const { accounts: mockAccounts, kpis: mockKPIs, lastSynced } = useDashboard()
  
  const displaySynced = lastSynced ? lastSynced.toISOString() : new Date().toISOString()

  const institutionMap = new Map<string, { color: string; total: number; count: number }>()
  for (const acc of mockAccounts) {
    const existing = institutionMap.get(acc.institution)
    if (existing) {
      existing.total += acc.currentBalance
      existing.count += 1
    } else {
      institutionMap.set(acc.institution, { color: acc.institutionColor, total: acc.currentBalance, count: 1 })
    }
  }
  const institutions = [...institutionMap.entries()]
    .sort((a, b) => b[1].total - a[1].total)
    .slice(0, 3)

  return (
    <div className="cash-card-grain rounded-2xl h-full border border-border overflow-hidden">
      <div className="relative z-[2] p-7 flex flex-col h-full">

        {/* Top row: label + sync */}
        <div className="flex items-start justify-between mb-7">
          <div className="flex items-center gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Position de Trésorerie Totale
            </p>
            {/* Live dot */}
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-50" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-medium">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 14 }}
            >
              <RefreshCw size={10} />
            </motion.div>
            <span suppressHydrationWarning>Mis à jour {formatTimeAgo(displaySynced)}</span>
          </div>
        </div>

        {/* Hero number */}
        <div className="flex items-end justify-between flex-1">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl leading-none font-bold tracking-tighter mono text-foreground"
            >
              {formatCurrency(mockKPIs.totalCashPosition, 'EUR')}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="flex items-center gap-1.5 mt-3 text-sm font-semibold text-green-500"
            >
              <TrendingUp size={14} />
              <span>+7.2% vs mois dernier</span>
            </motion.div>
          </div>

          {/* Link to accounts page */}
          <Link href="/accounts">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="mb-1 p-2 rounded-xl bg-muted border border-border text-muted-foreground hover:text-foreground transition-all cursor-pointer"
            >
              <ArrowUpRight size={18} />
            </motion.div>
          </Link>
        </div>

        {/* Compact account summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="flex items-center gap-3 mt-6 pt-5 border-t border-border"
        >
          <Building2 size={12} className="text-muted-foreground flex-shrink-0" />
          {institutions.map(([name, inst], i) => (
            <div key={name} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-muted-foreground/30 text-xs">·</span>}
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: inst.color }} />
              <span className="text-[10px] font-medium text-muted-foreground">{name}</span>
              <span className="text-[10px] font-bold mono text-foreground">
                {formatCurrency(inst.total, 'EUR', true)}
              </span>
            </div>
          ))}
          <Link href="/accounts" className="text-[10px] font-bold text-primary ml-auto hover:underline">
            Détails →
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
