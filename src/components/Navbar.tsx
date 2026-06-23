import { useEffect, useState } from 'react'

const links = [
  { href: '#hero', label: '首页' },
  { href: '#projects', label: '作品' },
  { href: '#about', label: '关于' },
  { href: '#contact', label: '联系' },
]

export function Navbar() {
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )

    links.forEach((link) => {
      const element = document.querySelector(link.href)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return
    }
    e.preventDefault()
    const target = document.querySelector(href)
    if (!target) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    setActive(href)
    window.history.pushState(null, '', href)
  }

  return (
    <nav className="fixed top-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full glass-strong px-2 py-1">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={(e) => scrollToSection(e, link.href)}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${
            active === link.href
              ? 'bg-white/15 text-white'
              : 'text-white/70 hover:bg-white/10 hover:text-white'
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}
