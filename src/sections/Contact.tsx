import { CopyIcon } from '../components/CopyIcon'
import { siteContent } from '../i18n/siteContent'
import { PUBLIC_EMAIL } from '../lib/contact'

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
      <div className="contact__email" aria-label={`邮箱 ${PUBLIC_EMAIL}`}>
        <span>{PUBLIC_EMAIL}</span>
        <button
          aria-label={`复制邮箱 ${PUBLIC_EMAIL}`}
          className="contact__copy-button"
          type="button"
          onClick={onCopyEmail}
        >
          <CopyIcon className="copy-icon" />
        </button>
      </div>
    </section>
  )
}
