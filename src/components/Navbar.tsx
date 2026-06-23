const links = [
  { href: '#hero', label: '首页' },
  { href: '#projects', label: '作品' },
  { href: '#about', label: '关于' },
  { href: '#contact', label: '联系' },
]

export function Navbar() {
  function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return
    }
    e.preventDefault()
    const target = document.querySelector(href)
    if (!target) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    window.history.pushState(null, '', href)
  }

  return (
    <nav className="fixed top-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full glass-strong px-2 py-1">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={(e) => scrollToSection(e, link.href)}
          className="rounded-full px-4 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}
