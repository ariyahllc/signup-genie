// Sample event + pricing data from the design handoff (README "Discover events"
// sample list and "Pricing" table). Mock data — replaced by a real backend later.

export type Category = 'ENVIRONMENT' | 'COMMUNITY' | 'FUNDRAISER'

export type SampleEvent = {
  slug: string
  title: string
  category: Category
  where: string
  when: string
  spots: string
  thumb: string // 140deg two-stop muted gradient
}

export const SAMPLE_EVENTS: SampleEvent[] = [
  {
    slug: 'beach-cleanup-morning',
    title: 'Beach Cleanup Morning',
    category: 'ENVIRONMENT',
    where: 'Bayshore Pier',
    when: 'Sat 8:00 AM',
    spots: '6 spots',
    thumb: 'linear-gradient(140deg,#1E4D3A,#0F1512)',
  },
  {
    slug: 'food-bank-sorting',
    title: 'Food Bank Sorting',
    category: 'COMMUNITY',
    where: 'Downtown Hub',
    when: 'Sun 1:00 PM',
    spots: '12 spots',
    thumb: 'linear-gradient(140deg,#9A6A2F,#5A3A18)',
  },
  {
    slug: 'sonshine-cove-vbs',
    title: 'Sonshine Cove VBS',
    category: 'FUNDRAISER',
    where: 'Cove Church',
    when: 'Jul 22–26',
    spots: '$5,240 of $8,000',
    thumb: 'linear-gradient(140deg,#274036,#17211C)',
  },
  {
    slug: 'park-tree-planting',
    title: 'Park Tree Planting',
    category: 'ENVIRONMENT',
    where: 'Willow Park',
    when: 'Sat 10:00 AM',
    spots: '20 spots',
    thumb: 'linear-gradient(140deg,#2E6A50,#1E4D3A)',
  },
  {
    slug: 'senior-center-lunch',
    title: 'Senior Center Lunch',
    category: 'COMMUNITY',
    where: 'Maple Center',
    when: 'Fri 12:00 PM',
    spots: '4 spots',
    thumb: 'linear-gradient(140deg,#7A4A5A,#4A2A38)',
  },
  {
    slug: 'shelter-supply-drive',
    title: 'Shelter Supply Drive',
    category: 'FUNDRAISER',
    where: 'Eastside',
    when: 'Ongoing',
    spots: '$1,800 of $3,000',
    thumb: 'linear-gradient(140deg,#46395A,#7A4A5A)',
  },
]

// ---- Event detail / shift / share mock data (README Views 3, 5, 10) ----
// Keyed by slug; the prototype only fleshes out Sonshine Cove VBS, so other
// slugs fall back to it via getEventDetail().

export type WayToHelp = { label: string; dot: string }

export type EventDetail = {
  slug: string
  category: Category
  title: string // full Newsreader 38 hero title
  description: string
  tags: string[] // tag pills e.g. FUNDRAISER, VOLUNTEERS NEEDED
  when: string // calendar row "July 22–26 · 9:00 AM–12:00 PM"
  location: string // map-pin row
  raisedLabel: string // "$5,240"
  goalLabel: string // "of $8,000"
  progress: number // 0–100
  waysToHelp: WayToHelp[]
}

const SONSHINE_DETAIL: EventDetail = {
  slug: 'sonshine-cove-vbs',
  category: 'FUNDRAISER',
  title: 'Sonshine Cove Vacation Bible School',
  description:
    "A joyful week of crafts, songs and games for 120 kids. Sponsor a child's spot or lend a hand — every bit keeps the week free for families in Bayshore.",
  tags: ['FUNDRAISER', 'VOLUNTEERS NEEDED'],
  when: 'July 22–26 · 9:00 AM–12:00 PM',
  location: 'Cove Community Church, Bayshore',
  raisedLabel: '$5,240',
  goalLabel: 'of $8,000',
  progress: 66,
  waysToHelp: [
    { label: 'Craft station helper', dot: '#7BA68A' },
    { label: 'Snack & hospitality', dot: '#F5D58F' },
  ],
}

const EVENT_DETAILS: Record<string, EventDetail> = {
  'sonshine-cove-vbs': SONSHINE_DETAIL,
}

export function getEventDetail(slug?: string): EventDetail {
  return (slug && EVENT_DETAILS[slug]) || SONSHINE_DETAIL
}

// ---- Share screen: the just-published event record (README View 10) ----
export type ShareEvent = {
  slug: string
  title: string
  meta: string // date · time · location
  roles: string
  count: string
  donations: string
  reminders: string
}

export const SHARE_EVENT: ShareEvent = {
  slug: 'sonshine-cove-vbs',
  title: 'Sonshine Cove VBS',
  meta: 'Jul 22–26  ·  9:00 AM–12:00 PM  ·  Cove Community Church, Bayshore',
  roles: 'Craft, Snack, Cleanup',
  count: '11–20',
  donations: 'Pick-your-own',
  reminders: 'Email',
}

export type Tier = {
  name: string
  tagline: string
  monthly: string
  annual: string
  sub: string
  cta: string
  featured?: boolean
  features: string[]
}

export const TIERS: Tier[] = [
  {
    name: 'Individual',
    tagline: 'Volunteers & one-off organizers',
    monthly: '$0',
    annual: '$0',
    sub: 'forever',
    cta: 'Get started',
    features: [
      '1 active event',
      'Unlimited volunteer sign-ups',
      'Shareable link + QR',
      'Email reminders',
    ],
  },
  {
    name: 'Small business',
    tagline: 'Clubs, churches & local nonprofits',
    monthly: '$19',
    annual: '$15',
    sub: '/mo',
    cta: 'Start 14-day trial',
    featured: true,
    features: [
      '10 active events',
      'AI event builder',
      'QR + social sharing',
      'WhatsApp & SMS reminders',
      'Collect donations (Stripe / Zelle)',
    ],
  },
  {
    name: 'Large',
    tagline: 'Multi-team organizations',
    monthly: '$49',
    annual: '$39',
    sub: '/mo',
    cta: 'Start 14-day trial',
    features: [
      'Unlimited events',
      'Team roles & permissions',
      'Custom branding',
      'Insights & analytics',
      'Reduced 1.5% processing fee',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'Districts, franchises & national orgs',
    monthly: 'Custom',
    annual: 'Custom',
    sub: '',
    cta: 'Contact sales',
    features: [
      'SSO & SCIM',
      'Dedicated success manager',
      'API & webhooks',
      'Custom contract & SLA',
      'Lowest processing fees',
    ],
  },
]
