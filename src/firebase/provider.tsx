'use client'
import { createContext, useContext, ReactNode } from 'react'
import type { FirebaseApp } from 'firebase/app'
import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'

export interface FirebaseContextProps {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
  children?: ReactNode;
}

const FirebaseContext = createContext<FirebaseContextProps | undefined>(
  undefined
)

export const FirebaseProvider = (props: FirebaseContextProps) => {
  return (
    <FirebaseContext.Provider value={props}>
      {props.children}
    </FirebaseContext.Provider>
  )
}

export const useFirebase = () => {
  const context = useContext(FirebaseContext)
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider')
  }
  return context
}

export const useFirebaseApp = () => useFirebase().app
export const useAuth = () => useFirebase().auth
export const useFirestore = () => useFirebase().firestore
