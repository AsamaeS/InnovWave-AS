'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Receipt, CheckCircle2, Clock, Filter, Search, MoreHorizontal } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import { useDashboard } from '@/lib/dashboard-context'
import { formatCurrency, cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function InvoicesPage() {
  const { approvals, loading } = useDashboard()
  const [localApprovals, setLocalApprovals] = useState(approvals)

  const handleApprove = (id: string) => {
    setLocalApprovals(prev =>
      prev.map(a => a.id === id ? { ...a, status: 'completed' } : a)
    )
    toast.success('Facture approuvée avec succès !')
  }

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
            <h1 className="text-xl font-bold text-foreground tracking-tight">Gestion des Factures</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Approuvez et suivez vos paiements fournisseurs.</p>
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
        <div className="px-8 pt-7 pb-10 max-w-[1200px] mx-auto">
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-6 py-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Fournisseur</th>
                  <th className="px-6 py-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Montant</th>
                  <th className="px-6 py-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Date d&apos;échéance</th>
                  <th className="px-6 py-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Statut</th>
                  <th className="px-6 py-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <AnimatePresence mode='popLayout'>
                  {localApprovals.map((invoice) => (
                    <motion.tr
                      key={invoice.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="group hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center text-primary">
                            <Receipt size={16} />
                          </div>
                          <span className="font-medium text-foreground">{invoice.merchantName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono font-semibold text-foreground">
                        {formatCurrency(invoice.expectedAmount, 'EUR')}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground text-xs">
                        {new Date(invoice.expectedDate).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                          invoice.status === 'completed'
                            ? "bg-green-500/10 text-green-500"
                            : "bg-orange-500/10 text-orange-500"
                        )}>
                          {invoice.status === 'completed' ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                          {invoice.status === 'completed' ? 'Payé' : 'En attente'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {invoice.status !== 'completed' ? (
                          <button
                            onClick={() => handleApprove(invoice.id)}
                            className="bg-primary text-primary-foreground px-4 py-1.5 rounded-lg text-xs font-bold hover:opacity-90 active:scale-95 transition-all"
                          >
                            Approuver
                          </button>
                        ) : (
                          <button className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
                            <MoreHorizontal size={16} />
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
