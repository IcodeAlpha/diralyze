'use client'

import { getAuth, onIdTokenChanged, type Auth, type User } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { filterStandardClaims } from 'next-firebase-auth-edge/lib/auth/claims'

interface UseFirebaseAuthEdgeParams {
  app: any;
  auth: Auth;
}

async function handleIdTokenChanged(auth: Auth, user: User | null): Promise<void> {
  if (!user) {
    await fetch('/api/auth', { method: 'GET' });
    return;
  }

  const idToken = await user.getIdToken();
  await fetch('/api/auth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ idToken }),
  });
}

export function useFirebaseAuthEdge({ app, auth }: UseFirebaseAuthEdgeParams) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (newUser) => {
      setUser(newUser)
      await handleIdTokenChanged(auth, newUser)
    })
    return () => unsubscribe()
  }, [auth])

  return { user }
}
