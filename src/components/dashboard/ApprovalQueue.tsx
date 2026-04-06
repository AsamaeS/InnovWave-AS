'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Clock, SkipForward, Loader2, ShieldCheck } from 'lucide-react'
import { cn, formatCurrency, formatRelativeDate, generateStripeRef } from '@/lib/utils'
import { useDashboard } from '@/lib/dashboard-context'
import type { PaymentApproval } from '@/lib/types'

type CardState = 'idle' | 'loading' | 'approved' | 'skipped'

function ApprovalCard({ approval }: { approval: PaymentApproval }) {
  const [state, setState] = useState<CardState>('idle')
  const [stripeRef, setStripeRef] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleApprove = async () => {
    setState('loading')
    setError(null)
    // Simulated payment
    setTimeout(() => {
      setStripeRef(generateStripeRef())
      setState('approved')
    }, 1500)
  }
  const handleSkip = () => setState('skipped')

  if (state === 'skipped') return null

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -8 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'p-4 rounded-xl border border-border bg-card transition-all duration-300 shadow-sm',
        state === 'approved' && 'border-green-500/30 bg-green-500/5'
      )}
    >
      {/* Header row */}
      <div className="flex items-center gap-3 mb-3">
        {/* Merchant logo */}
        <div className="w-8 h-8 rounded-lg bg-muted border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
          <span className="text-xs font-bold text-muted-foreground">{approval.merchantName.charAt(0)}</span>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{approval.merchantName}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{approval.runwaveCategory}</p>
        </div>

        {/* Status badge */}
        <AnimatePresence mode="wait">
          {state === 'idle' && (
            <motion.span key="pending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-[10px] font-bold flex items-center gap-1">
              <Clock size={9} /> EN ATTENTE
            </motion.span>
          )}
          {state === 'loading' && (
            <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center gap-1">
              <Loader2 size={9} className="animate-spin" /> EN COURS
            </motion.span>
          )}
          {state === 'approved' && (
            <motion.span key="approved"
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold flex items-center gap-1">
              <CheckCircle2 size={9} /> APPROUVÉ
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Amount + date row */}
      <div className="flex items-center justify-between mb-3 px-0.5">
        <div>
          <p className="text-[10px] text-muted-foreground mb-0.5">Montant prévu</p>
          <p className="text-lg font-bold mono text-foreground">
            {formatCurrency(approval.expectedAmount, 'EUR')}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-muted-foreground mb-0.5">Échéance</p>
          <p className="text-sm font-medium text-foreground">{formatRelativeDate(approval.expectedDate)}</p>
        </div>
      </div>

      {/* Stripe ref — shows after approval */}
      <AnimatePresence>
        {state === 'approved' && stripeRef && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-3 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-2"
          >
            <ShieldCheck size={12} className="text-green-500 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] text-green-500 font-medium leading-none">Paiement via Token Vault</p>
              <p className="text-[10px] text-muted-foreground mono mt-1">{stripeRef}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action buttons */}
      <AnimatePresence>
        {state === 'idle' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex gap-2"
          >
            <button
              onClick={handleApprove}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.98] transition-all"
            >
              <CheckCircle2 size={12} />
              Approuver
            </button>
            <button
              onClick={handleSkip}
              className="px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted border border-border transition-all"
            >
              <SkipForward size={12} />
            </button>
          </motion.div>
        )}
        {state === 'loading' && (
          <div className="flex items-center justify-center gap-2 py-2">
            <Loader2 size={13} className="animate-spin text-primary" />
            <span className="text-xs text-muted-foreground">Sécurisation via Token Vault...</span>
          </div>
        )}
        {state === 'approved' && (
          <p className="text-center text-[10px] text-muted-foreground">
            Exécution prévue le {formatRelativeDate(approval.expectedDate)}
          </p>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-2 text-[10px] text-red-500">{error}</p>
      )}
    </motion.div>
  )
}

const MAX_VISIBLE = 3

export default function ApprovalQueue() {
  const { approvals } = useDashboard()
  const [expanded, setExpanded] = useState(false)

  const visible = expanded ? approvals : approvals.slice(0, MAX_VISIBLE)
  const hiddenCount = approvals.length - MAX_VISIBLE

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="flex flex-col gap-3"
    >
      <div className="flex items-center justify-between mb-1 px-1">
        <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
          File d'approbation
          <span className="px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground text-[10px] font-mono">
            {approvals.length}
          </span>
        </h3>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {visible.map((approval) => (
            <ApprovalCard key={approval.id} approval={approval} />
          ))}
        </AnimatePresence>
      </div>

      {hiddenCount > 0 && !expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="w-full py-2 rounded-xl border border-dashed border-border text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all mt-1"
        >
          Voir {hiddenCount} de plus
        </button>
      )}
    </motion.div>
  )
}
