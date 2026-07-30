export const DISCORD_INVITE = 'https://discord.gg/FCMmgRSVbf'

export const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#catalog', label: 'Catalog' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
] as const

export const CATEGORIES = [
  { label: 'Cheats & loaders', icon: 'gamepad' },
  { label: 'Automation', icon: 'refresh' },
  { label: 'Companion bots', icon: 'bot' },
  { label: 'Calculators', icon: 'calculator' },
  { label: 'Utilities', icon: 'wrench' },
] as const

export interface Faq {
  q: string
  a: string
}

/** Kept in sync with the FAQPage JSON-LD in index.html. */
export const FAQS: Faq[] = [
  {
    q: 'What is Nyx?',
    a: 'Nyx is a Windows launcher that acts as the hub for a catalog of game tools — cheats, automation, companion bots and calculators. It installs, updates, launches and closes each tool and shows the detection status of all of them. One account, one launcher, many tools.',
  },
  {
    q: 'How do I download the launcher?',
    a: 'The launcher is not a public download. You sign in with Discord, pick up a plan, and the build unlocks in your dashboard right after the payment clears. That keeps every install tied to an account we can support.',
  },
  {
    q: 'Which system does Nyx run on?',
    a: 'Nyx runs on Windows 10 and 11. There is no macOS or Linux build today.',
  },
  {
    q: 'How do I sign in?',
    a: 'Sign-in is handled with Discord — it is the only way in. There is no email and password flow, and none is planned.',
  },
  {
    q: 'What does the detection status mean?',
    a: 'Every tool in the catalog carries its own status: Undetected when it is working normally, Own risk while it is being tested, and Detected once it has been disabled. The status sits in front of you before you launch anything.',
  },
  {
    q: 'How does billing work?',
    a: 'Each tool carries its own subscription with its own access window, and your dashboard counts down the time left on every licence. Payment goes through Mercado Pago; crypto is planned but not shipped yet. Some tools are free on the freemium tier.',
  },
  {
    q: 'Does TBH Tools still exist?',
    a: 'Yes — TBH Tools became one of the tools in the catalog. The TBHTools name is no longer the brand of the hub; the brand is Nyx, and TBH Tools is the Task Bar Hero automation that runs inside it, with everything it already had.',
  },
]

export const TBH_FEATURES = [
  'Auto-craft — your inventory never fills up',
  'Auto-farm on a loop, around the clock',
  'Automatic stage benchmarking',
  'Imported and shared hero builds',
  'Never touches game files or reads memory',
] as const
