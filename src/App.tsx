import { useEffect } from 'react'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { GallerySection } from './components/GallerySection'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { HowToOrder } from './components/HowToOrder'
import { ProductsSection } from './components/ProductsSection'
import { ProductDetailPage } from './components/ProductDetailPage'
import { ServicesSection } from './components/ServicesSection'
import { TrustStrip } from './components/TrustStrip'
import { products } from './data'
import './style.css'

function App() {
  const productSlug = window.location.pathname.match(/^\/products\/([^/]+)\/?$/)?.[1]
  const product = products.find((item) => item.slug === productSlug)

  useEffect(() => {
    if (productSlug || !window.location.hash) return
    const targetId = decodeURIComponent(window.location.hash.slice(1))
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [productSlug])

  if (product) return <ProductDetailPage product={product} />

  return <>
    <Header />
    <main>
      <HeroSection />
      <TrustStrip />
      <AboutSection />
      <HowToOrder />
      <ServicesSection />
      <ProductsSection />
      <GallerySection />
      <ContactSection />
    </main>
    <Footer />
    <a className="floating-whatsapp" href="https://wa.me/2347035932509" aria-label="Chat on WhatsApp" target="_blank" rel="noopener noreferrer">
      <span className="wa-breathe" aria-hidden="true" />
      <i className="fa-brands fa-whatsapp" aria-hidden="true" />
    </a>
  </>
}

export default App
