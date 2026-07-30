/**
 * Ambient hero backdrop. Absolutely positioned (not fixed) so the green wash
 * stays behind the hero and every section below it falls back to pure black.
 *
 * The two stacked glow layers reuse redENGINE's `anim-a1` / `anim-a2` timings —
 * a 5s sweep paired with a 5s breathe — recoloured to the Nyx accent.
 */
export function Background() {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[1500px] overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[820px] w-[1180px] -translate-x-1/2 -translate-y-[420px]">
          <div
            className="absolute inset-0 animate-glow-pulse rounded-full blur-[90px] mix-blend-screen"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(156,212,91,0.34), rgba(156,212,91,0.07) 45%, transparent 72%)',
            }}
          />
          <div
            className="absolute inset-x-0 top-1/2 h-[320px] animate-glow-sweep rounded-full blur-[70px] mix-blend-screen"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(180,227,125,0.3), transparent 70%)',
            }}
          />
        </div>

        <div
          className="absolute -right-[280px] -top-[40px] h-[640px] w-[640px] animate-drift rounded-full blur-[90px] mix-blend-screen"
          style={{ background: 'radial-gradient(circle, rgba(63,99,33,0.42), transparent 70%)' }}
        />
        <div
          className="absolute -left-[300px] top-[640px] h-[620px] w-[620px] animate-drift rounded-full blur-[90px] mix-blend-screen"
          style={{ background: 'radial-gradient(circle, rgba(156,212,91,0.1), transparent 70%)', animationDelay: '-14s' }}
        />
      </div>

      <div aria-hidden="true" className="grid-mask pointer-events-none absolute inset-x-0 top-0 -z-20 h-[1500px]" />
      <div aria-hidden="true" className="noise pointer-events-none fixed inset-0 -z-10 opacity-[0.035]" />
    </>
  )
}
