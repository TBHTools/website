import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '../components/motion'
import { FAQS } from '../data/content'
import { SectionHead } from './Features'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 md:py-[104px]">
      <div className="wrap">
        <SectionHead eyebrow="FAQ" title="Frequently asked" id="faq-heading">
          Did not find what you were after? Ping us on Discord.
        </SectionHead>

        <div className="mx-auto flex max-w-[780px] flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.q} delay={i * 0.04}>
                <div
                  className={`glass overflow-hidden rounded-2xl transition-colors ${
                    isOpen ? '!bg-white/[0.06]' : 'hover:!border-white/[0.14]'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[16.5px] font-bold tracking-tight"
                  >
                    {item.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
                      className={`shrink-0 ${isOpen ? 'text-accent' : 'text-textMuted'}`}
                    >
                      <Plus className="h-5 w-5" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[660px] px-6 pb-6 text-[15px] leading-[1.65] text-textSecondary">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
