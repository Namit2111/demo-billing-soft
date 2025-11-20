import type { Business, Customer, Product, Invoice, InvoiceItem, Payment, Estimate, Expense } from "./types"
import { setBusiness, addCustomer, addProduct, addInvoice, addPayment, addEstimate, addExpense } from "./storage"

// Generate unique ID with timestamp and random component
function generateUniqueId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function initializeDefaultData() {
  // Only initialize if no business data exists
  if (typeof window === "undefined") return

  const existingBusiness = localStorage.getItem("billflow_business")
  if (existingBusiness) return // Already initialized

  console.log("Initializing default demo data...")

  // Clear ALL existing data to prevent duplicates
  localStorage.clear()

  // 1. Add default business
  const defaultBusiness: Business = {
    id: "business_1",
    name: "TechSolutions India Pvt Ltd",
    email: "contact@techsolutions.in",
    phone: "+91-98765-43210",
    address: "123 MG Road, Bangalore",
    city: "Bangalore",
    state: "Karnataka",
    zipCode: "560001",
    country: "India",
    taxId: "GSTIN1234567890"
  }
  setBusiness(defaultBusiness)

  // 2. Add default customers
  const customers: Omit<Customer, "id" | "createdAt">[] = [
    {
      name: "Rajesh Kumar",
      email: "rajesh.kumar@gmail.com",
      phone: "+91-98765-12345",
      company: "Rajesh Enterprises",
      address: "45 Brigade Road",
      city: "Bangalore",
      state: "Karnataka",
      zipCode: "560025",
      country: "India",
      taxId: "GSTIN9876543210",
      balance: 25000
    },
    {
      name: "Priya Sharma",
      email: "priya.sharma@outlook.com",
      phone: "+91-87654-32109",
      company: "Sharma Digital Solutions",
      address: "78 Koramangala",
      city: "Bangalore",
      state: "Karnataka",
      zipCode: "560034",
      country: "India",
      taxId: "GSTIN4567890123",
      balance: 15000
    },
    {
      name: "Amit Patel",
      email: "amit.patel@yahoo.com",
      phone: "+91-76543-21098",
      company: "Patel Manufacturing",
      address: "12 Industrial Area",
      city: "Ahmedabad",
      state: "Gujarat",
      zipCode: "380001",
      country: "India",
      taxId: "GSTIN7890123456",
      balance: 0
    },
    {
      name: "Sneha Reddy",
      email: "sneha.reddy@company.com",
      phone: "+91-65432-10987",
      company: "Reddy Consulting Services",
      address: "56 Jubilee Hills",
      city: "Hyderabad",
      state: "Telangana",
      zipCode: "500033",
      country: "India",
      taxId: "GSTIN3210987654",
      balance: 35000
    }
  ]

  const customerIds: string[] = []
  customers.forEach(customer => {
    const addedCustomer = addCustomer(customer)
    customerIds.push(addedCustomer.id)
  })

  // 3. Add default products
  const products: Omit<Product, "id">[] = [
    {
      name: "Web Development Service",
      description: "Complete web application development using React/Next.js",
      price: 50000,
      unit: "project",
      category: "IT Services",
      tax: 18
    },
    {
      name: "Mobile App Development",
      description: "Cross-platform mobile app development using React Native",
      price: 75000,
      unit: "project",
      category: "IT Services",
      tax: 18
    },
    {
      name: "Digital Marketing Package",
      description: "Complete SEO, SEM, and social media marketing package",
      price: 25000,
      unit: "month",
      category: "Marketing",
      tax: 18
    },
    {
      name: "IT Consulting - Hourly",
      description: "Technical consulting and advisory services",
      price: 2000,
      unit: "hour",
      category: "Consulting",
      tax: 18
    },
    {
      name: "Software Maintenance",
      description: "Ongoing software maintenance and support",
      price: 15000,
      unit: "month",
      category: "IT Services",
      tax: 18
    },
    {
      name: "Cloud Migration Service",
      description: "Complete cloud infrastructure migration",
      price: 100000,
      unit: "project",
      category: "IT Services",
      tax: 18
    }
  ]

  const productIds: string[] = []
  products.forEach(product => {
    const addedProduct = addProduct(product)
    productIds.push(addedProduct.id)
  })

  // 4. Add default invoices
  const invoices: Omit<Invoice, "id" | "createdAt">[] = [
    {
      invoiceNumber: "INV-2024-001",
      customerId: customerIds[0], // Rajesh Kumar
      items: [
        {
          id: generateUniqueId(),
          productId: productIds[0], // Web Development
          quantity: 1,
          unitPrice: 50000,
          tax: 18,
          total: 59000
        }
      ],
      issueDate: new Date("2024-11-01"),
      dueDate: new Date("2024-11-30"),
      status: "paid",
      subtotal: 50000,
      tax: 9000,
      total: 59000,
      notes: "Web development project for Rajesh Enterprises"
    },
    {
      invoiceNumber: "INV-2024-002",
      customerId: customerIds[1], // Priya Sharma
      items: [
        {
          id: generateUniqueId(),
          productId: productIds[1], // Mobile App
          quantity: 1,
          unitPrice: 75000,
          tax: 18,
          total: 88500
        }
      ],
      issueDate: new Date("2024-10-15"),
      dueDate: new Date("2024-11-14"),
      status: "paid",
      subtotal: 75000,
      tax: 13500,
      total: 88500,
      notes: "Mobile app development for Sharma Digital Solutions"
    },
    {
      invoiceNumber: "INV-2024-003",
      customerId: customerIds[2], // Amit Patel
      items: [
        {
          id: generateUniqueId(),
          productId: productIds[3], // IT Consulting
          quantity: 20,
          unitPrice: 2000,
          tax: 18,
          total: 47200
        }
      ],
      issueDate: new Date("2024-11-10"),
      dueDate: new Date("2024-12-10"),
      status: "sent",
      subtotal: 40000,
      tax: 7200,
      total: 47200,
      notes: "IT consulting services for manufacturing automation"
    },
    {
      invoiceNumber: "INV-2024-004",
      customerId: customerIds[3], // Sneha Reddy
      items: [
        {
          id: generateUniqueId(),
          productId: productIds[2], // Digital Marketing
          quantity: 3,
          unitPrice: 25000,
          tax: 18,
          total: 88500
        },
        {
          id: generateUniqueId(),
          productId: productIds[4], // Software Maintenance
          quantity: 2,
          unitPrice: 15000,
          tax: 18,
          total: 35400
        }
      ],
      issueDate: new Date("2024-11-15"),
      dueDate: new Date("2024-12-15"),
      status: "overdue",
      subtotal: 105000,
      tax: 18900,
      total: 123900,
      notes: "Digital marketing and maintenance services"
    },
    {
      invoiceNumber: "INV-2024-005",
      customerId: customerIds[0], // Rajesh Kumar
      items: [
        {
          id: generateUniqueId(),
          productId: productIds[5], // Cloud Migration
          quantity: 1,
          unitPrice: 100000,
          tax: 18,
          total: 118000
        }
      ],
      issueDate: new Date("2024-11-20"),
      dueDate: new Date("2024-12-20"),
      status: "draft",
      subtotal: 100000,
      tax: 18000,
      total: 118000,
      notes: "Cloud infrastructure migration project"
    }
  ]

  const invoiceIds: string[] = []
  invoices.forEach(invoice => {
    const addedInvoice = addInvoice(invoice)
    invoiceIds.push(addedInvoice.id)
  })

  // 5. Add default payments
  const payments: Omit<Payment, "id">[] = [
    {
      invoiceId: invoiceIds[0], // INV-2024-001
      amount: 59000,
      method: "bank",
      date: new Date("2024-11-15"),
      referenceNumber: "TXN123456789",
      notes: "Full payment received via bank transfer"
    },
    {
      invoiceId: invoiceIds[1], // INV-2024-002
      amount: 44250,
      method: "card",
      date: new Date("2024-10-30"),
      referenceNumber: "CARD987654321",
      notes: "Partial payment - remaining amount due"
    },
    {
      invoiceId: invoiceIds[1], // INV-2024-002 (second payment)
      amount: 44250,
      method: "bank",
      date: new Date("2024-11-05"),
      referenceNumber: "TXN456789012",
      notes: "Final payment received"
    }
  ]

  payments.forEach(payment => {
    addPayment(payment)
  })

  // 6. Add default estimates
  const estimates: Omit<Estimate, "id" | "createdAt">[] = [
    {
      estimateNumber: "EST-2024-001",
      customerId: customerIds[2], // Amit Patel
      items: [
        {
          id: generateUniqueId(),
          productId: productIds[5], // Cloud Migration
          quantity: 1,
          unitPrice: 100000,
          tax: 18,
          total: 118000
        }
      ],
      issueDate: new Date("2024-11-05"),
      expiryDate: new Date("2024-12-05"),
      status: "accepted",
      subtotal: 100000,
      tax: 18000,
      total: 118000,
      notes: "Cloud migration estimate for manufacturing operations"
    },
    {
      estimateNumber: "EST-2024-002",
      customerId: customerIds[3], // Sneha Reddy
      items: [
        {
          id: generateUniqueId(),
          productId: productIds[0], // Web Development
          quantity: 1,
          unitPrice: 45000,
          tax: 18,
          total: 53100
        },
        {
          id: generateUniqueId(),
          productId: productIds[1], // Mobile App
          quantity: 1,
          unitPrice: 65000,
          tax: 18,
          total: 76700
        }
      ],
      issueDate: new Date("2024-11-18"),
      expiryDate: new Date("2024-12-18"),
      status: "sent",
      subtotal: 110000,
      tax: 19800,
      total: 129800,
      notes: "Web and mobile development project proposal"
    }
  ]

  estimates.forEach(estimate => {
    addEstimate(estimate)
  })

  // 7. Add default expenses
  const expenses: Omit<Expense, "id" | "createdAt">[] = [
    {
      description: "Office Rent - November 2024",
      amount: 25000,
      category: "Office Expenses",
      date: new Date("2024-11-01"),
      paymentMethod: "bank",
      notes: "Monthly office rent payment"
    },
    {
      description: "Development Software Licenses",
      amount: 15000,
      category: "Software",
      date: new Date("2024-11-05"),
      paymentMethod: "card",
      notes: "Annual software licenses for development tools"
    },
    {
      description: "Client Meeting - Travel & Food",
      amount: 3500,
      category: "Travel",
      date: new Date("2024-11-08"),
      paymentMethod: "cash",
      notes: "Travel expenses for client meeting in Hyderabad"
    },
    {
      description: "Marketing Campaign - Google Ads",
      amount: 12000,
      category: "Marketing",
      date: new Date("2024-11-10"),
      paymentMethod: "bank",
      notes: "Digital marketing campaign for November"
    },
    {
      description: "Internet & Phone Bills",
      amount: 4200,
      category: "Utilities",
      date: new Date("2024-11-12"),
      paymentMethod: "bank",
      notes: "Monthly internet and phone expenses"
    },
    {
      description: "Team Lunch & Team Building",
      amount: 8500,
      category: "Employee Expenses",
      date: new Date("2024-11-15"),
      paymentMethod: "card",
      notes: "Monthly team lunch and team building activities"
    },
    {
      description: "Hardware Purchase - Laptops",
      amount: 45000,
      category: "Equipment",
      date: new Date("2024-11-18"),
      paymentMethod: "bank",
      notes: "New laptops for development team"
    },
    {
      description: "Professional Development - Training",
      amount: 8000,
      category: "Training",
      date: new Date("2024-11-20"),
      paymentMethod: "bank",
      notes: "Online courses and certifications for team"
    }
  ]

  expenses.forEach(expense => {
    addExpense(expense)
  })

  console.log("Default demo data initialized successfully!")
}
