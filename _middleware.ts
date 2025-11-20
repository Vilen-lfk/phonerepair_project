/*import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Публичные маршруты
  const publicRoutes = ["/auth/login", "/auth/sign-up", "/auth/sign-up-success"]
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }

  // Для защищенных маршрутов проверяем авторизацию на клиенте
  // (middleware не может проверить localStorage, поэтому проверка на клиенте)
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}*/
