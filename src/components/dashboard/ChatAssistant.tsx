'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, X, Sparkles, User, Bot, Loader2, Image as ImageIcon, MessageSquare } from 'lucide-react'
import Image from 'next/image'
import { useDashboard } from '@/lib/dashboard-context'
import { cn } from '@/lib/utils'

interface Message {
  role: 'user' | 'assistant'
  content: string
  imagePrompt?: string
  suggestions?: string[]
}

interface ChatAssistantProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function ChatAssistant({ isOpen, setIsOpen }: ChatAssistantProps) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'Bonjour ! Je suis **InnovWave Vision**. Comment puis-je vous aider avec vos finances aujourd\'hui ?',
      suggestions: ['Analyse ma trésorerie', 'Prévisions pour le mois prochain', 'Comment optimiser mes coûts ?']
    }
  ])
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { kpis } = useDashboard()

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return

    const userMessage: Message = { role: 'user', content: text }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'chat',
          messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content })),
          cash: kpis.totalCashPosition,
          inflows: 15000,
          outflows: 12000,
          restock_forecast: 2000
        })
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.content || "Le service d'IA est momentanément indisponible.")
      }

      const data = await res.json()
      
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.content || "J'ai bien reçu vos données, mais je n'ai pas pu formuler de réponse précise.",
        imagePrompt: data.imagePrompt,
        suggestions: data.suggestions
      }
      
      setMessages(prev => [...prev, assistantMessage])
    } catch (err: any) {
      console.error(err)
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: err.message || "Désolé, j'ai rencontré une erreur technique." 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const getImageUrl = (prompt: string) => {
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=512&height=512&nologo=true&seed=${Math.floor(Math.random() * 1000)}`
  }

  return (
    <>
      {/* Floating Button (Toggle) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center z-50 group"
      >
        <div className="absolute inset-0 bg-primary rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity" />
        {isOpen ? <X className="relative z-10" size={24} /> : <MessageSquare className="relative z-10" size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[400px] h-[600px] bg-background border border-border/50 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-border/50 bg-muted/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold">InnovWave Vision</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-muted-foreground font-medium">IA active</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
              {messages.map((m, i) => (
                <div key={i} className={cn("flex gap-3", m.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border",
                    m.role === 'user' ? "bg-secondary border-border" : "bg-primary/10 border-primary/20 text-primary"
                  )}>
                    {m.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={cn("space-y-2 max-w-[80%]", m.role === 'user' ? "items-end" : "items-start")}>
                    <div className={cn(
                      "p-3 rounded-2xl text-sm leading-relaxed relative",
                      m.role === 'user' ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-muted/50 rounded-tl-none",
                      m.content.includes("[MODE DÉMO ACTIVÉ]") && "border border-amber-500/30 bg-amber-500/5"
                    )}>
                      {m.content}
                    </div>

                    {/* AI Image Generation */}
                    {m.imagePrompt && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative rounded-xl overflow-hidden aspect-square w-full border border-border/50 group"
                      >
                        <Image 
                          src={getImageUrl(m.imagePrompt)} 
                          alt="AI Insight" 
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                          unoptimized
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                          <p className="text-[10px] text-white/80 italic line-clamp-2">{m.imagePrompt}</p>
                        </div>
                      </motion.div>
                    )}

                    {/* Suggestions */}
                    {m.suggestions && m.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {m.suggestions.map((s, si) => (
                          <button
                            key={si}
                            onClick={() => sendMessage(s)}
                            className="text-[10px] px-2 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary hover:bg-primary/10 transition-colors"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                    <Loader2 size={14} className="animate-spin" />
                  </div>
                  <div className="bg-muted/50 p-3 rounded-2xl rounded-tl-none text-xs text-muted-foreground animate-pulse">
                    InnovWave analyse vos données...
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border/50 bg-muted/20">
              <form 
                onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                className="relative"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Posez une question sur vos finances..."
                  className="w-full bg-background border border-border/50 rounded-2xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50 transition-all hover:scale-105"
                >
                  <Send size={14} />
                </button>
              </form>
              <p className="text-[10px] text-muted-foreground mt-3 text-center">
                Propulsé par <span className="text-primary font-bold">xAI Grok</span> • Sécurisé par <span className="font-bold">Token Vault</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

