"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useAuthGuard } from "@/hooks/useAuthGuard"
//import { apiClient } from "@/lib/api-client"
import { demoRepairsDB } from "@/lib/demo-repairs-db";
import type { DemoRepair } from "@/lib/demo-repairs-db"
import type { Repair } from "@/types/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const statusLabels: Record<string, { label: string; color: string }> = {
  received: { label: "Получено", color: "bg-yellow-100 text-yellow-800" },
  assigned: { label: "Назначено", color: "bg-blue-100 text-blue-800" },
  in_progress: { label: "В процессе", color: "bg-purple-100 text-purple-800" },
  completed: { label: "Завершено", color: "bg-green-100 text-green-800" },
}

export default function RepairsPage() {
  const { user, loading } = useAuthGuard(["receiver"])
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<string>("all")
  const [repairs, setRepairs] = useState<DemoRepair[]>([])
  const [isFetching, setIsFetching] = useState(false)
  useEffect(() => {
  if (!user) return

  setIsFetching(true)

  try {
    const raw = localStorage.getItem("repairs")
    const stored = raw ? JSON.parse(raw) : []
    setRepairs(stored)
  } catch (error) {
    console.error("Ошибка чтения repairs из localStorage", error)
    setRepairs([])
  } finally {
    setIsFetching(false)
  }
}, [user])
useEffect(() => {
  if (!user) return;

  const all = demoRepairsDB.getAll();
  const ownRepairs = all.filter(r => r.receiverId === user.id);

  setRepairs(ownRepairs);
}, [user]);


/*  useEffect(() => {
    if (!user) return
    const fetchRepairs = async () => {
      setIsFetching(true)
      try {
        const data = await apiClient.get<Repair[]>(`/repairs?role=receiver&userId=${user.id}`)
        setRepairs(data)
      } catch (error) {
        console.error(error)
      } finally {
        setIsFetching(false)
      }
    }

    fetchRepairs()
  }, [user])
*/
  const filteredRepairs = useMemo(() => {
    return repairs.filter((repair) => {
      const matchesQuery =
        repair.phoneModel.toLowerCase().includes(query.toLowerCase()) ||
        repair.issueDescription.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = status === "all" || repair.status === status
      return matchesQuery && matchesStatus
    })
  }, [repairs, query, status])

  const stats = useMemo(() => {
    return {
      total: repairs.length,
      received: repairs.filter((r) => r.status === "received").length,
      inProgress: repairs.filter((r) => r.status === "in_progress").length,
      completed: repairs.filter((r) => r.status === "completed").length,
    }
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
      <div className="flex flex-col gap-4 border-b border-dashed border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-blue-600">Управление ремонтами</p>
          <h1 className="text-2xl font-bold text-blue-500 sm:text-3xl">Приём и статус работ</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Просматривайте активные заявки, фильтруйте по статусу и находите нужные устройства по модели или описанию
          </p>
        </div>
        <Link href="/repairs/new" className="w-full sm:w-auto">
          <Button className="w-full bg-blue-600 hover:bg-blue-700">+ Новый ремонт</Button>
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>Всего заявок</CardDescription>
            <CardTitle className="text-3xl">{stats.total}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Получено</CardDescription>
            <CardTitle className="text-3xl text-yellow-600">{stats.received}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>В процессе</CardDescription>
            <CardTitle className="text-3xl text-purple-600">{stats.inProgress}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Завершено</CardDescription>
            <CardTitle className="text-3xl text-green-600">{stats.completed}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card className="mt-6 rounded-3xl border border-white/50 bg-white/85 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <CardHeader>
          <CardTitle>Список ремонтов</CardTitle>
          <CardDescription>Быстрый поиск и фильтрация</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              placeholder="Поиск по модели или описанию"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full"
            />
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Все статусы" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                <SelectItem value="received">Получено</SelectItem>
                <SelectItem value="assigned">Назначено</SelectItem>
                <SelectItem value="in_progress">В процессе</SelectItem>
                <SelectItem value="completed">Завершено</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/40 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-white/5">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-white/70 text-slate-500 dark:bg-white/5 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Модель</th>
                  <th className="px-4 py-3 text-left font-medium">Описание</th>
                  <th className="px-4 py-3 text-left font-medium">Статус</th>
                  <th className="px-4 py-3 text-left font-medium">Дата</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {filteredRepairs.map((repair) => (
                  <tr key={repair.id} className="transition hover:bg-slate-50 dark:hover:bg-white/10">
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{repair.phoneModel}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-200">
                      {repair.issueDescription.length > 80
                        ? `${repair.issueDescription.slice(0, 80)}...`
                        : repair.issueDescription}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={repair.status} />
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-300">
                      {new Date(repair.createdAt).toLocaleDateString("ru-RU")}
                    </td>
                  </tr>
                ))}
                {!isFetching && filteredRepairs.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                      Ничего не найдено. Попробуйте изменить параметры поиска.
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

const StatusBadge = ({ status }: { status: Repair["status"] }) => {
  const map: Record<string, string> = {
    received: "bg-yellow-100 text-yellow-800 dark:bg-yellow-400/20 dark:text-yellow-100",
    assigned: "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-100",
    in_progress: "bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-100",
    completed: "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-100",
  }
  const classes = map[status] ?? "bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-white"
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>{statusLabels[status]?.label ?? status}</span>
}

