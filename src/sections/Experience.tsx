import { siteContent } from '../i18n/siteContent'

export function Experience() {
  const copy = siteContent.experience

  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-title" data-reveal>
      <header className="section-heading">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="experience-title">{copy.title}</h2>
      </header>
      <div className="timeline">
        <article className="timeline__item surface">
          <time>{copy.period}</time>
          <h3>{copy.job}</h3>
          <p>{copy.summary}</p>
        </article>
        <article className="timeline__item surface">
          <time>{copy.educationPeriod}</time>
          <h3>{copy.education}</h3>
        </article>
      </div>
    </section>
  )
}
