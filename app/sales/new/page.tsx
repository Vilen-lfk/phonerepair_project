"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthGuard } from "@/hooks/useAuthGuard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CardDescription, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { apiClient } from "@/lib/api-client"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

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

  // загружаем устройства с бэка
  useEffect(() => {
    const loadDevices = async () => {
      try {
        const data = await apiClient.get<any[]>("/inventory?status=available")
        setDevices(data)
      } catch (err) {
        console.error("Ошибка загрузки устройств", err)
      }
    }
    loadDevices()
  }, [])

  // обработчик отправки формы
  const handleSubmit = async (event: React.FormEvent) => {
    if (isSubmitting) return
    event.preventDefault()
    setIsSubmitting(true)

    try {
      const selectedDevice = devices.find(d => d.id === deviceId)

      if (!selectedDevice) {
        throw new Error("Устройство не выбрано")
      }

      await apiClient.post("/sales", {
        phoneModel: selectedDevice.phoneModel,
        memoryGb: selectedDevice.memoryGb,
        price: selectedDevice.price,
        sellerId: user!.id,
        buyerName,
        buyerContact,
        notes
      })

      toast({
        title: "Продажа завершена",
        description: "Устройство успешно продано",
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
    return <div className="flex h-screen items-center justify-center text-muted-foreground">Загрузка...</div>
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
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Контакт *</label>
              <Input
                required
                value={buyerContact}
                onChange={(e) => setBuyerContact(e.target.value)}
              />
            </div>
          </div>

          {/* Комментарий */}
          <div>
            <label className="text-sm font-medium">Комментарий</label>
            <Textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {/* Кнопки */}
          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => router.push("/sales")}>Отмена</Button>
            <Button disabled={isSubmitting || !deviceId} type="submit">
              {isSubmitting ? "Сохраняем..." : "Завершить продажу"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
