"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardDescription, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { apiClient } from "@/lib/api-client"

export default function NewRepairPage() {
  const { user, loading } = useAuthGuard(["receiver"])
  const router = useRouter()
  const { toast } = useToast()

  const [form, setForm] = useState({
    clientName: "",
    phoneModel: "",
    contact: "",
    issue: "",
    priority: "normal",
    prepayment: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      await apiClient.post("/repairs", {
        phoneModel: form.phoneModel,
        clientName: form.clientName,
        contactPhone: form.contact,
        issueDescription: form.issue,
        priority: form.priority,
        prepayment: Number(form.prepayment || 0),
        receiverId: user?.id,
      })
      toast({
        title: "Заявка создана",
        description: "Новая заявка добавлена в список ремонтов",
      })
      router.push("/repairs")
    } catch (error) {
      toast({
        title: "Ошибка",
        description: error instanceof Error ? error.message : "Не удалось создать заявку",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-base text-muted-foreground">Загрузка...</div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 lg:py-10">
      <div className="rounded-3xl border border-white/50 bg-white/90 p-6 shadow-lg backdrop-blur dark:border-white/20 dark:bg-slate-900/95 dark:shadow-2xl space-y-6">
        <div>
          <CardTitle className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">Новая заявка на ремонт</CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">Заполните данные клиента и устройства</CardDescription>
        </div>
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Имя клиента" required>
                <Input
                  value={form.clientName}
                  onChange={(event) => handleChange("clientName", event.target.value)}
                  placeholder="Иван Петров"
                  required
                />
              </Field>
              <Field label="Контактный номер" required>
                <Input
                  value={form.contact}
                  onChange={(event) => handleChange("contact", event.target.value)}
                  placeholder="+7 (999) 000-00-00"
                  required
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Модель телефона" required>
                <Input
                  value={form.phoneModel}
                  onChange={(event) => handleChange("phoneModel", event.target.value)}
                  placeholder="iPhone 15 Pro"
                  required
                />
              </Field>
              <Field label="Приоритет">
                <Select value={form.priority} onValueChange={(value) => handleChange("priority", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Обычный" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Низкий</SelectItem>
                    <SelectItem value="normal">Обычный</SelectItem>
                    <SelectItem value="high">Высокий</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <Field label="Описание неисправности" required>
              <Textarea
                value={form.issue}
                onChange={(event) => handleChange("issue", event.target.value)}
                rows={5}
                placeholder="Подробно опишите проблему, историю и дополнительные пожелания клиента"
                required
              />
            </Field>

            <Field label="Предоплата, ₽">
              <Input
                type="number"
                min="0"
                value={form.prepayment}
                onChange={(event) => handleChange("prepayment", event.target.value)}
                placeholder="0"
              />
            </Field>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end pt-4">
              <Button
                type="button"
                onClick={() => router.push("/repairs")}
                className="w-full border-2 border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:border-slate-500 sm:w-auto transition-all"
              >
                Отмена
              </Button>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 dark:text-white sm:w-auto transition-all shadow-lg" disabled={isSubmitting}>
                {isSubmitting ? "Сохраняем..." : "Создать заявку"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

const Field = ({
  label,
  children,
  required,
}: {
  label: string
  children: React.ReactNode
  required?: boolean
}) => (
  <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
    <span className="flex items-center gap-1">
      {label} {required && <span className="text-red-500 dark:text-red-400 font-bold">*</span>}
    </span>
    {children}
  </label>
)

