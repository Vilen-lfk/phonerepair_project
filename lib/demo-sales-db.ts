// DEMO база продаж через localStorage

export interface DemoSale {
  id: string
  phoneModel: string
  memoryGb: number
  price: number
  buyerName: string
  sellerId: string
  createdAt: string
}

const STORAGE_KEY = "demo_sales"

// --- загрузка ---
function load(): DemoSale[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

// --- сохранение ---
function save(data: DemoSale[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const demoSalesDB = {
  getAll(): DemoSale[] {
    return load()
  },

  add(sale: DemoSale) {
    const list = load()
    list.push(sale)
    save(list)
  },

  delete(id: string) {
    const list = load().filter(s => s.id !== id)
    save(list)
  },

  clear() {
    save([])
  }
}
