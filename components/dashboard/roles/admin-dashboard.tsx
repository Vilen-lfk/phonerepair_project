"use client"

import { useEffect, useState } from "react"
//import { apiClient } from "@/lib/api-client"
//import type { StatsOverview } from "@/types/api"
import { demoRepairsDB } from "@/lib/demo-repairs-db"
import Link from "next/link"
import { Button } from "@/components/ui/button"

import { demoSalesDB } from "@/lib/demo-sales-db"

interface AdminDashboardProps {
  userId: string
}

export default function AdminDashboard({ userId }: AdminDashboardProps) {
  //const [stats, setStats] = useState<StatsOverview | null>(null)
  interface AdminStats {
  totalRepairs: number
  totalSales: number
  totalRevenue: number
  totalInventory: number
}

const [stats, setStats] = useState<AdminStats | null>(null)

  const [loading, setLoading] = useState(true)
useEffect(() => {
  const repairs = demoRepairsDB.getAll()
  const sales = demoSalesDB.getAll()

  // --- РЕМОНТЫ ---
  const totalRepairs = repairs.length

  // если в ремонтах есть только prepayment
  const repairRevenue = repairs.reduce(
    (sum, r) => sum + (r.prepayment ?? 0),
    0
  )

  // --- ПРОДАЖИ ---
  const totalSales = sales.length
  const salesRevenue = sales.reduce(
    (sum, s) => sum + (s.price ?? 0),
    0
  )

  // --- ОБЩАЯ ВЫРУЧКА ---
  const totalRevenue = repairRevenue + salesRevenue

  // --- ИНВЕНТАРЬ ---
  const inventory = JSON.parse(localStorage.getItem("demo_inventory") || "[]")
  const totalInventory = inventory.filter((i: any) => i.status === "available").length

  setStats({
    totalRepairs,
    totalSales,
    totalRevenue,
    totalInventory,
  })

  setLoading(false)
}, [userId])

  /*useEffect(() => {
    const fetchStats = async () => {
      try {
        const overview = await apiClient.get<StatsOverview>("/stats/overview")
        setStats(overview)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])*/

  if (loading) return <div className="p-4 sm:p-8">Загрузка...</div>

  return (
    <div className="glass-panel-compact space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Добро пожаловать, Администратор!</h1>
        <p className="text-gray-600 text-sm sm:text-base">Полное управление системой</p>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-blue-600">{stats?.totalRepairs ?? 0}</div>
          <div className="text-gray-600 text-xs sm:text-sm">Всего ремонтов</div>
        </div>
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-green-600">{stats?.totalSales ?? 0}</div>
          <div className="text-gray-600 text-xs sm:text-sm">Всего продаж</div>
        </div>
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-purple-600">
            {(stats?.totalRevenue ?? 0).toLocaleString("ru-RU")} ₽
          </div>
          <div className="text-gray-600 text-xs sm:text-sm">Общая выручка</div>
        </div>
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-yellow-600">{stats?.totalInventory ?? 0}</div>
          <div className="text-gray-600 text-xs sm:text-sm">Товаров в наличии</div>
        </div>
      </div>

      {/* Управление */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <Link href="/admin/repairs">
          <div className="rounded-3xl border border-white/50 bg-white/85 p-4 sm:p-6 shadow-lg backdrop-blur transition hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900/60">
            <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Управление ремонтами</h2>
            <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">Просмотр и управление всеми ремонтами</p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2">
              Открыть
            </Button>
          </div>
        </Link>

        <Link href="/admin/sales">
          <div className="rounded-3xl border border-white/50 bg-white/85 p-4 sm:p-6 shadow-lg backdrop-blur transition hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900/60">
            <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Управление продажами</h2>
            <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">Просмотр всех продаж и выручки</p>
            <Button className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2">
              Открыть
            </Button>
          </div>
        </Link>

        <Link href="/admin/inventory">
          <div className="rounded-3xl border border-white/50 bg-white/85 p-4 sm:p-6 shadow-lg backdrop-blur transition hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900/60">
            <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Управление инвентарём</h2>
            <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">Управление товарами на складе</p>
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2">
              Открыть
            </Button>
          </div>
        </Link>

        <Link href="/admin/accounting">
          <div className="rounded-3xl border border-white/50 bg-white/85 p-4 sm:p-6 shadow-lg backdrop-blur transition hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900/60">
            <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Финансовый учёт</h2>
            <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">Просмотр финансовых отчётов</p>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2">
              Открыть
            </Button>
          </div>
        </Link>
      </div>
    </div>
  )
}
