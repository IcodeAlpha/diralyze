import { NextResponse, type NextRequest } from 'next/server'
import authentication from 'next-firebase-auth-edge/lib/next/middleware'
import { authConfig } from '@/config/auth-config'

const PUBLIC_PATHS = ['/login', '/signup']

function redirectToLogin(request: NextRequest) {
  if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = '/login'
  url.search = `redirect=${request.nextUrl.pathname}`
  return NextResponse.redirect(url)
}

export async function middleware(request: NextRequest) {
  return authentication(request, {
    loginPath: '/api/auth/login',
    logoutPath: '/api/auth/logout',
    ...authConfig,
    handleValidToken: async ({ token, decodedToken }) => {
      if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }

      const response = NextResponse.next()

      response.headers.set('x-user-id', decodedToken.uid)
      response.headers.set('x-user-email', decodedToken.email ?? '')

      return response
    },
    handleInvalidToken: async () => {
      return redirectToLogin(request)
    },
    handleError: async (error) => {
      console.error('Middleware auth error:', error)
      return redirectToLogin(request)
    },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/auth).*)'],
}
