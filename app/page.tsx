"use client"

import { useState, useEffect } from "react"
import Sidebar from "@/components/sidebar"
import Dashboard from "@/components/dashboard"
import InvoiceManager from "@/components/invoice-manager"
import CustomerManager from "@/components/customer-manager"
import ProductManager from "@/components/product-manager"
import PaymentTracker from "@/components/payment-tracker"
import EstimateManager from "@/components/estimate-manager"
import ExpenseTracker from "@/components/expense-tracker"
import BusinessSettings from "@/components/business-settings"
import type { Business } from "@/lib/types"
import { getBusiness } from "@/lib/storage"
import { initializeDefaultData } from "@/lib/default-data"

type Page =
  | "dashboard"
  | "invoices"
  | "estimates"
  | "customers"
  | "products"
  | "payments"
  | "expenses"
  | "reports"
  | "settings"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard")
  const [business, setBusiness] = useState<Business | null>(null)
  const [isSetup, setIsSetup] = useState(false)

  useEffect(() => {
    // Always initialize default data for demo purposes (clears existing data)
    initializeDefaultData()
    const business = getBusiness()
    if (business) {
      setBusiness(business)
      setIsSetup(true)
    } else {
      setIsSetup(false)
      setCurrentPage("settings")
    }
  }, [])

  const handleBusinessUpdate = (updatedBusiness: Business) => {
    setBusiness(updatedBusiness)
    setIsSetup(true)
    setCurrentPage("dashboard")
  }

  const renderPage = () => {
    if (!isSetup && currentPage !== "settings") {
      return <BusinessSettings onComplete={handleBusinessUpdate} />
    }

    switch (currentPage) {
      case "dashboard":
        return <Dashboard business={business} />
      case "invoices":
        return <InvoiceManager business={business} />
      case "estimates":
        return <EstimateManager business={business} />
      case "customers":
        return <CustomerManager />
      case "products":
        return <ProductManager />
      case "payments":
        return <PaymentTracker />
      case "expenses":
        return <ExpenseTracker />
      case "reports":
        return <Dashboard business={business} showReports={true} />
      case "settings":
        return <BusinessSettings onComplete={handleBusinessUpdate} />
      default:
        return <Dashboard business={business} />
    }
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1 overflow-auto">{renderPage()}</main>
    </div>
  )
}
