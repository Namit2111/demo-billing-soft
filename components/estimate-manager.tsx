"use client"

import { useState, useEffect } from "react"
import type { Business, Estimate } from "@/lib/types"
import { getEstimates, addEstimate, deleteEstimate, updateEstimate } from "@/lib/storage"
import { Plus, Trash2, Eye, Check } from "lucide-react"
import CreateEstimateModal from "./create-estimate-modal"
import EstimatePreview from "./estimate-preview"

export default function EstimateManager({ business }: { business: Business | null }) {
  const [estimates, setEstimates] = useState<Estimate[]>([])
  const [showCreate, setShowCreate] = useState(false)
  const [selectedEstimate, setSelectedEstimate] = useState<Estimate | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")

  useEffect(() => {
    loadEstimates()
  }, [])

  const loadEstimates = () => {
    setEstimates(getEstimates())
  }

  const handleCreateEstimate = (estimateData: any) => {
    addEstimate(estimateData)
    loadEstimates()
    setShowCreate(false)
  }

  const handleDeleteEstimate = (id: string) => {
    if (confirm("Delete this estimate?")) {
      deleteEstimate(id)
      loadEstimates()
    }
  }

  const handleAcceptEstimate = (id: string) => {
    updateEstimate(id, { status: "accepted" })
    loadEstimates()
  }

  const filteredEstimates = filterStatus === "all" ? estimates : estimates.filter((est) => est.status === filterStatus)

  const getStatusBadge = (status: string) => {
    return `px-3 py-1 rounded-full text-xs font-semibold border ${
      status === "accepted"
        ? "bg-primary text-primary-foreground border-primary"
        : status === "rejected"
          ? "bg-destructive/10 text-destructive border-destructive/30"
          : status === "sent"
            ? "border-border bg-card"
            : "border-border bg-muted"
    }`
  }

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Estimates</h1>
          <p className="text-muted-foreground text-sm mt-1">Create and manage project estimates</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition text-sm font-medium"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">New Estimate</span>
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {["all", "draft", "sent", "accepted", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition ${
              filterStatus === status
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Estimate #</th>
                <th className="text-left px-4 py-3 font-semibold">Customer</th>
                <th className="text-left px-4 py-3 font-semibold">Amount</th>
                <th className="text-left px-4 py-3 font-semibold">Expires</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
                <th className="text-left px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredEstimates.map((estimate) => (
                <tr key={estimate.id} className="hover:bg-muted/50 transition">
                  <td className="px-4 py-3 font-mono text-xs">{estimate.estimateNumber}</td>
                  <td className="px-4 py-3">{estimate.customerId}</td>
                  <td className="px-4 py-3 font-semibold">${estimate.total.toFixed(2)}</td>
                  <td className="px-4 py-3 text-xs">{new Date(estimate.expiryDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className={getStatusBadge(estimate.status)}>
                      {estimate.status.charAt(0).toUpperCase() + estimate.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button
                      onClick={() => setSelectedEstimate(estimate)}
                      className="p-2 hover:bg-muted rounded-lg transition"
                      title="View"
                    >
                      <Eye size={16} />
                    </button>
                    {estimate.status === "sent" && (
                      <button
                        onClick={() => handleAcceptEstimate(estimate.id)}
                        className="p-2 hover:bg-primary/10 text-primary rounded-lg transition"
                        title="Accept"
                      >
                        <Check size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteEstimate(estimate.id)}
                      className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition"
                      title="Delete"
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

      {showCreate && (
        <CreateEstimateModal onClose={() => setShowCreate(false)} onCreate={handleCreateEstimate} business={business} />
      )}

      {selectedEstimate && (
        <EstimatePreview estimate={selectedEstimate} business={business} onClose={() => setSelectedEstimate(null)} />
      )}
    </div>
  )
}
