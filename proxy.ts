import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const managePaths = ['/dashboard', '/orders', '/tables', '/dishes', '/accounts', '/setting']
const authPaths = ['/login', '/signup']

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl
    const accessToken = request.cookies.get('accessToken')?.value
    const refreshToken = request.cookies.get('refreshToken')?.value

    // 1. Nếu chưa đăng nhập mà cố tình vào các trang quản lý (manage)
    // Loại trừ trang quét mã QR của khách (/tables/1, /tables/2,...)
    const isGuestTablePath = /^\/tables\/\d+$/.test(pathname)
    if (managePaths.some((path) => pathname.startsWith(path)) && !isGuestTablePath && !refreshToken) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    // 2. Nếu đã đăng nhập rồi mà vẫn cố tình vào các trang auth (login/signup)
    // Thì redirect về trang dashboard
    if (authPaths.some((path) => pathname.startsWith(path)) && refreshToken) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
    matcher: ['/dashboard/:path*', '/login', '/signup', '/orders/:path*', '/tables/:path*', '/dishes/:path*', '/accounts/:path*', '/setting/:path*']
}
