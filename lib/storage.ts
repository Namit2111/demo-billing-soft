import type { Business, Customer, Invoice, Product, Payment, Estimate, Expense } from "./types"

// Generate unique ID with timestamp and random component
function generateUniqueId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

const STORAGE_KEYS = {
  BUSINESS: "billflow_business",
  CUSTOMERS: "billflow_customers",
  PRODUCTS: "billflow_products",
  INVOICES: "billflow_invoices",
  PAYMENTS: "billflow_payments",
  ESTIMATES: "billflow_estimates",
  EXPENSES: "billflow_expenses",
}

// Business
export function getBusiness(): Business | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(STORAGE_KEYS.BUSINESS)
  return data ? JSON.parse(data) : null
}

export function setBusiness(business: Business): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.BUSINESS, JSON.stringify(business))
}

// Customers
export function getCustomers(): Customer[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.CUSTOMERS)
  return data ? JSON.parse(data) : []
}

export function addCustomer(customer: Omit<Customer, "id" | "createdAt">): Customer {
  const newCustomer: Customer = {
    ...customer,
    id: generateUniqueId(),
    createdAt: new Date(),
  }
  const customers = getCustomers()
  customers.push(newCustomer)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers))
  }
  return newCustomer
}

export function updateCustomer(id: string, updates: Partial<Customer>): Customer | null {
  const customers = getCustomers()
  const index = customers.findIndex((c) => c.id === id)
  if (index === -1) return null
  customers[index] = { ...customers[index], ...updates }
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers))
  }
  return customers[index]
}

export function deleteCustomer(id: string): void {
  const customers = getCustomers().filter((c) => c.id !== id)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers))
  }
}

// Products
export function getProducts(): Product[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS)
  return data ? JSON.parse(data) : []
}

export function addProduct(product: Omit<Product, "id">): Product {
  const newProduct: Product = {
    ...product,
    id: generateUniqueId(),
  }
  const products = getProducts()
  products.push(newProduct)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products))
  }
  return newProduct
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const products = getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index === -1) return null
  products[index] = { ...products[index], ...updates }
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products))
  }
  return products[index]
}

export function deleteProduct(id: string): void {
  const products = getProducts().filter((p) => p.id !== id)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products))
  }
}

// Invoices
export function getInvoices(): Invoice[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.INVOICES)
  if (!data) return []
  return JSON.parse(data).map((inv: any) => ({
    ...inv,
    issueDate: new Date(inv.issueDate),
    dueDate: new Date(inv.dueDate),
    createdAt: new Date(inv.createdAt),
  }))
}

export function addInvoice(invoice: Omit<Invoice, "id" | "createdAt">): Invoice {
  const newInvoice: Invoice = {
    ...invoice,
    id: generateUniqueId(),
    createdAt: new Date(),
  }
  const invoices = getInvoices()
  invoices.push(newInvoice)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices))
  }
  return newInvoice
}

export function updateInvoice(id: string, updates: Partial<Invoice>): Invoice | null {
  const invoices = getInvoices()
  const index = invoices.findIndex((inv) => inv.id === id)
  if (index === -1) return null
  invoices[index] = { ...invoices[index], ...updates }
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices))
  }
  return invoices[index]
}

export function deleteInvoice(id: string): void {
  const invoices = getInvoices().filter((inv) => inv.id !== id)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices))
  }
}

// Payments
export function getPayments(): Payment[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.PAYMENTS)
  if (!data) return []
  return JSON.parse(data).map((p: any) => ({
    ...p,
    date: new Date(p.date),
  }))
}

export function addPayment(payment: Omit<Payment, "id">): Payment {
  const newPayment: Payment = {
    ...payment,
    id: generateUniqueId(),
  }
  const payments = getPayments()
  payments.push(newPayment)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments))
  }
  return newPayment
}

export function deletePayment(id: string): void {
  const payments = getPayments().filter((p) => p.id !== id)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments))
  }
}

// Estimates
export function getEstimates(): Estimate[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.ESTIMATES)
  if (!data) return []
  return JSON.parse(data).map((est: any) => ({
    ...est,
    issueDate: new Date(est.issueDate),
    expiryDate: new Date(est.expiryDate),
    createdAt: new Date(est.createdAt),
  }))
}

export function addEstimate(estimate: Omit<Estimate, "id" | "createdAt">): Estimate {
  const newEstimate: Estimate = {
    ...estimate,
    id: generateUniqueId(),
    createdAt: new Date(),
  }
  const estimates = getEstimates()
  estimates.push(newEstimate)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.ESTIMATES, JSON.stringify(estimates))
  }
  return newEstimate
}

export function updateEstimate(id: string, updates: Partial<Estimate>): Estimate | null {
  const estimates = getEstimates()
  const index = estimates.findIndex((est) => est.id === id)
  if (index === -1) return null
  estimates[index] = { ...estimates[index], ...updates }
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.ESTIMATES, JSON.stringify(estimates))
  }
  return estimates[index]
}

export function deleteEstimate(id: string): void {
  const estimates = getEstimates().filter((est) => est.id !== id)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.ESTIMATES, JSON.stringify(estimates))
  }
}

// Expenses
export function getExpenses(): Expense[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.EXPENSES)
  if (!data) return []
  return JSON.parse(data).map((exp: any) => ({
    ...exp,
    date: new Date(exp.date),
    createdAt: new Date(exp.createdAt),
  }))
}

export function addExpense(expense: Omit<Expense, "id" | "createdAt">): Expense {
  const newExpense: Expense = {
    ...expense,
    id: generateUniqueId(),
    createdAt: new Date(),
  }
  const expenses = getExpenses()
  expenses.push(newExpense)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses))
  }
  return newExpense
}

export function deleteExpense(id: string): void {
  const expenses = getExpenses().filter((exp) => exp.id !== id)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses))
  }
}
