import { Icon } from './Icon'

const features = [
  { icon: 'fresh' as const, title: 'Freshly made to order', text: 'Every tray, cake and bowl is prepared for your order.' },
  { icon: 'delivery' as const, title: 'Delivered to your door', text: 'Cakes, pastries and snacks delivered across Ibadan.' },
  { icon: 'beads' as const, title: 'Handmade beads', text: 'Made by hand and delivered anywhere in Nigeria.' },
]

export function TrustStrip() {
  return <section className="trust-strip" aria-label="What we offer"><div className="section-wrap trust-grid">{features.map((item) => <div className="trust-item" key={item.title}><span className="icon-tile"><Icon name={item.icon}/></span><div><h2>{item.title}</h2><p>{item.text}</p></div></div>)}</div></section>
}
