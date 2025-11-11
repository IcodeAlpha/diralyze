'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  PieChart,
  Bot,
} from 'lucide-react'

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar'

const navItems = [
  {
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    href: '/spending',
    icon: PieChart,
    label: 'Market Analysis',
  },
  {
    href: '/feedback',
    icon: MessageSquare,
    label: 'Client Communication',
  },
  {
    href: '/policy-summarizer',
    icon: FileText,
    label: 'Document Analyzer',
  },
  {
    href: '/response-suggestions',
    icon: Bot,
    label: 'Email Assistant',
  },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
