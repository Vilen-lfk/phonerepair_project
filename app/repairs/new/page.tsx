"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardDescription, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

// demo-база для временного хранения
import { demoRepairsDB } from "@/lib/demo-repairs-db"
import { nanoid } from "nanoid"
import type { DemoRepair } from "@/lib/demo-repairs-db";
import { demoCashflowDB } from "@/lib/demo-cashflow-db"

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
      const newRepair: DemoRepair = {
        id: nanoid(),
        phoneModel: form.phoneModel,
        clientName: form.clientName,
        issueDescription: form.issue,
        contactPhone: form.contact,
        priority: form.priority,
        prepayment: Number(form.prepayment || 0),
        receiverId: user?.id || "",
        status: "received",
        createdAt: new Date().toISOString(),
      }

      // сохраняем во временную "базу"
      demoRepairsDB.add(newRepair)

      demoCashflowDB.add({
        id: nanoid(),
        type: "income",
        amount: newRepair.prepayment,
        category: "Предоплата за ремонт",
        responsible: user?.fullname ?? "Приёмщик",
        operationDate: new Date().toISOString()
      })

      toast({
        title: "Заявка создана",
        description: "Новая заявка добавлена в список ремонтов",
      })

      router.push("/repairs")
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Не удалось создать заявку",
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
          <CardTitle className="text-2xl sm:text-3xl font-bold mb-2">Новая заявка на ремонт</CardTitle>
          <CardDescription className="text-sm sm:text-base">Заполните данные клиента и устройства</CardDescription>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Имя клиента" required>
              <Input
                value={form.clientName}
                onChange={(e) => handleChange("clientName", e.target.value)}
                placeholder="Иван Петров"
                required
              />
            </Field>

            <Field label="Контактный номер" required>
              <Input
                value={form.contact}
                onChange={(e) => handleChange("contact", e.target.value)}
                placeholder="+7 (999) 000-00-00"
                required
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Модель телефона" required>
              <Input
                value={form.phoneModel}
                onChange={(e) => handleChange("phoneModel", e.target.value)}
                placeholder="iPhone 15 Pro"
                required
              />
            </Field>

            <Field label="Приоритет">
              <Select value={form.priority} onValueChange={(v) => handleChange("priority", v)}>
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
              rows={5}
              value={form.issue}
              onChange={(e) => handleChange("issue", e.target.value)}
              placeholder="Подробное описание проблемы"
              required
            />
          </Field>

          <Field label="Предоплата, ₽">
            <Input
              type="number"
              min={0}
              value={form.prepayment}
              onChange={(e) => handleChange("prepayment", e.target.value)}
              placeholder="0"
            />
          </Field>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end pt-4">
            <Button
              type="button"
              onClick={() => router.push("/repairs")}
              variant="outline"
            >
              Отмена
            </Button>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Сохраняем..." : "Создать заявку"}
            </Button>
          </div>
        </form>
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
  <label className="flex flex-col gap-2 text-sm font-semibold">
    <span className="flex items-center gap-1">
      {label} {required && <span className="text-red-500">*</span>}
    </span>
    {children}
  </label>
)



//--------------------------------------------------------------
  /*try {
    // 1. Загружаем текущие заявки
    const raw = localStorage.getItem("repairs")
    const repairs = raw ? JSON.parse(raw) : []

    // 2. Создаём новую заявку
    const newRepair = {
      id: Date.now(),
      phoneModel: form.phoneModel,
      clientName: form.clientName,
      contactPhone: form.contact,
      issueDescription: form.issue,
      priority: form.priority,
      prepayment: Number(form.prepayment || 0),
      receiverId: user?.id,
      status: "received",
      createdAt: new Date().toISOString(),
    }

    // 3. Добавляем в массив и сохраняем
    repairs.push(newRepair)
    localStorage.setItem("repairs", JSON.stringify(repairs))

    // 4. Уведомление + переход
    toast({
      title: "Заявка создана",
      description: "Новая заявка добавлена в список ремонтов",
    })

    router.push("/repairs")
  } catch (error) {
    toast({
      title: "Ошибка",
      description: "Не удалось создать заявку (demo mode)",
      variant: "destructive",
    })
  } finally {
    setIsSubmitting(false)
  }
}*/
//-----------------------------------------------------------------

  /*const handleSubmit = async (event: React.FormEvent) => {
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
  }*/