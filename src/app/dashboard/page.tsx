'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Bell, ArrowUpRight, Mic, ShieldCheck, Sparkles, Loader2 } from 'lucide-react'
import Link from 'next/link'
import Sidebar from '@/components/layout/Sidebar'
import CashPositionHero from '@/components/dashboard/CashPositionHero'
import CashflowChart from '@/components/dashboard/CashflowChart'
import SurplusChart from '@/components/dashboard/SurplusChart'
import ApprovalQueue from '@/components/dashboard/ApprovalQueue'
import KPICards from '@/components/dashboard/KPICards'
import AIInsightCard from '@/components/dashboard/AIInsightCard'
import ChatAssistant from '@/components/dashboard/ChatAssistant'
import { useDashboard } from '@/lib/dashboard-context'
import { toast } from 'sonner'

function SectionHeader({
  tag,
  title,
  action,
  href,
}: {
  tag: string
  title: string
  action?: string
  href?: string
}) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-1">
          {tag}
        </p>
        <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-1.5">
          {href ? (
            <Link href={href} className="flex items-center gap-1.5 hover:text-primary transition-colors">
              {title}
              <ArrowUpRight size={16} className="text-muted-foreground opacity-50" />
            </Link>
          ) : (
            title
          )}
        </h2>
      </div>
      {action && href && (
        <Link href={href} className="text-2xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
          {action} <ArrowUpRight size={10} />
        </Link>
      )}
    </div>
  )
}

export default function DashboardPage() {
  const {
    org,
    approvals,
    kpis,
    loading,
  } = useDashboard()

  const [isAiLoading, setIsAiLoading] = useState(false)
  const [aiData, setAiData] = useState<any>(null)
  const [isChatOpen, setIsChatOpen] = useState(false)

  const askAI = async () => {
    setIsAiLoading(true)
    setAiData(null) // Reset to show loading state in card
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
      
      if (data.recommendations && data.recommendations.length > 0) {
        setAiData(data)
        toast.success('InnovWave AI Insights', {
          description: "Analyse financière terminée avec succès.",
          duration: 3000,
        })
      }
    } catch (err) {
      toast.error("Erreur lors de l'appel à l'IA")
    } finally {
      setIsAiLoading(false)
    }
  }

  const pendingCount = approvals.filter(a => a.status === 'pending').length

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
        {/* Premium Dashboard Background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 blur-[160px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-purple-600/5 blur-[160px] rounded-full translate-y-1/2 -translate-x-1/2" />
          
          {/* Dynamic grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="relative z-10">
          {/* Top bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-8 py-4 bg-background/60 backdrop-blur-xl border-b border-border/20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-0.5">
                {org.name}
              </p>
              <h1 className="text-base font-bold text-foreground tracking-tight">Tableau de bord</h1>
            </motion.div>

            <div className="flex items-center gap-2">
              {pendingCount > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-xs font-medium text-secondary-foreground">
                  <Bell size={11} />
                  {pendingCount} à approuver
                </div>
              )}

              <button 
                onClick={() => setIsChatOpen(true)}
                className="group relative flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/25"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-pulse" />
                <div className="relative flex items-center gap-1.5">
                  <Sparkles size={12} className="group-hover:animate-bounce" />
                  Demander à l&apos;IA
                </div>
              </button>
            </div>
          </div>

          {/* Page content */}
          <div className="px-8 pt-7 pb-10 space-y-10 max-w-[1200px] mx-auto">
            {/* Quick Analysis Shortcut */}
            <div className="flex justify-end">
              <button 
                onClick={askAI}
                disabled={isAiLoading}
                className="text-[10px] font-bold text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 border border-border/50 px-3 py-1 rounded-full bg-muted/20"
              >
                {isAiLoading ? <Loader2 size={10} className="animate-spin" /> : <Sparkles size={10} />}
                Générer un rapport d&apos;analyse rapide
              </button>
            </div>

            {/* Security Banner */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group bg-blue-600/5 border border-blue-600/20 p-4 rounded-2xl mb-4 flex items-center gap-3 backdrop-blur-md hover:bg-blue-600/10 transition-colors cursor-default"
            >
              <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <ShieldCheck size={16} />
              </div>
              <p className="text-sm text-blue-300/80 font-medium">
                Secured by <span className="text-blue-400 font-bold">Auth0 Token Vault</span> — all financial data and API calls are protected with delegated access.
              </p>
            </motion.div>

            {/* AI Insight Section (Visible when loading or data exists) */}
            {(isAiLoading || aiData) && (
              <div className="space-y-4">
                <SectionHeader tag="INTELLIGENCE" title="InnovWave Vision" />
                <AIInsightCard data={aiData} loading={isAiLoading} />
              </div>
            )}

            {/* Section 1: KPIs */}
            <KPICards />

            {/* Section 2: Cash position */}
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <SectionHeader tag="FINANCIER" title="Position de Trésorerie" />
                <CashPositionHero />
              </div>
              <div className="col-span-1">
                <SectionHeader tag="PRIX" title="File d'approbation" />
                <ApprovalQueue />
              </div>
            </div>

            {/* Section 3: Analytics */}
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <SectionHeader tag="ANALYTIQUES" title="Intelligence Financière" />
                <CashflowChart />
              </div>
              <div className="col-span-1">
                <SectionHeader tag="SURPLUS" title="Disponibilité" />
                <SurplusChart />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Assistant Overlay */}
       <ChatAssistant isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
     </div>
   )
 }
