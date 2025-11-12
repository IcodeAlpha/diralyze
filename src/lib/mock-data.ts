export type Tender = {
  id: string
  title: string
  entity: string
  category: 'Goods' | 'Works' | 'Services'
  status: 'Open' | 'Awarded' | 'Closed'
  deadline: string
  source: 'Public' | 'Private' | 'NGO'
  paymentSpeed: 'Fast' | 'Average' | 'Slow'
}

export const tenders: Tender[] = [
  {
    id: 'KE-TCC-001',
    title: 'Supply and Delivery of Laptops for Digital Literacy Programme',
    entity: 'Ministry of ICT',
    category: 'Goods',
    status: 'Open',
    deadline: '2024-08-30',
    source: 'Public',
    paymentSpeed: 'Average',
  },
  {
    id: 'KURA-RD-056',
    title: 'Periodic Maintenance of Nairobi Western Bypass',
    entity: 'Kenya Urban Roads Authority',
    category: 'Works',
    status: 'Awarded',
    deadline: '2024-06-15',
    source: 'Public',
    paymentSpeed: 'Slow',
  },
  {
    id: 'GOK-CS-2024',
    title: 'Consultancy for National Cybersecurity Strategy',
    entity: 'Office of the President',
    category: 'Services',
    status: 'Open',
    deadline: '2024-09-15',
    source: 'Public',
    paymentSpeed: 'Average',
  },
  {
    id: 'SAF-NET-01',
    title: 'Fiber Optic Network Expansion in Tier 2 Towns',
    entity: 'Safaricom PLC',
    category: 'Works',
    status: 'Open',
    deadline: '2024-09-20',
    source: 'Private',
    paymentSpeed: 'Fast',
  },
  {
    id: 'KPLC-TR-009',
    title: 'Installation of Solar Powered Street Lighting in Urban Centers',
    entity: 'Kenya Power & Lighting Company',
    category: 'Works',
    status: 'Open',
    deadline: '2024-09-05',
    source: 'Public',
    paymentSpeed: 'Slow',
  },
  {
    id: 'KCB-SEC-003',
    title: 'Provision of Cyber Security Services for Core Banking System',
    entity: 'KCB Group',
    category: 'Services',
    status: 'Closed',
    deadline: '2024-07-30',
    source: 'Private',
    paymentSpeed: 'Fast',
  },
  {
    id: 'OXF-EDU-45',
    title: 'Supply of Textbooks to Refugee Camps in Dadaab',
    entity: 'Oxfam Kenya',
    category: 'Goods',
    status: 'Open',
    deadline: '2024-08-28',
    source: 'NGO',
    paymentSpeed: 'Average',
  },
]

export type TenderAward = {
  tenderId: string
  awardedTo: string
  awardDate: string
  value: string
  sector: 'ICT' | 'Infrastructure' | 'Healthcare' | 'Consulting'
  valueKsh: number
}

export const tenderAwards: TenderAward[] = [
  {
    tenderId: 'KURA-RD-056',
    awardedTo: 'China Road and Bridge Corporation',
    awardDate: '2024-07-01',
    value: 'KES 17.3B',
    sector: 'Infrastructure',
    valueKsh: 17300,
  },
  {
    tenderId: 'MOH-MED-101',
    awardedTo: 'Kenya Medical Supplies Authority (KEMSA)',
    awardDate: '2024-07-25',
    value: 'KES 1.2B',
    sector: 'Healthcare',
    valueKsh: 1200,
  },
  {
    tenderId: 'ICTA-SFW-003',
    awardedTo: 'Safaricom PLC',
    awardDate: '2024-07-18',
    value: 'KES 450M',
    sector: 'ICT',
    valueKsh: 450,
  },
  {
    tenderId: 'TREA-FIN-004',
    awardedTo: 'Deloitte & Touche',
    awardDate: '2024-07-15',
    value: 'KES 85M',
    sector: 'Consulting',
    valueKsh: 85,
  },
]

const sectors = tenderAwards.reduce(
  (acc, award) => {
    if (!acc[award.sector]) {
      acc[award.sector] = { name: award.sector, budget: 0 }
    }
    acc[award.sector].budget += award.valueKsh
    return acc
  },
  {} as Record<string, { name: string; budget: number }>
)

export const spendingData = Object.values(sectors)

export const chartConfig = {
  budget: {
    label: 'Value (in millions KES)',
  },
  ICT: {
    label: 'ICT',
    color: 'hsl(var(--chart-1))',
  },
  Infrastructure: {
    label: 'Infrastructure',
    color: 'hsl(var(--chart-2))',
  },
  Healthcare: {
    label: 'Healthcare',
    color: 'hsl(var(--chart-3))',
  },
  Consulting: {
    label: 'Consulting',
    color: 'hsl(var(--chart-4))',
  },
}
