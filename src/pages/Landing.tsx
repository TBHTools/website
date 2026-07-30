import { Background } from '../components/Background'
import { Catalog } from '../sections/Catalog'
import { CtaBand } from '../sections/CtaBand'
import { Faq } from '../sections/Faq'
import { Features } from '../sections/Features'
import { Hero } from '../sections/Hero'
import { Pricing } from '../sections/Pricing'

export function Landing() {
  return (
    <>
      <Background />
      <Hero />
      <Features />
      <Catalog />
      <Pricing />
      <Faq />
      <CtaBand />
    </>
  )
}
