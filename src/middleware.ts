import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decrypt, updateSession } from './lib/auth'

export async function middleware(req: NextRequest) {
  // Try to update session if it exists
  const res = await updateSession(req)
  
  if (req.nextUrl.pathname.startsWith('/admin')) {
    // If accessing /admin/login, allow it
    if (req.nextUrl.pathname === '/admin/login') {
      return res || NextResponse.next()
    }

    // Check if session exists
    const session = req.cookies.get('session')?.value
    const valid = session ? await decrypt(session).then(() => true, () => false) : false
    if (!valid) {
      const url = req.nextUrl.clone()
      url.pathname = '/admin/login'
      return NextResponse.redirect(url)
    }
  }

  return res || NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
