'use client'

import { motion } from 'framer-motion'
import { Building2, Plus, ExternalLink, RefreshCw } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import { useDashboard } from '@/lib/dashboard-context'
import { formatCurrency, formatTimeAgo } from '@/lib/utils'

export default function AccountsPage() {
  const { accounts, loading } = useDashboard()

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
            <h1 className="text-xl font-bold text-foreground tracking-tight">Comptes Bancaires</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Gérez vos connexions bancaires via Plaid.</p>
          </div>

          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-all active:scale-95">
            <Plus size={14} />
            Ajouter un compte
          </button>
        </div>

        {/* Content */}
        <div className="px-8 pt-7 pb-10 max-w-[1000px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {accounts.map((acc) => (
              <motion.div
                key={acc.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/20 transition-all group"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-border/50 text-white" style={{ backgroundColor: acc.institutionColor }}>
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{acc.name}</h3>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{acc.institution}</p>
                    </div>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
                    <ExternalLink size={16} />
                  </button>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Solde Actuel</p>
                  <p className="text-3xl font-extrabold mono tracking-tighter text-foreground">
                    {formatCurrency(acc.currentBalance, acc.currency)}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-medium">
                    <RefreshCw size={10} />
                    <span>Synchronisé {formatTimeAgo(acc.lastSynced)}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 uppercase tracking-wider">
                    Actif
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
