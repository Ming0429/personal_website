import { siteContent } from '../i18n/siteContent'

interface ContactProps {
  onCopyEmail: () => Promise<void>
}

export function Contact({ onCopyEmail }: ContactProps) {
  const { contact } = siteContent

  return (
    <section id="contact" className="contact section-shell surface" aria-labelledby="contact-title" data-reveal>
      <p className="eyebrow">{contact.eyebrow}</p>
      <h2 id="contact-title">{contact.title}</h2>
      <p>{contact.body}</p>
      <button className="button button--primary" type="button" onClick={onCopyEmail}>
        {contact.emailLabel}
      </button>
    </section>
  )
}
