import { motion } from 'framer-motion'
import { GlassCard } from '../components/GlassCard'
import { skills } from '../data/skills'
import { useIsLowPower, usePrefersReducedMotion } from '../lib/useMediaPref'

export function About() {
  const reducedMotion = usePrefersReducedMotion() || useIsLowPower()
  const sectionMotion = reducedMotion
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.35 },
        transition: { duration: 0.7, ease: 'easeOut' as const },
      }

  return (
    <section id="about" className="mx-auto min-h-screen w-full max-w-6xl px-6 py-24 md:py-32">
      <motion.div {...sectionMotion} className="max-w-2xl">
        <p className="text-sm uppercase tracking-[0.2em] text-white/45">About</p>
        <h2 className="mt-3 text-4xl font-bold md:text-5xl">关于我</h2>
        <p className="mt-5 text-base leading-8 text-white/70 md:text-lg">
          我专注于把界面、动效和三维交互做成连贯的体验，喜欢在设计感和工程实现之间找到平衡。
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          {...(reducedMotion
            ? { initial: false }
            : {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.7, delay: 0.1, ease: 'easeOut' as const },
              })}
        >
          <GlassCard className="h-full p-8 md:p-10">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">简介</p>
                <h3 className="mt-3 text-2xl font-semibold md:text-3xl">
                  我把复杂信息整理成能被快速理解的界面
                </h3>
                <p className="mt-5 max-w-prose leading-8 text-white/70">
                  我倾向于先把信息结构理清，再决定动效、视觉和交互要如何服务内容。
                  常做的事包括落地产品型页面、构建高反馈的交互动效，以及把三维资产嵌入到实际体验里。
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {['产品页面', '交互动效', '三维体验'].map((item) => (
                  <div
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          {...(reducedMotion
            ? { initial: false }
            : {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.7, delay: 0.2, ease: 'easeOut' as const },
              })}
        >
          <GlassCard className="h-full p-8 md:p-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">技能</p>
                <h3 className="mt-3 text-2xl font-semibold md:text-3xl">当前聚焦</h3>
              </div>
              <span className="text-sm text-white/45">0-100</span>
            </div>

            <div className="mt-8 space-y-5">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-medium text-white/85">{skill.name}</span>
                    <span className="tabular-nums text-white/50">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-brand-from to-brand-to"
                      initial={reducedMotion ? false : { width: 0 }}
                      whileInView={reducedMotion ? undefined : { width: `${skill.level}%` }}
                      viewport={reducedMotion ? undefined : { once: true, amount: 0.7 }}
                      transition={{ duration: 1, ease: 'easeOut' as const, delay: 0.08 * index }}
                      style={reducedMotion ? { width: `${skill.level}%` } : undefined}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
