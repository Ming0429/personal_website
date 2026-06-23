import { GlassCard } from '../components/GlassCard'
import { socials } from '../data/socials'

export function Contact() {
  return (
    <section id="contact" className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-6 py-24">
      <GlassCard className="w-full max-w-xl p-8 text-center md:p-12">
        <p className="text-sm uppercase tracking-[0.18em] text-white/45">Contact</p>
        <h2 className="mt-3 text-4xl font-bold md:text-5xl">联系我</h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-8 text-white/70 md:text-lg">
          有合作或机会，欢迎通过以下方式找到我。
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {socials.map((social) => {
            const isExternal = social.href.startsWith('http')

            return (
              <a
                key={social.label}
                href={social.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                className="glass-strong rounded-full px-6 py-3 text-sm font-medium text-white/90 transition-shadow hover:shadow-[0_0_30px_-6px_#22d3ee]"
              >
                {social.label}
              </a>
            )
          })}
        </div>
      </GlassCard>
    </section>
  )
}
