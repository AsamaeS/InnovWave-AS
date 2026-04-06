'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  ComposedChart, Bar, Line, ReferenceLine,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { formatCurrency } from '@/lib/utils'
import { useTheme } from 'next-themes'
import { getChartColors } from '@/lib/chart-colors'

const mockSurplusData = [
  { month: 'Oct 25', inflows: 18000, overhead: 12000, restock: 2000, surplus: 4000, projected: false },
  { month: 'Nov 25', inflows: 22000, overhead: 13000, restock: 2500, surplus: 6500, projected: false },
  { month: 'Dec 25', inflows: 21500, overhead: 14000, restock: 3000, surplus: 4500, projected: false },
  { month: 'Jan 26', inflows: 23000, overhead: 15000, restock: 2200, surplus: 5800, projected: false },
  { month: 'Feb 26', inflows: 24500, overhead: 16000, restock: 2800, surplus: 5700, projected: true },
  { month: 'Mar 26', inflows: 26000, overhead: 17000, restock: 3200, surplus: 5800, projected: true },
]

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  const isProjected = payload[0]?.payload?.projected
  return (
    <div className="bg-card border border-border p-3 rounded-xl shadow-lg text-xs space-y-1.5 min-w-[160px]">
      <p className="text-muted-foreground font-bold mb-1">{label}</p>
      {isProjected && <p className="text-[10px] text-primary font-bold italic mb-1 uppercase tracking-wider">Prévision</p>}
      {payload.map((p: any) => {
        if (p.value === undefined || p.value === null) return null
        return (
          <div key={p.name} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
              <span className="text-muted-foreground capitalize">{p.name}</span>
            </span>
            <span className="mono font-bold text-foreground">
              {formatCurrency(Math.abs(p.value), 'EUR', true)}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export default function SurplusChart() {
  const { theme } = useTheme()
  const c = getChartColors(theme as any || 'light')

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-card rounded-2xl border border-border p-6 flex flex-col shadow-sm"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-sm font-bold text-foreground">Surplus Mensuel</h3>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">Trésorerie disponible · Vue 6 mois</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: c.inflowsBar }} />
            Entrées
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: c.overheadBar }} />
            Frais
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: c.restockBar }} />
            Stock
          </span>
        </div>
      </div>

      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={mockSurplusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="month"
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

            <Bar dataKey="inflows" name="Entrées" stackId="pos" maxBarSize={24} radius={[4, 4, 0, 0]}>
              {mockSurplusData.map((d, i) => (
                <Cell key={i} fill={c.inflowsBar} fillOpacity={d.projected ? 0.3 : 0.8} />
              ))}
            </Bar>

            <Bar dataKey="overhead" name="Frais" stackId="neg" maxBarSize={24}>
              {mockSurplusData.map((d, i) => (
                <Cell key={i} fill={c.overheadBar} fillOpacity={d.projected ? 0.3 : 0.8} />
              ))}
            </Bar>

            <Bar dataKey="restock" name="Stock" stackId="neg" maxBarSize={24} radius={[0, 0, 4, 4]}>
              {mockSurplusData.map((d, i) => (
                <Cell key={i} fill={c.restockBar} fillOpacity={d.projected ? 0.3 : 0.8} />
              ))}
            </Bar>

            <Line
              type="monotone"
              dataKey="surplus"
              name="Surplus"
              stroke={c.surplusLine}
              strokeWidth={3}
              dot={{ r: 4, fill: c.surplusLine, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: c.surplusLine, strokeWidth: 0 }}
            />

            <ReferenceLine y={0} stroke="currentColor" strokeOpacity={0.1} />
            <ReferenceLine
              y={4500}
              stroke={c.floorLine}
              strokeOpacity={0.3}
              strokeDasharray="5 5"
              label={{ value: 'Seuil de sécurité', position: 'insideTopLeft', fill: c.floorLine, fontSize: 10, fontWeight: 'bold', fillOpacity: 0.6 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
