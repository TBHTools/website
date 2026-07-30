import type { Product, ToolStatus } from './api'

export const STATUS_LABEL: Record<ToolStatus, string> = {
  working: 'Undetected',
  testing: 'Own risk',
  disabled: 'Detected',
}

/** Pill classes mirroring the launcher's Badge variants. */
export const STATUS_PILL: Record<ToolStatus, string> = {
  working: 'bg-accent text-black',
  testing: 'bg-orange/15 text-orange border border-orange/30',
  disabled: 'bg-red text-white',
}

export interface Licence {
  /** Whole days left, floored at zero. */
  daysLeft: number
  /** Fraction of the window still unused, 0–1, for progress bars. */
  fraction: number
  expired: boolean
  label: string
}

/**
 * Time left on a licence. `windowDays` is how long the purchased window was,
 * used only to scale the progress bar — the countdown itself comes from
 * `access_expires_at`, which is the backend's source of truth.
 */
export function licenceFor(expiresAt: string | null, windowDays = 30, now = Date.now()): Licence | null {
  if (!expiresAt) return null

  const end = new Date(expiresAt).getTime()
  if (!Number.isFinite(end)) return null

  const msLeft = end - now
  const daysLeft = Math.max(0, Math.floor(msLeft / 86_400_000))
  const expired = msLeft <= 0
  const fraction = Math.max(0, Math.min(1, msLeft / (windowDays * 86_400_000)))

  let label: string
  if (expired) label = 'Expired'
  else if (daysLeft === 0) label = 'Less than a day left'
  else if (daysLeft === 1) label = '1 day left'
  else label = `${daysLeft} days left`

  return { daysLeft, fraction, expired, label }
}

export function isOwned(product: Product, now = Date.now()): boolean {
  if (product.freemium) return true
  if (!product.access_expires_at) return false
  return new Date(product.access_expires_at).getTime() > now
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  if (!Number.isFinite(d.getTime())) return '—'
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
