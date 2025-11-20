export type UserRole = "receiver" | "master" | "seller" | "admin"

export interface ApiUser {
  id: string
  email: string
  role: UserRole
}

export interface Repair {
  id: string
  phoneModel: string
  clientName: string
  contactPhone: string
  issueDescription: string
  priority: "low" | "normal" | "high"
  status: "received" | "assigned" | "in_progress" | "completed"
  prepayment: number
  receiver?: ApiUser
  master?: ApiUser
  createdAt: string
}

export interface Sale {
  id: string
  phoneModel: string
  memoryGb: number
  buyerName: string
  buyerContact: string
  price: number
  notes?: string
  seller: ApiUser
  createdAt: string
}

export interface InventoryItem {
  id: string
  phoneModel: string
  memoryGb: number
  status: "available" | "reserved" | "sold"
  price: number
  createdAt: string
  condition: "new" | "used" 
}

export interface CashflowEntry {
  id: string
  type: "income" | "expense"
  category: string
  amount: number
  responsible: string
  operationDate: string
}

export interface CashflowResponse {
  transactions: CashflowEntry[]
  totals: {
    income: number
    expense: number
    balance: number
  }
}

export interface StatsOverview {
  totalRepairs: number
  totalSales: number
  totalInventory: number
  totalRevenue: number
}


