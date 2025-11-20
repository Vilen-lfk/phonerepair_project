"use client"

import type React from "react"

import { useState } from "react"
import { auth } from "@/lib/auth"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SignUp() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"receiver" | "master" | "seller" | "admin">("receiver")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      // ВРЕМЕННАЯ ЗАГЛУШКА — ИМИТАЦИЯ РЕГИСТРАЦИИ
      localStorage.setItem("auth_data", JSON.stringify({
      accessToken: "dev-token",
      user: {
        id: "123",
        email,
        role
      }
    }));

      // Переход сразу на главную
      router.push("/dashboard")
    } catch (error) {
      setError("Временная ошибка")
    } finally {
      setLoading(false)
    }
  }


   /* try {
      await auth.signUp(email, password, role)
      router.push("/auth/sign-up-success")
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Ошибка при регистрации"
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }
*/

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-12">
      <div className="glass-panel w-full max-w-3xl p-0">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="space-y-6 p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-500">Начните сейчас</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Создайте аккаунт</h1>
              <p className="text-sm text-slate-500 dark:text-slate-300">Выберите роль, чтобы мы настроили интерфейс.</p>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200/80 bg-red-50/80 px-4 py-3 text-sm text-red-600 backdrop-blur dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 text-sm shadow-inner transition focus:border-blue-400 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Пароль</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 text-sm shadow-inner transition focus:border-blue-400 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Роль</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as typeof role)}
                  className="w-full rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 text-sm shadow-inner transition focus:border-blue-400 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                >
                  <option value="receiver">Приёмщик</option>
                  <option value="master">Мастер</option>
                  <option value="seller">Продавец</option>
                  <option value="admin">Администратор</option>
                </select>
              </div>

              <Button type="submit" disabled={loading} className="h-12 w-full rounded-2xl text-base shadow-lg">
                {loading ? "Создаём..." : "Зарегистрироваться"}
              </Button>
            </form>

            <p className="text-center text-sm text-slate-500 dark:text-slate-300">
              Уже есть аккаунт?{" "}
              <Link href="/auth/login" className="font-medium text-blue-600 hover:underline dark:text-blue-300">
                Войдите
              </Link>
            </p>
          </div>

          <div className="hidden flex-col justify-between rounded-3xl rounded-l-none bg-gradient-to-br from-purple-900 via-indigo-600 to-violet-600 p-8 text-white shadow-2xl md:flex">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Роли</p>
              <h2 className="mt-3 text-2xl font-semibold">Работайте как команда</h2>
              <p className="mt-2 text-sm text-white/80">
                У каждого сотрудника своя панель: приёмщика, мастера, продавца или администратора. Всё работает в одном
                интерфейсе.
              </p>
            </div>
            <div className="space-y-3 text-sm text-white/80">
              <p>— Мгновенный доступ к нужным разделам</p>
              <p>— Статусы и отчёты обновляются в реальном времени</p>
              <p>— Тёмная тема и адаптивный дизайн</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
