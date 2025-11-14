"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { auth } from "@/lib/auth"
import DashboardClient from "@/components/dashboard/dashboard-client"

export default function Dashboard() {
  const [user, setUser] = useState<{ id: string; role: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const currentUser = auth.getUser()
    if (!currentUser) {
      router.push("/auth/login")
      return
    }

    setUser({
      id: currentUser.id,
      role: currentUser.role,
    })
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Загрузка...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return <DashboardClient role={user.role} userId={user.id} />
}
