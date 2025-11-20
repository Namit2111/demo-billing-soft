"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { Expense } from "@/lib/types"
import { getExpenses, addExpense, deleteExpense } from "@/lib/storage"
import { Plus, Trash2 } from "lucide-react"

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [showForm, setShowForm] = useState(false)
  const [filterCategory, setFilterCategory] = useState<string>("all")

  const [formData, setFormData] = useState({
    description: "",
    amount: 0,
    category: "other",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "bank",
    notes: "",
  })

  useEffect(() => {
    loadExpenses()
  }, [])

  const loadExpenses = () => {
    setExpenses(getExpenses())
  }

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.description || formData.amount <= 0) {
      alert("Please fill in all required fields")
      return
    }

    addExpense({
      description: formData.description,
      amount: formData.amount,
      category: formData.category,
      date: new Date(formData.date),
      paymentMethod: formData.paymentMethod,
      notes: formData.notes,
    })

    setFormData({
      description: "",
      amount: 0,
      category: "other",
      date: new Date().toISOString().split("T")[0],
      paymentMethod: "bank",
      notes: "",
    })

    loadExpenses()
    setShowForm(false)
  }

  const handleDeleteExpense = (id: string) => {
    if (confirm("Delete this expense?")) {
      deleteExpense(id)
      loadExpenses()
    }
  }

  const categories = ["other", "supplies", "utilities", "equipment", "marketing", "travel", "software"]
  const filteredExpenses =
    filterCategory === "all" ? expenses : expenses.filter((exp) => exp.category === filterCategory)
  const totalExpenses = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0)

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Expenses</h1>
          <p className="text-muted-foreground text-sm mt-1">Track and manage business expenses</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition text-sm font-medium"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">Add Expense</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-card rounded-lg border border-border p-6">
          <form onSubmit={handleAddExpense} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm"
                  placeholder="Expense description"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Amount</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: Number.parseFloat(e.target.value) })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm"
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition text-sm font-medium"
              >
                Add Expense
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto pb-2">
        {["all", ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition ${
              filterCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card rounded-lg border border-border p-4">
          <p className="text-muted-foreground text-xs font-semibold uppercase">Total Expenses</p>
          <p className="text-2xl font-bold mt-2">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-4">
          <p className="text-muted-foreground text-xs font-semibold uppercase">Count</p>
          <p className="text-2xl font-bold mt-2">{filteredExpenses.length}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-4">
          <p className="text-muted-foreground text-xs font-semibold uppercase">Average</p>
          <p className="text-2xl font-bold mt-2">
            ${filteredExpenses.length > 0 ? (totalExpenses / filteredExpenses.length).toFixed(2) : "0.00"}
          </p>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Description</th>
                <th className="text-left px-4 py-3 font-semibold">Category</th>
                <th className="text-left px-4 py-3 font-semibold">Amount</th>
                <th className="text-left px-4 py-3 font-semibold">Date</th>
                <th className="text-left px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredExpenses.map((expense) => (
                <tr key={expense.id} className="hover:bg-muted/50 transition">
                  <td className="px-4 py-3">{expense.description}</td>
                  <td className="px-4 py-3 text-xs uppercase font-medium">{expense.category}</td>
                  <td className="px-4 py-3 font-semibold">${expense.amount.toFixed(2)}</td>
                  <td className="px-4 py-3 text-xs">{new Date(expense.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDeleteExpense(expense.id)}
                      className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
