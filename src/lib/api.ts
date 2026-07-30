// Client for the Nyx backend that the launcher already talks to.
//
// `/api/payment/plans` is public and is fetched for real. The product and
// notification routes answer 401 without a bearer token, and no web OAuth
// callback exists yet, so anything behind auth falls back to the sample data
// in `src/data/demo.ts` and is labelled as a preview in the UI. Swap
// `VITE_API_URL` / wire a real token and these calls light up unchanged.

export const API_URL = import.meta.env.VITE_API_URL ?? 'https://api-drab-mu-13.vercel.app'

export type ToolStatus = 'working' | 'testing' | 'disabled'

export interface Plan {
  id: string
  label: string
  days: number
  price: string
  description: string
}

export interface Product {
  id: string
  name: string
  tagline: string | null
  description: string | null
  status: ToolStatus
  category: string
  icon_url: string | null
  freemium: boolean
  current_version: string | null
  updated_at: string
  /** ISO date the current licence lapses, or null when not owned. */
  access_expires_at: string | null
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

async function request<T>(path: string, token?: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  })

  if (!res.ok) {
    let detail = res.statusText
    try {
      const body = (await res.json()) as { error?: string }
      if (body.error) detail = body.error
    } catch {
      // non-JSON error body — keep the status text
    }
    throw new ApiError(detail, res.status)
  }

  return (await res.json()) as T
}

/** Public endpoint — the plans shown on the pricing section come from here. */
export async function fetchPlans(): Promise<Plan[]> {
  const data = await request<{ plans: Plan[] }>('/api/payment/plans')
  return data.plans
}

/** Requires a bearer token the web app cannot mint yet (see file header). */
export async function fetchProducts(token: string): Promise<Product[]> {
  const data = await request<{ products: Product[] }>('/api/products', token)
  return data.products
}

/** Formats a plan price the way the backend sends it: a decimal BRL string. */
export function formatPrice(price: string): string {
  const value = Number(price)
  if (!Number.isFinite(value)) return price
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/** Per-day cost, used to justify longer windows on the pricing cards. */
export function perDay(price: string, days: number): string | null {
  const value = Number(price)
  if (!Number.isFinite(value) || days <= 0) return null
  return (value / days).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
