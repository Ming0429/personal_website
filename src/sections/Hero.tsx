import { AmbientBackdrop } from '../components/AmbientBackdrop'
import { ProofStrip } from '../components/ProofStrip'
import { siteContent } from '../i18n/siteContent'

interface HeroProps {
  onCopyEmail: () => Promise<void>
}

export function Hero({ onCopyEmail }: HeroProps) {
  const { hero, proofs } = siteContent

  return (
    <section id="home" className="hero section-shell">
      <AmbientBackdrop />
      <div className="hero__content">
        <p className="eyebrow hero-reveal hero-reveal--1">{hero.eyebrow}</p>
        <p className="hero__name hero-reveal hero-reveal--2">{hero.name}</p>
        <h1 className="hero-reveal hero-reveal--3">{hero.headline}</h1>
        <p className="hero__role hero-reveal hero-reveal--4">{hero.role}</p>
        <p className="hero__summary hero-reveal hero-reveal--4">{hero.summary}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#work">
            {hero.workCta}
          </a>
          <button className="button button--secondary" type="button" onClick={onCopyEmail}>
            {hero.contactCta}
          </button>
        </div>
        <ProofStrip items={proofs} />
      </div>
    </section>
  )
}
