"use client"

import { useState, useEffect } from "react"
import type { Business, Invoice } from "@/lib/types"
import { getInvoices, addInvoice, deleteInvoice, getCustomers } from "@/lib/storage"
import { Plus, Trash2, Eye } from "lucide-react"
import CreateInvoiceModal from "./create-invoice-modal"
import InvoicePreview from "./invoice-preview"

export default function InvoiceManager({ business }: { business: Business | null }) {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [showCreate, setShowCreate] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")

  useEffect(() => {
    loadInvoices()
  }, [])

  const loadInvoices = () => {
    setInvoices(getInvoices())
  }

  const handleCreateInvoice = (invoiceData: any) => {
    addInvoice(invoiceData)
    loadInvoices()
    setShowCreate(false)
  }

  const handleDeleteInvoice = (id: string) => {
    if (confirm("Are you sure?")) {
      deleteInvoice(id)
      loadInvoices()
    }
  }

  const filteredInvoices = filterStatus === "all" ? invoices : invoices.filter((inv) => inv.status === filterStatus)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "sent":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "overdue":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "draft":
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Invoices</h1>
          <p className="text-muted-foreground mt-1">Manage your invoices and track payments</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">Create Invoice</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {["all", "draft", "sent", "paid", "overdue"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
              filterStatus === status
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Invoices Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Invoice #</th>
                <th className="text-left px-4 py-3 font-semibold">Customer</th>
                <th className="text-left px-4 py-3 font-semibold">Amount</th>
                <th className="text-left px-4 py-3 font-semibold">Due Date</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
                <th className="text-left px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredInvoices.map((invoice) => {
                const customer = getCustomers().find((c) => c.id === invoice.customerId)
                return (
                  <tr key={invoice.id} className="hover:bg-muted/50 transition">
                    <td className="px-4 py-3 font-mono text-sm">{invoice.invoiceNumber}</td>
                    <td className="px-4 py-3">{customer?.name || "Unknown"}</td>
                    <td className="px-4 py-3 font-semibold">${invoice.total.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm">{new Date(invoice.dueDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(invoice.status)}`}
                      >
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 flex gap-2">
                      <button
                        onClick={() => setSelectedInvoice(invoice)}
                        className="p-2 hover:bg-muted rounded-lg transition"
                        title="View"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteInvoice(invoice.id)}
                        className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition"
                        title="Delete"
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

      {/* Modals */}
      {showCreate && (
        <CreateInvoiceModal onClose={() => setShowCreate(false)} onCreate={handleCreateInvoice} business={business} />
      )}

      {selectedInvoice && (
        <InvoicePreview invoice={selectedInvoice} business={business} onClose={() => setSelectedInvoice(null)} />
      )}
    </div>
  )
}
