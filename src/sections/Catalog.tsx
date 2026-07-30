import { motion } from 'framer-motion'
import { Bot, Calculator, Check, Gamepad2, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal, RevealGroup, RevealItem, hoverLift } from '../components/motion'
import { DISCORD_INVITE, TBH_FEATURES } from '../data/content'
import { SectionHead } from './Features'

const UPCOMING = [
  {
    icon: Gamepad2,
    title: 'Cheats & loaders',
    body: 'Each with its own detection status, in the same launcher and behind the same sign-in.',
  },
  {
    icon: Bot,
    title: 'Companion bots',
    body: 'Companions that run alongside the game, managed by Nyx like any other tool.',
  },
  {
    icon: Calculator,
    title: 'Calculators & utilities',
    body: 'The maths you do by hand today, turned into tools — several on the free tier.',
  },
]

export function Catalog() {
  return (
    <section id="catalog" aria-labelledby="catalog-heading" className="py-20 md:py-[104px]">
      <div className="wrap">
        <SectionHead eyebrow="Catalog" title="What already runs on Nyx" id="catalog-heading">
          The catalog starts here and grows by category. Whatever is live shows up as it is — no empty promises.
        </SectionHead>

        <Reveal className="grid grid-cols-1 overflow-hidden rounded-xl3 border border-white/[0.08] bg-[linear-gradient(135deg,rgba(156,212,91,0.09),rgba(255,255,255,0.014)_55%)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center p-7 md:p-9">
            <div className="mb-[18px] flex flex-wrap items-center gap-3">
              <img
                src="/assets/logo-icon.png"
                alt=""
                width={52}
                height={52}
                className="h-[52px] w-[52px] rounded-[14px] border border-white/[0.14]"
              />
              <div>
                <div className="text-[22px] font-extrabold tracking-tight">TBH Tools</div>
                <span className="mt-1 inline-flex items-center gap-1.5 rounded-pill bg-accent px-2.5 py-1 text-[10.5px] font-bold text-black">
                  <i className="h-1 w-1 rounded-full bg-black/50" />
                  Undetected
                </span>
              </div>
            </div>

            <p className="mb-5 max-w-[460px] text-[15.5px] text-textSecondary">
              Automation for <b className="font-bold text-white">Task Bar Hero</b>. Crafts items on its own, farms
              stages on a loop and optimises for Gold or EXP while you are not watching.
            </p>

            <ul className="mb-6 flex flex-col gap-2.5">
              {TBH_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14.5px] text-textSecondary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/login"
                className="shine rounded-pill bg-accent px-5 py-3 text-[15px] font-bold text-black transition-all hover:-translate-y-0.5 hover:bg-accentLight"
              >
                Get access
              </Link>
              <a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-pill border border-accent/30 px-5 py-3 text-[15px] font-bold text-accent transition-all hover:-translate-y-0.5 hover:bg-accentSoft2"
              >
                See it on Discord
              </a>
            </div>
          </div>

          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden border-t border-white/[0.08] bg-[#0a0b09] p-5 lg:border-l lg:border-t-0">
            <img
              src="/assets/app-home.png"
              alt="TBH Tools running inside Nyx — farm and automation screen"
              className="block h-auto max-h-full w-full rounded-xl border border-white/[0.08] object-contain shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]"
              loading="lazy"
            />
          </div>
        </Reveal>

        <RevealGroup className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {UPCOMING.map((u) => (
            <RevealItem key={u.title}>
              <motion.article
                {...hoverLift}
                className="h-full rounded-2xl border border-dashed border-white/[0.14] bg-white/[0.035] p-5 transition-colors hover:border-accent/30 hover:bg-accentSoft2"
              >
                <div className="mb-3.5 flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-white/[0.08] bg-accentSoft2 text-accent">
                  <u.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 flex flex-wrap items-center gap-2.5 text-[16.5px] font-bold tracking-tight">
                  {u.title}
                  <span className="rounded-pill border border-white/[0.08] bg-white/[0.08] px-2.5 py-1 text-[10.5px] font-bold text-white/60">
                    Coming soon
                  </span>
                </h3>
                <p className="text-[13.5px] text-textMuted">{u.body}</p>
              </motion.article>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-6 text-center font-mono text-[12.5px] text-textDisabled">
          New tools arrive through the launcher itself — nothing to reinstall.
        </Reveal>

        <Demo />
      </div>
    </section>
  )
}

/** Real capture of the TBH Tools build system, played inline on click. */
function Demo() {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const play = () => {
    setPlaying(true)
    videoRef.current?.play().catch(() => {
      // autoplay can be refused — the native controls stay available
    })
  }

  return (
    <div id="demo" className="pt-20 md:pt-[104px]">
      <SectionHead eyebrow="Demo" title="One tool in motion">
        Importing and sharing hero builds in TBH Tools, recorded running for real.
      </SectionHead>

      <Reveal>
        <div
          className="group relative mx-auto aspect-video max-w-[980px] cursor-pointer overflow-hidden rounded-xl3 border border-white/[0.14] bg-[#0a0b09] transition-all hover:border-accent/30 hover:shadow-[0_34px_90px_-34px_rgba(156,212,91,0.42)]"
          onClick={play}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              play()
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Play the TBH Tools demo video"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            preload="metadata"
            playsInline
            controls={playing}
            poster="/assets/app-home.png"
          >
            <source
              src="https://agnjph6hm77ppch8.public.blob.vercel-storage.com/videos/builds-demo.mp4"
              type="video/mp4"
            />
          </video>

          {!playing && (
            <div className="absolute inset-0 z-[3] flex items-center justify-center bg-gradient-to-t from-black/50 to-black/[0.06]">
              <span className="absolute right-4 top-4 rounded-pill border border-accent/30 bg-accentSoft2 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                TBH Tools · Builds
              </span>
              <span className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-accent shadow-[0_18px_52px_-10px_rgba(156,212,91,0.75)] transition-transform group-hover:scale-[1.08]">
                <Play className="ml-1 h-[30px] w-[30px] fill-black text-black" />
              </span>
              <span className="absolute bottom-5 left-5 font-mono text-xs tracking-wide text-textSecondary">
                builds.mp4
              </span>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  )
}
