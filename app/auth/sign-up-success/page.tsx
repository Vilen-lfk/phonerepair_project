import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SignUpSuccess() {
  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-12">
      <div className="glass-panel w-full max-w-md text-center">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Готово! 🎉</h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
          Аккаунт создан. Используйте свои данные, чтобы войти и увидеть персональный дашборд.
        </p>
        <Link href="/auth/login" className="mt-6 block">
          <Button className="h-12 w-full rounded-2xl text-base">Перейти ко входу</Button>
        </Link>
      </div>
    </div>
  )
}
