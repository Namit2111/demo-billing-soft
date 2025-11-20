"use client"

import { useState, useEffect } from "react"
import type { Customer } from "@/lib/types"
import { getCustomers, addCustomer, updateCustomer, deleteCustomer } from "@/lib/storage"
import { Plus, Trash2, Edit2 } from "lucide-react"
import CustomerForm from "./customer-form"

export default function CustomerManager() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    loadCustomers()
  }, [])

  const loadCustomers = () => {
    setCustomers(getCustomers())
  }

  const handleAddCustomer = (formData: any) => {
    if (editingCustomer) {
      updateCustomer(editingCustomer.id, formData)
      setEditingCustomer(null)
    } else {
      addCustomer(formData)
    }
    loadCustomers()
    setShowForm(false)
  }

  const handleDeleteCustomer = (id: string) => {
    if (confirm("Are you sure?")) {
      deleteCustomer(id)
      loadCustomers()
    }
  }

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold">Customers</h1>
          <p className="text-muted-foreground mt-1">Manage your customer database</p>
        </div>
        <button
          onClick={() => {
            setEditingCustomer(null)
            setShowForm(true)
          }}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition"
        >
          <Plus size={20} />
          <span>Add Customer</span>
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search customers..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 border border-border rounded-lg bg-background"
      />

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map((customer) => (
          <div key={customer.id} className="bg-card rounded-lg border border-border p-6 space-y-4">
            <div>
              <h3 className="font-bold text-lg">{customer.name}</h3>
              <p className="text-sm text-muted-foreground">{customer.company}</p>
            </div>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Email:</span> {customer.email}
              </p>
              <p>
                <span className="text-muted-foreground">Phone:</span> {customer.phone}
              </p>
              <p>
                <span className="text-muted-foreground">City:</span> {customer.city}
              </p>
              <p>
                <span className="text-muted-foreground">Balance:</span>{" "}
                <span className="font-semibold">${(customer.balance ?? 0).toFixed(2)}</span>
              </p>
            </div>
            <div className="flex gap-2 pt-4 border-t border-border">
              <button
                onClick={() => {
                  setEditingCustomer(customer)
                  setShowForm(true)
                }}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 hover:bg-muted rounded-lg transition"
              >
                <Edit2 size={18} />
                Edit
              </button>
              <button
                onClick={() => handleDeleteCustomer(customer.id)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-destructive hover:bg-destructive/10 rounded-lg transition"
              >
                <Trash2 size={18} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <CustomerForm
          customer={editingCustomer}
          onSubmit={handleAddCustomer}
          onClose={() => {
            setShowForm(false)
            setEditingCustomer(null)
          }}
        />
      )}
    </div>
  )
}
