export const FACILITIES = [
  {
    id: 'austin-north',
    name: 'Austin North',
    address: '4821 N Lamar Blvd, Austin, TX',
    units: 520,
    occupied: 489,
    monthlyRevenue: 78400,
    delinquent: 2,
  },
  {
    id: 'round-rock',
    name: 'Round Rock',
    address: '1105 Commerce Dr, Round Rock, TX',
    units: 480,
    occupied: 422,
    monthlyRevenue: 67200,
    delinquent: 1,
  },
  {
    id: 'cedar-park',
    name: 'Cedar Park',
    address: '900 E Whitestone Blvd, Cedar Park, TX',
    units: 340,
    occupied: 309,
    monthlyRevenue: 41800,
    delinquent: 1,
  },
]

export const PORTFOLIO = {
  totalUnits: 1340,
  occupancyPct: 91,
  mrr: 187400,
  delinquent: 4,
}

export const DELINQUENT_TENANTS = [
  { name: 'Robert H.', unit: 'B-214', daysLate: 12, amount: 189 },
  { name: 'Maria C.', unit: 'A-108', daysLate: 8, amount: 145 },
  { name: 'James T.', unit: 'C-315', daysLate: 5, amount: 210 },
  { name: 'Sarah W.', unit: 'B-402', daysLate: 3, amount: 165 },
]

export const UNIT_TYPES = [
  { size: '5x5', label: 'Small', price: 49, available: 8 },
  { size: '10x10', label: 'Medium', price: 129, available: 12 },
  { size: '10x15', label: 'Large', price: 169, available: 5 },
  { size: '10x20', label: 'Extra Large', price: 219, available: 3 },
]

export type ComparisonValue = boolean | null | string

export type ComparisonRow = {
  feature: string
  storable: ComparisonValue
  cubby: ComparisonValue
  ours: ComparisonValue
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  { feature: 'Cloud-native platform', storable: 'Partial', cubby: true, ours: true },
  { feature: 'Integrated payments', storable: 'Forced, opaque pricing', cubby: true, ours: 'Yes, opt-in' },
  { feature: 'Dynamic pricing', storable: 'Add-on ($$$)', cubby: true, ours: true },
  { feature: 'Data portability', storable: false, cubby: null, ours: true },
  { feature: 'Price for 500-unit facility', storable: '$400-600/mo', cubby: 'Not disclosed', ours: '$199-299/mo' },
  { feature: 'Migration support', storable: false, cubby: null, ours: 'White-glove, free' },
]

export const FEATURES = [
  {
    title: 'Multi-Site Dashboard',
    description: 'Manage all locations from one login',
    icon: 'grid' as const,
  },
  {
    title: 'Tenant Management',
    description: 'Online rentals, e-sign leases, auto-billing',
    icon: 'users' as const,
  },
  {
    title: 'Integrated Payments',
    description: 'Transparent ACH and card with no forced migration',
    icon: 'credit-card' as const,
  },
  {
    title: 'Dynamic Pricing',
    description: 'AI-driven rate recommendations, included',
    icon: 'trending-up' as const,
  },
  {
    title: 'Access Control',
    description: 'Native integrations with Noke, PTI, OpenTech',
    icon: 'key' as const,
  },
  {
    title: 'Data Portability',
    description: 'Your data, always yours. Export anytime.',
    icon: 'download' as const,
  },
]

export type FeatureIcon = (typeof FEATURES)[number]['icon']

export const MARKET_STATS = [
  { value: '$47B', label: 'US self-storage industry revenue (2026)' },
  { value: '52,000', label: 'facilities in the United States' },
  { value: '$8.56B', label: 'projected software market by 2034' },
]
