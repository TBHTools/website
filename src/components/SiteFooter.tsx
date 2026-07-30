import { Link } from 'react-router-dom'
import { DISCORD_INVITE } from '../data/content'

const PRODUCT_LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#catalog', label: 'Catalog' },
  { href: '/#demo', label: 'Demo' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#faq', label: 'FAQ' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] pb-10 pt-14">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap justify-between gap-10">
          <div className="max-w-[320px]">
            <Link to="/" className="mb-3.5 flex items-center gap-2.5" aria-label="Nyx — back to top">
              <img
                src="/assets/logo-icon.png"
                alt=""
                width={34}
                height={34}
                className="h-[34px] w-[34px] rounded-[10px]"
              />
              <span className="text-[19px] font-extrabold tracking-tight">Nyx</span>
            </Link>
            <p className="text-[14.5px] text-textSecondary">
              One launcher for all your game tools. Cheats, automation, bots and utilities — installed, updated and
              launched in one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-9">
            <nav aria-label="Product links">
              <h4 className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-textDisabled">
                Product
              </h4>
              {PRODUCT_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="mb-2.5 block text-[14.5px] text-textSecondary transition-colors hover:text-accent"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <nav aria-label="Account links">
              <h4 className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-textDisabled">
                Account
              </h4>
              <Link
                to="/login"
                className="mb-2.5 block text-[14.5px] text-textSecondary transition-colors hover:text-accent"
              >
                Sign in
              </Link>
              <Link
                to="/dashboard"
                className="mb-2.5 block text-[14.5px] text-textSecondary transition-colors hover:text-accent"
              >
                Dashboard
              </Link>
            </nav>

            <nav aria-label="Community links">
              <h4 className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-textDisabled">
                Community
              </h4>
              {['Discord', 'Support'].map((label) => (
                <a
                  key={label}
                  href={DISCORD_INVITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-2.5 block text-[14.5px] text-textSecondary transition-colors hover:text-accent"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-[13px] text-textDisabled">
          <span>© {new Date().getFullYear()} Nyx. All rights reserved.</span>
          <span className="max-w-[620px] text-xs leading-[1.55]">
            Nyx is an independent project. The games referenced are trademarks of their respective owners, with no
            affiliation to Nyx or to the tools in its catalog.
          </span>
        </div>
      </div>
    </footer>
  )
}
