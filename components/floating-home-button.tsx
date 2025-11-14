"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FloatingHomeButton() {
  const pathname = usePathname()
  const hideOnDashboard = pathname === "/dashboard"

  if (hideOnDashboard) return null

  return (
    <Link
      href="/dashboard"
      className="fixed left-4 top-4 z-50 inline-flex items-center sm:left-6 sm:top-6"
      aria-label="Вернуться на главный экран"
    >
      <Button
        size="icon"
        className="h-11 w-11 rounded-full border border-white/50 bg-white/70 text-slate-800 shadow-lg backdrop-blur transition hover:scale-105 dark:border-white/10 dark:bg-white/10 dark:text-white"
      >
        <Home className="h-5 w-5" />
      </Button>
    </Link>
  )
}

