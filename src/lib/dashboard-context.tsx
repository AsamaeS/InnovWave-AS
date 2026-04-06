'use client'

import {
  createContext, useContext, useState, useEffect, useRef, useCallback,
  type ReactNode,
} from 'react'
import type {
  Account, KPIs, MonthlyBurn, InsightCard, PaymentApproval,
  Transaction, RecurringPayment, Organisation, ChatMessage,
} from './types'
import {
  mockAccounts, mockKPIs, mockBurnData, mockCategories,
  mockInsights, mockApprovals, mockTransactions, mockRecurring,
  mockOrg, mockChatHistory,
} from './mock-data'

const USER_ID = 'c5cbf7bd-2801-407e-9efe-222d8e93fddc'

export interface CategorySpend {
  name: string
  amount: number
  pct: number
  color: string
}

interface DashboardData {
  org: Organisation
  accounts: Account[]
  kpis: KPIs
  burnData: MonthlyBurn[]
  categories: CategorySpend[]
  insights: InsightCard[]
  approvals: PaymentApproval[]
  transactions: Transaction[]
  recurring: RecurringPayment[]
  chatHistory: ChatMessage[]
  loading: boolean
  // Live update fields
  newInvoiceAlert: PaymentApproval | null
  fireToast: (inv: PaymentApproval) => void
  refresh: () => void
  clearInvoiceAlert: () => void
  lastSynced: Date | null
}

const defaults: DashboardData = {
  org: mockOrg,
  accounts: mockAccounts,
  kpis: mockKPIs,
  burnData: mockBurnData,
  categories: mockCategories,
  insights: mockInsights,
  approvals: mockApprovals,
  transactions: mockTransactions,
  recurring: mockRecurring,
  chatHistory: mockChatHistory,
  loading: true,
  newInvoiceAlert: null,
  clearInvoiceAlert: () => {},
  fireToast: () => {},
  refresh: () => {},
  lastSynced: null,
}

const DashboardContext = createContext<DashboardData>(defaults)

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DashboardData>(defaults)
  const [invoiceAlert, setInvoiceAlert] = useState<PaymentApproval | null>(null)
  const [lastSynced, setLastSynced] = useState<Date | null>(null)
  // IDs of invoices that existed when the page first loaded — never toast these
  const knownIds = useRef<Set<string>>(new Set())

  const fetchAll = useCallback(async () => {
    // Simulated fetch
    setTimeout(() => {
      setData(prev => ({
        ...prev,
        loading: false,
      }))
      setLastSynced(new Date())
    }, 500)
  }, [])

  // Poll invoices: check for new unseen IDs and fire toast
  const pollInvoices = useCallback(async () => {
    // Simulated poll
    setLastSynced(new Date())
  }, [])

  // Refresh: show toast for the most recent invoice already in the DB
  const refresh = useCallback(async () => {
    // Simulated refresh
    setLastSynced(new Date())
  }, [])

  // Initial full fetch on mount — then start the invoice poller
  useEffect(() => {
    const storedName = localStorage.getItem('runwave_org_name')
    const storedBiz  = localStorage.getItem('runwave_biz_type')
    if (storedName || storedBiz) {
      const bizMap: Record<string, Organisation['businessType']> = {
        saas: 'software', physical: 'physical_goods', services: 'software', individual: 'software',
      }
      setData(prev => ({
        ...prev,
        org: {
          ...prev.org,
          ...(storedName && { name: storedName }),
          ...(storedBiz && { businessType: bizMap[storedBiz] ?? prev.org.businessType }),
        },
      }))
    }

    fetchAll()

    const pollTimer = setInterval(pollInvoices, 5000)
    return () => clearInterval(pollTimer)
  }, [fetchAll, pollInvoices])

  const clearInvoiceAlert = useCallback(() => setInvoiceAlert(null), [])
  const fireToast = useCallback((inv: PaymentApproval) => setInvoiceAlert(inv), [])

  return (
    <DashboardContext.Provider value={{
      ...data,
      newInvoiceAlert: invoiceAlert,
      clearInvoiceAlert,
      fireToast,
      refresh,
      lastSynced,
    }}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  return useContext(DashboardContext)
}
