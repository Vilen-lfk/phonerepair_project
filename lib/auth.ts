"use client"

import { apiClient } from "./api-client"

export interface User {
  id: string
  email: string
  role: "receiver" | "master" | "seller" | "admin"
}

export interface AuthResponse {
  accessToken: string
  user: User
}

const STORAGE_KEY = "auth_data"

const persistAuth = (data: AuthResponse) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

const readAuth = (): AuthResponse | null => {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthResponse
  } catch {
    return null
  }
}

export const auth = {
  async signUp(email: string, password: string, role: User["role"]): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/register", { email, password, role })
    persistAuth(response)
    return response
  },

  async signIn(email: string, password: string): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/login", { email, password })
    persistAuth(response)
    return response
  },

  signOut(): void {
    localStorage.removeItem(STORAGE_KEY)
  },

  getUser(): User | null {
    return readAuth()?.user ?? null
  },

  getToken(): string | null {
    return readAuth()?.accessToken ?? null
  },

  isAuthenticated(): boolean {
    return auth.getUser() !== null
  },
}

