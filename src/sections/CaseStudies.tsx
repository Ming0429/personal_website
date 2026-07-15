import { CaseStudyCard } from '../components/CaseStudyCard'
import { useLanguage } from '../i18n/LanguageContext'

export function CaseStudies() {
  const { content } = useLanguage()
  const { work } = content
  const companyDetails = [
    { label: work.detailLabels.challenge, value: work.companyCase.challenge },
    { label: work.detailLabels.solution, value: work.companyCase.solution },
    { label: work.detailLabels.outcome, value: work.companyCase.outcome },
  ]

  return (
    <section id="work" className="case-studies section-shell" aria-labelledby="work-title">
      <header className="section-heading">
        <p className="eyebrow">{work.eyebrow}</p>
        <h2 id="work-title">{work.title}</h2>
      </header>
      <div className="case-studies__grid">
        <CaseStudyCard
          kind="company"
          label={work.companyCase.label}
          title={work.companyCase.title}
          summary={work.companyCase.summary}
          details={companyDetails}
          tags={work.companyCase.tags}
        />
        <CaseStudyCard
          kind="personal"
          label={work.personalCase.label}
          title={work.personalCase.title}
          summary={work.personalCase.summary}
          details={[{ label: work.detailLabels.outcome, value: work.personalCase.outcome }]}
          tags={work.personalCase.tags}
          href="https://material.minlya.com"
          linkLabel={work.personalCase.linkLabel}
        />
      </div>
    </section>
  )
}
