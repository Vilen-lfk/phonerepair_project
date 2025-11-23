// Временная база операций доходов/расходов

export interface DemoCashflowEntry {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  responsible: string;
  operationDate: string;
}

const STORAGE_KEY = "demo_cashflow";

// --- загрузка из localStorage ---
function load(): DemoCashflowEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

// --- запись в localStorage ---
function save(data: DemoCashflowEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let cashflow: DemoCashflowEntry[] = load();

export const demoCashflowDB = {
  getAll() {
    return cashflow;
  },

  add(entry: DemoCashflowEntry) {
    cashflow.push(entry);
    save(cashflow);
  },

  clear() {
    cashflow = [];
    save(cashflow);
  }
};
