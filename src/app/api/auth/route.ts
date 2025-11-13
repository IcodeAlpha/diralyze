import { authConfig } from '@/config/auth-config'
import {
  login,
  logout,
} from 'next-firebase-auth-edge/lib/next/handlers'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const requestBody = await request.json()
  const { idToken } = requestBody
  
  if (!idToken) {
    return NextResponse.json({ message: 'idToken is required' }, { status: 400 })
  }

  return login(request, { idToken, ...authConfig })
}

export async function GET(request: NextRequest) {
  return logout(request, authConfig)
}
