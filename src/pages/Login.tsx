import { motion } from 'framer-motion'
import { ArrowLeft, Check, Info, ShieldCheck } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DiscordIcon } from '../components/icons'
import { useSession } from '../lib/session'

const POINTS = [
  'Discord is the only way in — no email, no password',
  'Your licences and their time left live in the dashboard',
  'The launcher download unlocks once a plan is active',
]

export function Login() {
  const { session, signIn, oauthConfigured } = useSession()
  const navigate = useNavigate()

  useEffect(() => {
    if (session) navigate('/dashboard', { replace: true })
  }, [session, navigate])

  return (
    <main className="relative flex min-h-screen items-center justify-center px-6 py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[900px] -translate-x-1/2 -translate-y-1/3 animate-glow-pulse blur-[90px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(156,212,91,0.22), transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
        className="glass relative w-full max-w-[460px] rounded-xl3 p-8 md:p-10"
      >
        <Link
          to="/"
          className="mb-7 inline-flex items-center gap-2 text-[13px] font-semibold text-textMuted transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the site
        </Link>

        <img
          src="/assets/logo-icon.png"
          alt=""
          width={56}
          height={56}
          className="mb-5 h-14 w-14 rounded-[16px] border border-white/[0.14]"
        />

        <h1 className="mb-2.5 text-[30px]">Sign in to Nyx</h1>
        <p className="mb-7 text-[15px] text-textSecondary">
          One account for the launcher, your licences and the market.
        </p>

        <ul className="mb-8 flex flex-col gap-2.5">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm text-textSecondary">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
              {p}
            </li>
          ))}
        </ul>

        <button
          onClick={signIn}
          className="shine flex w-full items-center justify-center gap-2.5 rounded-pill bg-discord py-4 text-base font-bold text-white shadow-[0_12px_30px_-12px_rgba(88,101,242,0.9)] transition-all hover:-translate-y-0.5 hover:bg-[#4954e0]"
        >
          <DiscordIcon className="h-[18px] w-[18px]" />
          Continue with Discord
        </button>

        {!oauthConfigured && (
          <div className="mt-5 flex gap-2.5 rounded-xl border border-orange/25 bg-orange/[0.07] p-3.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            <p className="text-[12.5px] leading-relaxed text-orange/90">
              No Discord OAuth app is configured for the web client yet, so this opens a{' '}
              <b className="font-semibold">preview session</b> with sample data instead of signing you in. Set{' '}
              <code className="font-mono text-[11.5px]">VITE_DISCORD_CLIENT_ID</code> and add a web callback to enable
              the real flow.
            </p>
          </div>
        )}

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-textDisabled">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          We read your Discord username and avatar. Nothing is posted on your behalf.
        </p>
      </motion.div>
    </main>
  )
}
