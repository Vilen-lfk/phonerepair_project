"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CardDescription, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { apiClient } from "@/lib/api-client"

export default function NewSalePage() {
  const { user, loading } = useAuthGuard(["seller"])
  const router = useRouter()
  const { toast } = useToast()

  const [form, setForm] = useState({
    phoneModel: "",
    memory: "",
    buyerName: "",
    buyerContact: "",
    price: "",
    notes: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      await apiClient.post("/sales", {
        phoneModel: form.phoneModel,
        memoryGb: Number(form.memory),
        buyerName: form.buyerName,
        buyerContact: form.buyerContact,
        price: Number(form.price),
        notes: form.notes,
        sellerId: user?.id,
      })

      toast({
        title: "Продажа оформлена",
        description: "Сделка сохранена в журнал",
      })
      router.push("/sales")
    } catch (error) {
      toast({
        title: "Ошибка",
        description: error instanceof Error ? error.message : "Не удалось сохранить продажу",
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
      <div className="glass-panel space-y-6">
        <div>
          <CardTitle>Регистрация продажи</CardTitle>
          <CardDescription>Заполните данные покупателя и устройства</CardDescription>
        </div>
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Модель телефона" required>
                <Input
                  value={form.phoneModel}
                  onChange={(event) => handleChange("phoneModel", event.target.value)}
                  placeholder="Samsung Galaxy S24"
                  required
                />
              </Field>
              <Field label="Объём памяти, ГБ" required>
                <Input
                  type="number"
                  min="16"
                  value={form.memory}
                  onChange={(event) => handleChange("memory", event.target.value)}
                  placeholder="256"
                  required
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Имя покупателя" required>
                <Input
                  value={form.buyerName}
                  onChange={(event) => handleChange("buyerName", event.target.value)}
                  placeholder="Мария Сидорова"
                  required
                />
              </Field>
              <Field label="Контакты" required>
                <Input
                  value={form.buyerContact}
                  onChange={(event) => handleChange("buyerContact", event.target.value)}
                  placeholder="email или телефон"
                  required
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Стоимость, ₽" required>
                <Input
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(event) => handleChange("price", event.target.value)}
                  placeholder="65000"
                  required
                />
              </Field>
            </div>

            <Field label="Комментарии">
              <Textarea
                rows={4}
                value={form.notes}
                onChange={(event) => handleChange("notes", event.target.value)}
                placeholder="Дополнительные условия, гарантия, комплектация"
              />
            </Field>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button
                type="button"
                onClick={() => router.push("/sales")}
                className="w-full border border-white/50 bg-white/70 text-slate-700 hover:bg-slate-50 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 sm:w-auto"
              >
                Отмена
              </Button>
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? "Сохраняем..." : "Сохранить продажу"}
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
  <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
    {label} {required && <span className="text-red-500">*</span>}
    {children}
  </label>
)

