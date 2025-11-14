"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { auth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

interface NavBarProps {
  role: string
}

const roleActions: Record<
  string,
  { label: string; href: string; variant?: "default" | "outline" | "secondary" }[]
> = {
  receiver: [
    { label: "Новый ремонт", href: "/repairs/new" },
    { label: "Все ремонты", href: "/repairs", variant: "outline" },
  ],
  seller: [
    { label: "Новая продажа", href: "/sales/new" },
    { label: "Все продажи", href: "/sales", variant: "outline" },
  ],
  admin: [
    { label: "Ремонты", href: "/admin/repairs", variant: "outline" },
    { label: "Продажи", href: "/admin/sales", variant: "outline" },
    { label: "Инвентарь", href: "/admin/inventory", variant: "outline" },
    { label: "Финансы", href: "/admin/accounting", variant: "outline" },
  ],
}

const roleLabels: Record<string, string> = {
  receiver: "Приёмщик",
  master: "Мастер",
  seller: "Продавец",
  admin: "Администратор",
}

export default function NavBar({ role }: NavBarProps) {
  const router = useRouter()

  const handleLogout = () => {
    auth.signOut()
    router.push("/auth/login")
  }

  const actions = roleActions[role] || []

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border border-white/50 bg-white/70 px-5 py-3 shadow-[0_10px_40px_rgba(15,23,42,0.1)] transition dark:border-white/10 dark:bg-slate-900/70">
        <Link href="/dashboard" className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          Phone Repair & Sales
        </Link>

        <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
          <span className="rounded-full border border-white/50 bg-white/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-500 backdrop-blur dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
            Роль: {roleLabels[role] || role}
          </span>

          {actions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {actions.map((action) => (
                <Link key={action.href} href={action.href}>
                  <Button
                    size="sm"
                    variant={action.variant ?? "default"}
                    className="rounded-full shadow-sm transition hover:scale-[1.02]"
                  >
                    {action.label}
                  </Button>
                </Link>
              ))}
            </div>
          )}

          <ThemeToggle />

          <Button
            size="sm"
            variant="destructive"
            onClick={handleLogout}
            className="rounded-full px-4 shadow-md transition hover:scale-[1.02]"
          >
            Выход
          </Button>
        </div>
      </div>
    </header>
  )
}
