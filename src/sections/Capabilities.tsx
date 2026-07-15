import { useLanguage } from '../i18n/LanguageContext'

export function Capabilities() {
  const { content } = useLanguage()
  const copy = content.capabilities

  return (
    <section id="capabilities" className="section-shell" aria-labelledby="capabilities-title">
      <header className="section-heading">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="capabilities-title">{copy.title}</h2>
      </header>
      <div className="capability-grid">
        {copy.groups.map((group) => (
          <article className="capability surface" key={group.title}>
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
