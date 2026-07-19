import { CaseStudyCard } from '../components/CaseStudyCard'
import { siteContent } from '../i18n/siteContent'

export function CaseStudies() {
  const { work } = siteContent
  const companyDetails = [
    { label: work.detailLabels.challenge, value: work.companyCase.challenge },
    { label: work.detailLabels.solution, value: work.companyCase.solution },
    { label: work.detailLabels.outcome, value: work.companyCase.outcome },
  ]

  return (
    <section id="work" className="case-studies section-shell" aria-labelledby="work-title" data-reveal>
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
          linkDomain={work.personalCase.linkDomain}
        />
      </div>
    </section>
  )
}
