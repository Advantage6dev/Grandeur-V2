import { Icon } from './Icon'

export function Footer() {
  return <footer className="site-footer"><div className="section-wrap footer-inner">
    <div className="footer-brand"><a className="brand" href="/#top">Grandeur’s Treats <span>&amp; Beads</span></a><p className="footer-quote">“Nothing brings people together<br/> like good food.”</p><p>Food and cakes delivered in Ibadan. Event catering, private chef and handmade beads anywhere in Nigeria.</p><div className="social-links"><a href="https://wa.me/2347035932509" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" aria-hidden="true"/></a><a href="https://instagram.com/grandeurs_treats" aria-label="Instagram"><Icon name="instagram"/></a><a href="mailto:grandeurstreats@gmail.com" aria-label="Email"><Icon name="mail"/></a></div></div>
    <div className="footer-column"><h2>Explore</h2><a href="/#about">About</a><a href="/#how-to-order">How to order</a><a href="/#services">Services</a><a href="/#products">Products</a><a href="/#contact">Contact</a></div>
    <div className="footer-column"><h2>Popular</h2><a href="/products/cakes-pastries">Cakes &amp; Pastries</a><a href="/products/small-chops-grills">Small Chops &amp; Grills</a><a href="/products/food-packs">Food Packs</a><a href="/products/owambe-coral">Owambe Coral</a><a href="/products/waist-beads">Waist Beads</a></div>
    <div className="footer-column footer-contact"><h2>Contact</h2><a href="tel:+2347035932509"><Icon name="phone"/>+234 703 593 2509</a><a href="mailto:grandeurstreats@gmail.com"><Icon name="mail"/>grandeurstreats@gmail.com</a><span><Icon name="pin"/>Ibadan, Oyo State, Nigeria</span><a href="https://instagram.com/grandeurs_treats"><Icon name="instagram"/>@grandeurs_treats<br/>@grandeurbeadstrings</a></div>
    <div className="footer-bottom"><div className="bead-divider" aria-hidden="true">{Array.from({ length: 42 }, (_, index) => <i key={index}/>)}</div><span>© 2026 Grandeur's Treats &amp; Beads. All rights reserved.</span><a href="/#top">Back to top ↑</a></div>
  </div></footer>
}
