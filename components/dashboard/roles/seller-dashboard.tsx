"use client"

import { useEffect, useState } from "react"
//import { apiClient } from "@/lib/api-client"
import type { Sale, InventoryItem } from "@/types/api"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { demoInventoryDB } from "@/lib/demo-inventory-db"
import type { DemoInventoryItem } from "@/lib/demo-inventory-db"

import { demoSalesDB, type DemoSale } from "@/lib/demo-sales-db"

import { apiClient } from "@/lib/api-client"





export default function SellerDashboard({ userId }: { userId: string }) {
//const [sales, setSales] = useState<DemoSale[]>([])
  //const [inventory, setInventory] = useState<InventoryItem[]>([])
  //const [inventory, setInventory] = useState<DemoInventoryItem[]>([])
  




  const [sales, setSales] = useState<Sale[]>([])
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
/*useEffect(() => {
  const loadData = () => {
    const salesData = demoSalesDB
      .getAll()
      .filter((s) => s.sellerId === userId)

    const availableInventory = demoInventoryDB
      .getAll()
      .filter((d) => d.status === "available")

    setSales(salesData)
    setInventory(availableInventory)
    setLoading(false)


    
  }
  
  loadData()
}, [userId])*/




useEffect(() => {
  const fetchData = async () => {
    try {
      const [salesData, inventoryData] = await Promise.all([
        apiClient.get<Sale[]>(`/sales?sellerId=${userId}`),
        apiClient.get<InventoryItem[]>(`/inventory?status=available`),
      ])

      setSales(salesData)
      setInventory(inventoryData)
    } catch (error) {
      console.error("Ошибка загрузки дашборда:", error)
    } finally {
      setLoading(false)
    }
  }

  fetchData()
}, [userId])




  /*useEffect(() => {
    const fetchData = async () => {
      try {
        const [salesData, inventoryData] = await Promise.all([
          apiClient.get<Sale[]>(`/sales?sellerId=${userId}`),
          apiClient.get<InventoryItem[]>(`/inventory?status=available`),
        ])
        setSales(salesData)
        setInventory(inventoryData)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [userId])*/

  if (loading) return <div className="p-4 sm:p-8">Загрузка...</div>

  const totalRevenue = sales.reduce((sum: number, sale: DemoSale) => sum + sale.price, 0)

  return (
    <div className="glass-panel-compact space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Добро пожаловать, Продавец!</h1>
        <p className="text-gray-600 text-sm sm:text-base">Управление продажами телефонов</p>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-green-600">{sales.length}</div>
          <div className="text-gray-600 text-xs sm:text-sm">Продаж всего</div>
        </div>
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-blue-600">{inventory.length}</div>
          <div className="text-gray-600 text-xs sm:text-sm">Товаров в наличии</div>
        </div>
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-purple-600">
            {totalRevenue.toLocaleString("ru-RU")} ₽
          </div>
          <div className="text-gray-600 text-xs sm:text-sm">Общая выручка</div>
        </div>
      </div>

      {/* Быстрые действия */}
      {/*<div className="rounded-3xl border border-white/50 bg-white/85 p-4 sm:p-6 shadow-inner backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Быстрые действия</h2>
        <Link href="/sales/new">
          <Button className="bg-blue-500 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base">
            + Новая продажа
          </Button>
        </Link>
      </div>*/}

      {/* Товары в наличии */}
      <div className="rounded-3xl border border-white/50 bg-white/90 p-4 sm:p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Доступные товары ({inventory.length})</h2>
        {inventory.length === 0 ? (
          <p className="text-gray-500">Нет доступных товаров</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {inventory.map((item) => (
              <div key={item.id} className="border rounded-lg p-3 sm:p-4 hover:shadow-lg transition">
                <h3 className="font-bold text-base sm:text-lg">{item.phoneModel}</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3">{item.memoryGb} ГБ</p>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <span className="text-xl sm:text-2xl font-bold text-green-600">
                    {item.price.toLocaleString("ru-RU")} ₽
                  </span>
                  <Link href="/sales/new" className="w-full sm:w-auto">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm w-full sm:w-auto">
                      Продать
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Последние продажи */}
      <div className="rounded-3xl border border-white/50 bg-white/90 p-4 sm:p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Последние продажи</h2>
        {sales.length === 0 ? (
          <p className="text-gray-500">Продаж пока нет</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-white/5">
            <table className="w-full">
              <thead className="bg-white/70 text-slate-500 dark:bg-white/5 dark:text-slate-300">
                <tr>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm">Модель</th>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm hidden sm:table-cell">
                    Покупатель
                  </th>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm">Сумма</th>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm hidden md:table-cell">
                    Дата
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {sales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50 dark:hover:bg-white/10">
                    <td className="px-2 sm:px-4 py-2 text-xs sm:text-sm text-slate-900 dark:text-white">
                      {sale.phoneModel}
                    </td>
                    <td className="px-2 sm:px-4 py-2 text-xs sm:text-sm text-slate-600 dark:text-slate-200 hidden sm:table-cell">
                      {sale.buyerName}
                    </td>
                    <td className="px-2 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-green-600 dark:text-green-300">
                      {sale.price.toLocaleString("ru-RU")} ₽
                    </td>
                    <td className="px-2 sm:px-4 py-2 text-xs sm:text-sm text-slate-500 dark:text-slate-300 hidden md:table-cell">
                      {new Date(sale.createdAt).toLocaleDateString("ru-RU")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
