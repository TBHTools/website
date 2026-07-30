import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

const EASE = [0.22, 0.61, 0.36, 1] as const

/**
 * Scroll-triggered entrance. The landing uses these instead of the CSS `.rise`
 * class, which is reserved for the hero (where content is above the fold and
 * should animate on load, not on intersection).
 */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'section' | 'article' | 'li' | 'span'
}) {
  const reduced = useReducedMotion()
  const Component = motion[as]

  if (reduced) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </Component>
  )
}

/** Parent that staggers its `<RevealItem>` children as the group scrolls in. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
}: {
  children: ReactNode
  className?: string
  stagger?: number
}) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>

  const variants: Variants = {
    hidden: {},
    shown: { transition: { staggerChildren: stagger } },
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-60px' }}
    >
      {children}
    </motion.div>
  )
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export function RevealItem({
  children,
  className,
  ...rest
}: { children: ReactNode; className?: string } & ComponentPropsWithoutRef<typeof motion.div>) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>

  return (
    <motion.div className={className} variants={itemVariants} {...rest}>
      {children}
    </motion.div>
  )
}

/** Hover lift shared by cards across the site. */
export const hoverLift = {
  whileHover: { y: -5, transition: { duration: 0.25, ease: EASE } },
} as const
