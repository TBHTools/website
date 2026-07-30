import { Link } from 'react-router-dom'
import { Reveal } from '../components/motion'
import { DiscordIcon } from '../components/icons'
import { DISCORD_INVITE } from '../data/content'

export function CtaBand() {
  return (
    <section aria-label="Get started" className="py-20 md:pb-24 md:pt-[88px]">
      <div className="wrap">
        <Reveal className="relative mx-auto max-w-[940px] overflow-hidden rounded-[28px] border border-accent/30 bg-[linear-gradient(160deg,rgba(156,212,91,0.16),rgba(63,99,33,0.06)_50%,rgba(255,255,255,0.035))] px-6 py-14 text-center md:px-10 md:py-[62px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[-220px] h-[420px] w-[520px] -translate-x-1/2 animate-glow-pulse blur-[50px]"
            style={{ background: 'radial-gradient(ellipse at center, rgba(156,212,91,0.4), transparent 70%)' }}
          />

          <img
            src="/assets/logo-icon.png"
            alt="Nyx"
            width={74}
            height={74}
            className="relative mb-5 inline-block h-[74px] w-[74px] rounded-[18px] border border-white/[0.14] shadow-[0_14px_34px_-10px_rgba(156,212,91,0.3)]"
          />
          <h2 className="relative mb-3.5 text-[clamp(28px,4.6vw,44px)]">
            One sign-in. <span className="text-accent-grad">Everything inside.</span>
          </h2>
          <p className="relative mx-auto mb-7 max-w-[540px] text-lg text-textSecondary">
            Sign in with Discord, pick up a plan, and the launcher unlocks on your account. Nyx handles the rest.
          </p>

          <div className="relative flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              to="/login"
              className="shine w-full max-w-[300px] rounded-pill bg-accent px-7 py-4 text-base font-bold text-black shadow-[0_10px_30px_-10px_rgba(156,212,91,0.35)] transition-all hover:-translate-y-0.5 hover:bg-accentLight sm:w-auto"
            >
              Sign in with Discord
            </Link>
            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full max-w-[300px] items-center justify-center gap-2.5 rounded-pill bg-discord px-7 py-4 text-base font-bold text-white shadow-[0_10px_28px_-12px_rgba(88,101,242,0.85)] transition-all hover:-translate-y-0.5 hover:bg-[#4954e0] sm:w-auto"
            >
              <DiscordIcon className="h-[17px] w-[17px]" />
              Join the Discord
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
