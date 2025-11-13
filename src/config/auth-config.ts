import {
  serverCookieConfig,
  clientCookieConfig,
} from 'next-firebase-auth-edge/lib/auth'

export const authConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  cookieName: 'AuthToken',
  cookieSignatureKeys: [
    'secret1',
    'secret2',
  ],
  cookieSerializeOptions: serverCookieConfig,
  serviceAccount: {
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL!,
    privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY
      ? process.env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g, '\n')
      : '',
  },
  handleValidToken: async ({ token, decodedToken }: any) => {
    // You can add custom logic here
  },
  handleInvalidToken: async (reason: any) => {
    // You can add custom logic here
  },
  handleError: async (error: any) => {
    // You can add custom logic here
    console.error('Authentication error:', error)
  },
}
