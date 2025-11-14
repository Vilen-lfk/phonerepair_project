"use client"

import { useEffect, useState } from "react"
import ReceiverDashboard from "./roles/receiver-dashboard"
import MasterDashboard from "./roles/master-dashboard"
import SellerDashboard from "./roles/seller-dashboard"
import AdminDashboard from "./roles/admin-dashboard"
import NavBar from "@/components/nav-bar"

interface DashboardClientProps {
  role: string
  userId: string
}

export default function DashboardClient({ role, userId }: DashboardClientProps) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="glass-panel-compact flex items-center gap-3 px-6 py-4 text-sm text-slate-600 dark:text-slate-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
          Загружаем ваш рабочий стол...
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <NavBar role={role} />
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 pb-12">
        {role === "receiver" && <ReceiverDashboard userId={userId} />}
        {role === "master" && <MasterDashboard userId={userId} />}
        {role === "seller" && <SellerDashboard userId={userId} />}
        {role === "admin" && <AdminDashboard userId={userId} />}
      </div>
    </div>
  )
}
