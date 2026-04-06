'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Monitor, Package, Briefcase, User, ArrowRight, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/logo'

const industries = [
  {
    id: 'saas',
    title: 'SaaS / Software',
    description: 'Track burn, runway, and subscription costs',
    icon: Monitor,
    color: 'blue'
  },
  {
    id: 'physical',
    title: 'Physical Goods',
    description: 'Monitor COGS, inventory, and variable costs',
    icon: Package,
    color: 'purple'
  },
  {
    id: 'services',
    title: 'Services',
    description: 'Track billable hours, client payments, and overhead',
    icon: Briefcase,
    color: 'green'
  },
  {
    id: 'individual',
    title: 'Individual',
    description: 'Monitor personal income, expenses, and savings',
    icon: User,
    color: 'orange'
  }
]

export default function OnboardingPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const router = useRouter()

  const bgImagePrompt = "A futuristic high-tech data visualization with glowing orange and blue lines on a black background, 8k, professional, cinematic";
  const bgImageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(bgImagePrompt)}?width=1920&height=1080&nologo=true&seed=1337`;

  const handleContinue = () => {
    if (selected) {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-black to-purple-900/40 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-screen scale-105 animate-slow-zoom" 
          style={{ backgroundImage: `url('${bgImageUrl}')` }}
        />
        <div className="absolute inset-0 backdrop-blur-[4px] z-10" />
      </div>

      <div className="relative z-20 w-full max-w-4xl">
        <div className="flex justify-center mb-12">
          <Logo containerClassName="w-16 h-16 rounded-2xl" />
        </div>

        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            Select your industry
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg"
          >
            This shapes how InnovWave analyses your finances.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            const isSelected = selected === industry.id
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                onClick={() => setSelected(industry.id)}
                className={cn(
                  "p-6 rounded-2xl border transition-all cursor-pointer group relative overflow-hidden",
                  isSelected 
                    ? "bg-zinc-800/80 border-blue-500 shadow-lg shadow-blue-500/20" 
                    : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/40"
                )}
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                    isSelected ? "bg-blue-500 text-white" : "bg-zinc-800 text-zinc-400 group-hover:text-zinc-200"
                  )}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-1">{industry.title}</h3>
                    <p className="text-sm text-zinc-500 group-hover:text-zinc-400 leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                  {isSelected && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-blue-500"
                    >
                      <CheckCircle2 size={20} />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="flex justify-center">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            disabled={!selected}
            onClick={handleContinue}
            className={cn(
              "px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all",
              selected 
                ? "bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 shadow-xl shadow-blue-600/20" 
                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
            )}
          >
            Continue
            <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
