'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Wallet, Receipt, FileText, TrendingUp, TrendingDown } from 'lucide-react'
import { cn, formatCurrency } from '@/lib/utils'
import { useDashboard } from '@/lib/dashboard-context'

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function KPICards() {
  const { kpis } = useDashboard()
  const { runway, monthlyBurn, burnTrend, dueSoon, dueSoonCount } = kpis

  const runwayStatus = runway > 12 ? 'Sain' : runway > 6 ? 'À surveiller' : 'Critique'
  const runwayStatusColor =
    runway > 12 ? 'text-green-500' : runway > 6 ? 'text-orange-500' : 'text-red-500'

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-3 gap-4"
    >
      {/* ── Cash Reserves (Runway) ── */}
      <motion.div
        variants={cardVariants}
        className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:border-primary/20 transition-all group flex flex-col justify-between min-h-[180px]"
      >
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary">
            <Wallet size={20} />
          </div>
          <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
        </div>

        <div className="mt-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
            Autonomie (Runway)
          </p>
          <div className="flex items-baseline gap-2">
            <span className={cn('text-4xl font-extrabold mono tracking-tighter text-foreground')}>
              {runway.toFixed(1)}
            </span>
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Mois</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((runway / 24) * 100, 100)}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={cn(
                'h-full rounded-full',
                runway > 12 ? 'bg-green-500' : runway > 6 ? 'bg-orange-500' : 'bg-red-500'
              )}
            />
          </div>
          <p className={cn('text-[10px] font-bold uppercase tracking-wider', runwayStatusColor)}>
            Statut: {runwayStatus}
          </p>
        </div>
      </motion.div>

      {/* ── Monthly Burn ── */}
      <motion.div
        variants={cardVariants}
        className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:border-primary/20 transition-all group flex flex-col justify-between min-h-[180px]"
      >
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary">
            <TrendingDown size={20} />
          </div>
          <div className={cn(
            "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
            burnTrend > 0 ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"
          )}>
            {burnTrend > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {Math.abs(burnTrend)}% MoM
          </div>
        </div>

        <div className="mt-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
            Dépenses Mensuelles
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold mono tracking-tighter text-foreground">
              {formatCurrency(monthlyBurn, 'EUR', true)}
            </span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex items-end gap-1 h-6">
            {[0.6, 0.7, 0.9, 0.8, 0.85, 1].map((scale, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${scale * 100}%` }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className={cn("flex-1 rounded-sm", i === 5 ? "bg-primary" : "bg-muted")}
              />
            ))}
          </div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-2">
            Tendance sur 6 mois
          </p>
        </div>
      </motion.div>

      {/* ── Payables Due ── */}
      <motion.div
        variants={cardVariants}
        className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:border-primary/20 transition-all group flex flex-col justify-between min-h-[180px]"
      >
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary">
            <Receipt size={20} />
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-500 uppercase tracking-wider">
            {dueSoonCount} à payer
          </span>
        </div>

        <div className="mt-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
            Factures à Échoir
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold mono tracking-tighter text-foreground">
              {formatCurrency(dueSoon, 'EUR', true)}
            </span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border/50 space-y-2">
          {[
            { name: 'Cloud Services', amount: 1200, days: 3 },
            { name: 'Office Space', amount: 2500, days: 7 },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-[10px] font-medium text-muted-foreground truncate max-w-[120px]">{item.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-orange-500 font-bold italic">J-{item.days}</span>
                <span className="text-[10px] font-bold mono text-foreground">
                  {formatCurrency(item.amount, 'EUR', true)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
