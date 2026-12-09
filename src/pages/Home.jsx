import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import Loading from '../components/Loading'
import { getCategories, getProducts } from '../services/api'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')

  async function loadStore() {
    setLoading(true)
    setError('')
    try {
      const [productData, categoryData] = await Promise.all([getProducts(), getCategories()])
      setProducts(productData)
      setCategories(categoryData)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadStore() }, [])

  const visibleProducts = useMemo(() => {
    let result = products.filter(product => product.title.toLowerCase().includes(search.toLowerCase()))
    if (category !== 'all') result = result.filter(product => product.category === category)
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    return result
  }, [products, search, category, sort])

  return (
    <section className="page-shell">
      <div className="hero">
        <div>
          <p className="eyebrow">THE EVERYDAY EDIT · 2026</p>
          <h1>Good things.<br /><em>Good living.</em></h1>
          <p className="hero-copy">A considered collection of little things that make everyday life better.</p>
        </div>
        <div className="hero-art"><span>F</span><small>FIND YOUR<br />EVERYDAY</small></div>
      </div>

      <div className="section-heading">
        <div><p className="eyebrow">CURATED FOR YOU</p><h2>Shop all products</h2></div>
        <span className="result-count">{products.length ? `${visibleProducts.length} pieces` : 'Explore the collection'}</span>
      </div>

      <div className="filters">
        <label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." /></label>
        <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
          <option value="all">All categories</option>
          {categories.map(item => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort by price">
          <option value="default">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>

      {loading && <Loading />}
      {!loading && error && <div className="state-box"><p>{error}</p><button className="dark-button" onClick={loadStore}>Try again</button></div>}
      {!loading && !error && visibleProducts.length === 0 && <div className="state-box"><p>No products found. Try another search.</p></div>}
      {!loading && !error && <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}</div>}
    </section>
  )
}