'use client'

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import { useRouter } from 'next/navigation'
import { useFirebaseApp } from '@/firebase/provider'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { useFirestore } from '@/firebase'

export function useFirebaseAuth() {
  const app = useFirebaseApp()
  const auth = getAuth(app)
  const firestore = useFirestore()
  const router = useRouter()

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider()
    try {
      const result = await signInWithPopup(auth, provider)
      const user = result.user

      // Check if user exists in Firestore
      const userRef = doc(firestore, 'users', user.uid)
      const userSnap = await getDoc(userRef)

      if (!userSnap.exists()) {
        // New user, create a profile
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          businessDescription: ''
        })
      } else {
        // Existing user, update last login
        await setDoc(userRef, { lastLogin: serverTimestamp() }, { merge: true })
      }

      router.push('/dashboard')
    } catch (error) {
      console.error('Authentication error:', error)
    }
  }

  const signOut = async () => {
    try {
      await firebaseSignOut(auth)
      router.push('/login')
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  return {
    signInWithGoogle,
    signOut,
  }
}
