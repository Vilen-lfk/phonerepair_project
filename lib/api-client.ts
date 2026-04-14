"use client"

////
console.log("api-client загружен, API_BASE =", process.env.NEXT_PUBLIC_API_URL || "/api");


//const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api" тут так было

// const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api"
const API_BASE = "/api";   // ← вот так, без process.env


////
console.log("Финальный API_BASE =", API_BASE);


//const buildUrl = (path: string) => {
  // Убеждаемся, что path начинается с /
  //let normalizedPath = path.startsWith("/") ? path : `/${path}`

  // Если уже начинается с /api/ — не добавляем повторно
  //if (normalizedPath.startsWith("/api/")) {
  //  return normalizedPath
  //}

  const buildUrl = (path: string) => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`

  // ❌ запрещаем /api в path
  if (normalizedPath.startsWith("/api")) {
    throw new Error(`❌ НЕ ИСПОЛЬЗУЙ /api В PATH: ${normalizedPath}`)
  }

  const trimmedBase = API_BASE.endsWith("/") ? API_BASE.slice(0, -1) : API_BASE

  return `${trimmedBase}${normalizedPath}`
}

  // Добавляем /api в начало, если его нет
  if (!normalizedPath.startsWith("/api")) {
    normalizedPath = "/api" + normalizedPath
  }

  // Если API_BASE — относительный путь (начинается с /)
  if (API_BASE.startsWith("/")) {
    const trimmedBase = API_BASE.endsWith("/") ? API_BASE.slice(0, -1) : API_BASE
    return `${trimmedBase}${normalizedPath}`
  }

  // Если API_BASE — абсолютный URL (начинается с http)
  if (API_BASE.startsWith("http")) {
    const trimmedBase = API_BASE.endsWith("/") ? API_BASE.slice(0, -1) : API_BASE
    return `${trimmedBase}${normalizedPath}`
  }

  // Fallback — возвращаем как есть (маловероятно)
  return normalizedPath
}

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

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = buildUrl(path)

  // ────────────────────────────────────────────────
  // Полезно для отладки — можно потом убрать
  console.log("[API]", options.method || "GET", url)
  // ────────────────────────────────────────────────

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
            message = data.message as string
          }
        } else if (data?.error) {
          message = data.error as string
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

  // если сервер вернул 204 No Content — json() упадёт, поэтому проверяем
  if (response.status === 204) {
    return {} as T
  }

  return response.json()
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) }),
  delete: <T>(path: string) =>
    request<T>(path, { method: "DELETE" }),
  patch: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "PATCH", body: JSON.stringify(body) }),
}