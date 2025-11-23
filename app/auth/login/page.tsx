"use client"

import type React from "react"

import { useState } from "react"
import { auth } from "@/lib/auth"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  /*const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await auth.signIn(email, password)
      router.push("/dashboard")
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Неверный email или пароль"
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }
  */
 const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError(null);

  try {
    // ВРЕМЕННАЯ ЗАГЛУШКА — вход без backend
    localStorage.setItem("auth_data", JSON.stringify({
    accessToken: "dev-token",
    user: {
      id: "123",
      email,
      role: "seller" //receiver admin seller master
  }
}));

    // ❗ Переход на следующую страницу
    router.push("/dashboard");
  } catch (error) {
    setError("Временная ошибка");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-12">
      <div className="glass-panel w-full max-w-lg space-y-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-500">Phone Repair</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">С возвращением!</h1>
          <p className="text-sm text-slate-500 dark:text-slate-300">Введите данные, чтобы продолжить работу</p>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200/80 bg-red-50/80 px-4 py-3 text-sm text-red-600 backdrop-blur dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 text-sm shadow-inner transition focus:border-blue-400 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
              placeholder="you@example.com"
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
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" disabled={loading} className="h-12 w-full rounded-2xl text-base shadow-lg">
            {loading ? "Входим..." : "Войти"}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 dark:text-slate-300">
          Нет аккаунта?{" "}
          <Link href="/auth/sign-up" className="font-medium text-blue-600 hover:underline dark:text-blue-300">
            Зарегистрируйтесь
          </Link>
        </p>
      </div>
    </div>
  )
}
