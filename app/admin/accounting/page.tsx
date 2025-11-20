"use client"

import { useEffect, useState } from "react"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { apiClient } from "@/lib/api-client"
import type { CashflowEntry, CashflowResponse } from "@/types/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { demoCashflowDB } from "@/lib/demo-cashflow-db";

export default function AdminAccountingPage() {
  const { user, loading } = useAuthGuard(["admin"])
  const [cashflow, setCashflow] = useState<CashflowEntry[]>([])
  const [totals, setTotals] = useState({ income: 0, expense: 0, balance: 0 })
  const [isFetching, setIsFetching] = useState(false)
  
  useEffect(() => {
  const items = demoCashflowDB.getAll();

  const income = items
    .filter(i => i.type === "income")
    .reduce((s, i) => s + i.amount, 0);

  const expense = items
    .filter(i => i.type === "expense")
    .reduce((s, i) => s + i.amount, 0);

  setCashflow(items);
  setTotals({
    income,
    expense,
    balance: income - expense,
  });

  setIsFetching(false);
}, []);


  /*useEffect(() => {
    const fetchCashflow = async () => {
      setIsFetching(true)
      try {
        const data = await apiClient.get<CashflowResponse>("/stats/cashflow")
        setCashflow(data.transactions)
        setTotals(data.totals)
      } catch (error) {
        console.error(error)
      } finally {
        setIsFetching(false)
      }
    }
    fetchCashflow()
  }, [])*/

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-base text-muted-foreground">Загрузка...</div>
      </div>
    )
  }

  return (
    <div className="glass-panel-compact mx-auto w-full max-w-6xl space-y-6 px-4 py-6 lg:py-10">
      <div className="mb-6 border-b border-dashed border-gray-200 pb-6">
        <p className="text-sm uppercase tracking-wide text-blue-600">Админ · Учёт</p>
        <h1 className="text-2xl font-bold text-blue-500 sm:text-3xl">Финансовая панель</h1>
        <p className="mt-2 text-sm text-muted-foreground">Мониторинг денежных потоков и текущего баланса</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Summary label="Доход" value={`${totals.income.toLocaleString("ru-RU")} ₽`} accent="text-green-600" />
        <Summary label="Расход" value={`${totals.expense.toLocaleString("ru-RU")} ₽`} accent="text-red-600" />
        <Summary label="Баланс" value={`${totals.balance.toLocaleString("ru-RU")} ₽`} accent="text-blue-600" />
      </div>

      <Card className="mt-6 rounded-3xl border border-white/50 bg-white/85 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <CardHeader>
          <CardTitle>Движение средств</CardTitle>
          <CardDescription>Последние операции</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-white/5">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-white/70 text-slate-500 dark:bg-white/5 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Дата</th>
                <th className="px-4 py-3 text-left font-medium">Тип</th>
                <th className="px-4 py-3 text-left font-medium">Категория</th>
                <th className="px-4 py-3 text-left font-medium">Сумма</th>
                <th className="px-4 py-3 text-left font-medium">Ответственный</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {cashflow.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50 dark:hover:bg-white/10">
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {new Date(item.operationDate).toLocaleDateString("ru-RU")}
                  </td>
                  <td
                    className={`px-4 py-3 font-medium ${
                      item.type === "income"
                        ? "text-green-600 dark:text-green-300"
                        : "text-red-600 dark:text-red-300"
                    }`}
                  >
                    {item.type === "income" ? "Доход" : "Расход"}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{item.category}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {item.amount.toLocaleString("ru-RU")} ₽
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-300">{item.responsible}</td>
                </tr>
              ))}
              {!isFetching && cashflow.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                    Операций пока нет
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

const Summary = ({ label, value, accent }: { label: string; value: string; accent: string }) => (
  <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
    <p className="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-300">{label}</p>
    <p className={`text-2xl font-semibold ${accent}`}>{value}</p>
  </div>
)

