export type Tender = {
  id: string
  title: string
  entity: string
  category: 'Goods' | 'Works' | 'Services'
  status: 'Open' | 'Awarded' | 'Closed'
  deadline: string
}

export const tenders: Tender[] = [
  {
    id: 'KE-TCC-001',
    title: 'Supply and Delivery of Laptops',
    entity: 'Ministry of ICT',
    category: 'Goods',
    status: 'Open',
    deadline: '2024-08-30',
  },
  {
    id: 'KURA-RD-056',
    title: 'Construction of Nairobi Western Bypass',
    entity: 'Kenya Urban Roads Authority',
    category: 'Works',
    status: 'Awarded',
    deadline: '2024-06-15',
  },
  {
    id: 'GOK-CS-2024',
    title: 'Consultancy for National Cybersecurity Strategy',
    entity: 'Office of the President',
    category: 'Services',
    status: 'Open',
    deadline: '2024-09-15',
  },
  {
    id: 'MOH-MED-102',
    title: 'Supply of Antiretroviral Drugs',
    entity: 'Ministry of Health',
    category: 'Goods',
    status: 'Closed',
    deadline: '2024-07-20',
  },
  {
    id: 'KPLC-TR-009',
    title: 'Installation of Urban Street Lighting',
    entity: 'Kenya Power & Lighting Company',
    category: 'Works',
    status: 'Open',
    deadline: '2024-09-05',
  },
]

export const tenderAwards = [
  {
    tenderId: 'KURA-RD-056',
    awardedTo: 'China Road and Bridge Corporation',
    awardDate: '2024-07-01',
    value: 'KES 17.3B',
  },
  {
    tenderId: 'MOH-MED-101',
    awardedTo: 'Kenya Medical Supplies Authority (KEMSA)',
    awardDate: '2024-07-25',
    value: 'KES 1.2B',
  },
  {
    tenderId: 'ICTA-SFW-003',
    awardedTo: 'Safaricom PLC',
    awardDate: '2024-07-18',
    value: 'KES 450M',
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
