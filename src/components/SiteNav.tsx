import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { DISCORD_INVITE, NAV_LINKS } from '../data/content'
import { useSession } from '../lib/session'
import { DiscordIcon } from './icons'

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { session } = useSession()
  const { pathname } = useLocation()
  const onLanding = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? 'border-b border-white/[0.08] bg-black/70 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[70px] max-w-wrap items-center justify-between px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Nyx — home">
            <img src="/assets/logo-icon.png" alt="" width={34} height={34} className="h-[34px] w-[34px] rounded-[10px]" />
            <span className="text-[19px] font-extrabold tracking-tight">Nyx</span>
          </Link>

          {onLanding && (
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-[9px] px-3.5 py-2 text-[14.5px] font-semibold text-textSecondary transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2.5">
            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-pill border border-white/[0.14] bg-white/[0.06] px-4 py-2.5 text-sm font-bold backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/[0.09] sm:block"
            >
              Discord
            </a>
            <Link
              to={session ? '/dashboard' : '/login'}
              className="shine rounded-pill bg-accent px-4 py-2.5 text-sm font-bold text-black shadow-[0_10px_30px_-10px_rgba(156,212,91,0.3)] transition-all hover:-translate-y-0.5 hover:bg-accentLight"
            >
              {session ? 'Dashboard' : 'Sign in'}
            </Link>
            {onLanding && (
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Open menu"
                aria-expanded={open}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-white/[0.08] bg-white/[0.06] lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col gap-1 bg-black/95 px-6 pb-6 pt-[92px] backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
            role="dialog"
            aria-label="Navigation menu"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/[0.08] px-2 py-4 text-[22px] font-bold tracking-tight"
              >
                {l.label}
              </a>
            ))}
            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2.5 rounded-pill bg-discord py-3.5 font-bold text-white"
            >
              <DiscordIcon className="h-4 w-4" />
              Join the Discord
            </a>
            <Link
              to={session ? '/dashboard' : '/login'}
              className="flex items-center justify-center rounded-pill bg-accent py-3.5 font-bold text-black"
            >
              {session ? 'Open dashboard' : 'Sign in with Discord'}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
