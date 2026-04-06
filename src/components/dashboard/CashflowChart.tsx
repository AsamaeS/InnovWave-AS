'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  ComposedChart, Area, Bar, ReferenceLine,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { formatCurrency } from '@/lib/utils'
import { useTheme } from 'next-themes'
import { getChartColors } from '@/lib/chart-colors'

const mockWeeks = [
  { weekStart: '2026-03-01', balance: 85000, inflow: 12000, outflow: 10000, type: 'historical' },
  { weekStart: '2026-03-08', balance: 87000, inflow: 15000, outflow: 13000, type: 'historical' },
  { weekStart: '2026-03-15', balance: 89000, inflow: 11000, outflow: 9000, type: 'historical' },
  { weekStart: '2026-03-22', balance: 91000, inflow: 14000, outflow: 12000, type: 'historical' },
  { weekStart: '2026-03-29', balance: 93000, inflow: 13000, outflow: 11000, type: 'historical' },
  { weekStart: '2026-04-05', balance: 95000, inflow: 16000, outflow: 14000, type: 'historical' },
  { weekStart: '2026-04-12', balance: 97000, inflow: 14500, outflow: 12500, type: 'projection' },
  { weekStart: '2026-04-19', balance: 99000, inflow: 15500, outflow: 13500, type: 'projection' },
  { weekStart: '2026-04-26', balance: 101000, inflow: 16500, outflow: 14500, type: 'projection' },
]

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  const isProjected = payload[0]?.payload?.projected
  return (
    <div className="bg-card border border-border p-3 rounded-xl shadow-lg text-xs space-y-1.5 min-w-[160px]">
      <p className="text-muted-foreground font-bold mb-1">{label}</p>
      {isProjected && (
        <p className="text-[10px] text-primary font-bold italic mb-1 uppercase tracking-wider">Prévision</p>
      )}
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
            <span className="text-muted-foreground capitalize">{p.name === 'historicalBalance' ? 'Solde' : p.name === 'projectedBalance' ? 'Solde (proj.)' : p.name}</span>
          </span>
          <span className="mono font-bold text-foreground">
            {formatCurrency(Math.abs(p.value ?? 0), 'EUR', true)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function CashflowChart() {
  const { theme } = useTheme()
  const c = getChartColors(theme as any || 'light')

  const chartData = mockWeeks.map((w, i) => {
    const isHistorical = w.type === 'historical'
    const isProjection = w.type === 'projection'
    const isLastHistorical = isHistorical && i + 1 < mockWeeks.length && mockWeeks[i + 1].type === 'projection'
    return {
      week: new Date(w.weekStart).toLocaleDateString('fr', {
        month: 'short', day: 'numeric',
      }),
      balance: w.balance,
      historicalBalance: isHistorical ? w.balance : null,
      projectedBalance: (isProjection || isLastHistorical) ? w.balance : null,
      Entrées: w.inflow,
      Sorties: -w.outflow,
      projected: isProjection,
    }
  })

  const todayLabel = chartData.find(d => d.projected)?.week

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-card rounded-2xl border border-border p-6 flex flex-col h-full shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-bold text-foreground">Flux de Trésorerie</h3>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">Historique 6 sem. · Prévision 3 sem.</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: c.balance }} />
            Solde
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: c.inflow }} />
            Entrées
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: c.outflow }} />
            Sorties
          </span>
        </div>
      </div>

      <div className="flex-1 min-h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceHistGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={c.balance} stopOpacity={0.2} />
                <stop offset="100%" stopColor={c.balance} stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="week"
              tick={{ fill: 'currentColor', fontSize: 10, opacity: 0.5 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fill: 'currentColor', fontSize: 10, opacity: 0.5 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `${(Math.abs(v) / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'currentColor', strokeOpacity: 0.1, strokeWidth: 1 }} />

            <Area
              type="monotone"
              dataKey="historicalBalance"
              stroke={c.balance}
              strokeWidth={3}
              fill="url(#balanceHistGrad)"
              dot={false}
              name="Solde"
            />
            <Area
              type="monotone"
              dataKey="projectedBalance"
              stroke={c.balance}
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="transparent"
              dot={false}
              name="Solde (proj.)"
            />

            <Bar dataKey="Entrées" maxBarSize={8} radius={[4, 4, 0, 0]}>
              {chartData.map((d, i) => (
                <Cell key={i} fill={c.inflow} fillOpacity={d.projected ? 0.3 : 0.8} />
              ))}
            </Bar>

            <Bar dataKey="Sorties" maxBarSize={8} radius={[0, 0, 4, 4]}>
              {chartData.map((d, i) => (
                <Cell key={i} fill={c.outflow} fillOpacity={d.projected ? 0.3 : 0.8} />
              ))}
            </Bar>

            {todayLabel && (
              <ReferenceLine
                x={todayLabel}
                stroke="currentColor"
                strokeOpacity={0.2}
                strokeDasharray="3 3"
              />
            )}
            <ReferenceLine y={0} stroke="currentColor" strokeOpacity={0.1} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
