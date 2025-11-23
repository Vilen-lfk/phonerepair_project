"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CardDescription, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { apiClient } from "@/lib/api-client"
// новые импорты
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { demoInventoryDB } from "@/lib/demo-inventory-db"
import { demoSalesDB, type DemoSale } from "@/lib/demo-sales-db"
import { nanoid } from "nanoid"
import { demoCashflowDB } from "@/lib/demo-cashflow-db"

export default function NewSalePage() {
  const { user, loading } = useAuthGuard(["seller"])
  const router = useRouter()
  const { toast } = useToast()
  const [devices, setDevices] = useState<any[]>([])
  const [deviceId, setDeviceId] = useState("")
  const [buyerName, setBuyerName] = useState("")
  const [buyerContact, setBuyerContact] = useState("")
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const items = demoInventoryDB.getAll().filter(d => d.status === "available")
    setDevices(items)
  }, [])
const handleSubmit = async (event: React.FormEvent) => {
  event.preventDefault()
  setIsSubmitting(true)

  try {
    const device = devices.find(d => d.id === deviceId)

    if (!device) {
      toast({
        title: "Ошибка",
        description: "Выберите устройство перед оформлением продажи",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    // --- создаём продажу ---
    const sale = {
      id: nanoid(),
      sellerId: user!.id,
      phoneModel: device.phoneModel,
      memoryGb: device.memoryGb,
      buyerName,
      buyerContact,
      price: device.price,
      notes,
      createdAt: new Date().toISOString(),
    }

    demoSalesDB.add(sale)

    // --- устройство становится проданным ---
    demoInventoryDB.update(device.id, { status: "sold" })

    // --- добавляем доход ---
    demoCashflowDB.add({
      id: nanoid(),
      type: "income",
      category: "Продажа телефона",
      amount: device.price,
      responsible: user!.id,
      operationDate: new Date().toISOString(),
    })

    toast({
      title: "Продажа завершена",
      description: "Запись добавлена в финансовый учёт",
    })

    router.push("/sales")
  } catch (error) {
    toast({
      title: "Ошибка",
      description: error instanceof Error ? error.message : "Не удалось оформить продажу",
      variant: "destructive",
    })
  } finally {
    setIsSubmitting(false)
  }
}


  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-muted-foreground">
        Загрузка...
      </div>
    )
  }
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="glass-panel space-y-6 p-6 rounded-3xl">
        <CardTitle className="text-2xl font-bold">Новая продажа</CardTitle>
        <CardDescription>Выберите устройство и заполните данные покупателя</CardDescription>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Выбор устройства */}
          <div>
            <label className="text-sm font-medium">Устройство *</label>
            <Select value={deviceId} onValueChange={setDeviceId}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Выберите устройство" />
              </SelectTrigger>
              <SelectContent>
                {devices.length === 0 && (
                  <div className="text-center text-gray-500 p-2">Нет устройств в наличии</div>
                )}
                {devices.map((d) => (
                  <SelectItem key={d.id} value={d.id}>
                    {d.phoneModel} · {d.memoryGb} ГБ · {d.price.toLocaleString("ru-RU")} ₽
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Покупатель */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">Имя покупателя *</label>
              <Input
                required
                className="mt-1"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Иван Иванов"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Контакт *</label>
              <Input
                required
                className="mt-1"
                value={buyerContact}
                onChange={(e) => setBuyerContact(e.target.value)}
                placeholder="+7 999 123-45-67"
              />
            </div>
          </div>

          {/* Комментарии */}
          <div>
            <label className="text-sm font-medium">Комментарий</label>
            <Textarea
              rows={4}
              className="mt-1"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Условия продажи, комплектация, гарантия"
            />
          </div>

          {/* Кнопки */}
          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => router.push("/dashboard")}>
              Отмена
            </Button>
            <Button disabled={isSubmitting} type="submit">
              {isSubmitting ? "Сохраняем..." : "Завершить продажу"}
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
  <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
    {label} {required && <span className="text-red-500">*</span>}
    {children}
  </label>
)

 /* const [form, setForm] = useState({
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
                  placeholder=""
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
                  placeholder=""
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
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? "Сохраняем..." : "Сохранить продажу"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}*/

