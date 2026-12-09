import { Link } from 'react-router-dom'

export default function NotFound() {
  return <div className="state-box not-found"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>Well, this is<br /><em>unexpected.</em></h1><p>The page you're looking for isn't here.</p><Link to="/" className="dark-button">Back to the shop</Link></div>
}