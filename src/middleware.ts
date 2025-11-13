import { NextResponse, type NextRequest } from 'next/server'
import { getFirebaseAuth } from 'next-firebase-auth-edge/lib/next/middleware'
import { authConfig } from '@/config/auth-config'

const PUBLIC_PATHS = ['/login', '/signup']

export async function middleware(request: NextRequest) {
  const { user, handleInvalidToken, handleValidToken } = await getFirebaseAuth(
    request,
    {
      ...authConfig,
      checkRevoked: true,
    }
  )

  const { pathname } = request.nextUrl

  if (PUBLIC_PATHS.includes(pathname)) {
    if (user) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return handleInvalidToken(new NextResponse())
  }

  if (!user) {
    if (request.headers.get('accept')?.includes('text/html')) {
      const url = new URL('/login', request.url)
      url.searchParams.set('redirect', pathname)
      return NextResponse.redirect(url)
    }
    return new Response('Unauthorized', { status: 401 })
  }

  const response = handleValidToken(new NextResponse(), {
    headers: {
      'x-user-id': user.uid,
      'x-user-email': user.email ?? '',
    },
  })

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/auth).*)'],
}
