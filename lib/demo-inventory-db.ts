// DEMO база для инвентаря через localStorage

export interface DemoInventoryItem {
  id: string
  phoneModel: string
  memoryGb: number
  price: number
  status: "available" | "reserved" | "sold"
  condition: "new" | "used" | "refurbished"
}

const STORAGE_KEY = "demo_inventory"

function load(): DemoInventoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function save(data: DemoInventoryItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const demoInventoryDB = {
  getAll(): DemoInventoryItem[] {
    return load()
  },

  add(device: DemoInventoryItem) {
    const list = load()
    list.push(device)
    save(list)
  },

  update(id: string, patch: Partial<DemoInventoryItem>) {
    const list = load()
    const idx = list.findIndex(d => d.id === id)
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...patch }
      save(list)
    }
  },

  delete(id: string) {
    const list = load()
    const filtered = list.filter((d) => d.id !== id)
    save(filtered)
  },

  clear() {
    save([])
  }
}
