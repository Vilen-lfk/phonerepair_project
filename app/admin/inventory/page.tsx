"use client"

import { useEffect, useMemo, useState } from "react"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { apiClient } from "@/lib/api-client"
//import type { InventoryItem } from "@/types/api"
import type { DemoInventoryItem } from "@/lib/demo-inventory-db"
import { CardDescription, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// новые импорты
import { demoInventoryDB } from "@/lib/demo-inventory-db"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AdminInventoryPage() {
  const { user, loading } = useAuthGuard(["admin"])
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [inventory, setInventory] = useState<DemoInventoryItem[]>([])
  //const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [isFetching, setIsFetching] = useState(false)
  useEffect(() => {
  const items = demoInventoryDB.getAll().filter(d => d.status === "available")
  setInventory(items)
}, [])

 /* useEffect(() => {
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
  }, [])*/
  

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
  const handleDelete = (id: string) => {
  // Удаляем из demo-базы
  demoInventoryDB.delete(id)

  // Обновляем локальный стейт
  setInventory(prev => prev.filter(item => item.id !== id))
}

  return (
    <div className="glass-panel-compact mx-auto w-full max-w-6xl space-y-6 px-4 py-6 lg:py-10">
      {/* Заголовок */}
      <div className="mb-6 border-b border-dashed border-gray-200 pb-6">
        <p className="text-sm uppercase tracking-wide text-blue-600">Админ · Инвентарь</p>
        <h1 className="text-2xl font-bold text-blue-500 sm:text-3xl">Склад устройств</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Контролируйте наличие, статус и стоимость каждой позиции
        </p>
        
      </div>
      <div className="flex justify-end mb-4">
        <Link href="/admin/inventory/new">
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            + Добавить устройство
          </Button>
        </Link>
      </div>


      {/* Поиск */}
      <div className="rounded-3xl border border-white/50 bg-white/85 p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <CardTitle>Каталог устройств</CardTitle>
        <CardDescription>Поиск и фильтрация</CardDescription>

        <div className="grid gap-3 mt-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr]">
          <Input
            placeholder="Поиск по модели"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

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

        {/* Таблица */}
        <div className="flex justify-center mt-10">
          <div className="w-full max-w-5xl">
            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-white/10">
              <CardTitle className="text-lg mb-1">Табличный список устройств</CardTitle>
              <CardDescription>Полная информация по моделям</CardDescription>

              <table className="w-full mt-6 text-sm">
                <thead>
                  <tr className="text-left text-slate-600 dark:text-slate-300 border-b">
                    <th className="py-4 px-4">Модель</th>
                    <th className="py-4 px-4">Память</th>
                    <th className="py-4 px-4">Цена закупа</th>
                    <th className="py-4 px-4">Цена продажи</th>
                    <th className="py-4 px-4">Состояние</th>
                    <th className="py-4 px-4">Прибыль</th>  
                  </tr>
                </thead>

                <tbody>
                  {filteredInventory.length > 0 ? (
                    filteredInventory.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b last:border-none hover:bg-white/50 dark:hover:bg-white/5 transition"
                      >
                        <td className="py-4 px-4 font-medium text-slate-900 dark:text-white">
                          {item.phoneModel}
                        </td>
                        <td className="py-4 px-4 text-slate-700 dark:text-slate-300">
                          {item.memoryGb} ГБ
                        </td>
                        <td className="py-4 px-4 text-green-600 font-semibold">
                          {item.price.toLocaleString("ru-RU")} ₽
                        </td>
                        <td className="py-4 px-4 capitalize text-slate-800 dark:text-slate-200">
                          {translateStatus(item.status)}
                        </td>
                        <td className="py-4 px-4 text-slate-700 dark:text-slate-300">
                          {item.condition ?? "—"}
                        </td>
                         <td className="py-4 px-4">
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg"
                          >
                            Удалить
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-gray-500">
                        Совпадений не найдено
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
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

