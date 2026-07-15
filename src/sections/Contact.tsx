import { useLanguage } from '../i18n/LanguageContext'

export function Contact() {
  const { content } = useLanguage()

  return (
    <section id="contact" className="contact section-shell surface" aria-labelledby="contact-title">
      <p className="eyebrow">{content.contact.eyebrow}</p>
      <h2 id="contact-title">{content.contact.title}</h2>
      <p>{content.contact.body}</p>
      <a className="button button--primary" href="mailto:17611768486@163.com">
        {content.contact.emailLabel}
      </a>
    </section>
  )
}
