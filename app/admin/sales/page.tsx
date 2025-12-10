"use client"

import { useEffect, useMemo, useState } from "react"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Sale } from "@/types/api"
import { apiClient } from "@/lib/api-client"
//import { demoSalesDB, type DemoSale } from "@/lib/demo-sales-db"

export default function AdminSalesPage() {
  const handleDelete = async (id: string) => {
    if (!confirm("Удалить эту продажу?")) return

    try {
      await apiClient.delete(`/sales/${id}`)
      setSales(prev => prev.filter(s => s.id !== id))
    } catch (err) {
      console.error("Ошибка удаления:", err)
    }
  }

  const { user, loading: authLoading } = useAuthGuard(["admin"])

  const [sales, setSales] = useState<Sale[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchSales = async () => {
      try {
        const data = await apiClient.get<Sale[]>("/sales")
        setSales(data)
      } catch (err) {
        console.error("Ошибка загрузки продаж:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchSales()
  }, [])

  const totalRevenue = useMemo(
    () => sales.reduce((sum, sale) => sum + sale.price, 0),
    [sales]
  )

  if (authLoading || loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-base text-muted-foreground">Загрузка...</div>
      </div>
    )
  }

  return (
    <div className="glass-panel-compact mx-auto w-full max-w-6xl space-y-6 px-4 py-6 lg:py-10">

      <div className="mb-6 border-b border-dashed border-gray-200 pb-6">
        <p className="text-sm uppercase tracking-wide text-blue-600">Админ · Продажи</p>
        <h1 className="text-2xl font-bold text-blue-500 sm:text-3xl">Финансовый обзор</h1>
        <p className="mt-2 text-sm text-muted-foreground">Просматривайте все сделки, выручку и активность продавцов</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Metric label="Продаж всего" value={sales.length.toString()} accent="text-green-600" />
        <Metric
          label="Средний чек"
          value={`${sales.length ? Math.round(totalRevenue / sales.length).toLocaleString("ru-RU") : 0} ₽`}
          accent="text-blue-600"
        />
        <Metric label="Общая выручка" value={`${totalRevenue.toLocaleString("ru-RU")} ₽`} accent="text-purple-600" />
      </div>
      <th className="px-4 py-3 text-left font-medium">Действия</th>


      <Card className="mt-6 rounded-3xl border border-white/50 bg-white/85 shadow-lg dark:bg-slate-900/60">
        <CardHeader>
          <CardTitle>Журнал продаж</CardTitle>
          <CardDescription>Сортировка по дате</CardDescription>
        </CardHeader>

        <CardContent className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 dark:bg-white/5">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-white/70 dark:bg-white/5 text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Модель</th>
                <th className="px-4 py-3 text-left font-medium">Покупатель</th>
                <th className="px-4 py-3 text-left font-medium">Сумма</th>
                <th className="px-4 py-3 text-left font-medium">Дата</th>
                <th className="px-4 py-3 text-left font-medium">Действия</th>

              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {sales.length > 0 ? (
                sales.map((sale) => (
                  <tr key={sale.id} className="transition hover:bg-slate-50 dark:hover:bg-white/10">
                    <td className="px-4 py-3 font-medium">{sale.phoneModel}</td>
                    <td className="px-4 py-3 text-slate-600">{sale.buyerName}</td>
                    <td className="px-4 py-3 font-semibold text-green-600">
                      {sale.price.toLocaleString("ru-RU")} ₽
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      {new Date(sale.createdAt).toLocaleDateString("ru-RU")}
                    </td>
                        <td className="px-4 py-3 text-red-500">
                        <button
                          onClick={() => handleDelete(sale.id)}
                          className="hover:text-red-700 font-medium"
                        >
                          Удалить
                        </button>
                      </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                    Продаж пока нет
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

const Metric = ({ label, value, accent }: { label: string; value: string; accent: string }) => (
  <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm dark:bg-white/5">
    <p className="text-sm uppercase tracking-wide text-slate-500">{label}</p>
    <p className={`text-2xl font-semibold ${accent}`}>{value}</p>
  </div>
)
