'use client'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Logo } from '@/components/logo'
import { FcGoogle } from 'react-icons/fc'
import { useFirebaseAuth } from '@/hooks/use-firebase-auth'

export default function SignupPage() {
  const { signInWithGoogle } = useFirebaseAuth()

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Logo className="mx-auto mb-4" />
          <CardTitle>Create Your DiraLyze Account</CardTitle>
          <CardDescription>
            Join now to access AI-powered tender matching and market intelligence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            className="w-full"
            onClick={signInWithGoogle}
          >
            <FcGoogle className="mr-2 h-5 w-5" />
            Sign up with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
