// Временная база операций доходов/расходов

export interface DemoCashflowEntry {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  responsible: string;
  operationDate: string;
}

let cashflow: DemoCashflowEntry[] = [];

export const demoCashflowDB = {
  getAll() {
    return cashflow;
  },

  add(entry: DemoCashflowEntry) {
    cashflow.push(entry);
  },

  clear() {
    cashflow = [];
  }
};
