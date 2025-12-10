"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
//import { nanoid } from "nanoid"
//import { demoInventoryDB } from "@/lib/demo-inventory-db"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardTitle } from "@/components/ui/card"
import { apiClient } from "@/lib/api-client"

export default function NewInventoryItemPage() {
  const router = useRouter()

  const [form, setForm] = useState({
    phoneModel: "",
    memoryGb: "",
    price: "",
    status: "available",
    condition: "new"
  })

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const addItem = async () => {
    try {
      await apiClient.post("/inventory", {
        phoneModel: form.phoneModel,
        memoryGb: Number(form.memoryGb),
        price: Number(form.price),
        status: form.status,
        condition: form.condition,
      })
      router.push("/admin/inventory")
    } catch (error) {
      console.error("Ошибка добавления устройства:", error)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <CardTitle className="text-2xl font-bold mb-6">Добавить устройство</CardTitle>

      <div className="space-y-5">
        <div>
          <label>Модель</label>
          <Input
            value={form.phoneModel}
            onChange={(e) => handleChange("phoneModel", e.target.value)}
            placeholder="iPhone 13 Pro"
          />
        </div>

        <div>
          <label>Память (ГБ)</label>
          <Input
            type="number"
            value={form.memoryGb}
            onChange={(e) => handleChange("memoryGb", e.target.value)}
          />
        </div>

        <div>
          <label>Цена (₽)</label>
          <Input
            type="number"
            value={form.price}
            onChange={(e) => handleChange("price", e.target.value)}
          />
        </div>

        <div>
          <label>Статус</label>
          <Select value={form.status} onValueChange={(v) => handleChange("status", v)}>
            <SelectTrigger><SelectValue placeholder="Статус" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="available">В наличии</SelectItem>
              <SelectItem value="reserved">Зарезервировано</SelectItem>
              <SelectItem value="sold">Продано</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label>Состояние</label>
          <Select value={form.condition} onValueChange={(v) => handleChange("condition", v)}>
            <SelectTrigger><SelectValue placeholder="Состояние" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="new">Новый</SelectItem>
              <SelectItem value="used">Б/У</SelectItem>
              <SelectItem value="refurbished">Восстановленный</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={addItem}>Добавить</Button>
      </div>
    </div>
  )
}
