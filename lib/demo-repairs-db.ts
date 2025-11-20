// DEMO persistent storage via localStorage

export interface DemoRepair {
  id: string;
  phoneModel: string;
  clientName: string;
  issueDescription: string;
  contactPhone: string;
  priority: string;
  prepayment: number;
  receiverId: string;
  status: "received" | "in_progress" | "completed";
  createdAt: string;
  price: number;
}

const STORAGE_KEY = "demo_repairs";

function load(): DemoRepair[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function save(data: DemoRepair[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export const demoRepairsDB = {
  getAll(): DemoRepair[] {
    return load();
  },

  add(repair: DemoRepair) {
    const list = load();
    list.push(repair);
    save(list);
  },

  update(id: string, patch: Partial<DemoRepair>) {
    const list = load();
    const index = list.findIndex(r => r.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...patch };
      save(list);
    }
  },

  clear() {
    save([]);
  }
};
