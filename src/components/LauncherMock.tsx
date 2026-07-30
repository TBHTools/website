import {
  Bell,
  Boxes,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  LayoutGrid,
  Minus,
  MoreHorizontal,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react'

// A recreation of the real Nyx launcher's Collection screen, built with the same
// tokens the app uses (see tailwind.config.js). It is a static representation —
// no live data — so it stays honest about what it is while matching the chrome,
// the pill nav, the icon rail and the green product panel of the Electron build.

function HeaderTab({
  icon,
  children,
  active = false,
}: {
  icon: React.ReactNode
  children: React.ReactNode
  active?: boolean
}) {
  return (
    <span
      className={`flex items-center gap-2 rounded-pill px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
        active ? 'bg-white/10 text-white' : 'text-white/45'
      }`}
    >
      {icon}
      {children}
    </span>
  )
}

function RailButton({ icon, active = false }: { icon: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
        active ? 'bg-accent text-black shadow-glow-accent-sm' : 'bg-white/[0.04] text-white/35'
      }`}
    >
      {icon}
    </span>
  )
}

/** Line chart with the hatched area fill the launcher uses for its charts. */
function SessionsChart() {
  const line =
    'M0,74 L34,74 L44,58 L70,58 L80,30 L118,30 L128,44 L156,44 L166,18 L200,18'
  return (
    <svg viewBox="0 0 200 92" className="h-[92px] w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="nyx-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,0.13)" strokeWidth="1" />
        </pattern>
      </defs>
      <path d={`${line} L200,92 L0,92 Z`} fill="url(#nyx-hatch)" />
      <path d={line} fill="none" stroke="white" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Blocky motif standing in for the pixel art on the app's product panel. */
function PixelMotif() {
  const blocks = [
    { x: 30, y: 58, w: 40, h: 10 },
    { x: 26, y: 68, w: 48, h: 8 },
    { x: 14, y: 76, w: 22, h: 8 },
    { x: 42, y: 76, w: 20, h: 8 },
    { x: 66, y: 76, w: 20, h: 8 },
  ]
  return (
    <svg viewBox="0 0 100 92" className="w-full max-w-[190px]" aria-hidden="true">
      {blocks.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill="rgba(20,42,8,0.55)" />
      ))}
    </svg>
  )
}

export function LauncherMock() {
  return (
    <div className="relative overflow-hidden rounded-xl3 border border-white/[0.14] bg-[#0a0b09] shadow-[0_60px_140px_-40px_rgba(156,212,91,0.28),0_40px_90px_-40px_rgba(0,0,0,0.95)]">
      <div className="pointer-events-none absolute inset-0 z-20 rounded-xl3 shadow-[inset_0_1px_0_rgba(255,255,255,0.11)]" />

      {/* ── frameless window chrome, mirroring AppHeader.tsx ───────────────── */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.07] bg-elevated/50 px-4 backdrop-blur-sm">
        <div className="flex shrink-0 items-center gap-2.5">
          <img src="/assets/logo-icon.png" alt="" width={28} height={28} className="h-7 w-7 rounded-lg" />
          <span className="text-[15px] font-bold tracking-wide text-white">NYX</span>
        </div>

        <nav className="hidden items-center gap-1 rounded-pill bg-black/30 p-1 md:flex">
          <HeaderTab icon={<LayoutGrid className="h-3.5 w-3.5" />}>General</HeaderTab>
          <HeaderTab icon={<Boxes className="h-3.5 w-3.5" />} active>
            Collection
          </HeaderTab>
          <span className="flex items-center gap-1.5 rounded-pill bg-white/[0.06] px-3 py-1.5 text-[13px] font-semibold text-white/85">
            Task Bar Hero
            <ChevronDown className="h-3 w-3 text-white/40" />
          </span>
          <HeaderTab icon={<RefreshCw className="h-3.5 w-3.5" />}>Improvements</HeaderTab>
          <span className="flex h-7 w-7 items-center justify-center text-white/40">
            <Search className="h-3.5 w-3.5" />
          </span>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="relative flex h-8 w-8 items-center justify-center text-white/40">
            <Bell className="h-3.5 w-3.5" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="flex items-center gap-2 rounded-pill py-1 pl-1 pr-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-black">
              N
            </span>
            <span className="hidden flex-col items-start leading-tight sm:flex">
              <span className="text-[11px] font-semibold text-white">Your account</span>
              <span className="text-[9px] text-accent">Access granted</span>
            </span>
            <ChevronDown className="h-3 w-3 text-white/40" />
          </span>
          <span className="mx-1 hidden h-4 w-px bg-white/10 sm:block" />
          <span className="hidden h-7 w-7 items-center justify-center rounded-lg text-white/35 sm:flex">
            <Minus className="h-3.5 w-3.5" />
          </span>
          <span className="hidden h-7 w-7 items-center justify-center rounded-lg text-white/35 sm:flex">
            <X className="h-3.5 w-3.5" />
          </span>
        </div>
      </header>

      {/* ── body: icon rail · collection · product panel ───────────────────── */}
      <div className="flex min-h-[400px]">
        <aside className="hidden shrink-0 flex-col items-center gap-2 border-r border-white/[0.07] p-3 sm:flex">
          <RailButton icon={<LayoutGrid className="h-4 w-4" />} active />
          <RailButton icon={<Clock className="h-4 w-4" />} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-3 p-3 lg:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            {/* product media carousel */}
            <div className="relative overflow-hidden rounded-xl2 border border-white/[0.07] bg-black">
              <img
                src="/assets/app-home.png"
                alt="TBH Tools running inside the Nyx launcher"
                className="block h-[176px] w-full object-cover object-left-top opacity-90"
                loading="lazy"
              />
              <span className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white/70 backdrop-blur-sm">
                <ChevronLeft className="h-4 w-4" />
              </span>
              <span className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white/70 backdrop-blur-sm">
                <ChevronRight className="h-4 w-4" />
              </span>
              <span className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                <i className="h-1.5 w-1.5 rounded-full bg-white/80" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/25" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/25" />
                <i className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.35fr_1fr]">
              {/* sessions card */}
              <div className="rounded-xl2 border border-white/[0.07] bg-elevated/60 p-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[13px] font-bold text-white">Your sessions</span>
                  <MoreHorizontal className="h-3.5 w-3.5 text-white/30" />
                </div>
                <SessionsChart />
                <div className="mt-1.5 flex justify-between font-mono text-[8.5px] uppercase tracking-widest text-white/25">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                </div>
              </div>

              {/* feature card, matching the app's warm accent tiles */}
              <div className="relative overflow-hidden rounded-xl2 bg-gradient-to-br from-orange to-[#e0761f] p-3.5">
                <div className="mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-white" />
                  <span className="text-[12.5px] font-bold text-white">Auto-farm loop</span>
                </div>
                <p className="text-[11px] leading-relaxed text-white/85">
                  Farms stages on a continuous cycle with imported builds.
                </p>
              </div>
            </div>
          </div>

          {/* product panel */}
          <div className="flex w-full shrink-0 flex-col gap-2.5 lg:w-[236px]">
            <div className="relative flex flex-1 items-end justify-center overflow-hidden rounded-xl2 bg-gradient-to-b from-accentLight to-accent pb-4 pt-9">
              <span className="absolute left-0 top-0 rounded-br-xl2 bg-black px-3 py-1.5 text-[10px] font-bold tracking-wider text-accent">
                UNDETECTED
              </span>
              <PixelMotif />
            </div>
            <span className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-elevated/60 px-3 py-2.5 text-[12.5px] font-semibold text-white">
              TBH Pro
              <ChevronDown className="h-3.5 w-3.5 text-white/40" />
            </span>
            <span className="flex items-center justify-center gap-2 rounded-xl bg-accent py-2.5 text-[13px] font-bold text-black shadow-glow-accent-sm">
              <Play className="h-3.5 w-3.5 fill-current" />
              Continue
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
