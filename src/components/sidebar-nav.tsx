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
    label: 'Spending',
  },
  {
    href: '/feedback',
    icon: MessageSquare,
    label: 'Feedback',
  },
  {
    href: '/policy-summarizer',
    icon: FileText,
    label: 'Policy Summarizer',
  },
  {
    href: '/response-suggestions',
    icon: Bot,
    label: 'Response Suggestions',
  },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} legacyBehavior passHref>
            <SidebarMenuButton
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
