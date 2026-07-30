import { Check, CreditCard, Download, Play, RefreshCw, X } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from '../components/motion'
import { DiscordIcon } from '../components/icons'

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.22em] text-accent">
      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-glow-accent-sm" />
      {children}
    </span>
  )
}

export function SectionHead({
  eyebrow,
  title,
  children,
  id,
}: {
  eyebrow: string
  title: string
  children?: React.ReactNode
  id?: string
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-[660px] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mb-3.5 mt-[18px] text-[clamp(30px,4.4vw,48px)]">
        {title}
      </h2>
      {children && <p className="text-lg text-textSecondary">{children}</p>}
    </Reveal>
  )
}

const STATUS_ROWS = [
  { name: 'Tool A', pill: 'Undetected', cls: 'bg-accent text-black' },
  { name: 'Tool B', pill: 'Own risk', cls: 'bg-orange/15 text-orange border border-orange/30' },
  { name: 'Tool C', pill: 'Detected', cls: 'bg-red text-white' },
]

const LIFECYCLE = [
  { label: 'install', icon: Download, on: true },
  { label: 'update', icon: RefreshCw, on: true },
  { label: 'launch', icon: Play, on: false },
  { label: 'close', icon: X, on: false },
]

const CATS = ['Automation', 'Cheats', 'Companion bots', 'Calculators', 'Utilities', '+ more']

const CHANGELOG = [
  { v: 'v1.4.2', txt: 'Stability fixes', when: 'today' },
  { v: 'v1.4.0', txt: 'New farm loop', when: '3d' },
  { v: 'v1.3.7', txt: 'Detection tuning', when: '1w' },
]

const CELL_COUNT = 6

/**
 * One bento cell. Dividers are computed from the index rather than nth-child
 * variants so the single-column and two-column grids both end without a
 * dangling edge.
 */
function Cell({
  visual,
  label,
  children,
  tail,
  index,
}: {
  visual: React.ReactNode
  label: string
  children: React.ReactNode
  tail: string
  index: number
}) {
  const lastRowStart = CELL_COUNT - (CELL_COUNT % 2 === 0 ? 2 : 1)
  const rules = [
    // right divider on the left column only, once the grid is two-up
    index % 2 === 0 ? 'md:border-r md:border-white/[0.07]' : '',
    // bottom divider everywhere except the final row of the active layout
    index === CELL_COUNT - 1 ? '' : 'border-b border-white/[0.07]',
    index >= lastRowStart ? 'md:border-b-0' : '',
  ]

  return (
    <RevealItem className={`flex flex-col transition-colors hover:bg-accent/[0.02] ${rules.join(' ')}`}>
      <div className="flex h-[186px] items-center justify-center overflow-hidden border-b border-white/[0.07] p-5">
        {visual}
      </div>
      <div className="px-6 pb-7 pt-6">
        <span className="mb-3.5 block font-mono text-[11px] uppercase tracking-[0.19em] text-textMuted">{label}</span>
        <h3 className="text-[clamp(19px,2.2vw,23px)] font-bold leading-[1.32] text-white/95">
          {children} <span className="text-white/[0.42]">{tail}</span>
        </h3>
      </div>
    </RevealItem>
  )
}

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className="py-20 md:py-[104px]">
      <div className="wrap">
        <SectionHead eyebrow="Features" title="A hub, not another loader" id="features-heading">
          Nyx is built to carry a catalog that keeps growing — with the thing that actually matters kept in plain
          sight for people who already know what they are doing.
        </SectionHead>

        <Reveal className="overflow-hidden rounded-xl3 border border-white/[0.07] bg-white/[0.012]">
          {/* banner — the animated bar wall from redENGINE's "Designed to Deliver" */}
          <div className="relative flex h-[210px] items-center justify-center overflow-hidden border-b border-white/[0.07]">
            <div aria-hidden="true" className="absolute inset-0 flex gap-1.5 px-1 opacity-85">
              {Array.from({ length: 30 }).map((_, i) => (
                <i
                  key={i}
                  className="flex-1 origin-center animate-eq rounded-sm"
                  style={{
                    background:
                      i % 4 === 0
                        ? 'linear-gradient(180deg, rgba(156,212,91,0.28), transparent)'
                        : i % 7 === 0
                          ? 'linear-gradient(180deg, rgba(180,227,125,0.7), rgba(63,99,33,0.08))'
                          : 'linear-gradient(180deg, rgba(156,212,91,0.55), rgba(63,99,33,0.06))',
                    animationDuration: i % 3 === 0 ? '4.2s' : i % 4 === 0 ? '2.8s' : '3.4s',
                    animationDelay: i % 5 === 0 ? '-1.6s' : i % 7 === 0 ? '-2.4s' : '0s',
                  }}
                />
              ))}
            </div>
            <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-b from-black/[0.42] to-black/[0.72]" />
            <h2 className="relative z-[2] px-5 text-center text-[clamp(28px,4.4vw,46px)]">Built to deliver</h2>
          </div>

          <RevealGroup className="grid grid-cols-1 md:grid-cols-2">
            <Cell
              index={0}              label="Detection status"
              tail="No finding out afterwards."
              visual={
                <div className="flex w-full max-w-[280px] flex-col gap-2.5">
                  {STATUS_ROWS.map((r) => (
                    <div
                      key={r.name}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-elevated px-3 py-2.5 text-[12.5px] font-semibold text-textSecondary"
                    >
                      <span className="h-[22px] w-[22px] shrink-0 rounded-[7px] bg-elevated2" />
                      {r.name}
                      <span className={`ml-auto rounded-pill px-2.5 py-1 text-[10.5px] font-bold ${r.cls}`}>
                        {r.pill}
                      </span>
                    </div>
                  ))}
                </div>
              }
            >
              Every tool carries its own status, visible before you launch it.
            </Cell>

            <Cell
              index={1}              label="Full lifecycle"
              tail="You just click."
              visual={
                <div className="flex w-full max-w-[340px] items-center">
                  {LIFECYCLE.map((s, i) => (
                    <div key={s.label} className="relative flex flex-1 flex-col items-center gap-2">
                      <span
                        className={`absolute top-[17px] h-px bg-white/[0.08] ${
                          i === 0 ? 'left-1/2 right-0' : i === LIFECYCLE.length - 1 ? 'left-0 right-1/2' : 'inset-x-0'
                        }`}
                      />
                      <span
                        className={`relative z-[2] flex h-[34px] w-[34px] items-center justify-center rounded-full border ${
                          s.on
                            ? 'border-accent bg-accentSoft text-accent shadow-glow-accent-sm'
                            : 'border-white/[0.08] bg-elevated text-textMuted'
                        }`}
                      >
                        <s.icon className={`h-4 w-4 ${s.label === 'launch' ? 'fill-current' : ''}`} />
                      </span>
                      <span
                        className={`font-mono text-[9.5px] uppercase tracking-[0.1em] ${
                          s.on ? 'text-accent' : 'text-textDisabled'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              }
            >
              Installs, updates, launches and closes each tool with live progress on screen.
            </Cell>

            <Cell
              index={2}              label="Multi-category"
              tail="Not a single-product loader."
              visual={
                <div className="flex max-w-[300px] flex-wrap justify-center gap-2">
                  {CATS.map((c, i) => (
                    <span
                      key={c}
                      className={`rounded-pill border px-3.5 py-1.5 text-xs font-semibold ${
                        i === 0
                          ? 'border-accent/30 bg-accentSoft text-accent'
                          : 'border-white/[0.08] bg-elevated text-textSecondary'
                      }`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              }
            >
              A deliberately mixed catalog behind one sign-in and one launcher.
            </Cell>

            <Cell
              index={3}              label="One sign-in"
              tail="No form to fill in."
              visual={
                <div className="flex flex-col items-center gap-3">
                  <span className="inline-flex items-center gap-2.5 rounded-xl bg-discord px-5 py-3 text-[13px] font-bold text-white shadow-[0_12px_30px_-14px_rgba(88,101,242,0.9)]">
                    <DiscordIcon className="h-[17px] w-[17px]" />
                    Continue with Discord
                  </span>
                  <span className="font-mono text-[10.5px] tracking-wide text-textDisabled">no email · no password</span>
                </div>
              }
            >
              Sign in with Discord and you are in — the same account unlocks everything you own.
            </Cell>

            <Cell
              index={4}              label="Changelog & alerts"
              tail="You know what changed."
              visual={
                <div className="flex w-full max-w-[290px] flex-col gap-2">
                  {CHANGELOG.map((e) => (
                    <div
                      key={e.v}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-elevated px-3 py-2.5"
                    >
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-accent">{e.v}</span>
                      <span className="truncate text-[11.5px] text-textMuted">{e.txt}</span>
                      <span className="ml-auto shrink-0 font-mono text-[10px] text-textDisabled">{e.when}</span>
                    </div>
                  ))}
                </div>
              }
            >
              Per-tool changelog and account notifications, fetched live.
            </Cell>

            <Cell
              index={5}              label="Access & billing"
              tail="Crypto is planned, not shipped."
              visual={
                <div className="flex w-full max-w-[280px] flex-col gap-2.5">
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-elevated px-3.5 py-3 text-[12.5px] font-semibold text-textSecondary">
                    <CreditCard className="h-[17px] w-[17px] shrink-0 text-accent" />
                    Mercado Pago
                    <span className="ml-auto rounded-pill bg-accent px-2.5 py-1 text-[10.5px] font-bold text-black">
                      Live
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-elevated px-3.5 py-3 text-[12.5px] font-semibold text-textSecondary opacity-55">
                    <CreditCard className="h-[17px] w-[17px] shrink-0 text-textMuted" />
                    Crypto
                    <span className="ml-auto rounded-pill border border-white/[0.08] bg-white/[0.08] px-2.5 py-1 text-[10.5px] font-bold text-white/60">
                      Planned
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-elevated px-3.5 py-3 text-[12.5px] font-semibold text-textSecondary">
                    <Check className="h-[17px] w-[17px] shrink-0 text-accent" />
                    Freemium tier
                    <span className="ml-auto rounded-pill bg-accent px-2.5 py-1 text-[10.5px] font-bold text-black">
                      Free
                    </span>
                  </div>
                </div>
              }
            >
              Per-tool subscriptions, with a free tier where it makes sense.
            </Cell>
          </RevealGroup>
        </Reveal>
      </div>
    </section>
  )
}
