export type ServiceRequest = {
  id: string
  category: string
  submitted: string
  status: 'Completed' | 'In Progress' | 'Submitted' | 'Rejected'
  description: string
}

export const serviceRequests: ServiceRequest[] = [
  {
    id: 'SR-001',
    category: 'Road Maintenance',
    submitted: '2024-07-15',
    status: 'Completed',
    description: 'Pothole repair on Main Street.',
  },
  {
    id: 'SR-002',
    category: 'Waste Management',
    submitted: '2024-07-20',
    status: 'In Progress',
    description: 'Missed garbage pickup for Elm Avenue.',
  },
  {
    id: 'SR-003',
    category: 'Public Parks',
    submitted: '2024-07-22',
    status: 'In Progress',
    description: 'Broken swing at Central Park playground.',
  },
  {
    id: 'SR-004',
    category: 'Streetlights',
    submitted: '2024-07-25',
    status: 'Submitted',
    description: 'Streetlight out at the corner of Oak & Pine.',
  },
  {
    id: 'SR-005',
    category: 'Public Transit',
    submitted: '2024-07-28',
    status: 'Submitted',
    description: 'Request for new bus stop near the library.',
  },
  {
    id: 'SR-006',
    category: 'Water Services',
    submitted: '2024-07-18',
    status: 'Completed',
    description: 'Low water pressure reported in the north district.',
  },
  {
    id: 'SR-007',
    category: 'Zoning',
    submitted: '2024-07-10',
    status: 'Rejected',
    description: 'Permit application for a new deck.',
  },
]

export const spendingData = [
  { name: 'Infrastructure', budget: 4000, fill: 'var(--color-chart-1)' },
  { name: 'Healthcare', budget: 3000, fill: 'var(--color-chart-2)' },
  { name: 'Education', budget: 2800, fill: 'var(--color-chart-3)' },
  { name: 'Public Safety', budget: 2000, fill: 'var(--color-chart-4)' },
  { name: 'Admin & Other', budget: 1890, fill: 'var(--color-chart-5)' },
]

export const chartConfig = {
  budget: {
    label: 'Budget (in millions)',
  },
  Infrastructure: {
    label: 'Infrastructure',
    color: 'hsl(var(--chart-1))',
  },
  Healthcare: {
    label: 'Healthcare',
    color: 'hsl(var(--chart-2))',
  },
  Education: {
    label: 'Education',
    color: 'hsl(var(--chart-3))',
  },
  'Public Safety': {
    label: 'Public Safety',
    color: 'hsl(var(--chart-4))',
  },
  'Admin & Other': {
    label: 'Admin & Other',
    color: 'hsl(var(--chart-5))',
  },
}
