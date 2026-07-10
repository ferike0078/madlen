import { useState } from 'react'

const NAV_LINKS = [
  { href: '#rolam', label: 'Rólam' },
  { href: '#szolgaltatasok', label: 'Szolgáltatások' },
  { href: '#galeria', label: 'Galéria' },
  { href: '#kapcsolat', label: 'Kapcsolat' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav className="max-w-6xl mx-auto mt-4 mx-4 bg-white/90 backdrop-blur rounded-full shadow-md px-5 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-blush flex items-center justify-center text-white font-display text-lg">
            🐾
          </span>
          <span className="font-display text-lg text-ink hidden sm:block">
            Madlen <span className="text-blush-deep">Kutyakozmetika</span>
          </span>
        </a>
        <div className="hidden md:flex items-center gap-7 font-semibold text-sm text-ink/80">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-blush-deep transition-colors">
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="tel:+36706049217"
          className="bg-gold hover:bg-gold-deep text-white font-display text-sm px-4 py-2 rounded-full shadow transition-colors whitespace-nowrap"
        >
          📞 Hívás
        </a>
        <button
          type="button"
          className="md:hidden ml-3 text-ink"
          aria-label="Menü megnyitása"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      <div id="mobile-menu" className="md:hidden mx-4" style={{ maxHeight: menuOpen ? '260px' : '0px' }}>
        <div className="bg-white rounded-3xl shadow-md mt-2 px-6 py-4 flex flex-col gap-3 font-semibold text-ink/80">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Navbar
