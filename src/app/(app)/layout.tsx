import Link from 'next/link'
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { SidebarNav } from '@/components/sidebar-nav'
import { Logo } from '@/components/logo'
import { UserMenu } from '@/components/user-menu'
import { FirebaseClientProvider } from '@/firebase/client-provider'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <SidebarProvider>
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="border-sidebar-border"
        >
          <SidebarHeader>
            <Link href="/dashboard" className="block p-2">
              <Logo className="text-sidebar-primary group-data-[collapsible=icon]:hidden" />
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarNav />
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="min-h-screen">
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 sm:py-4">
            <SidebarTrigger className="sm:hidden" />
            <div className="ml-auto">
              <UserMenu />
            </div>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </FirebaseClientProvider>
  )
}
