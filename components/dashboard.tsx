"use client"

import { useEffect, useState } from "react"
import type { Business, DashboardMetrics } from "@/lib/types"
import { getInvoices, getPayments, getCustomers, getExpenses } from "@/lib/storage"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, DollarSign, AlertCircle, TrendingDown } from "lucide-react"

interface DashboardProps {
  business: Business | null
  showReports?: boolean
}

export default function Dashboard({ business, showReports }: DashboardProps) {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalRevenue: 0,
    outstandingAmount: 0,
    invoiceCount: 0,
    paidInvoices: 0,
    overdueInvoices: 0,
    totalExpenses: 0,
    netProfit: 0,
    topCustomers: [],
    revenueByMonth: [],
  })

  useEffect(() => {
    const invoices = getInvoices()
    const payments = getPayments()
    const customers = getCustomers()
    const expenses = getExpenses()

    const totalRevenue = invoices.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + inv.total, 0)
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)

    const outstandingAmount = invoices
      .filter((inv) => inv.status === "sent" || inv.status === "overdue")
      .reduce((sum, inv) => sum + inv.total, 0)

    const paidInvoices = invoices.filter((inv) => inv.status === "paid").length
    const overdueInvoices = invoices.filter((inv) => inv.status === "overdue").length

    const revenueByMonth: { [key: string]: number } = {}
    invoices.forEach((inv) => {
      const month = new Date(inv.issueDate).toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      })
      if (inv.status === "paid") {
        revenueByMonth[month] = (revenueByMonth[month] || 0) + inv.total
      }
    })

    // Top customers
    const customerRevenue: { [key: string]: number } = {}
    invoices.forEach((inv) => {
      const customer = customers.find((c) => c.id === inv.customerId)
      if (customer) {
        customerRevenue[customer.name] = (customerRevenue[customer.name] || 0) + (inv.status === "paid" ? inv.total : 0)
      }
    })

    const topCustomers = Object.entries(customerRevenue)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, amount]) => ({ name, amount }))

    setMetrics({
      totalRevenue,
      outstandingAmount,
      invoiceCount: invoices.length,
      paidInvoices,
      overdueInvoices,
      totalExpenses,
      netProfit: totalRevenue - totalExpenses,
      topCustomers,
      revenueByMonth: Object.entries(revenueByMonth).map(([month, amount]) => ({
        month,
        amount,
      })),
    })
  }, [])

  const statCards = [
    {
      title: "Total Revenue",
      value: `$${metrics.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      position: "top-left",
    },
    {
      title: "Net Profit",
      value: `$${metrics.netProfit.toFixed(2)}`,
      icon: TrendingUp,
      position: "top-right",
    },
    {
      title: "Outstanding",
      value: `$${metrics.outstandingAmount.toFixed(2)}`,
      icon: AlertCircle,
      position: "mid-left",
    },
    {
      title: "Total Expenses",
      value: `$${metrics.totalExpenses.toFixed(2)}`,
      icon: TrendingDown,
      position: "mid-right",
    },
  ]

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Business overview and key metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div
              key={idx}
              className="bg-card rounded-lg border border-border p-5 hover:border-accent transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">{stat.title}</p>
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                </div>
                <Icon className="text-muted-foreground" size={28} strokeWidth={1.5} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Revenue Trend</h2>
          {metrics.revenueByMonth.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={metrics.revenueByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" style={{ fontSize: "12px" }} />
                <YAxis stroke="var(--muted-foreground)" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.5rem",
                  }}
                  formatter={(value) => `$${Number(value).toFixed(2)}`}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted-foreground text-center py-16">No data available</p>
          )}
        </div>

        {/* Top Customers */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Top Customers</h2>
          {metrics.topCustomers.length > 0 ? (
            <div className="space-y-2">
              {metrics.topCustomers.map((customer, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </div>
                    <span className="text-sm font-medium">{customer.name}</span>
                  </div>
                  <span className="font-bold text-sm">${customer.amount.toFixed(2)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-16">No customer data</p>
          )}
        </div>
      </div>

      {/* Invoice Overview */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Invoice Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 border border-border rounded-lg">
            <p className="text-muted-foreground text-xs font-semibold uppercase">Total</p>
            <p className="text-2xl font-bold mt-2">{metrics.invoiceCount}</p>
          </div>
          <div className="p-4 border border-border rounded-lg">
            <p className="text-muted-foreground text-xs font-semibold uppercase">Paid</p>
            <p className="text-2xl font-bold mt-2">{metrics.paidInvoices}</p>
          </div>
          <div className="p-4 border border-border rounded-lg">
            <p className="text-muted-foreground text-xs font-semibold uppercase">Outstanding</p>
            <p className="text-2xl font-bold mt-2">{metrics.invoiceCount - metrics.paidInvoices}</p>
          </div>
          <div className="p-4 border border-border rounded-lg">
            <p className="text-muted-foreground text-xs font-semibold uppercase">Overdue</p>
            <p className="text-2xl font-bold mt-2">{metrics.overdueInvoices}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
