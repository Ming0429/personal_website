import { siteContent } from '../i18n/siteContent'

export function Capabilities() {
  const copy = siteContent.capabilities

  return (
    <section id="capabilities" className="section-shell" aria-labelledby="capabilities-title" data-reveal>
      <header className="section-heading">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="capabilities-title">{copy.title}</h2>
      </header>
      <div className="capability-grid">
        {copy.groups.map((group, index) => (
          <article
            className={`capability surface${index === 0 ? ' capability--featured' : ''}`}
            key={group.title}
          >
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
