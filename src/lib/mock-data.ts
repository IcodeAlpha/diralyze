export type ServiceRequest = {
  id: string
  category: string
  submitted: string
  status: 'Resolved' | 'In Progress' | 'New' | 'On Hold'
  description: string
}

export const serviceRequests: ServiceRequest[] = [
  {
    id: 'TKT-001',
    category: 'Billing Inquiry',
    submitted: '2024-07-15',
    status: 'Resolved',
    description: 'Question about the latest invoice charges.',
  },
  {
    id: 'TKT-002',
    category: 'Technical Support',
    submitted: '2024-07-20',
    status: 'In Progress',
    description: 'API integration is failing with a 401 error.',
  },
  {
    id: 'TKT-003',
    category: 'Feature Request',
    submitted: '2024-07-22',
    status: 'In Progress',
    description: 'Request to add CSV export to the dashboard.',
  },
  {
    id: 'TKT-004',
    category: 'Account Management',
    submitted: '2024-07-25',
    status: 'New',
    description: 'Needs to add 5 new user seats to their plan.',
  },
  {
    id: 'TKT-005',
    category: 'General Inquiry',
    submitted: '2024-07-28',
    status: 'New',
    description: 'Wants to schedule a training session for their team.',
  },
  {
    id: 'TKT-006',
    category: 'Billing Inquiry',
    submitted: '2024-07-18',
    status: 'Resolved',
    description: 'Discrepancy found in usage report vs. invoice.',
  },
  {
    id: 'TKT-007',
    category: 'Technical Support',
    submitted: '2024-07-10',
    status: 'On Hold',
    description: 'Waiting for client to provide error logs.',
  },
]

export const spendingData = [
  { name: 'FinTech', budget: 4000, fill: 'var(--color-chart-1)' },
  { name: 'HealthTech', budget: 3000, fill: 'var(--color-chart-2)' },
  { name: 'EdTech', budget: 2800, fill: 'var(--color-chart-3)' },
  { name: 'MarTech', budget: 2000, fill: 'var(--color-chart-4)' },
  { name: 'Other', budget: 1890, fill: 'var(--color-chart-5)' },
]

export const chartConfig = {
  budget: {
    label: 'Investment (in millions)',
  },
  FinTech: {
    label: 'FinTech',
    color: 'hsl(var(--chart-1))',
  },
  HealthTech: {
    label: 'HealthTech',
    color: 'hsl(var(--chart-2))',
  },
  EdTech: {
    label: 'EdTech',
    color: 'hsl(var(--chart-3))',
  },
  MarTech: {
    label: 'MarTech',
    color: 'hsl(var(--chart-4))',
  },
  Other: {
    label: 'Other',
    color: 'hsl(var(--chart-5))',
  },
}
