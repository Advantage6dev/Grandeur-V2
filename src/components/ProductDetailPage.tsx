import { useEffect, useState } from 'react'
import { beadProducts, foodProducts, type Product, type ProductImage, whatsapp } from '../data'

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  const path = direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'
  return <svg className="product-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>
}

function ProductPhotoGallery({ product }: { product: Product }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const gallery = product.gallery.slice(0, 4)
  const activeImage = gallery[activeIndex]
  const select = (next: number) => setActiveIndex((next + gallery.length) % gallery.length)

  return <div className="detail-gallery" id="product-gallery">
      <div className="detail-main-photo">
        <img src={activeImage.src} alt={activeImage.alt} />
        {gallery.length > 1 && <>
          <button className="gallery-arrow gallery-arrow-left" onClick={() => select(activeIndex - 1)} aria-label="Previous product photo">‹</button>
          <button className="gallery-arrow gallery-arrow-right" onClick={() => select(activeIndex + 1)} aria-label="Next product photo">›</button>
          <span className="gallery-count">{activeIndex + 1} / {gallery.length}</span>
        </>}
      </div>
      <div className="detail-thumbnails" aria-label={`${product.name} photos`}>
        {gallery.map((photo, index) => <button className={index === activeIndex ? 'detail-thumbnail is-active' : 'detail-thumbnail'} onClick={() => select(index)} key={photo.src} aria-label={`Show photo ${index + 1}`} aria-pressed={index === activeIndex}>
          <img src={photo.src} alt="" />
        </button>)}
      </div>
    </div>
}

function ProductPhotoGrid({ product }: { product: Product }) {
  const [lightboxImage, setLightboxImage] = useState<ProductImage | null>(null)
  const gallery = product.gallery
  useEffect(() => {
    if (!lightboxImage) return
    const root = document.documentElement
    const body = document.body
    const previousStyles = {
      rootOverflow: root.style.overflow,
      rootOverscroll: root.style.overscrollBehavior,
      overflow: body.style.overflow,
      overscroll: body.style.overscrollBehavior,
    }
    root.style.overflow = 'hidden'
    root.style.overscrollBehavior = 'none'
    body.style.overflow = 'hidden'
    body.style.overscrollBehavior = 'none'
    return () => {
      root.style.overflow = previousStyles.rootOverflow
      root.style.overscrollBehavior = previousStyles.rootOverscroll
      body.style.overflow = previousStyles.overflow
      body.style.overscrollBehavior = previousStyles.overscroll
    }
  }, [lightboxImage])
  return <>
    <section className="detail-photo-grid section-wrap" id="gallery">
      <div className="gallery-title-row"><div><span className="eyebrow">Gallery</span><h2>{product.category === 'Beads' ? 'Pieces we’ve made' : `${product.name} we’ve made`}</h2></div><span>Tap a photo to see it larger{product.category === 'Beads' && <> · More on <a href="https://instagram.com/grandeurbeadstrings" target="_blank" rel="noreferrer">@grandeurbeadstrings</a></>}</span></div>
      <div className="detail-all-photos">{gallery.map((photo) => <button className="detail-gallery-tile" key={photo.src} onClick={() => setLightboxImage(photo)} aria-label={`View larger: ${photo.alt}`}><img src={photo.src} alt={photo.alt} loading="lazy" /></button>)}</div>
    </section>
    {lightboxImage && <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={lightboxImage.alt}>
      <button className="lightbox-close" onClick={() => setLightboxImage(null)} aria-label="Close larger photo">×</button>
      <img src={lightboxImage.src} alt={lightboxImage.alt} />
    </div>}
  </>
}

function ProductOrderSteps({ product }: { product: Product }) {
  const food = product.category === 'Food & Treats'
  const steps = [
    { number: '1', title: food ? 'Send your idea' : 'Choose your style', text: food ? 'Share the date, size, colours and any message for your order.' : 'Tell us the occasion, colours, size and style you have in mind.' },
    { number: '2', title: 'Get your quote', text: 'We confirm the price, what is included and the delivery time.' },
    { number: '3', title: food ? 'Delivered fresh' : 'Made and delivered', text: food ? 'Prepared for your day and delivered to your door.' : 'Your handmade piece is prepared and sent to you.' },
  ]
  return <section className="detail-order-section section-wrap">
    <h2>How to order {product.name.toLowerCase()}</h2>
    <div className="detail-steps">{steps.map((step) => <article className="detail-step" key={step.number}><b>{step.number}</b><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div>
  </section>
}

function RelatedProducts({ product }: { product: Product }) {
  const related = (product.category === 'Food & Treats' ? foodProducts : beadProducts).filter((item) => item.slug !== product.slug).slice(0, 3)
  return <section className="related-section section-wrap">
    <div className="related-heading"><h2>You may also like</h2><a href="/#products">All products →</a></div>
    <div className="related-grid">{related.map((item) => <article className="related-card" key={item.slug}>
      <a className="related-image" href={`/products/${item.slug}`}><img src={item.image} alt={item.name} loading="lazy" /></a>
      <div><h3>{item.name}</h3><p>{item.description}</p><a className="related-link" href={`/products/${item.slug}`}>View details →</a></div>
    </article>)}</div>
  </section>
}

export function ProductDetailPage({ product }: { product: Product }) {
  const message = encodeURIComponent('Hi Grandeur,')
  const categoryProducts = product.category === 'Food & Treats' ? foodProducts : beadProducts
  const productIndex = categoryProducts.findIndex((item) => item.slug === product.slug)
  const previousProduct = categoryProducts[productIndex - 1]
  const nextProduct = categoryProducts[productIndex + 1]
  return <>
    <main className="product-detail-page">
      <div className="detail-top section-wrap">
        <div className="product-toolbar">
          <a className="all-products-link" href="/#products"><Chevron direction="left"/>All products</a>
          <div className="product-pagination" aria-label="Product navigation">
            {previousProduct ? <a className="product-page-arrow" href={`/products/${previousProduct.slug}`} aria-label={`Previous product: ${previousProduct.name}`}><Chevron direction="left"/></a> : <span className="product-page-arrow is-disabled" aria-hidden="true"><Chevron direction="left"/></span>}
            <span className="product-page-category">{product.category}</span><span className="product-page-separator">·</span><strong>{productIndex + 1} of {categoryProducts.length}</strong>
            {nextProduct ? <a className="product-page-arrow" href={`/products/${nextProduct.slug}`} aria-label={`Next product: ${nextProduct.name}`}><Chevron direction="right"/></a> : <span className="product-page-arrow is-disabled" aria-hidden="true"><Chevron direction="right"/></span>}
          </div>
        </div>
        <div className="detail-columns">
          <ProductPhotoGallery product={product} />
          <section className="detail-info">
            <span className="category-label">{product.category === 'Beads' ? 'Beads · Handmade' : product.category}</span>
            <h1>{product.name}</h1>
            <p className="detail-description">{product.description}</p>
            <div className="detail-price"><strong>Price on request</strong><span>{product.category === 'Food & Treats' ? 'Depends on size and selection' : 'Depends on style and design'}</span></div>
            <div className="detail-spec"><h2>{product.category === 'Food & Treats' ? 'What we make' : 'Styles available'}</h2><div className="detail-chips">{product.makes.map((item) => <span key={item}>{item}</span>)}</div></div>
            <div className="detail-spec"><h2>{product.category === 'Food & Treats' ? 'Sizes & flavours' : 'Sizes & colours'}</h2><div className="detail-chips">{product.options.map((item) => <span key={item}>{item}</span>)}</div></div>
            <div className="detail-spec perfect-for"><h2>Perfect for</h2><p>{product.perfectFor}</p></div>
            <div className="detail-ctas"><a className="button button-primary" href={`${whatsapp}?text=${message}`} target="_blank" rel="noreferrer"><i className="fa-brands fa-whatsapp" aria-hidden="true"/>Order on WhatsApp</a><a className="button button-outline" href="#gallery">See the gallery</a></div>
            <div className="detail-facts">
              <div><strong>Order ahead</strong><span>{product.orderAhead}</span></div>
              <div><strong>Delivery</strong><span>{product.delivery}</span></div>
              <div><strong>Custom designs</strong><span>{product.customDesigns}</span></div>
              <div><strong>Payment</strong><span>{product.payment}</span></div>
            </div>
          </section>
        </div>
      </div>
      <ProductPhotoGrid product={product}/>
      <ProductOrderSteps product={product}/>
      <RelatedProducts product={product}/>
    </main>
    <a className="floating-whatsapp" href={`${whatsapp}?text=${message}`} aria-label="Chat on WhatsApp" target="_blank" rel="noopener noreferrer"><span className="wa-breathe" aria-hidden="true"/><i className="fa-brands fa-whatsapp" aria-hidden="true"/></a>
  </>
}
