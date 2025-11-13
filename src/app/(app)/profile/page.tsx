'use client'

import { useState, useEffect } from 'react'
import { doc, setDoc } from 'firebase/firestore'
import { useUser, useFirestore, useDoc } from '@/firebase'
import { PageHeader } from '@/components/page-header'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import { Loader2, Save } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function ProfilePage() {
  const { user } = useUser()
  const firestore = useFirestore()
  const { toast } = useToast()

  const userProfileRef = user ? doc(firestore, 'users', user.uid) : null
  const { data: userProfile, loading: profileLoading } = useDoc(userProfileRef)

  const [businessDescription, setBusinessDescription] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (userProfile?.businessDescription) {
      setBusinessDescription(userProfile.businessDescription)
    }
  }, [userProfile])
  
  const handleSave = async () => {
    if (!userProfileRef) return
    setIsSaving(true)
    try {
      await setDoc(userProfileRef, { businessDescription }, { merge: true })
      toast({
        title: 'Success!',
        description: 'Your business profile has been updated.',
      })
    } catch (error) {
      console.error('Failed to save profile:', error)
      toast({
        title: 'Error',
        description: 'Could not save your profile. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Business Profile"
        description="Manage your account and AI matching settings."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={user?.photoURL ?? undefined} />
                  <AvatarFallback>
                    {user?.displayName?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg">{user?.displayName}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>AI Business Profile</CardTitle>
              <CardDescription>
                This description is used by our AI to find the most relevant tender opportunities for your business. Be as detailed as possible.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="business-description">
                  Business Description
                </Label>
                <Textarea
                  id="business-description"
                  rows={8}
                  placeholder="e.g., We are a Nairobi-based software development firm specializing in building custom ERP solutions for the manufacturing sector. We have expertise in cloud migration, data analytics, and mobile application development..."
                  value={businessDescription}
                  onChange={(e) => setBusinessDescription(e.target.value)}
                  disabled={profileLoading}
                />
              </div>
              <Button onClick={handleSave} disabled={isSaving || profileLoading}>
                {isSaving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                Save Profile
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
