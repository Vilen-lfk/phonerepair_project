"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { auth } from "@/lib/auth"

const highlights = [
  { title: "Гибкие роли", text: "Приёмщики, мастера, продавцы и администраторы работают в одном интерфейсе." },
  { title: "Живые отчёты", text: "Статистика ремонтов и продаж обновляется в реальном времени на клиента." },
]

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    const user = auth.getUser()
    if (user) router.push("/dashboard")
  }, [router])

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 lg:flex-row lg:items-center">
        <div className="glass-panel space-y-6 lg:flex-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-blue-700 dark:bg-blue-500/20 dark:text-blue-100">
            <Sparkles className="h-3.5 w-3.5" /> No-code демо
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-slate-900 dark:text-white lg:text-5xl">
            Управляйте ремонтом и продажами смартфонов в одном месте.
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Прототип CRM с адаптивным интерфейсом, тёмной темой и живыми анимациями. Больше времени для клиентов, меньше —
            на рутина.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/auth/login" className="flex-1">
              <Button className="h-12 w-full rounded-full text-base shadow-lg">
                Войти сейчас <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/sign-up" className="flex-1">
              <Button variant="outline" className="h-12 w-full rounded-full border-blue-200 text-base text-blue-600">
                Создать аккаунт
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/50 bg-white/70 p-3 text-sm text-slate-500 shadow-inner backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <ShieldCheck className="h-5 w-5 text-green-500" />
            Безопасная авторизация с JWT токенами и защищённым API.
          </div>
        </div>

        <div className="glass-panel-compact flex flex-1 flex-col gap-4 border-none bg-gradient-to-br from-white/80 to-white/20 p-6 shadow-2xl backdrop-blur-3xl dark:from-slate-900/80 dark:to-slate-900/40">
          <div className="mb-2 text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400">Преимущества</div>
          <div className="space-y-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/40 bg-white/70 p-4 transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/70"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
