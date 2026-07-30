import type { Plan, Product } from '../lib/api'

// Sample data for the dashboard preview. It is only used when the app has no
// bearer token, and every screen that renders it shows a "preview data" notice.
// The shapes match `/api/products` so the real fetch drops straight in.

function daysFromNow(days: number): string {
  return new Date(Date.now() + days * 86_400_000).toISOString()
}

export const DEMO_OWNED: Product[] = [
  {
    id: 'tbh-tools',
    name: 'TBH Tools',
    tagline: 'Automation for Task Bar Hero',
    description:
      'Crafts items on its own, farms stages on a loop and optimises for Gold or EXP while you are away.',
    status: 'working',
    category: 'Automation',
    icon_url: null,
    freemium: false,
    current_version: '1.4.2',
    updated_at: daysFromNow(-2),
    access_expires_at: daysFromNow(23),
  },
]

export const DEMO_CATALOG: Product[] = [
  {
    id: 'cheats',
    name: 'Cheats & loaders',
    tagline: 'Category on the way',
    description: null,
    status: 'testing',
    category: 'Cheats',
    icon_url: null,
    freemium: false,
    current_version: null,
    updated_at: daysFromNow(-9),
    access_expires_at: null,
  },
  {
    id: 'companion-bots',
    name: 'Companion bots',
    tagline: 'Category on the way',
    description: null,
    status: 'testing',
    category: 'Bots',
    icon_url: null,
    freemium: false,
    current_version: null,
    updated_at: daysFromNow(-14),
    access_expires_at: null,
  },
  {
    id: 'calculators',
    name: 'Calculators & utilities',
    tagline: 'Several land on the free tier',
    description: null,
    status: 'working',
    category: 'Utilities',
    icon_url: null,
    freemium: true,
    current_version: null,
    updated_at: daysFromNow(-5),
    access_expires_at: null,
  },
]

/** Mirrors the shape of `/api/payment/plans`; used if that fetch fails. */
export const FALLBACK_PLANS: Plan[] = [
  {
    id: 'pro',
    label: 'Pro',
    days: 30,
    price: '49.90',
    description: '30 days · best price per day',
  },
]
