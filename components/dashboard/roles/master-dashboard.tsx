"use client"

import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api-client"
import type { Repair } from "@/types/api"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface MasterDashboardProps {
  userId: string
}

export default function MasterDashboard({ userId }: MasterDashboardProps) {
  const [repairs, setRepairs] = useState<Repair[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRepairs = async () => {
      try {
        const data = await apiClient.get<Repair[]>(`/repairs?role=master&userId=${userId}`)
        setRepairs(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchRepairs()
  }, [userId])

  if (loading) return <div className="p-4 sm:p-8">Загрузка...</div>

  const stats = {
    total: repairs.length,
    assigned: repairs.filter((r) => r.status === "assigned").length,
    inProgress: repairs.filter((r) => r.status === "in_progress").length,
    completed: repairs.filter((r) => r.status === "completed").length,
  }

  return (
    <div className="glass-panel-compact space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Добро пожаловать, Мастер!</h1>
        <p className="text-gray-600 text-sm sm:text-base">Управление своими ремонтами</p>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-gray-600 text-xs sm:text-sm">Всего ремонтов</div>
        </div>
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-yellow-600">{stats.assigned}</div>
          <div className="text-gray-600 text-xs sm:text-sm">Назначены</div>
        </div>
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-purple-600">{stats.inProgress}</div>
          <div className="text-gray-600 text-xs sm:text-sm">В процессе</div>
        </div>
        <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
          <div className="text-2xl sm:text-3xl font-bold text-green-600">{stats.completed}</div>
          <div className="text-gray-600 text-xs sm:text-sm">Завершено</div>
        </div>
      </div>

      {/* Текущие ремонты в процессе */}
      <div className="rounded-3xl border border-white/50 bg-white/85 p-4 sm:p-6 shadow-inner backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Ремонты в процессе</h2>
        {repairs.filter((r) => r.status === "in_progress").length === 0 ? (
          <p className="text-gray-500">Нет ремонтов в процессе</p>
        ) : (
          <div className="grid gap-3 sm:gap-4">
            {repairs
              .filter((r) => r.status === "in_progress")
              .map((repair) => (
                <div key={repair.id} className="border border-yellow-200 rounded-lg p-3 sm:p-4 bg-yellow-50">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-base sm:text-lg">{repair.phoneModel}</h3>
                      <p className="text-gray-600 text-xs sm:text-sm mt-1">{repair.issueDescription}</p>
                    </div>
                    <Link href={`/repairs/${repair.id}`}>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2 w-full sm:w-auto">
                        Открыть
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Все ремонты */}
      <div className="rounded-3xl border border-white/50 bg-white/90 p-4 sm:p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Все мои ремонты</h2>
        {repairs.length === 0 ? (
          <p className="text-gray-500">Ремонтов пока нет</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-white/5">
            <table className="w-full">
              <thead className="bg-white/70 text-slate-500 dark:bg-white/5 dark:text-slate-300">
                <tr>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm">Модель</th>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm hidden sm:table-cell">Проблема</th>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm">Статус</th>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm hidden md:table-cell">Дата</th>
                  <th className="px-2 sm:px-4 py-2 text-left font-semibold text-xs sm:text-sm">Действие</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {repairs.map((repair) => (
                  <tr key={repair.id} className="hover:bg-slate-50 dark:hover:bg-white/10">
                    <td className="px-2 sm:px-4 py-2 text-xs sm:text-sm text-slate-900 dark:text-white">{repair.phoneModel}</td>
                    <td className="px-2 sm:px-4 py-2 text-xs sm:text-sm text-slate-600 dark:text-slate-200 hidden sm:table-cell">
                      {repair.issueDescription.length > 40
                        ? `${repair.issueDescription.substring(0, 40)}...`
                        : repair.issueDescription}
                    </td>
                    <td className="px-2 sm:px-4 py-2">
                      <span
                        className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                          repair.status === "assigned"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-400/20 dark:text-yellow-100"
                            : repair.status === "in_progress"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-100"
                              : "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-100"
                        }`}
                      >
                        {repair.status === "assigned"
                          ? "Назначен"
                          : repair.status === "in_progress"
                            ? "В процессе"
                            : "Завершен"}
                      </span>
                    </td>
                    <td className="px-2 sm:px-4 py-2 text-xs sm:text-sm text-slate-500 dark:text-slate-300 hidden md:table-cell">
                      {new Date(repair.createdAt).toLocaleDateString("ru-RU")}
                    </td>
                    <td className="px-2 sm:px-4 py-2">
                      <Link href={`/repairs/${repair.id}`}>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm px-2 sm:px-3 py-1">
                          Открыть
                        </Button>
                      </Link>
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
