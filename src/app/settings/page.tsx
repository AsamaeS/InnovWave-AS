'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, ShieldCheck, Database, Link, CheckCircle2, XCircle, MoreVertical } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import { useDashboard } from '@/lib/dashboard-context'
import { cn } from '@/lib/utils'

export default function SettingsPage() {
  const { org, loading } = useDashboard()
  const [vaultStatus, setVaultStatus] = useState('actif')

  const integrations = [
    { id: 1, name: 'Plaid', status: 'connected', lastSync: 'il y a 2 min', icon: Database, color: 'blue' },
    { id: 2, name: 'Stripe', status: 'connected', lastSync: 'il y a 1 heure', icon: CreditCard, color: 'purple' },
    { id: 3, name: 'Gmail (Invoices)', status: 'disconnected', lastSync: '-', icon: Mail, color: 'red' },
    { id: 4, name: 'Auth0 Token Vault', status: 'connected', lastSync: 'il y a 5 min', icon: ShieldCheck, color: 'green' }
  ]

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
              <Settings className="text-muted-foreground" size={20} />
              Paramètres
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">Gérez vos intégrations et votre sécurité.</p>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pt-7 pb-10 max-w-[800px] mx-auto space-y-8">
          {/* Section: Profile */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
            <h2 className="text-lg font-bold text-foreground mb-6">Profil de l&apos;Organisation</h2>
            <div className="flex items-center gap-6 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl font-bold text-primary shadow-inner">
                {org.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-foreground">{org.name}</h3>
                <p className="text-sm text-muted-foreground">Type: {org.businessType === 'software' ? 'Logiciel / SaaS' : 'Commerce'}</p>
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                  ID: <code className="bg-muted px-1.5 py-0.5 rounded text-[10px] font-mono">{org.id}</code>
                </p>
              </div>
              <button className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-xs font-bold hover:opacity-90 transition-all active:scale-95">
                Modifier
              </button>
            </div>
          </div>

          {/* Section: Security & Token Vault (ULTRA IMPORTANT) */}
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 text-zinc-100 shadow-xl">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <ShieldCheck className="text-blue-400" size={20} />
              Security & Token Vault
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-zinc-800/50">
                <span className="text-sm text-zinc-400">Auth0 Authentication</span>
                <span className="text-sm font-bold text-green-400 flex items-center gap-1.5">
                  <CheckCircle2 size={12} /> Connected
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-zinc-800/50">
                <span className="text-sm text-zinc-400">Token Vault Status</span>
                <span className="text-sm font-bold text-green-400 flex items-center gap-1.5">
                  <CheckCircle2 size={12} /> Active
                </span>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-zinc-400">External API Access</span>
                <span className="text-sm font-bold text-green-400 flex items-center gap-1.5">
                  <CheckCircle2 size={12} /> Secured
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
              <p className="text-xs text-zinc-400 leading-relaxed">
                Your credentials are never stored on our servers. All OAuth flows and token management are handled securely by the Auth0 Token Vault infrastructure.
              </p>
            </div>
          </div>

          {/* Section: Integrations */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h2 className="text-lg font-bold text-foreground">Intégrations & Sources de Données</h2>
              <button 
                onClick={() => alert("OAuth flow handled securely via Auth0 Token Vault")}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 transition-all active:scale-95"
              >
                Connect Gmail (via Auth0)
              </button>
            </div>
            <div className="divide-y divide-border">
              {integrations.map((app) => {
                const Icon = app.icon
                return (
                  <div key={app.id} className="p-5 flex items-center gap-4 hover:bg-muted/30 transition-colors group">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 border border-border/50 transition-all group-hover:border-primary/20 group-hover:bg-primary/5",
                      app.color === 'blue' ? "text-blue-500" :
                      app.color === 'purple' ? "text-purple-500" :
                      app.color === 'red' ? "text-red-500" : "text-green-500"
                    )}>
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="text-sm font-bold text-foreground">{app.name}</h4>
                        <span className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          app.status === 'connected' ? "bg-green-500 animate-pulse" : "bg-red-500"
                        )} />
                      </div>
                      <p className="text-[10px] text-muted-foreground">Dernière synchro: {app.lastSync}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className={cn(
                        "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all active:scale-95",
                        app.status === 'connected' ? "bg-muted text-muted-foreground hover:bg-red-500/10 hover:text-red-500" : "bg-primary text-primary-foreground hover:opacity-90"
                      )}>
                        {app.status === 'connected' ? 'Déconnecter' : 'Connecter'}
                      </button>
                      <button className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted transition-colors">
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Mock imports for components used above
import { CreditCard, Mail } from 'lucide-react'
