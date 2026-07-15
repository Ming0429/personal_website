import { useEffect, useState, type MouseEvent } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { LanguageToggle } from './LanguageToggle'

const links = [
  { id: 'home', contentKey: 'home' },
  { id: 'work', contentKey: 'work' },
  { id: 'capabilities', contentKey: 'capabilities' },
  { id: 'experience', contentKey: 'experience' },
  { id: 'contact', contentKey: 'contact' },
] as const

export function Navbar() {
  const { content } = useLanguage()
  const [active, setActive] = useState('#home')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )

    links.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = document.querySelector(href)
    if (!target) return

    event.preventDefault()
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    setActive(href)
    window.history.pushState(null, '', href)
  }

  return (
    <header className="site-header" style={{ position: 'fixed' }}>
      <nav className="navbar surface" style={{ flexDirection: 'row' }}>
        <div
          className="navbar__links"
          style={{ flexWrap: 'nowrap', minWidth: 0, overflowX: 'auto' }}
        >
          {links.map(({ id, contentKey }) => {
            const href = `#${id}`
            return (
              <a
                key={id}
                href={href}
                aria-current={active === href ? 'page' : undefined}
                onClick={(event) => scrollToSection(event, href)}
              >
                {content.nav[contentKey]}
              </a>
            )
          })}
        </div>
        <LanguageToggle />
      </nav>
    </header>
  )
}
