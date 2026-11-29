import { eventGallery } from '../data'

export function GallerySection() {
  return <section className="gallery-section"><div className="section-wrap">
    <div className="gallery-heading"><div><span className="eyebrow">From our events</span><h2>Moments we’ve served</h2></div><a href="https://instagram.com/grandeurs_treats" target="_blank" rel="noreferrer">More on Instagram @grandeurs_treats →</a></div>
    <div className="gallery-grid">{eventGallery.map((image) => <img src={image.src} alt={image.alt} loading="lazy" key={image.src}/>)}</div>
  </div></section>
}
