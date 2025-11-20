/*"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { auth } from "@/lib/auth"
import DashboardClient from "@/components/dashboard/dashboard-client"

export default function Dashboard() {
  const [user, setUser] = useState<{ id: string; role: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  useEffect(() => {
  const userFromStorage = localStorage.getItem("user")

  if (!userFromStorage) {
    router.push("/auth/login")
    return
  }

  const parsed = JSON.parse(userFromStorage)

  setUser({
    id: parsed.email,     // имитация id
    role: parsed.role,    // роль из login
  })

  setLoading(false)
}, [])

//------------------------------------------
  useEffect(() => {
    const currentUser = auth.getUser()
    if (!currentUser) {
      router.push("/auth/login")
      return
    }

    setUser({
      id: currentUser.id,
      role: currentUser.role,
    })
    setLoading(false)
  }, [router])
  //--------------------------------------------

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Загрузка...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return <DashboardClient role={user.role} userId={user.id} />
}*/

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardClient from "@/components/dashboard/dashboard-client";

interface UserState {
  id: string;
  role: "receiver" | "master" | "seller" | "admin";
}

export default function Dashboard() {
  const [user, setUser] = useState<UserState | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const raw = localStorage.getItem("auth_data");
    if (!raw) {
      router.push("/auth/login");
      return;
    }

    try {
      const parsed = JSON.parse(raw) as {
        accessToken: string;
        user: { id: string; email: string; role: UserState["role"] };
      };

      setUser({
        id: parsed.user.id,
        role: parsed.user.role,
      });
      setLoading(false);
    } catch {
      router.push("/auth/login");
    }
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Загрузка...</div>
      </div>
    );
  }

  if (!user) return null;

  return <DashboardClient role={user.role} userId={user.id} />;
}

