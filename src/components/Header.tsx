import { useState } from 'react'
import { Icon } from './Icon'

const links = [
  { label: 'About', href: '#about', description: 'Meet Grace and the brand' },
  { label: 'How to order', href: '#how-to-order', description: 'Three simple steps' },
  { label: 'Services', href: '#services', description: 'Event catering, private chef, bead sets' },
  { label: 'Products', href: '#products', description: 'Food & treats and handmade beads' },
  { label: 'Contact', href: '#contact', description: 'Call, email or WhatsApp' },
]

export function Header({ isDetail = false }: { isDetail?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const home = isDetail ? '/' : ''
  return <header className="site-header">
    <a className="brand" href={`${home}#top`}>Grandeur’s Treats <span>&amp; Beads</span></a>
    <button className={menuOpen ? 'menu-toggle is-open' : 'menu-toggle'} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="mobile-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/><span/></button>
    <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} id="mobile-navigation" aria-label="Main navigation"><a className="mobile-nav-link mobile-nav-home" href={`${home}#top`} onClick={() => setMenuOpen(false)}><span className="mobile-nav-copy"><strong>Home</strong><small>Back to the homepage</small></span><span className="mobile-nav-arrow" aria-hidden="true">›</span></a>{links.map(({ label, href, description }) => <a className={`mobile-nav-link${isDetail && href === '#products' ? ' is-current' : ''}`} href={`${home}${href}`} key={href} onClick={() => setMenuOpen(false)}><span className="mobile-nav-copy"><strong>{label}</strong><small>{description}</small></span><span className="mobile-nav-arrow" aria-hidden="true">›</span></a>)}
      <div className="mobile-nav-bottom">
        <a href="tel:+2347035932509"><Icon name="phone"/><span>+234 703 593 2509</span></a>
        <a href="https://instagram.com/grandeurs_treats" target="_blank" rel="noreferrer"><Icon name="instagram"/><span>@grandeurs_treats · @grandeurbeadstrings</span></a>
        <a className="mobile-nav-order" href="https://wa.me/2347035932509" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}><i className="fa-brands fa-whatsapp" aria-hidden="true"/><span>Order on WhatsApp</span></a>
      </div>
    </nav>
  </header>
}
