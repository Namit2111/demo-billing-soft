"use client"

import { useState, useEffect } from "react"
import type { Payment } from "@/lib/types"
import { getPayments, getInvoices, deletePayment } from "@/lib/storage"
import { Trash2 } from "lucide-react"

export default function PaymentTracker() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [filteredPayments, setFilteredPayments] = useState<Payment[]>([])
  const [filterMethod, setFilterMethod] = useState<string>("all")
  const [dateRange, setDateRange] = useState({ from: "", to: "" })

  useEffect(() => {
    loadPayments()
  }, [])

  useEffect(() => {
    filterPayments()
  }, [payments, filterMethod, dateRange])

  const loadPayments = () => {
    setPayments(getPayments())
  }

  const filterPayments = () => {
    let filtered = payments

    if (filterMethod !== "all") {
      filtered = filtered.filter((p) => p.method === filterMethod)
    }

    if (dateRange.from) {
      filtered = filtered.filter((p) => new Date(p.date) >= new Date(dateRange.from))
    }

    if (dateRange.to) {
      filtered = filtered.filter((p) => new Date(p.date) <= new Date(dateRange.to))
    }

    setFilteredPayments(filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
  }

  const handleDeletePayment = (id: string) => {
    if (confirm("Delete this payment record?")) {
      deletePayment(id)
      loadPayments()
    }
  }

  const totalPayments = filteredPayments.reduce((sum, p) => sum + p.amount, 0)

  const getMethodColor = (method: string) => {
    switch (method) {
      case "bank":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "card":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      case "cash":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "check":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Payments</h1>
        <p className="text-muted-foreground mt-1">Track and manage all payments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card rounded-lg border border-border p-6">
          <p className="text-muted-foreground text-sm">Total Payments</p>
          <p className="text-3xl font-bold mt-2">${totalPayments.toFixed(2)}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-6">
          <p className="text-muted-foreground text-sm">Payment Records</p>
          <p className="text-3xl font-bold mt-2">{filteredPayments.length}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-lg border border-border p-4 space-y-4">
        <h3 className="font-semibold">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Payment Method</label>
            <select
              value={filterMethod}
              onChange={(e) => setFilterMethod(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            >
              <option value="all">All Methods</option>
              <option value="bank">Bank Transfer</option>
              <option value="card">Card</option>
              <option value="cash">Cash</option>
              <option value="check">Check</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">From Date</label>
            <input
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">To Date</label>
            <input
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            />
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Date</th>
                <th className="text-left px-4 py-3 font-semibold">Invoice</th>
                <th className="text-left px-4 py-3 font-semibold">Amount</th>
                <th className="text-left px-4 py-3 font-semibold">Method</th>
                <th className="text-left px-4 py-3 font-semibold">Reference</th>
                <th className="text-left px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPayments.map((payment) => {
                const invoice = getInvoices().find((inv) => inv.id === payment.invoiceId)
                return (
                  <tr key={payment.id} className="hover:bg-muted/50 transition">
                    <td className="px-4 py-3 text-sm">{new Date(payment.date).toLocaleDateString()}</td>
                    <td className="px-4 py-3 font-mono text-sm">{invoice?.invoiceNumber || "N/A"}</td>
                    <td className="px-4 py-3 font-semibold">${payment.amount.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getMethodColor(payment.method)}`}
                      >
                        {payment.method.charAt(0).toUpperCase() + payment.method.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">{payment.referenceNumber || "-"}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDeletePayment(payment.id)}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
