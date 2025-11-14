"use client"

import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { auth, type User } from "@/lib/auth"

export const useAuthGuard = (roles?: User["role"][]) => {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const rolesKey = useMemo(() => (roles ? [...roles].sort().join("|") : ""), [roles])

  useEffect(() => {
    const currentUser = auth.getUser()

    if (!currentUser) {
      router.replace("/auth/login")
      setLoading(false)
      return
    }

    if (roles && roles.length > 0 && !roles.includes(currentUser.role)) {
      router.replace("/dashboard")
      setLoading(false)
      return
    }

    setUser(currentUser)
    setLoading(false)
  }, [router, rolesKey])

  return { user, loading }
}

