import { beadProducts, foodProducts, whatsapp, type Product } from '../data'

function ProductCard({ product }: { product: Product }) {
  const message = encodeURIComponent('Hi Grandeur,')
  return <article className="product-card">
    <img src={product.image} alt={product.name} loading="lazy" />
    <div className="product-content"><h3>{product.name}</h3><p>{product.description}</p><span className="price-note">Price on request</span><div className="product-actions"><a className="button button-outline" href={`/products/${product.slug}`}>View details</a><a className="order-link" href={`${whatsapp}?text=${message}`} target="_blank" rel="noreferrer">Order <span>→</span></a></div></div>
  </article>
}

function ProductGroup({ title, delivery, products, id }: { title: string; delivery: string; products: Product[]; id: string }) {
  return <div className="product-group" id={id}><div className="product-group-heading"><h3>{title}</h3><span></span><p>{delivery}</p></div><div className="product-grid">{products.map((product) => <ProductCard product={product} key={product.name}/>)}</div></div>
}

export function ProductsSection() {
  return <section className="products-section section-wrap" id="products">
    <div className="products-intro"><div><span className="eyebrow">Order it</span><h2>Products</h2><p>Pick what you'd like and send us a message. We'll confirm the price and the delivery time.</p></div><div className="category-links"><a className="category-link active" href="#food-products">Food &amp; Treats</a><a className="category-link" href="#bead-products">Beads</a></div></div>
    <ProductGroup id="food-products" title="Food & Treats" delivery="Delivered across Ibadan" products={foodProducts}/>
    <ProductGroup id="bead-products" title="Beads" delivery="Delivered nationwide · @grandeurbeadstrings" products={beadProducts}/>
  </section>
}
