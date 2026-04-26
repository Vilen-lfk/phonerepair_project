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
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // регистрация только admin
      await auth.signUp(email, password, "admin")
      router.push("/auth/sign-up-success")
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Ошибка регистрации"

      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-12">
      <div className="glass-panel w-full max-w-3xl p-0">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="space-y-6 p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-500">
                Первый запуск
              </p>

              <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
                Создание владельца системы
              </h1>

              <p className="text-sm text-slate-500 dark:text-slate-300">
                Через эту форму создаётся только аккаунт администратора.
              </p>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Email</label>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border px-4 py-3"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Пароль</label>

                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border px-4 py-3"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-2xl"
              >
                {loading ? "Создание..." : "Создать администратора"}
              </Button>
            </form>

            <p className="text-center text-sm text-slate-500">
              Уже есть аккаунт?{" "}
              <Link
                href="/auth/login"
                className="font-medium text-blue-600 hover:underline"
              >
                Войти
              </Link>
            </p>
          </div>

          <div className="hidden md:flex flex-col justify-between rounded-3xl rounded-l-none bg-gradient-to-br from-purple-900 via-indigo-600 to-violet-600 p-8 text-white">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">
                Безопасность
              </p>

              <h2 className="mt-3 text-2xl font-semibold">
                Только владелец создаётся публично
              </h2>

              <p className="mt-2 text-sm text-white/80">
                После входа администратор сам добавляет сотрудников:
                мастеров, продавцов и приёмщиков.
              </p>
            </div>

            <div className="space-y-3 text-sm text-white/80">
              <p>— Один владелец = одна компания</p>
              <p>— Сотрудники внутри панели</p>
              <p>— Чистая система ролей</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}