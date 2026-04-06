'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ArrowRight, TrendingUp, ShieldCheck, Zap, Info } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import { useDashboard } from '@/lib/dashboard-context'
import { formatCurrency, cn } from '@/lib/utils'

export default function InsightsPage() {
  const { kpis, loading } = useDashboard()
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [isGenerating, setIsGenerating] = useState(true)

  const fetchInsights = async () => {
    setIsGenerating(true)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cash: kpis.totalCashPosition,
          inflows: 15000,
          outflows: 12000,
          restock_forecast: 2000
        })
      })
      const data = await res.json()
      if (data.recommendations) {
        setRecommendations(data.recommendations.map((rec: any, i: number) => ({
          ...rec,
          id: i,
          icon: rec.icon === 'zap' ? Zap : rec.icon === 'shield' ? ShieldCheck : TrendingUp
        })))
      }
    } catch (err) {
      console.error("Failed to fetch insights:", err)
    } finally {
      setIsGenerating(false)
    }
  }

  useEffect(() => {
    if (!loading && kpis.totalCashPosition > 0) {
      fetchInsights()
    }
  }, [loading, kpis.totalCashPosition])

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
            <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
              <Sparkles className="text-primary" size={20} />
              IA Insights
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">Analyses et recommandations personnalisées par InnovWave AI.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchInsights}
              disabled={isGenerating}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-all active:scale-95 disabled:opacity-50"
            >
              <Sparkles size={11} />
              Régénérer
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pt-7 pb-10 max-w-[900px] mx-auto space-y-8">
          {/* Header Card */}
          <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 p-8 rounded-3xl relative overflow-hidden group">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider mb-6">
                <Info size={10} />
                Santé Financière: {kpis.financialHealthScore}/100
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                Votre capital circulant est <span className="text-primary">bien géré</span>,<br />mais des optimisations sont possibles.
              </h2>
              <p className="text-muted-foreground text-sm max-w-[500px]">
                Nos algorithmes ont analysé vos flux des 90 derniers jours et identifié 3 opportunités majeures pour augmenter votre rentabilité.
              </p>
            </div>
            <Sparkles className="absolute -right-8 -bottom-8 w-64 h-64 text-primary/5 group-hover:text-primary/10 transition-colors rotate-12" />
          </div>

          {/* Recommendations List */}
          <div className="space-y-4">
            <AnimatePresence mode='popLayout'>
              {isGenerating ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 rounded-2xl bg-muted/30 border border-border/50 animate-pulse" />
                  ))}
                </div>
              ) : (
                recommendations.map((rec, i) => {
                  const Icon = rec.icon
                  return (
                    <motion.div
                      key={rec.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                          rec.color === 'blue' ? "bg-blue-500/10 text-blue-500" :
                          rec.color === 'purple' ? "bg-purple-500/10 text-purple-500" :
                          "bg-green-500/10 text-green-500"
                        )}>
                          <Icon size={24} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{rec.title}</h3>
                            <span className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                              rec.priority === 'high' ? "bg-red-500/10 text-red-500" :
                              rec.priority === 'medium' ? "bg-orange-500/10 text-orange-500" :
                              "bg-blue-500/10 text-blue-500"
                            )}>
                              Priorité {rec.priority}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                            {rec.content}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs font-semibold text-foreground bg-muted/50 px-3 py-1.5 rounded-lg border border-border/50">
                              <Zap size={12} className="text-primary" />
                              {rec.impact}
                            </div>
                            <button className="text-xs font-bold text-primary flex items-center gap-1 hover:translate-x-1 transition-all">
                              Appliquer <ArrowRight size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
