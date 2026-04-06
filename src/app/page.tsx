'use client'

import { LogIn, TrendingUp, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/logo';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function Home() {
  // We can't use auth0.getSession() in a client component directly like this if it's a server-side lib
  // But for the sake of the demo, let's keep it simple and just render the landing.
  // The actual session check happens in middleware or layout.

  const bgImagePrompt = "A futuristic high-tech financial dashboard with glowing blue data streams and abstract glass shapes, 8k, cinematic lighting, professional";
  const bgImageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(bgImagePrompt)}?width=1920&height=1080&nologo=true&seed=42`;

  return (
    <div className="flex flex-col min-h-screen bg-black text-white relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-black to-black z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen scale-105 animate-slow-zoom" 
          style={{ backgroundImage: `url('${bgImageUrl}')` }}
        />
        <div className="absolute inset-0 backdrop-blur-[4px] z-10" />
      </div>

      <div className="relative z-20 flex flex-col min-h-screen">
        {/* Navigation */}
        <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <Logo containerClassName="w-10 h-10" fallbackText="I" />
            <span className="font-black text-xl tracking-tighter">InnovWave</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Fonctionnalités</a>
            <a href="#security" className="hover:text-white transition-colors">Sécurité</a>
            <a href="/auth/login" className="px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white">Se connecter</a>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="flex-1 flex flex-col items-center justify-center px-6 text-center pt-10 pb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-12 relative"
          >
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
            <Logo 
              containerClassName="w-32 h-32 relative z-10 p-2" 
              fallbackText="I"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-4 leading-none">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">InnovWave</span>
              <span className="text-blue-500 ml-2">AS</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-zinc-400 max-w-[800px] mb-12 leading-relaxed font-medium"
          >
            L&apos;intelligence artificielle au service de votre trésorerie.
            <br />
            <span className="text-zinc-500">Sécurisé par Auth0 Token Vault.</span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5 mb-24"
          >
            <Button asChild size="lg" className="rounded-full px-12 h-16 text-lg font-black bg-blue-600 hover:bg-blue-700 shadow-2xl shadow-blue-600/40 hover:scale-105 transition-all">
              <a href="/auth/login" className="flex items-center gap-3">
                <LogIn size={24} />
                <span>Commencer maintenant</span>
              </a>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-12 h-16 text-lg font-black border-zinc-800 bg-white/5 hover:bg-white/10 backdrop-blur-md hover:scale-105 transition-all">
              Voir la démo
            </Button>
          </motion.div>

          {/* Features grid */}
          <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1200px] w-full text-left">
            {[
              { 
                icon: TrendingUp, 
                title: "Prévisions Précises", 
                desc: "Anticipez vos flux de trésorerie avec une précision inégalée grâce à nos algorithmes d'IA.",
                color: "text-blue-400",
                bg: "bg-blue-400/10"
              },
              { 
                icon: Sparkles, 
                title: "AI Insights", 
                desc: "Recevez des recommandations personnalisées pour optimiser votre capital circulant.",
                color: "text-purple-400",
                bg: "bg-purple-400/10"
              },
              { 
                icon: ShieldCheck, 
                title: "Token Vault", 
                desc: "Sécurisez vos connexions API avec notre technologie de coffre-fort de jetons intégrée.",
                color: "text-green-400",
                bg: "bg-green-400/10"
              }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="p-10 rounded-[2.5rem] bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm hover:bg-zinc-800/60 hover:border-blue-500/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full translate-x-10 -translate-y-10 group-hover:bg-blue-500/10 transition-colors" />
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 shadow-lg shadow-black/20", f.bg, f.color)}>
                  <f.icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4 text-white group-hover:text-blue-400 transition-colors">{f.title}</h3>
                <p className="text-zinc-400 text-base leading-relaxed mb-6">{f.desc}</p>
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 group-hover:text-white transition-colors uppercase tracking-widest">
                  En savoir plus <ArrowRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="py-12 px-8 border-t border-zinc-900 text-center text-zinc-500 text-sm bg-black/80 backdrop-blur-2xl">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 opacity-50">
              <Logo containerClassName="w-6 h-6 rounded-md" fallbackText="I" />
              <span className="font-bold tracking-tighter">InnovWave</span>
            </div>
            <p>© 2026 InnovWave. Tous droits réservés. L&apos;IA au service de la finance.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
