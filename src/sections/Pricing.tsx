import { motion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal, RevealGroup, RevealItem, hoverLift } from '../components/motion'
import { FALLBACK_PLANS } from '../data/demo'
import { fetchPlans, formatPrice, perDay, type Plan } from '../lib/api'
import { SectionHead } from './Features'

const INCLUDED = [
  'Launcher download unlocked on your account',
  'Full access to the tool you subscribe to',
  'Install and updates handled in-app',
  'Live detection status',
  'Changelog and notifications',
  'Discord support',
]

/** English blurb built from the plan's own numbers. */
function describePlan(plan: Plan): string {
  if (plan.days >= 30) return `A full ${plan.days} days on one tool — the lowest cost per day.`
  if (plan.days >= 7) return `${plan.days} days on one tool, for a proper run at it.`
  return `${plan.days} ${plan.days === 1 ? 'day' : 'days'} on one tool — enough to try it out.`
}

/** Live plans from `/api/payment/plans`, with the last known shape as a fallback. */
function usePlans() {
  const [plans, setPlans] = useState<Plan[]>(FALLBACK_PLANS)
  const [state, setState] = useState<'loading' | 'live' | 'fallback'>('loading')

  useEffect(() => {
    let alive = true
    fetchPlans()
      .then((p) => {
        if (!alive) return
        if (p.length) setPlans(p)
        setState('live')
      })
      .catch(() => alive && setState('fallback'))
    return () => {
      alive = false
    }
  }, [])

  return { plans, state }
}

export function Pricing() {
  const { plans, state } = usePlans()

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-20 md:py-[104px]">
      <div className="wrap">
        <SectionHead eyebrow="Pricing" title="Per-tool subscription" id="pricing-heading">
          The launcher itself costs nothing — but it is not a public download. Take a plan and the build unlocks on
          your account, alongside the tool you paid for.
        </SectionHead>

        <RevealGroup
          className={`mx-auto grid gap-[18px] ${
            plans.length === 1 ? 'max-w-[460px] grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {plans.map((plan, i) => {
            const featured = i === 0
            const daily = perDay(plan.price, plan.days)
            return (
              <RevealItem key={plan.id}>
                <motion.div
                  {...hoverLift}
                  className={`glass relative flex h-full flex-col rounded-xl3 p-7 ${
                    featured
                      ? '!border-accent/30 !bg-[linear-gradient(160deg,rgba(156,212,91,0.16),rgba(63,99,33,0.06)_55%,rgba(255,255,255,0.035))] shadow-[0_34px_90px_-34px_rgba(156,212,91,0.4)]'
                      : ''
                  }`}
                >
                  {featured && plans.length > 1 && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-pill bg-accent px-3.5 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-black shadow-[0_8px_22px_-8px_rgba(156,212,91,0.3)]">
                      Most popular
                    </span>
                  )}

                  <span
                    className={`self-start rounded-pill border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] ${
                      featured
                        ? 'border-accent/30 bg-accentSoft text-accent'
                        : 'border-white/[0.08] bg-white/[0.07] text-textSecondary'
                    }`}
                  >
                    {plan.label}
                  </span>

                  {/* The backend's own `description` is a localised display
                      string, so the copy is derived from the plan shape instead
                      to keep the site in one language. */}
                  <p className="mb-5 mt-4 min-h-[40px] text-sm text-textMuted">{describePlan(plan)}</p>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-textSecondary">R$</span>
                    <span
                      className={`text-[52px] font-extrabold tracking-[-0.04em] ${featured ? 'text-accent' : 'text-white'}`}
                    >
                      {formatPrice(plan.price)}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm text-textSecondary">
                    for {plan.days} {plan.days === 1 ? 'day' : 'days'}
                  </div>
                  {daily && <div className="mt-1 font-mono text-[11.5px] text-textDisabled">≈ R${daily} / day</div>}

                  <div className="mb-3.5 mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    What you get
                  </div>
                  <ul className="mb-6 flex flex-1 flex-col gap-2.5">
                    {INCLUDED.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-textSecondary">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/login"
                    className={`shine flex items-center justify-center rounded-pill py-3.5 text-[15px] font-bold transition-colors ${
                      featured
                        ? 'bg-accent text-black hover:bg-accentLight'
                        : 'border border-white/[0.14] bg-white/[0.06] text-white hover:bg-white/[0.09]'
                    }`}
                  >
                    Sign in to subscribe
                  </Link>
                </motion.div>
              </RevealItem>
            )
          })}
        </RevealGroup>

        <Reveal className="mt-7 text-center font-mono text-[13px] leading-[1.8] text-textDisabled">
          {state === 'loading' && (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Loading live plans…
            </span>
          )}
          {state !== 'loading' && (
            <>
              Paid with <b className="font-semibold text-textSecondary">Mercado Pago</b>, crypto planned
              <br />
              Every tool carries its own access window ·{' '}
              <b className="font-semibold text-textSecondary">Freemium</b> tools need no plan
              {state === 'fallback' && (
                <>
                  <br />
                  <span className="text-orange/80">Showing the last known pricing — live plans did not load.</span>
                </>
              )}
            </>
          )}
        </Reveal>
      </div>
    </section>
  )
}
