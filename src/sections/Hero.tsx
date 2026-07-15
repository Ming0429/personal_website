import { AmbientBackdrop } from '../components/AmbientBackdrop'
import { ProofStrip } from '../components/ProofStrip'
import { useLanguage } from '../i18n/LanguageContext'

export function Hero() {
  const { content } = useLanguage()

  return (
    <section id="home" className="hero section-shell">
      <AmbientBackdrop />
      <div className="hero__content">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <p className="hero__name">{content.hero.name}</p>
        <h1>{content.hero.headline}</h1>
        <p className="hero__role">{content.hero.role}</p>
        <p className="hero__summary">{content.hero.summary}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#work">
            {content.hero.workCta}
          </a>
          <a className="button button--secondary" href="mailto:17611768486@163.com">
            {content.hero.contactCta}
          </a>
        </div>
        <ProofStrip items={content.proofs} />
      </div>
    </section>
  )
}
