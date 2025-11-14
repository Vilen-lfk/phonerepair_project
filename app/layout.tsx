import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { FloatingHomeButton } from "@/components/floating-home-button"
import { cn } from "@/lib/utils"

const geistSans = Geist({
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Phone Repair & Sales",
  description: "Управление ремонтом и продажей телефонов",
  generator: "v0.app",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={cn(
          geistSans.className,
          "antialiased bg-background text-foreground selection:bg-blue-500/30 selection:text-blue-900 dark:selection:bg-indigo-400/30 dark:selection:text-white",
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-white transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="animate-blob absolute -left-10 top-10 h-64 w-64 rounded-full bg-blue-200/50 blur-[120px] dark:bg-blue-500/20" />
              <div className="animate-blob animation-delay-2000 absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-purple-200/50 blur-[130px] dark:bg-purple-500/20" />
              <div className="animate-blob animation-delay-4000 absolute -right-10 top-1/2 h-60 w-60 rounded-full bg-cyan-200/50 blur-[120px] dark:bg-cyan-500/20" />
            </div>
            <FloatingHomeButton />
            <div className="relative z-10 flex min-h-screen flex-col">
              {children}
            </div>
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
