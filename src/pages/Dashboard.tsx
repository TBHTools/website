import { motion } from 'framer-motion'
import {
  Boxes,
  Check,
  Clock,
  Download,
  Gamepad2,
  Info,
  Lock,
  LogOut,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { RevealGroup, RevealItem } from '../components/motion'
import { DISCORD_INVITE } from '../data/content'
import { DEMO_CATALOG, DEMO_OWNED, FALLBACK_PLANS } from '../data/demo'
import { fetchPlans, fetchProducts, formatPrice, type Plan, type Product } from '../lib/api'
import { STATUS_LABEL, STATUS_PILL, formatDate, isOwned, licenceFor } from '../lib/licence'
import { useSession } from '../lib/session'

function StatusPill({ status }: { status: Product['status'] }) {
  return (
    <span className={`shrink-0 rounded-pill px-2.5 py-1 text-[10.5px] font-bold ${STATUS_PILL[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  )
}

function Thumb({ product }: { product: Product }) {
  if (product.icon_url) {
    return <img src={product.icon_url} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
  }
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-elevated2 text-white/30">
      <Gamepad2 className="h-6 w-6" />
    </div>
  )
}

/** Licence countdown with the remaining-time bar. */
function LicenceMeter({ product }: { product: Product }) {
  const licence = licenceFor(product.access_expires_at)

  if (product.freemium && !licence) {
    return (
      <div className="flex items-center gap-2 text-[12.5px] font-semibold text-accent">
        <Sparkles className="h-3.5 w-3.5" />
        Free tier — no licence needed
      </div>
    )
  }

  if (!licence) return null

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.1em]">
        <span className={licence.expired ? 'text-red' : 'text-textMuted'}>
          <Clock className="mr-1.5 inline h-3 w-3" />
          {licence.label}
        </span>
        <span className="text-textDisabled">until {formatDate(product.access_expires_at!)}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-pill bg-white/[0.07]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.round(licence.fraction * 100)}%` }}
          transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          className={`h-full rounded-pill ${
            licence.expired
              ? 'bg-red'
              : licence.daysLeft <= 5
                ? 'bg-orange'
                : 'bg-gradient-to-r from-accentDeep to-accent shadow-glow-accent-sm'
          }`}
        />
      </div>
    </div>
  )
}

export function Dashboard() {
  const { session, signOut } = useSession()
  const navigate = useNavigate()
  const [products, setProducts] = useState<Product[] | null>(null)
  const [plans, setPlans] = useState<Plan[]>(FALLBACK_PLANS)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (!session) navigate('/login', { replace: true })
  }, [session, navigate])

  useEffect(() => {
    let alive = true
    fetchPlans()
      .then((p) => alive && p.length && setPlans(p))
      .catch(() => {
        // public endpoint failed — the fallback plan shape stays on screen
      })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    let alive = true
    if (!session?.token) {
      setProducts([...DEMO_OWNED, ...DEMO_CATALOG])
      setLive(false)
      return
    }
    fetchProducts(session.token)
      .then((p) => {
        if (!alive) return
        setProducts(p)
        setLive(true)
      })
      .catch(() => {
        if (!alive) return
        setProducts([...DEMO_OWNED, ...DEMO_CATALOG])
        setLive(false)
      })
    return () => {
      alive = false
    }
  }, [session])

  const owned = useMemo(() => (products ?? []).filter((p) => isOwned(p)), [products])
  const market = useMemo(() => (products ?? []).filter((p) => !isOwned(p)), [products])
  // The download is gated behind a paid licence, so freemium alone does not unlock it.
  const hasPaidLicence = owned.some((p) => !p.freemium && licenceFor(p.access_expires_at)?.expired === false)

  if (!session) return null

  return (
    <main className="relative min-h-screen px-6 pb-24 pt-[110px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 blur-[90px]"
        style={{ background: 'radial-gradient(ellipse at center, rgba(156,212,91,0.16), transparent 70%)' }}
      />

      <div className="relative mx-auto w-full max-w-wrap">
        {/* ── account header ─────────────────────────────────────────────── */}
        <header className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Dashboard</span>
            <h1 className="mt-3 text-[clamp(28px,4vw,40px)]">Welcome back, {session.username}</h1>
            <p className="mt-2 text-[15px] text-textSecondary">
              {owned.length > 0
                ? `${owned.length} ${owned.length === 1 ? 'tool' : 'tools'} on your account.`
                : 'No tools on your account yet — pick one up in the market below.'}
            </p>
          </div>
          <button
            onClick={() => {
              signOut()
              navigate('/')
            }}
            className="flex items-center gap-2 rounded-pill border border-white/[0.14] bg-white/[0.06] px-4 py-2.5 text-sm font-bold transition-colors hover:bg-white/[0.1]"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </header>

        {!live && (
          <div className="mb-7 flex gap-2.5 rounded-xl border border-orange/25 bg-orange/[0.07] p-4">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            <p className="text-[13px] leading-relaxed text-orange/90">
              <b className="font-semibold">Preview data.</b> The product API needs a bearer token this web client
              cannot mint yet, so the licences and market below are sample entries. Everything renders from the real
              response shape, so wiring auth turns this live without UI changes.
            </p>
          </div>
        )}

        {/* ── download, gated on an active paid licence ──────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
          aria-labelledby="download-heading"
          className={`mb-12 overflow-hidden rounded-xl3 border p-7 md:p-8 ${
            hasPaidLicence
              ? 'border-accent/30 bg-[linear-gradient(135deg,rgba(156,212,91,0.16),rgba(255,255,255,0.02)_60%)]'
              : 'border-white/[0.08] bg-white/[0.025]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[540px]">
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    hasPaidLicence ? 'bg-accent text-black' : 'bg-white/[0.06] text-textMuted'
                  }`}
                >
                  {hasPaidLicence ? <Download className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                </span>
                <h2 id="download-heading" className="text-[22px]">
                  {hasPaidLicence ? 'Launcher unlocked' : 'Launcher locked'}
                </h2>
              </div>
              <p className="text-[15px] text-textSecondary">
                {hasPaidLicence
                  ? 'Your account has an active licence, so the Windows build is yours to install. Sign in inside the launcher with the same Discord account.'
                  : 'Nyx is not a public download. Take a plan on any tool below and the Windows build unlocks here straight away.'}
              </p>
            </div>

            {hasPaidLicence ? (
              <a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noopener noreferrer"
                className="shine flex items-center gap-2.5 rounded-pill bg-accent px-6 py-3.5 text-[15px] font-bold text-black transition-all hover:-translate-y-0.5 hover:bg-accentLight"
              >
                <Download className="h-[17px] w-[17px]" />
                Download for Windows
              </a>
            ) : (
              <a
                href="#market"
                className="flex items-center gap-2.5 rounded-pill border border-white/[0.14] bg-white/[0.06] px-6 py-3.5 text-[15px] font-bold transition-colors hover:bg-white/[0.1]"
              >
                <ShoppingBag className="h-[17px] w-[17px]" />
                Browse the market
              </a>
            )}
          </div>
        </motion.section>

        {/* ── licences ───────────────────────────────────────────────────── */}
        <section aria-labelledby="licences-heading" className="mb-14">
          <div className="mb-5 flex items-center gap-2.5">
            <Boxes className="h-[18px] w-[18px] text-accent" />
            <h2 id="licences-heading" className="text-[22px]">
              Your tools
            </h2>
          </div>

          {owned.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-white/[0.14] p-7 text-sm text-textMuted">
              Nothing here yet. Whatever you subscribe to shows up on this shelf with its licence countdown.
            </p>
          ) : (
            <RevealGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {owned.map((p) => (
                <RevealItem key={p.id}>
                  <article className="flex h-full flex-col gap-4 rounded-2xl border border-white/[0.08] bg-elevated p-5 transition-colors hover:border-accent/30">
                    <div className="flex items-start gap-3.5">
                      <Thumb product={p} />
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold">{p.name}</h3>
                          <StatusPill status={p.status} />
                          {p.freemium && (
                            <span className="rounded-pill border border-white/[0.14] px-2 py-0.5 text-[10px] font-medium text-white/50">
                              Free tier
                            </span>
                          )}
                        </div>
                        {p.tagline && <p className="text-xs text-textMuted">{p.tagline}</p>}
                      </div>
                      <span className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-accent">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                        Owned
                      </span>
                    </div>

                    <LicenceMeter product={p} />

                    <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-3.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-textDisabled">
                      <span>{p.current_version ? `v${p.current_version}` : 'not installed'}</span>
                      <span>updated {formatDate(p.updated_at)}</span>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
          )}
        </section>

        {/* ── market ─────────────────────────────────────────────────────── */}
        <section id="market" aria-labelledby="market-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="h-[18px] w-[18px] text-accent" />
              <h2 id="market-heading" className="text-[22px]">
                Market
              </h2>
            </div>
            <p className="font-mono text-[12px] text-textDisabled">
              {plans.length === 1
                ? `${plans[0].label} · R$${formatPrice(plans[0].price)} / ${plans[0].days} days`
                : `${plans.length} plans available`}
            </p>
          </div>

          <RevealGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {market.map((p) => {
              const upcoming = !p.current_version
              return (
                <RevealItem key={p.id}>
                  <article className="flex h-full flex-col gap-4 rounded-2xl border border-white/[0.08] bg-elevated p-5 transition-colors hover:border-accent/30">
                    <div className="flex items-start gap-3.5">
                      <Thumb product={p} />
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold">{p.name}</h3>
                          {upcoming ? (
                            <span className="rounded-pill border border-white/[0.14] bg-white/[0.08] px-2.5 py-1 text-[10.5px] font-bold text-white/60">
                              Coming soon
                            </span>
                          ) : (
                            <StatusPill status={p.status} />
                          )}
                        </div>
                        {p.tagline && <p className="text-xs text-textMuted">{p.tagline}</p>}
                      </div>
                    </div>

                    {p.description && <p className="text-[13px] leading-relaxed text-white/55">{p.description}</p>}

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3.5">
                      <span className="font-mono text-[11.5px] text-textDisabled">{p.category}</span>
                      {upcoming ? (
                        <span className="rounded-pill border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-xs font-bold text-textDisabled">
                          Not yet available
                        </span>
                      ) : (
                        <Link
                          to="/dashboard#market"
                          className="shine rounded-pill bg-accent px-4 py-2 text-xs font-bold text-black transition-colors hover:bg-accentLight"
                        >
                          Subscribe · R${formatPrice(plans[0].price)}
                        </Link>
                      )}
                    </div>
                  </article>
                </RevealItem>
              )
            })}
          </RevealGroup>

          <p className="mt-6 font-mono text-[12.5px] text-textDisabled">
            Checkout runs through Mercado Pago inside the launcher. Crypto is planned but not shipped.
          </p>
        </section>
      </div>
    </main>
  )
}
