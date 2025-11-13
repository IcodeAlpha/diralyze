'use client'
import { ReactNode, useMemo } from 'react'
import { initializeFirebase } from '.'
import { FirebaseProvider, type FirebaseContextProps } from './provider'

export const FirebaseClientProvider = ({
  children,
}: {
  children: ReactNode
}) => {
  const { app, auth, firestore } = useMemo(() => initializeFirebase(), [])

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
