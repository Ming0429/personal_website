import { useRef, useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from './GlassCard'
import { useIsLowPower, usePrefersReducedMotion } from '../lib/useMediaPref'
import type { Project } from '../types/project'

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const reduceMotion = usePrefersReducedMotion() || useIsLowPower()

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 10, ry: px * 10 })
  }

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={reduceMotion ? undefined : { duration: 0.5 }}
    >
      <GlassCard
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={
          reduceMotion
            ? undefined
            : {
                transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }
        }
        className="p-6 transition-shadow hover:shadow-[0_0_40px_-8px_#8b5cf6] will-change-transform"
      >
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm text-white/70">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/10 px-2 py-1 text-xs text-white/80">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 flex gap-4 text-sm">
          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">
              访问
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="text-violet-300 hover:underline">
              源码
            </a>
          )}
        </div>
      </GlassCard>
    </motion.div>
  )
}
