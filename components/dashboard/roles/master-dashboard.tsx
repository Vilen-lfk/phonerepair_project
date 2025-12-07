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
  const loadData = async () => {
    try {
      const data = await apiClient.get<Repair[]>(`/repairs?role=master&userId=${userId}`)
      setRepairs(data)
    } catch (err) {
      console.error("Ошибка загрузки ремонтов мастера:", err)
    } finally {
      setLoading(false)
    }
  }

  loadData()
}, [userId])


 const updateStatus = async (id: string, status: Repair["status"]) => {
  try {
    await apiClient.patch(`/repairs/${id}`, { status })

    // обновляем список
    const updated = await apiClient.get<Repair[]>(`/repairs?role=master&userId=${userId}`)
    setRepairs(updated)

  } catch (error) {
    console.error("Ошибка обновления статуса:", error)
  }
}

  if (loading) return <div className="p-4 sm:p-8">Загрузка...</div>

  const stats = {
    total: repairs.length,
    assigned: repairs.filter((r) => r.status === "received").length,
    inProgress: repairs.filter((r) => r.status === "in_progress").length,
    completed: repairs.filter((r) => r.status === "completed").length,
  }

  return (
    <div className="glass-panel-compact space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
          Добро пожаловать, Мастер!
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">Управление своими ремонтами</p>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard label="Всего ремонтов" value={stats.total} color="blue" />
        <StatCard label="Назначены" value={stats.assigned} color="yellow" />
        <StatCard label="В процессе" value={stats.inProgress} color="purple" />
        <StatCard label="Завершено" value={stats.completed} color="green" />
      </div>

      {/* Ремонты в процессе */}
      <div className="rounded-3xl border border-white/50 bg-white/85 p-4 sm:p-6 shadow-inner backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Ремонты в процессе</h2>

        {repairs.filter((r) => r.status === "in_progress").length === 0 ? (
          <p className="text-gray-500">Нет ремонтов в процессе</p>
        ) : (
          <div className="grid gap-3 sm:gap-4">
            {repairs
              .filter((r) => r.status === "in_progress")
              .map((repair) => (
                <div key={repair.id} className="">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-base sm:text-lg">{repair.phoneModel}</h3>
                      <p className="text-gray-600 text-xs sm:text-sm mt-1">{repair.issueDescription}</p>
                    </div>

                    <select
                      className="border rounded px-2 py-1"
                      value={repair.status}
                      onChange={(e) => updateStatus(repair.id, e.target.value as Repair["status"])}
                    >
                      <option value="received">Принят</option>
                      <option value="in_progress">В процессе</option>
                      <option value="completed">Готов</option>
                    </select>

                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Все ремонты */}
      <div className="rounded-3xl border border-white/50 bg-white/90 p-4 sm:p-6 shadow-lg backdrop-blur dark:bg-slate-900/60">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Все мои ремонты</h2>

        {repairs.length === 0 ? (
          <p className="text-gray-500">Ремонтов пока нет</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 backdrop-blur dark:border-blue/10 dark:bg-white/5">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-1000 text-white">
                  <th className="p-2 sm:p-3 text-left">Модель</th>
                  <th className="p-2 sm:p-3 text-left">Проблема</th>
                  <th className="p-2 sm:p-3 text-left">Статус</th>

                </tr>
              </thead>

              <tbody>
                {repairs.map((repair) => (
                  <tr key={repair.id} className="border-t">
                    <td className="p-2">{repair.phoneModel}</td>
                    <td className="p-2">{repair.issueDescription}</td>

                    <td className="p-2">
                      <select
                        className="border rounded px-2 py-1"
                        value={repair.status}
                        onChange={(e) => updateStatus(repair.id, e.target.value as Repair["status"])}
                      >
                        <option value="received">Принят</option>
                        <option value="in_progress">В процессе</option>
                        <option value="completed">Готов</option>
                      </select>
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

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  const colors: Record<string, string> = {
    blue: "text-blue-600",
    yellow: "text-yellow-600",
    purple: "text-purple-600",
    green: "text-green-600",
  }

  return (
    <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
      <div className={`text-2xl sm:text-3xl font-bold ${colors[color]}`}>{value}</div>
      <div className="text-gray-600 text-xs sm:text-sm">{label}</div>
    </div>
  )
}
