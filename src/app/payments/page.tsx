'use client'

import { motion } from 'framer-motion'
import { CreditCard, ArrowUpRight, Filter, Search, Calendar } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import { useDashboard } from '@/lib/dashboard-context'
import { formatCurrency, cn } from '@/lib/utils'

export default function PaymentsPage() {
  const { transactions, loading } = useDashboard()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />

      <div className="flex-1 overflow-y-auto min-w-0 relative">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-background/50 backdrop-blur-xl border-b border-border/20">
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">Paiements & Transactions</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Historique complet de vos flux financiers.</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
              <input
                type="text"
                placeholder="Rechercher..."
                className="bg-muted/50 border border-border/50 rounded-full pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary w-48"
              />
            </div>
            <button className="p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors">
              <Filter size={16} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pt-7 pb-10 max-w-[1000px] mx-auto">
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border bg-muted/30">
              <h2 className="text-sm font-bold text-foreground">Transactions Récentes</h2>
            </div>
            <div className="divide-y divide-border">
              {transactions.map((txn) => (
                <motion.div
                  key={txn.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center flex-shrink-0 text-muted-foreground group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                    <Calendar size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-foreground truncate">{txn.merchantName}</h4>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{txn.runwaveCategory}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-sm font-bold mono",
                      txn.amount > 0 ? "text-green-500" : "text-foreground"
                    )}>
                      {txn.amount > 0 ? '+' : ''}{formatCurrency(txn.amount, txn.currency)}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(txn.date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <div className="pl-4 border-l border-border/50 group-hover:translate-x-1 transition-all">
                    <ArrowUpRight size={14} className="text-muted-foreground" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
