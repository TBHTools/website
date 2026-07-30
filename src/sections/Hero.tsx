import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Bot, Calculator, Check, Gamepad2, RefreshCw, ShieldCheck, Wrench } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { LauncherMock } from '../components/LauncherMock'
import { DiscordIcon } from '../components/icons'
import { CATEGORIES, DISCORD_INVITE } from '../data/content'

const CATEGORY_ICONS = {
  gamepad: Gamepad2,
  refresh: RefreshCw,
  bot: Bot,
  calculator: Calculator,
  wrench: Wrench,
} as const

/** Decorative skeleton cards drifting behind the headline. */
function Ghost({ className }: { className: string }) {
  return (
    <div className={`absolute flex animate-float flex-col gap-2 rounded-2xl border border-white/[0.05] bg-white/[0.028] p-3.5 ${className}`}>
      <i className="block h-2.5 w-[34%] rounded bg-white/[0.06]" />
      <i className="block h-2 w-[88%] rounded bg-white/[0.06]" />
      <i className="block h-2 w-[62%] rounded bg-white/[0.06]" />
    </div>
  )
}

function FloatPill({
  className,
  icon,
  children,
  accent = false,
  delay = '0s',
}: {
  className: string
  icon: React.ReactNode
  children: React.ReactNode
  accent?: boolean
  delay?: string
}) {
  return (
    <div
      style={{ animationDelay: delay }}
      className={`absolute flex animate-float items-center gap-2.5 rounded-pill px-4 py-2.5 text-[13.5px] font-semibold shadow-lift backdrop-blur-md ${
        accent
          ? 'bg-accent text-black'
          : 'border border-white/[0.08] bg-elevated/90 text-textSecondary'
      } ${className}`}
    >
      <span className={accent ? 'text-black' : 'text-accent'}>{icon}</span>
      {children}
    </div>
  )
}

export function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end start'] })
  // Gentle parallax lift on the launcher panel as the hero scrolls away.
  const mockY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -60])
  const mockScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.97])

  return (
    <header id="top" ref={wrapRef} className="relative pt-[148px] text-center">
      {/* floating decoration — hidden until there is room beside the headline */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden xl:block">
        <Ghost className="left-[2%] top-24 w-[220px] -rotate-[4deg]" />
        <Ghost className="right-[3%] top-[78px] w-[240px] rotate-[3deg]" />
        <Ghost className="left-[3%] top-[404px] w-[200px] rotate-[5deg]" />
        <FloatPill className="left-[2%] top-[244px]" icon={<ShieldCheck className="h-4 w-4" />}>
          Live status
        </FloatPill>
        <FloatPill className="right-[1.5%] top-[392px]" icon={<RefreshCw className="h-4 w-4" />} delay="-1.1s">
          Auto-update
        </FloatPill>
        <FloatPill className="right-[5%] top-[498px]" icon={<Check className="h-4 w-4" />} accent delay="-2.2s">
          One sign-in
        </FloatPill>
      </div>

      <div className="wrap relative">
        <div className="rise mb-6 inline-flex items-center gap-2.5 rounded-pill border border-white/[0.08] bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-textSecondary backdrop-blur">
          <img src="/assets/logo-icon.png" alt="" width={24} height={24} className="h-6 w-6 rounded-[7px]" />
          Nyx Launcher for <b className="font-bold text-white">Windows</b>
        </div>

        <h1
          className="rise mb-5 text-[clamp(40px,6.6vw,78px)]"
          style={{ '--rise-delay': '100ms' } as React.CSSProperties}
        >
          <span className="text-fade">One launcher.</span>
          <br />
          <span className="text-accent-grad">All your game tools.</span>
        </h1>

        <p
          className="rise mx-auto mb-8 max-w-[640px] text-[clamp(17px,2.2vw,20px)] text-textSecondary"
          style={{ '--rise-delay': '200ms' } as React.CSSProperties}
        >
          Cheats, automation, companion bots and calculators — Nyx installs, updates and launches every tool in the
          catalog, and keeps each one's detection status in front of you.
        </p>

        <div
          className="rise flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          style={{ '--rise-delay': '300ms' } as React.CSSProperties}
        >
          {/* capsule CTA — redENGINE's label + inner button pattern */}
          <div className="flex w-full max-w-[340px] flex-col items-stretch gap-2.5 rounded-[20px] border border-white/[0.14] bg-white/[0.05] p-2 shadow-[0_18px_50px_-22px_rgba(0,0,0,0.9)] backdrop-blur-md sm:w-auto sm:flex-row sm:items-center sm:gap-3.5 sm:rounded-pill sm:py-1.5 sm:pl-5 sm:pr-1.5">
            <span className="flex items-center justify-center gap-2 whitespace-nowrap px-2 pt-1.5 font-mono text-[13px] text-textSecondary sm:px-0 sm:pt-0">
              <ShieldCheck className="h-[15px] w-[15px] text-accent" />
              Windows 10 &amp; 11
            </span>
            <Link
              to="/login"
              className="shine rounded-pill bg-accent px-5 py-3 text-[15px] font-bold text-black shadow-[0_10px_30px_-10px_rgba(156,212,91,0.35)] transition-all hover:bg-accentLight sm:hover:-translate-y-0.5"
            >
              Get access
            </Link>
          </div>

          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full max-w-[340px] items-center justify-center gap-2.5 rounded-pill bg-discord px-6 py-4 text-base font-bold text-white shadow-[0_10px_28px_-12px_rgba(88,101,242,0.85)] transition-all hover:-translate-y-0.5 hover:bg-[#4954e0] sm:w-auto"
          >
            <DiscordIcon className="h-[17px] w-[17px]" />
            Join the Discord
          </a>
        </div>

        <div
          className="rise mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 font-mono text-[12.5px] text-textMuted"
          style={{ '--rise-delay': '450ms' } as React.CSSProperties}
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-glow-accent-sm" />
            Discord sign-in
          </span>
          <span>· Detection status up front</span>
          <span>· Automatic updates</span>
          <span>· Free tools in the catalog</span>
        </div>

        <motion.div style={{ y: mockY, scale: mockScale }} className="relative z-10 mx-auto mt-[70px] max-w-[1060px]">
          <div className="rise" style={{ '--rise-delay': '500ms' } as React.CSSProperties}>
            <LauncherMock />
          </div>
        </motion.div>
      </div>

      <CategoryStrip />
    </header>
  )
}

/** Marquee of catalog categories; duplicated once so the loop is seamless. */
function CategoryStrip() {
  const reduced = useReducedMotion()
  const pill = (c: (typeof CATEGORIES)[number], key: string) => {
    const Icon = CATEGORY_ICONS[c.icon]
    return (
      <span
        key={key}
        className="flex shrink-0 items-center gap-2 rounded-pill border border-white/[0.08] bg-white/[0.035] px-4 py-2 text-[13.5px] font-semibold text-textSecondary"
      >
        <Icon className="h-[15px] w-[15px] text-accent" />
        {c.label}
      </span>
    )
  }

  return (
    <div className="mt-[92px] border-y border-white/[0.08] py-6">
      <div className="mx-auto flex max-w-wrap items-center gap-5 px-6">
        <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-textDisabled lg:block">
          One catalog
        </span>

        {/* Track holds two copies of the list and shifts by exactly half its
            width, so the loop has no visible seam. */}
        <div
          className="relative min-w-0 flex-1 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
          }}
        >
          <div className={`flex w-max items-center ${reduced ? '' : 'animate-marquee'}`}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={copy === 1}>
                {CATEGORIES.map((c) => pill(c, `${copy}-${c.label}`))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
