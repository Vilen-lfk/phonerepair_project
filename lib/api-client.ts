"use client"

// 🔥 БАЗОВЫЙ URL — ВСЕГДА через nginx
const API_BASE = "/api"

// ────────────────────────────────────────────────
// Строим URL
// ────────────────────────────────────────────────
const buildUrl = (path: string) => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`

  // ❌ защита от двойного /api
  if (normalizedPath.startsWith("/api")) {
    throw new Error(`❌ НЕ ИСПОЛЬЗУЙ /api В PATH: ${normalizedPath}`)
  }

  return `${API_BASE}${normalizedPath}`
}

// ────────────────────────────────────────────────
// Достаём токен из localStorage
// ────────────────────────────────────────────────
const getAuthData = () => {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem("auth_data")
  if (!stored) return null

  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

// ────────────────────────────────────────────────
// Заголовки
// ────────────────────────────────────────────────
const buildHeaders = (hasBody: boolean) => {
  const headers: Record<string, string> = {}

  if (hasBody) {
    headers["Content-Type"] = "application/json"
  }

  const auth = getAuthData()

  if (auth?.accessToken) {
    headers["Authorization"] = `Bearer ${auth.accessToken}`
  }

  return headers
}

// ────────────────────────────────────────────────
// Основной request
// ────────────────────────────────────────────────
async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = buildUrl(path)

  // 🔍 удобно для дебага
  console.log("[API]", options.method || "GET", url)

  const hasBody = !!options.body

  const response = await fetch(url, {
    ...options,
    headers: {
      ...buildHeaders(hasBody),
      ...(options.headers || {}),
    },
    cache: "no-store",
  })

  if (!response.ok) {
    let message = "Ошибка при запросе к серверу"

    const contentType = response.headers.get("content-type")

    try {
      if (contentType?.includes("application/json")) {
        const data = await response.json()

        if (data?.message) {
          if (Array.isArray(data.message)) {
            message = data.message.join(", ")
          } else {
            message = data.message
          }
        } else if (data?.error) {
          message = data.error
        } else {
          message = JSON.stringify(data)
        }
      } else {
        const text = await response.text()
        message = text || message
      }
    } catch {
      message = `Ошибка ${response.status}: ${response.statusText}`
    }

    throw new Error(message)
  }

  // если 204 No Content
  if (response.status === 204) {
    return {} as T
  }

  return response.json()
}

// ────────────────────────────────────────────────
// API методы
// ────────────────────────────────────────────────
export const apiClient = {
  get: <T>(path: string) => request<T>(path),

  post: <T>(path: string, body: unknown) =>
    request<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  patch: <T>(path: string, body: unknown) =>
    request<T>(path, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  delete: <T>(path: string) =>
    request<T>(path, {
      method: "DELETE",
    }),
}