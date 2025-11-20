"use client"

import type { Business, Invoice } from "@/lib/types"
import { getCustomers, getProducts, updateInvoice, addPayment } from "@/lib/storage"
import { X, Download, Send } from "lucide-react"
import { useState } from "react"

interface InvoicePreviewProps {
  invoice: Invoice
  business: Business | null
  onClose: () => void
}

export default function InvoicePreview({ invoice, business, onClose }: InvoicePreviewProps) {
  const customers = getCustomers()
  const products = getProducts()
  const customer = customers.find((c) => c.id === invoice.customerId)
  const [showPayment, setShowPayment] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState(invoice.total.toString())

  const handleMarkAsSent = () => {
    updateInvoice(invoice.id, { ...invoice, status: "sent" })
    onClose()
  }

  const handleRecordPayment = () => {
    if (paymentAmount && Number.parseFloat(paymentAmount) > 0) {
      const amount = Number.parseFloat(paymentAmount)
      addPayment({
        invoiceId: invoice.id,
        amount,
        method: "bank",
        date: new Date(),
      })

      const newStatus = amount >= invoice.total ? "paid" : "sent"
      updateInvoice(invoice.id, { ...invoice, status: newStatus })
      onClose()
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg border border-border max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="text-2xl font-bold">Invoice {invoice.invoiceNumber}</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Business & Customer Info */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold mb-2">From:</h3>
              <p className="font-semibold">{business?.name}</p>
              <p className="text-sm text-muted-foreground">{business?.email}</p>
              <p className="text-sm text-muted-foreground">{business?.address}</p>
              <p className="text-sm text-muted-foreground">
                {business?.city}, {business?.state} {business?.zipCode}
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Bill To:</h3>
              <p className="font-semibold">{customer?.name}</p>
              <p className="text-sm text-muted-foreground">{customer?.email}</p>
              <p className="text-sm text-muted-foreground">{customer?.address}</p>
              <p className="text-sm text-muted-foreground">
                {customer?.city}, {customer?.state} {customer?.zipCode}
              </p>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground">Invoice Number</p>
              <p className="font-bold">{invoice.invoiceNumber}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Issue Date</p>
              <p className="font-bold">{new Date(invoice.issueDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Due Date</p>
              <p className="font-bold">{new Date(invoice.dueDate).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="text-left px-4 py-2">Description</th>
                  <th className="text-right px-4 py-2">Unit Price</th>
                  <th className="text-right px-4 py-2">Quantity</th>
                  <th className="text-right px-4 py-2">Tax</th>
                  <th className="text-right px-4 py-2">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {invoice.items.map((item) => {
                  const product = products.find((p) => p.id === item.productId)
                  return (
                    <tr key={item.id}>
                      <td className="px-4 py-2">{product?.name}</td>
                      <td className="text-right px-4 py-2">${item.unitPrice.toFixed(2)}</td>
                      <td className="text-right px-4 py-2">{item.quantity}</td>
                      <td className="text-right px-4 py-2">${item.tax.toFixed(2)}</td>
                      <td className="text-right px-4 py-2 font-semibold">${item.total.toFixed(2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-64 space-y-2 p-4 bg-muted rounded-lg">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold">${invoice.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span className="font-semibold">${invoice.tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>${invoice.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div>
              <h3 className="font-bold mb-2">Notes</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{invoice.notes}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t border-border flex-wrap">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition"
            >
              <Download size={18} />
              Print
            </button>
            {invoice.status === "draft" && (
              <button
                onClick={handleMarkAsSent}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
              >
                <Send size={18} />
                Mark as Sent
              </button>
            )}
            {invoice.status !== "paid" && (
              <button
                onClick={() => setShowPayment(!showPayment)}
                className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition"
              >
                Record Payment
              </button>
            )}
          </div>

          {/* Payment Form */}
          {showPayment && (
            <div className="p-4 bg-muted rounded-lg space-y-3">
              <div>
                <label className="block text-sm font-medium mb-2">Payment Amount</label>
                <input
                  type="number"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleRecordPayment}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
                >
                  Confirm Payment
                </button>
                <button
                  onClick={() => setShowPayment(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
