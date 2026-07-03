import { NextResponse } from "next/server"

export function middleware(request) {
  const token =
    request.cookies.get("token")

  const role =
    request.cookies.get("role")

  const pathname =
    request.nextUrl.pathname

  const isAuthPage =
    pathname === "/login" ||
    pathname === "/register"

  const isDashboardPage =
    pathname.startsWith("/dashboard")

  const isAdminPage =
    pathname.startsWith("/admin")

  /*
    Not logged in
  */

  if (
    !token &&
    (isDashboardPage || isAdminPage)
  ) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    )
  }

  /*
    Already logged in
  */

  if (token && isAuthPage) {
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    )
  }

  /*
    Admin route protection
  */

  if (
    isAdminPage &&
    role?.value !== "ADMIN"
  ) {
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/login",
    "/register"
  ]
}