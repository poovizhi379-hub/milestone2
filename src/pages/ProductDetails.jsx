import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../services/api'
import { useCart } from '../context/CartContext'
import Loading from '../components/Loading'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    let active = true
    setLoading(true)
    getProduct(id).then(data => { if (active) setProduct(data) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])

  if (loading) return <Loading />
  if (error || !product) return <div className="state-box"><p>{error || 'Product not found.'}</p><Link to="/">Back to shop</Link></div>

  return (
    <section className="page-shell detail-page">
      <Link to="/" className="back-link">← Back to shop</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.title} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <div className="detail-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="description">{product.description}</p>
          <button className="dark-button wide-button" onClick={() => addToCart(product)}>Add to bag <span>＋</span></button>
          <p className="small-note">Easy everyday style. Simple, considered, yours.</p>
        </div>
      </div>
    </section>
  )
}