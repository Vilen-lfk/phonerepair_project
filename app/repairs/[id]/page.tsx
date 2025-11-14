"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { apiClient } from "@/lib/api-client"
import type { Repair } from "@/types/api"
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const statusLabels: Record<string, { label: string; color: string; description: string }> = {
  received: {
    label: "Получено",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-400/20 dark:text-yellow-100",
    description: "Принято в сервис",
  },
  assigned: {
    label: "Назначено",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-100",
    description: "Назначен ответственный",
  },
  in_progress: {
    label: "В работе",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-100",
    description: "Идет ремонт",
  },
  completed: {
    label: "Завершено",
    color: "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-100",
    description: "Готов к выдаче",
  },
}

export default function RepairDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { user, loading } = useAuthGuard(["receiver", "master", "admin"])
  const [repair, setRepair] = useState<Repair | null>(null)
  const [isFetching, setIsFetching] = useState(true)

  useEffect(() => {
    if (!user) return
    const fetchRepair = async () => {
      try {
        const data = await apiClient.get<Repair>(`/repairs/${params.id}`)
        setRepair(data)
      } catch (error) {
        console.error(error)
      } finally {
        setIsFetching(false)
      }
    }
    fetchRepair()
  }, [params.id, user])

  if (loading || !user || isFetching) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-base text-muted-foreground">Загрузка...</div>
      </div>
    )
  }

  if (!repair) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-6 px-4 text-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Заявка не найдена</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Возможно, она была удалена или вы не имеете доступа.</p>
        </div>
        <Button onClick={() => router.push(user.role === "receiver" ? "/repairs" : "/dashboard")}>
          Вернуться назад
        </Button>
      </div>
    )
  }

  const statusInfo = statusLabels[repair.status] || {
    label: repair.status,
    color: "bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-white",
    description: "Неизвестный статус",
  }

  const summary = [
    { label: "Модель устройства", value: repair.phoneModel },
    { label: "Дата создания", value: new Date(repair.createdAt).toLocaleString("ru-RU") },
    { label: "Текущий статус", value: statusInfo.label },
  ]

  return (
    <div className="glass-panel-compact mx-auto w-full max-w-4xl space-y-6 px-4 py-6 lg:py-10">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-blue-600">Заявка #{repair.id}</p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{repair.phoneModel}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">Детальная информация и история заявки</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="rounded-full border-white/60 bg-white/70 text-slate-700 dark:border-white/20 dark:bg-white/10 dark:text-white"
          >
            Назад
          </Button>
          <Button
            onClick={() => router.push(user.role === "receiver" ? "/repairs" : "/dashboard")}
            className="rounded-full shadow-md"
          >
            К списку
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {summary.map((item) => (
          <Card
            key={item.label}
            className="rounded-2xl border border-white/50 bg-white/80 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
          >
            <CardHeader>
              <CardDescription>{item.label}</CardDescription>
              <CardTitle className="text-lg text-slate-900 dark:text-white">{item.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card className="mt-6 rounded-3xl border border-white/50 bg-white/85 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <CardHeader>
          <CardTitle>Описание неисправности</CardTitle>
          <CardDescription>Записано при приёме устройства</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="leading-relaxed text-slate-700 dark:text-slate-200">{repair.issueDescription}</p>
        </CardContent>
      </Card>

      <Card className="mt-6 rounded-3xl border border-white/50 bg-white/85 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
        <CardHeader>
          <CardTitle>Текущий статус</CardTitle>
          <CardDescription>{statusInfo.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <span className={`inline-flex rounded-full px-4 py-1 text-sm font-semibold ${statusInfo.color}`}>
            {statusInfo.label}
          </span>
        </CardContent>
      </Card>
    </div>
  )
}

