"use client"

import type React from "react"

import { useState } from "react"
import type { Business, InvoiceItem } from "@/lib/types"
import { getCustomers, getProducts } from "@/lib/storage"

// Generate unique ID with timestamp and random component
function generateUniqueId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
import { X, Plus, Trash2 } from "lucide-react"

interface CreateInvoiceModalProps {
  onClose: () => void
  onCreate: (invoice: any) => void
  business: Business | null
}

export default function CreateInvoiceModal({ onClose, onCreate, business }: CreateInvoiceModalProps) {
  const customers = getCustomers()
  const products = getProducts()

  const [formData, setFormData] = useState({
    invoiceNumber: `INV-${Date.now().toString().slice(-8)}`,
    customerId: "",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    notes: "",
  })

  const [items, setItems] = useState<any[]>([])
  const [newItem, setNewItem] = useState({
    productId: "",
    quantity: 1,
  })

  const handleAddItem = () => {
    if (!newItem.productId) return

    const product = products.find((p) => p.id === newItem.productId)
    if (!product) return

    const item: InvoiceItem = {
      id: generateUniqueId(),
      productId: product.id,
      quantity: newItem.quantity,
      unitPrice: product.price,
      tax: (product.price * newItem.quantity * product.tax) / 100,
      total: product.price * newItem.quantity + (product.price * newItem.quantity * product.tax) / 100,
    }

    setItems([...items, item])
    setNewItem({ productId: "", quantity: 1 })
  }

  const handleRemoveItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  const tax = items.reduce((sum, item) => sum + item.tax, 0)
  const total = subtotal + tax

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.customerId || items.length === 0) {
      alert("Please select a customer and add items")
      return
    }

    onCreate({
      invoiceNumber: formData.invoiceNumber,
      customerId: formData.customerId,
      items,
      issueDate: new Date(formData.issueDate),
      dueDate: new Date(formData.dueDate),
      status: "draft",
      subtotal,
      tax,
      total,
      notes: formData.notes,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold">Create Invoice</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Invoice Details */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Invoice Number</label>
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Customer *</label>
                <select
                  value={formData.customerId}
                  onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  required
                >
                  <option value="">Select Customer</option>
                  {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Issue Date</label>
                <input
                  type="date"
                  value={formData.issueDate}
                  onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                />
              </div>
            </div>
          </div>

          {/* Add Items */}
          <div className="space-y-3">
            <h3 className="font-semibold">Invoice Items</h3>
            <div className="space-y-2">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId)
                return (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">{product?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} × ${item.unitPrice.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-semibold">${item.total.toFixed(2)}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-1 text-destructive hover:bg-destructive/10 rounded"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex gap-2">
              <select
                value={newItem.productId}
                onChange={(e) => setNewItem({ ...newItem, productId: e.target.value })}
                className="flex-1 px-3 py-2 border border-border rounded-lg bg-background text-sm"
              >
                <option value="">Select Product</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} - ${product.price.toFixed(2)}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: Number.parseInt(e.target.value) })}
                className="w-20 px-3 py-2 border border-border rounded-lg bg-background text-sm"
              />
              <button
                type="button"
                onClick={handleAddItem}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition flex items-center gap-2"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Totals */}
          <div className="border-t border-border pt-4 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax:</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium mb-2">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
              rows={3}
              placeholder="Additional notes or payment terms..."
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
            >
              Create Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
