"use client"

import { useEffect, useMemo, useState } from "react"
import { demoRepairsDB, type DemoRepair } from "@/lib/demo-repairs-db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminRepairsPage() {
  const [repairs, setRepairs] = useState<DemoRepair[]>([])
  const [loading, setLoading] = useState(true)

  // Загружаем ВСЕ ремонты (админ видит всё)
  useEffect(() => {
    const all = demoRepairsDB.getAll()
    setRepairs(all)
    setLoading(false)
  }, [])

  const stats = useMemo(() => {
    return repairs.reduce(
      (acc, repair) => {
        acc.total += 1
        acc.byStatus[repair.status] = (acc.byStatus[repair.status] || 0) + 1
        return acc
      },
      { total: 0, byStatus: {} as Record<string, number> },
    )
  }, [repairs])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-base text-muted-foreground">Загрузка...</div>
      </div>
    )
  }

  return (
    <div className="glass-panel-compact mx-auto w-full max-w-6xl space-y-6 px-4 py-6 lg:py-10">
      <div className="mb-6 border-b border-dashed border-gray-200 pb-6">
        <p className="text-sm uppercase tracking-wide text-blue-600">Админ · Ремонты</p>
        <h1 className="text-2xl font-bold text-blue-500 sm:text-3xl">Полный контроль заявок</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Статистика по сервису, распределение по статусам и журнал всех ремонтов
        </p>
      </div>
      
  {/* КНОПКА ОЧИСТКИ */}
  <button
    onClick={() => {
      if (confirm("Удалить ВСЕ ремонты? Это действие нельзя отменить.")) {
        demoRepairsDB.clear()
        setRepairs([]) // сразу обновляем таблицу
      }
    }}
    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold shadow"
  >
    Очистить все
  </button>

      {/* Статистика */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Всего" value={stats.total} accent="text-blue-600" />
        <Metric label="Получено" value={stats.byStatus.received || 0} accent="text-yellow-600" />
        <Metric
          label="В работе"
          value={(stats.byStatus.assigned || 0) + (stats.byStatus.in_progress || 0)}
          accent="text-purple-600"
        />
        <Metric label="Завершено" value={stats.byStatus.completed || 0} accent="text-green-600" />
      </div>

      {/* Таблица */}
      <Card className="mt-6 rounded-3xl border border-white/50 bg-white/85 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <CardHeader>
          <CardTitle>Все ремонты</CardTitle>
          <CardDescription>Сводный журнал по статусам</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-white/5">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-white/70 text-slate-500 dark:bg-white/5 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Модель</th>
                <th className="px-4 py-3 text-left font-medium">Проблема</th>
                <th className="px-4 py-3 text-left font-medium">Статус</th>
                <th className="px-4 py-3 text-left font-medium">Дата</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {repairs.map((repair) => (
                <tr key={repair.id} className="transition hover:bg-slate-50 dark:hover:bg-white/10">
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                    {repair.phoneModel}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-200">
                    {repair.issueDescription.length > 80
                      ? `${repair.issueDescription.slice(0, 80)}...`
                      : repair.issueDescription}
                  </td>
                  <td className="px-4 py-3 capitalize text-slate-700 dark:text-slate-200">
                    {repair.status.replace("_", " ")}
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-300">
                    {new Date(repair.createdAt).toLocaleDateString("ru-RU")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

const Metric = ({ label, value, accent }: { label: string; value: number; accent: string }) => (
  <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
    <p className="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-300">{label}</p>
    <p className={`text-3xl font-semibold ${accent}`}>{value}</p>
  </div>
)



/*"use client"

import { useEffect, useMemo, useState } from "react"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { apiClient } from "@/lib/api-client"
import type { Repair } from "@/types/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminRepairsPage() {
  const { user, loading } = useAuthGuard(["admin"])
  const [repairs, setRepairs] = useState<Repair[]>([])
  const [isFetching, setIsFetching] = useState(false)

  useEffect(() => {
    const fetchRepairs = async () => {
      setIsFetching(true)
      try {
        const data = await apiClient.get<Repair[]>("/repairs")
        setRepairs(data)
      } catch (error) {
        console.error(error)
      } finally {
        setIsFetching(false)
      }
    }
    fetchRepairs()
  }, [])

  const stats = useMemo(() => {
    return repairs.reduce(
      (acc, repair) => {
        acc.total += 1
        acc.byStatus[repair.status] = (acc.byStatus[repair.status] || 0) + 1
        return acc
      },
      { total: 0, byStatus: {} as Record<string, number> },
    )
  }, [repairs])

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
        <p className="text-sm uppercase tracking-wide text-blue-600">Админ · Ремонты</p>
        <h1 className="text-2xl font-bold text-blue-500 sm:text-3xl">Полный контроль заявок</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Статистика по сервису, распределение по статусам и журнал всех ремонтов
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Всего" value={stats.total} accent="text-blue-600" />
        <Metric label="Получено" value={stats.byStatus.received || 0} accent="text-yellow-600" />
        <Metric label="В работе" value={(stats.byStatus.assigned || 0) + (stats.byStatus.in_progress || 0)} accent="text-purple-600" />
        <Metric label="Завершено" value={stats.byStatus.completed || 0} accent="text-green-600" />
      </div>

      <Card className="mt-6 rounded-3xl border border-white/50 bg-white/85 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <CardHeader>
          <CardTitle>Все ремонты</CardTitle>
          <CardDescription>Сводный журнал по статусам</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-white/5">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-white/70 text-slate-500 dark:bg-white/5 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Модель</th>
                <th className="px-4 py-3 text-left font-medium">Проблема</th>
                <th className="px-4 py-3 text-left font-medium">Статус</th>
                <th className="px-4 py-3 text-left font-medium">Дата</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {repairs.map((repair) => (
                <tr key={repair.id} className="transition hover:bg-slate-50 dark:hover:bg-white/10">
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{repair.phoneModel}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-200">
                    {repair.issueDescription.length > 80
                      ? `${repair.issueDescription.slice(0, 80)}...`
                      : repair.issueDescription}
                  </td>
                  <td className="px-4 py-3 capitalize text-slate-700 dark:text-slate-200">{repair.status.replace("_", " ")}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-300">
                    {new Date(repair.createdAt).toLocaleDateString("ru-RU")}
                  </td>
                </tr>
              ))}
              {!isFetching && repairs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                    Заявок пока нет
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

const Metric = ({ label, value, accent }: { label: string; value: number; accent: string }) => (
  <div className="rounded-2xl border border-white/50 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
    <p className="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-300">{label}</p>
    <p className={`text-3xl font-semibold ${accent}`}>{value}</p>
  </div>
)
*/
