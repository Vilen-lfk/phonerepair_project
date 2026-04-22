"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { apiClient } from "@/lib/api-client"
import type { Sale } from "@/types/api"

export default function SalesPage() {
  const { user, loading: authLoading } = useAuthGuard(["seller"])

  const [query, setQuery] = useState("")
  const [sort, setSort] = useState("newest")
  const [sales, setSales] = useState<Sale[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Загружаем данные из демо-базы
  /*
useEffect(() => {
  const loadSales = async () => {
    try {
      const data = await apiClient.get<Sale[]>("/sales")
      setSales(data)
    } catch (error) {
      console.error("Ошибка загрузки продаж:", error)
    }
  }
  loadSales()
}, [])*/


useEffect(() => {
  const loadSales = async () => {
    try {
      const data = await apiClient.get<Sale[]>("/sales")
      setSales(data)
    } catch (error) {
      console.error("Ошибка загрузки продаж:", error)
    } finally {
      setIsLoading(false) // ✅ ВОТ ЭТОГО НЕ ХВАТАЛО
    }
  }

  loadSales()
}, [])

  const filteredSales = useMemo(() => {
    const sorted = [...sales].sort((a, b) => {
      if (sort === "amount") return b.price - a.price
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    return sorted.filter((sale) => {
      return (
        sale.phoneModel.toLowerCase().includes(query.toLowerCase()) ||
        sale.buyerName.toLowerCase().includes(query.toLowerCase())
      )
    })
  }, [sales, query, sort])

  const totalRevenue = useMemo(
    () => sales.reduce((sum, sale) => sum + sale.price, 0),
    [sales]
  )

  if (authLoading || isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-base text-muted-foreground">Загрузка...</div>
      </div>
    )
  }

  return (
    <div className="glass-panel-compact mx-auto w-full max-w-6xl space-y-6 px-4 py-6 lg:py-10">
      <div className="flex flex-col gap-4 border-b border-dashed border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-blue-600">Продажи</p>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Управление сделками</h1>
          <p className="mt-2 text-sm text-muted-foreground">Актуальные продажи, поиск и выручка</p>
        </div>
        <Link href="/sales/new" className="w-full sm:w-auto">
          <Button className="w-full bg-green-600 hover:bg-green-700">+ Новая продажа</Button>
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <MetricCard title="Продаж всего" value={sales.length.toString()} subtitle="Количество сделок" />
        <MetricCard
          title="Средний чек"
          value={`${sales.length ? Math.round(totalRevenue / sales.length).toLocaleString("ru-RU") : 0} ₽`}
          subtitle="Средняя стоимость"
        />
        <MetricCard
          title="Общая выручка"
          value={`${totalRevenue.toLocaleString("ru-RU")} ₽`}
          subtitle="Сумма всех продаж"
        />
      </div>

      <Card className="mt-6 rounded-3xl border border-white/50 bg-white/85 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <CardHeader>
          <CardTitle>Все продажи</CardTitle>
          <CardDescription>Поиск и фильтрация</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr]">
            <Input
              placeholder="Поиск по модели или покупателю"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger>
                <SelectValue placeholder="Сортировка" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Сначала новые</SelectItem>
                <SelectItem value="amount">По сумме</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-white/5">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-white/70 text-slate-500 dark:bg-white/5 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Модель</th>
                  <th className="px-4 py-3 text-left font-medium">Покупатель</th>
                  <th className="px-4 py-3 text-left font-medium">Сумма</th>
                  <th className="px-4 py-3 text-left font-medium">Дата</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {filteredSales.map((sale) => (
                  <tr key={sale.id} className="transition hover:bg-slate-50 dark:hover:bg-white/10">
                    <td className="px-4 py-3 font-medium">{sale.phoneModel}</td>
                    <td className="px-4 py-3">{sale.buyerName}</td>
                    <td className="px-4 py-3 font-semibold text-green-600">
                      {sale.price.toLocaleString("ru-RU")} ₽
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      {new Date(sale.createdAt).toLocaleDateString("ru-RU")}
                    </td>
                  </tr>
                ))}

                {filteredSales.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                      Продажи не найдены
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const MetricCard = ({ title, value, subtitle }: { title: string; value: string; subtitle: string }) => (
  <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
    <p className="text-sm uppercase text-slate-500">{title}</p>
    <p className="text-2xl font-semibold">{value}</p>
    <p className="text-sm text-slate-500">{subtitle}</p>
  </div>
)
