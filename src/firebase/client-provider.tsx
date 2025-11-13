'use client'
import { ReactNode, useMemo } from 'react'
import { initializeFirebase } from '.'
import { useFirebaseAuthEdge } from '@/hooks/use-firebase-auth-edge'
import { FirebaseProvider, type FirebaseContextProps } from './provider'

export const FirebaseClientProvider = ({
  children,
}: {
  children: ReactNode
}) => {
  const { app, auth, firestore } = useMemo(() => initializeFirebase(), [])

  useFirebaseAuthEdge({ app, auth })

  const contextValue: FirebaseContextProps = {
    app,
    auth,
    firestore,
  }

  return (
    <FirebaseProvider {...contextValue}>
      <>{children}</>
    </FirebaseProvider>
  )
}
