interface CaseStudyCardProps {
  kind: 'company' | 'personal'
  label: string
  title: string
  summary: string
  details: Array<{ label: string; value: string }>
  tags: string[]
  href?: string
  linkLabel?: string
}

export function CaseStudyCard({
  kind,
  label,
  title,
  summary,
  details,
  tags,
  href,
  linkLabel,
}: CaseStudyCardProps) {
  return (
    <article className={`case-study surface case-study--${kind}`}>
      {kind === 'personal' ? (
        <div className="case-study__visual" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      ) : null}
      <div className="case-study__body">
        <p className="eyebrow">{label}</p>
        <h3>{title}</h3>
        <p className="case-study__summary">{summary}</p>
        <dl className="case-study__details">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="case-study__tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {href && linkLabel ? (
          <a className="button button--secondary case-study__link" href={href} target="_blank" rel="noopener noreferrer">
            {linkLabel}
          </a>
        ) : null}
      </div>
    </article>
  )
}
