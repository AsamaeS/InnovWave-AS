'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, TrendingUp, Zap, Shield, Target, ExternalLink } from 'lucide-react'
import Image from 'next/image'

interface Recommendation {
  title: string
  content: string
  priority: 'high' | 'medium' | 'low'
  impact: string
  color: 'blue' | 'purple' | 'green'
  icon: 'trending-up' | 'zap' | 'shield'
}

interface AIInsightCardProps {
  data: {
    recommendations: Recommendation[]
    imagePrompt: string
    financial_health_score: number
  } | null
  loading: boolean
}

export default function AIInsightCard({ data, loading }: AIInsightCardProps) {
  if (!data && !loading) return null

  const getIcon = (name: string) => {
    switch (name) {
      case 'trending-up': return <TrendingUp size={14} />
      case 'zap': return <Zap size={14} />
      case 'shield': return <Shield size={14} />
      default: return <Target size={14} />
    }
  }

  const getColorClass = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-500/10 text-blue-400 border-blue-500/20'
      case 'purple': return 'bg-purple-500/10 text-purple-400 border-purple-500/20'
      case 'green': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      default: return 'bg-primary/10 text-primary border-primary/20'
    }
  }

  // Use Pollinations AI for image generation
  const imageUrl = data?.imagePrompt 
    ? `https://image.pollinations.ai/prompt/${encodeURIComponent(data.imagePrompt)}?width=1024&height=1024&nologo=true&seed=${Math.floor(Math.random() * 1000)}`
    : null

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div
          key="loading"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-primary/5 p-8 min-h-[400px] flex flex-col items-center justify-center text-center space-y-4"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 animate-pulse" />
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-2 border-primary border-t-transparent animate-spin mb-4 mx-auto" />
            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary animate-pulse" size={24} />
          </div>
          <h3 className="text-xl font-bold text-foreground">InnovWave AI analyse vos finances...</h3>
          <p className="text-muted-foreground max-w-xs mx-auto">
            Nous utilisons le Token Vault pour accéder en toute sécurité à vos données xAI Grok.
          </p>
        </motion.div>
      ) : data ? (
        <motion.div
          key="content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Generated Image Part */}
          <div className="relative group rounded-3xl overflow-hidden border border-border/20 bg-muted/30 aspect-square lg:aspect-auto h-full min-h-[300px]">
            {imageUrl && (
              <>
                <Image 
                  src={imageUrl} 
                  alt="AI Generated Visualization" 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="px-2 py-0.5 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-[10px] font-bold text-primary-foreground uppercase tracking-wider">
                      IA GÉNÉRÉE
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">Visualisation de Santé</h4>
                  <p className="text-xs text-white/70 line-clamp-2 italic">
                    &quot;{data.imagePrompt}&quot;
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Recommendations Part */}
          <div className="space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Insights Stratégiques</h3>
                    <p className="text-xs text-muted-foreground">Basé sur vos flux de trésorerie réels</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-primary">{data.financial_health_score}%</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">Santé Financière</div>
                </div>
              </div>

              <div className="space-y-4">
                {data.recommendations.map((rec, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-2xl border border-border/50 bg-background/50 hover:border-primary/30 transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 p-2 rounded-lg border ${getColorClass(rec.color)}`}>
                        {getIcon(rec.icon)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-bold truncate">{rec.title}</h4>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-muted text-muted-foreground uppercase">
                            {rec.priority}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                          {rec.content}
                        </p>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500">
                          <Target size={10} />
                          {rec.impact}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <button className="w-full py-3 rounded-xl bg-secondary hover:bg-secondary/80 text-secondary-foreground text-xs font-bold transition-all flex items-center justify-center gap-2">
              Appliquer les recommandations <ExternalLink size={12} />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
