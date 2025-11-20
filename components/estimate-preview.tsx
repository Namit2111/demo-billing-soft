"use client"

import type { Estimate, Business } from "@/lib/types"
import { X } from "lucide-react"
import { getCustomers, getProducts } from "@/lib/storage"

interface EstimatePreviewProps {
  estimate: Estimate
  business: Business | null
  onClose: () => void
}

export default function EstimatePreview({ estimate, business, onClose }: EstimatePreviewProps) {
  const customer = getCustomers().find((c) => c.id === estimate.customerId)
  const products = getProducts()

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-white">
          <h2 className="text-2xl font-bold">Estimate Preview</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded">
            <X size={24} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold">ESTIMATE</h1>
              <p className="text-lg text-muted-foreground">{estimate.estimateNumber}</p>
            </div>
            <div className="text-right">
              <p className="font-bold">{business?.name}</p>
              <p className="text-sm text-muted-foreground">{business?.email}</p>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-8 border-t border-b border-border py-4">
            <div>
              <p className="text-xs text-muted-foreground font-semibold uppercase">Issued</p>
              <p className="font-semibold">{new Date(estimate.issueDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-semibold uppercase">Expires</p>
              <p className="font-semibold">{new Date(estimate.expiryDate).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Bill To */}
          <div>
            <p className="text-xs text-muted-foreground font-semibold uppercase mb-2">Bill To</p>
            <p className="font-bold">{customer?.name}</p>
            <p className="text-sm text-muted-foreground">{customer?.email}</p>
            <p className="text-sm text-muted-foreground">{customer?.address}</p>
          </div>

          {/* Items */}
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 font-semibold">Description</th>
                <th className="text-right py-2 font-semibold">Qty</th>
                <th className="text-right py-2 font-semibold">Unit Price</th>
                <th className="text-right py-2 font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {estimate.items.map((item) => {
                const product = products.find((p) => p.id === item.productId)
                return (
                  <tr key={item.id} className="border-b border-border">
                    <td className="py-3">{product?.name}</td>
                    <td className="text-right">{item.quantity}</td>
                    <td className="text-right">${item.unitPrice.toFixed(2)}</td>
                    <td className="text-right font-semibold">${item.total.toFixed(2)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-64 space-y-2 border-t border-border pt-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${estimate.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax</span>
                <span>${estimate.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-border pt-2">
                <span>Total</span>
                <span>${estimate.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {estimate.notes && (
            <div>
              <p className="text-xs text-muted-foreground font-semibold uppercase mb-2">Notes</p>
              <p className="text-sm">{estimate.notes}</p>
            </div>
          )}

          <div className="flex gap-3 pt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition"
            >
              Close
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
            >
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
