import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, ArrowRight } from 'lucide-react';
import { products } from '../data/products';

interface Props {
  onNavigate: (page: string, id?: string) => void;
  onAddToCart: (id: string) => void;
  onAddToWishlist: (id: string) => void;
  wishlist: string[];
}

export default function ProductsPage({ onNavigate, onAddToCart, onAddToWishlist, wishlist }: Props) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hovered, setHovered] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('New');

  const filters = ['All', 'Outerwear', 'Accessories', 'Footwear', 'Tops', 'Bottoms', 'Jewelry'];

  const filtered = activeFilter === 'All' ? products : products.filter(p => p.category === activeFilter);

  return (
    <div style={{ background: '#080808', minHeight: '100vh', paddingTop: '80px' }}>
      {/* Header */}
      <div className="relative overflow-hidden px-8 md:px-16 py-20" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {/* BG text */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          fontFamily: 'Playfair Display, serif', fontSize: 'clamp(4rem, 12vw, 10rem)', fontWeight: 700,
          color: 'rgba(255,255,255,0.03)', whiteSpace: 'nowrap', letterSpacing: '0.3em', userSelect: 'none'
        }}>
          ELEGANCE ETERNAL
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '8px' }}>
            Curated Selection — Season Ω
          </div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 500, color: '#fff', marginBottom: '12px' }}>
            New Arrivals
          </h1>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 200, color: 'rgba(255,255,255,0.35)', lineHeight: 1.9, maxWidth: '400px', letterSpacing: '0.04em' }}>
            A definitive study of architectural form and minimalist luxury.<br />
            Discover the new season's silhouettes, where raw texture meets refined precision.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="px-8 md:px-16 py-6 flex flex-wrap items-center justify-between gap-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="flex items-center gap-6 flex-wrap">
          <button className="flex items-center gap-2 nav-link">
            <SlidersHorizontal size={12} strokeWidth={1.5} />
            <span>Filters</span>
          </button>
          {filters.slice(1).map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="nav-link"
              style={{ color: activeFilter === f ? '#fff' : 'rgba(255,255,255,0.3)' }}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>Sort by</span>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="luxury-input"
            style={{ width: 'auto', paddingRight: '0', fontSize: '0.55rem', letterSpacing: '0.15em', fontFamily: 'Inter, sans-serif' }}
          >
            {['New', 'Price: Low', 'Price: High', 'Rating'].map(o => (
              <option key={o} value={o} style={{ background: '#111' }}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-8 md:px-16 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-16">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              onMouseEnter={() => setHovered(product.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <div
                className="relative overflow-hidden mb-4 cursor-pointer"
                style={{ aspectRatio: '3/4', background: '#111' }}
                onClick={() => onNavigate('product', product.id)}
              >
                <img
                  src={hovered === product.id ? product.hoverImage : product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-700"
                  style={{ transform: hovered === product.id ? 'scale(1.06)' : 'scale(1)' }}
                />
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <span className={product.isSale ? 'badge-sale' : 'badge-new'}>{product.badge}</span>
                  </div>
                )}
                {/* Wishlist */}
                <button
                  onClick={e => { e.stopPropagation(); onAddToWishlist(product.id); }}
                  className="absolute top-3 right-3"
                  style={{ color: wishlist.includes(product.id) ? '#e53e3e' : 'rgba(255,255,255,0.4)' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlist.includes(product.id) ? '#e53e3e' : 'none'} stroke="currentColor" strokeWidth="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
                {/* Quick actions on hover */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-3 flex gap-2 transition-all duration-300"
                  style={{ transform: hovered === product.id ? 'translateY(0)' : 'translateY(100%)', opacity: hovered === product.id ? 1 : 0 }}
                >
                  <button
                    onClick={() => onNavigate('product', product.id)}
                    className="flex-1 glass-card-dark text-center py-2"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase' }}
                  >
                    Quick View
                  </button>
                  <button
                    onClick={() => onAddToCart(product.id)}
                    className="flex-1 text-center py-2"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: '#111', background: '#fff', textTransform: 'uppercase' }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Info */}
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', marginBottom: '5px' }}>
                {product.brand}
              </div>
              <button
                onClick={() => onNavigate('product', product.id)}
                style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 400, color: 'rgba(255,255,255,0.85)', display: 'block', marginBottom: '6px', textAlign: 'left' }}
                className="hover:text-white transition-colors"
              >
                {product.name}
              </button>
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} style={{ color: j < product.rating ? '#b8964e' : 'rgba(255,255,255,0.12)', fontSize: '0.6rem' }}>★</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem', fontWeight: 400, color: '#fff' }}>€{product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.85rem', color: 'rgba(255,255,255,0.2)', textDecoration: 'line-through' }}>
                    €{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Editorial Banner */}
      <div className="relative mx-8 md:mx-16 mb-20 overflow-hidden" style={{ height: '50vh', minHeight: '300px' }}>
        <img src="/images/brand-story.jpg" alt="" className="w-full h-full object-cover" style={{ filter: 'brightness(0.25)' }} />
        <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>The Art of Form</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 600, color: '#fff', textAlign: 'center', lineHeight: 1.1 }}>
            Beyond the Horizon
          </div>
          <button className="btn-luxury-ghost mt-4 flex items-center gap-2">
            <span>Read the Editorial</span>
            <ArrowRight size={14} strokeWidth={1} />
          </button>
        </div>
      </div>

      {/* Newsletter */}
      <div className="px-8 md:px-16 py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', textAlign: 'center', marginBottom: '16px' }}>
          The Aeterna Circle
        </div>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 400, color: '#fff', textAlign: 'center', lineHeight: 1.3, marginBottom: '32px' }}>
          Receive Prioritized Access to Our<br />Next Limited Release.
        </h2>
        <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
          <input type="email" placeholder="Email Address" className="luxury-input flex-1 text-center md:text-left" />
          <button className="text-white/60 hover:text-white transition-colors p-2">
            <ArrowRight size={18} strokeWidth={1} />
          </button>
        </div>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginTop: '12px', letterSpacing: '0.05em' }}>
          By subscribing, you agree to our <span style={{ borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '1px' }}>Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}
