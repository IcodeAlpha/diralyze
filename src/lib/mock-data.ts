export type Tender = {
  id: string
  title: string
  entity: string
  entityId: string
  category: 'Goods' | 'Works' | 'Services'
  status: 'Open' | 'Awarded' | 'Closed' | 'In Progress'
  deadline: string
  source: 'Public' | 'Private' | 'NGO'
  paymentSpeed: 'Fast' | 'Average' | 'Slow'
  value?: number
  description: string
  paymentProgress?: number // Percentage from 0 to 100
}

export type Entity = {
  id: string
  name: string
  type: 'Government' | 'Corporate' | 'NGO'
  sector: string
  contractsValue: number
  onTimePayments: number
  totalContracts: number
  avgPaymentDays: number
}

export type NseStock = {
  ticker: string
  name: string
  sector: string
  price: number
  change: number
  changePercent: number
  volume: number
}

export const entities: Entity[] = [
  {
    id: 'min-ict',
    name: 'Ministry of ICT',
    type: 'Government',
    sector: 'Technology',
    contractsValue: 1200000000,
    onTimePayments: 8,
    totalContracts: 10,
    avgPaymentDays: 45,
  },
  {
    id: 'kura',
    name: 'Kenya Urban Roads Authority',
    type: 'Government',
    sector: 'Infrastructure',
    contractsValue: 25000000000,
    onTimePayments: 3,
    totalContracts: 7,
    avgPaymentDays: 110,
  },
  {
    id: 'office-pres',
    name: 'Office of the President',
    type: 'Government',
    sector: 'Security & Governance',
    contractsValue: 500000000,
    onTimePayments: 9,
    totalContracts: 12,
    avgPaymentDays: 40,
  },
  {
    id: 'safaricom',
    name: 'Safaricom PLC',
    type: 'Corporate',
    sector: 'Telecommunications',
    contractsValue: 5000000000,
    onTimePayments: 20,
    totalContracts: 20,
    avgPaymentDays: 25,
  },
  {
    id: 'kplc',
    name: 'Kenya Power & Lighting Company',
    type: 'Government',
    sector: 'Energy',
    contractsValue: 8000000000,
    onTimePayments: 5,
    totalContracts: 15,
    avgPaymentDays: 95,
  },
  {
    id: 'kcb-group',
    name: 'KCB Group',
    type: 'Corporate',
    sector: 'Finance',
    contractsValue: 300000000,
    onTimePayments: 18,
    totalContracts: 18,
    avgPaymentDays: 30,
  },
  {
    id: 'oxfam-kenya',
    name: 'Oxfam Kenya',
    type: 'NGO',
    sector: 'Humanitarian',
    contractsValue: 75000000,
    onTimePayments: 14,
    totalContracts: 16,
    avgPaymentDays: 50,
  },
]

export const tenders: Tender[] = [
  {
    id: 'KE-TCC-001',
    title: 'Supply and Delivery of Laptops for Digital Literacy Programme',
    entity: 'Ministry of ICT',
    entityId: 'min-ict',
    category: 'Goods',
    status: 'In Progress',
    deadline: '2024-08-30',
    source: 'Public',
    paymentSpeed: 'Average',
    value: 150000000,
    paymentProgress: 60,
    description:
      'The Ministry of Information, Communication and Technology invites sealed tenders for the supply and delivery of 20,000 laptop computers for the Digital Literacy Programme in public primary schools across the Republic of Kenya. The laptops must meet the specifications outlined in the tender document.',
  },
  {
    id: 'KURA-RD-056',
    title: 'Periodic Maintenance of Nairobi Western Bypass',
    entity: 'Kenya Urban Roads Authority',
    entityId: 'kura',
    category: 'Works',
    status: 'Awarded',
    deadline: '2024-06-15',
    source: 'Public',
    paymentSpeed: 'Slow',
    value: 17300000000,
    paymentProgress: 100,
    description:
      'This tender is for the periodic maintenance, including resurfacing and drainage works, for the Nairobi Western Bypass (25km). The contract period is 24 months. Bidders must be registered with the National Construction Authority (NCA 1).',
  },
  {
    id: 'GOK-CS-2024',
    title: 'Consultancy for National Cybersecurity Strategy',
    entity: 'Office of the President',
    entityId: 'office-pres',
    category: 'Services',
    status: 'Open',
    deadline: '2024-09-15',
    source: 'Public',
    paymentSpeed: 'Average',
    value: 85000000,
    description:
      'Request for Proposals (RFP) for consultancy services to develop a comprehensive 5-year National Cybersecurity Strategy for Kenya. The consultant will work with various government agencies to assess the current landscape and create a strategic roadmap.',
  },
  {
    id: 'SAF-NET-01',
    title: 'Fiber Optic Network Expansion in Tier 2 Towns',
    entity: 'Safaricom PLC',
    entityId: 'safaricom',
    category: 'Works',
    status: 'Open',
    deadline: '2024-09-20',
    source: 'Private',
    paymentSpeed: 'Fast',
    value: 800000000,
    description:
      'Safaricom PLC is seeking qualified contractors for the trenching, laying, and commissioning of 500km of fiber optic cable in Nakuru, Eldoret, and Kisumu. This project aims to enhance our 4G and 5G network capacity in these key economic hubs.',
  },
  {
    id: 'KPLC-TR-009',
    title: 'Installation of Solar Powered Street Lighting in Urban Centers',
    entity: 'Kenya Power & Lighting Company',
    entityId: 'kplc',
    category: 'Works',
    status: 'In Progress',
    deadline: '2024-09-05',
    source: 'Public',
    paymentSpeed: 'Slow',
    value: 350000000,
    paymentProgress: 25,
    description:
      'Kenya Power invites bids for the design, supply, installation, and commissioning of 5,000 units of solar-powered street lights in various urban centers as specified in the tender document. This project is part of the government initiative to promote clean energy and enhance public safety.',
  },
  {
    id: 'KCB-SEC-003',
    title: 'Provision of Cyber Security Services for Core Banking System',
    entity: 'KCB Group',
    entityId: 'kcb-group',
    category: 'Services',
    status: 'Awarded',
    deadline: '2024-07-30',
    source: 'Private',
    paymentSpeed: 'Fast',
    value: 120000000,
    paymentProgress: 100,
    description:
      'KCB Group seeks a qualified cybersecurity firm to provide 24/7 monitoring, threat intelligence, and incident response services for our core banking system across East Africa. The contract duration is 3 years.',
  },
  {
    id: 'OXF-EDU-45',
    title: 'Supply of Textbooks to Refugee Camps in Dadaab',
    entity: 'Oxfam Kenya',
    entityId: 'oxfam-kenya',
    category: 'Goods',
    status: 'Open',
    deadline: '2024-08-28',
    source: 'NGO',
    paymentSpeed: 'Average',
    value: 25000000,
    description:
      'Oxfam Kenya invites suppliers to bid for the supply and delivery of primary and secondary school textbooks to schools in the Dadaab refugee complex. The curriculum is the official Kenyan curriculum (CBC).',
  },
  {
    id: 'safaricom-cloud-services',
    title: 'Provision of Cloud Computing Services',
    entity: 'Safaricom PLC',
    entityId: 'safaricom',
    category: 'Services',
    status: 'Awarded',
    deadline: '2024-05-10',
    source: 'Private',
    paymentSpeed: 'Fast',
    value: 250000000,
    paymentProgress: 100,
    description:
      "Annual contract for provision of IaaS and PaaS cloud services to support Safaricom's internal IT operations and M-PESA platform.",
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
    color: 'hsl(var(--chart-1))',
  },
  ICT: {
    label: 'ICT',
  },
  Infrastructure: {
    label: 'Infrastructure',
  },
  Healthcare: {
    label: 'Healthcare',
  },
  Consulting: {
    label: 'Consulting',
  },
}

export const nseStocks: NseStock[] = [
  {
    ticker: 'SCOM',
    name: 'Safaricom PLC',
    sector: 'Telecommunications',
    price: 17.5,
    change: 0.25,
    changePercent: 1.45,
    volume: 12500000,
  },
  {
    ticker: 'KCB',
    name: 'KCB Group',
    sector: 'Banking',
    price: 25.0,
    change: -0.5,
    changePercent: -1.96,
    volume: 8200000,
  },
  {
    ticker: 'EABL',
    name: 'East African Breweries Ltd.',
    sector: 'Manufacturing',
    price: 130.75,
    change: 1.25,
    changePercent: 0.96,
    volume: 550000,
  },
  {
    ticker: 'EQTY',
    name: 'Equity Group Holdings',
    sector: 'Banking',
    price: 42.1,
    change: -0.15,
    changePercent: -0.36,
    volume: 11000000,
  },
  {
    ticker: 'BAMB',
    name: 'Bamburi Cement',
    sector: 'Construction',
    price: 38.0,
    change: 0.0,
    changePercent: 0.0,
    volume: 300000,
  },
]
