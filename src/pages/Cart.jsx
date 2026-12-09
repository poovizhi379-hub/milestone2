import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, increase, decrease, remove, total, itemCount } = useCart()
  return (
    <section className="page-shell cart-page">
      <p className="eyebrow">YOUR PICKS</p>
      <div className="section-heading cart-heading"><h1>Your bag <span>({itemCount})</span></h1></div>
      {cart.length === 0 ? (
        <div className="empty-cart"><div className="empty-icon">♡</div><h2>Your bag is taking a little break.</h2><p>Find something lovely to bring home.</p><Link to="/" className="dark-button">Continue shopping</Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <article className="cart-item" key={item.id}>
                <div className="cart-thumb"><img src={item.image} alt={item.title} /></div>
                <div className="cart-item-info">
                  <p className="category-label">{item.category}</p><h3>{item.title}</h3>
                  <strong>${item.price.toFixed(2)}</strong>
                  <div className="quantity-control">
                    <button onClick={() => decrease(item.id)} aria-label="Decrease quantity">−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increase(item.id)} aria-label="Increase quantity">+</button>
                    <button className="remove-button" onClick={() => remove(item.id)}>Remove</button>
                  </div>
                </div>
                <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <h2>Order summary</h2><div><span>Items</span><span>{itemCount}</span></div>
            <div className="summary-total"><strong>Total</strong><strong>${total.toFixed(2)}</strong></div>
            <button className="dark-button wide-button" onClick={() => alert('Demo project: checkout is not connected.')}>Continue to checkout</button>
            <p>Shipping and taxes calculated at checkout.</p>
          </aside>
        </div>
      )}
    </section>
  )
}