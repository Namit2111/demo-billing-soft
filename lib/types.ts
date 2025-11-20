export interface Business {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
  taxId: string
  logo?: string
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  company?: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
  taxId?: string
  createdAt: Date
  balance: number
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  unit: string
  category: string
  tax: number
}

export interface InvoiceItem {
  id: string
  productId: string
  quantity: number
  unitPrice: number
  tax: number
  total: number
}

export interface Invoice {
  id: string
  invoiceNumber: string
  customerId: string
  items: InvoiceItem[]
  issueDate: Date
  dueDate: Date
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled"
  subtotal: number
  tax: number
  total: number
  notes?: string
  createdAt: Date
}

export interface Payment {
  id: string
  invoiceId: string
  amount: number
  method: "bank" | "card" | "cash" | "check" | "other"
  date: Date
  referenceNumber?: string
  notes?: string
}

export interface Estimate {
  id: string
  estimateNumber: string
  customerId: string
  items: InvoiceItem[]
  issueDate: Date
  expiryDate: Date
  status: "draft" | "sent" | "accepted" | "rejected"
  subtotal: number
  tax: number
  total: number
  notes?: string
  createdAt: Date
}

export interface Expense {
  id: string
  description: string
  amount: number
  category: string
  date: Date
  paymentMethod: string
  notes?: string
  createdAt: Date
}

export interface DashboardMetrics {
  totalRevenue: number
  outstandingAmount: number
  invoiceCount: number
  paidInvoices: number
  overdueInvoices: number
  totalExpenses: number
  netProfit: number
  topCustomers: Array<{ name: string; amount: number }>
  revenueByMonth: Array<{ month: string; amount: number }>
}
