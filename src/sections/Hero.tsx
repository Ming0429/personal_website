import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion, useIsLowPower } from '../lib/useMediaPref'

const HeroScene = lazy(() =>
  import('../three/HeroScene').then((module) => ({ default: module.HeroScene })),
)

export function Hero() {
  const reduced = usePrefersReducedMotion() || useIsLowPower()
  const headingMotion = reduced
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8 },
      }
  const subtitleMotion = reduced
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay: 0.2 },
      }

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        {reduced ? (
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_40%,#8b5cf655,transparent_60%),radial-gradient(circle_at_70%_60%,#22d3ee44,transparent_60%)]" />
        ) : (
          <Suspense fallback={<div className="h-full w-full bg-base" />}>
            <HeroScene reduced={false} />
          </Suspense>
        )}
      </div>
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="glass rounded-2xl px-8 py-8 md:px-12 md:py-10">
          <motion.h1 {...headingMotion} className="text-5xl font-bold md:text-7xl">
            你的名字
          </motion.h1>
          <motion.p {...subtitleMotion} className="mt-6 max-w-xl text-lg text-white/70 md:text-xl">
            一句话标语：我做什么、擅长什么。
          </motion.p>
        </div>
      </div>
    </section>
  )
}
