"use client"

import { useEffect, useMemo, useState } from "react"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { apiClient } from "@/lib/api-client"
import type { InventoryItem } from "@/types/api"
import { CardDescription, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminInventoryPage() {
  const { user, loading } = useAuthGuard(["admin"])
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [isFetching, setIsFetching] = useState(false)

  useEffect(() => {
    const fetchInventory = async () => {
      setIsFetching(true)
      try {
        const data = await apiClient.get<InventoryItem[]>("/inventory")
        setInventory(data)
      } catch (error) {
        console.error(error)
      } finally {
        setIsFetching(false)
      }
    }
    fetchInventory()
  }, [])

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const matchesQuery = item.phoneModel.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = status === "all" || item.status === status
      return matchesQuery && matchesStatus
    })
  }, [inventory, query, status])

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
        <p className="text-sm uppercase tracking-wide text-blue-600">Админ · Инвентарь</p>
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Склад готовых устройств</h1>
        <p className="mt-2 text-sm text-muted-foreground">Контролируйте наличие, статус и стоимость каждой позиции</p>
      </div>

      <div className="rounded-3xl border border-white/50 bg-white/85 p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <div className="mb-4">
          <CardTitle>Каталог устройств</CardTitle>
          <CardDescription>Поиск и фильтрация</CardDescription>
        </div>
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr]">
            <Input placeholder="Поиск по модели" value={query} onChange={(event) => setQuery(event.target.value)} />
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                <SelectItem value="available">В наличии</SelectItem>
                <SelectItem value="reserved">Зарезервировано</SelectItem>
                <SelectItem value="sold">Продано</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {filteredInventory.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-white/40 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10"
              >
                <div className="mb-3">
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{item.phoneModel}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-300">{item.memoryGb} ГБ памяти</p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-300">Статус</p>
                    <p className="font-medium capitalize text-slate-800 dark:text-slate-100">{translateStatus(item.status)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500 dark:text-slate-300">Стоимость</p>
                    <p className="text-lg font-semibold text-green-600">{item.price.toLocaleString("ru-RU")} ₽</p>
                  </div>
                </div>
              </div>
            ))}
            {!isFetching && filteredInventory.length === 0 && (
              <div className="col-span-full rounded-lg border border-dashed p-6 text-center text-gray-500">
                Совпадений не найдено
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const translateStatus = (status: string) => {
  const map: Record<string, string> = {
    available: "В наличии",
    reserved: "Зарезервировано",
    sold: "Продано",
  }
  return map[status] || status
}

