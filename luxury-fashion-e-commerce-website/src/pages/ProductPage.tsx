import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ArrowLeft, ChevronDown } from 'lucide-react';
import { products } from '../data/products';

interface Props {
  productId: string;
  onNavigate: (page: string, id?: string) => void;
  onAddToCart: (id: string) => void;
  onAddToWishlist: (id: string) => void;
  wishlist: string[];
}

export default function ProductPage({ productId, onNavigate, onAddToCart, onAddToWishlist, wishlist }: Props) {
  const product = products.find(p => p.id === productId) || products[0];
  const related = products.filter(p => p.id !== product.id).slice(0, 3);

  const [selectedSize, setSelectedSize] = useState(product.sizes[1]);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(wishlist.includes(product.id));
  const [addedToCart, setAddedToCart] = useState(false);

  const images = [product.image, product.hoverImage, product.image, product.hoverImage];

  const handleAddToCart = () => {
    onAddToCart(product.id);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = () => {
    onAddToWishlist(product.id);
    setIsWishlisted(!isWishlisted);
  };

  const accordionItems = [
    { id: 'material', label: 'Material Details', content: product.material },
    { id: 'shipping', label: 'Shipping Info', content: 'Complimentary worldwide shipping on all orders. Delivery in 3–7 business days. Signature required upon delivery. Express shipping available at checkout.' },
    { id: 'returns', label: 'Returns', content: 'Complimentary returns within 30 days of delivery. Items must be unworn, in original condition with tags attached. Final sale items are non-returnable.' },
  ];

  return (
    <div style={{ background: '#080808', paddingTop: '80px', minHeight: '100vh' }}>
      {/* Breadcrumb */}
      <div className="px-8 md:px-16 py-6">
        <button
          onClick={() => onNavigate('products')}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}
        >
          <ArrowLeft size={12} strokeWidth={1.5} />
          Atelier Collection
        </button>
      </div>

      {/* Main Product Section */}
      <div className="px-8 md:px-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* LEFT: Images */}
          <div>
            {/* Main Image */}
            <div
              className="relative overflow-hidden mb-4"
              style={{ aspectRatio: '3/4', background: '#111' }}
            >
              <motion.img
                key={activeImage}
                src={images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{ cursor: 'zoom-in' }}
              />
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className="flex-shrink-0"
                  style={{
                    width: '80px',
                    aspectRatio: '3/4',
                    overflow: 'hidden',
                    background: '#111',
                    border: i === activeImage ? '1px solid rgba(255,255,255,0.5)' : '1px solid transparent',
                    transition: 'border-color 0.3s ease'
                  }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Details */}
          <div className="flex flex-col">
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '12px' }}>
              {product.brand}
            </div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 500, color: '#fff', lineHeight: 1.15, marginBottom: '16px' }}>
              {product.name}
            </h1>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 400, color: '#fff', marginBottom: '24px' }}>
              €{product.price.toLocaleString()}
              {product.originalPrice && (
                <span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through', marginLeft: '12px' }}>
                  €{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-8">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: i < product.rating ? '#b8964e' : 'rgba(255,255,255,0.15)', fontSize: '0.9rem' }}>★</span>
                ))}
              </div>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
                {product.reviews} reviews
              </span>
            </div>

            {/* Color */}
            <div className="mb-6">
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '12px' }}>
                Color / {['Onyx', 'Carbon', 'Slate'][selectedColor]}
              </div>
              <div className="flex gap-3">
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    className="color-swatch"
                    style={{ background: color, borderColor: i === selectedColor ? 'rgba(255,255,255,0.6)' : 'transparent' }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-12">
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
                  Size
                </div>
                <button style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '2px' }}>
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-6 mb-8">
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Quantity</div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="text-white/50 hover:text-white transition-colors"
                >
                  <Minus size={14} strokeWidth={1} />
                </button>
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', color: '#fff', minWidth: '24px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="text-white/50 hover:text-white transition-colors"
                >
                  <Plus size={14} strokeWidth={1} />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 mb-10">
              <button
                className="btn-luxury w-full"
                onClick={handleAddToCart}
              >
                <span>{addedToCart ? 'Added to Cart ✓' : 'Add to Cart'}</span>
              </button>
              <button
                className="btn-luxury-ghost w-full"
                onClick={handleWishlist}
              >
                <span>{isWishlisted ? '♥ Saved to Favorites' : '♡ Add to Favorites'}</span>
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex gap-6 mb-10 flex-wrap">
              {['Complimentary Shipping', 'Secure Checkout', '30-Day Returns'].map(t => (
                <span key={t} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>
                  ✓ {t}
                </span>
              ))}
            </div>

            {/* Accordion */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              {accordionItems.map(item => (
                <div key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <button
                    className="w-full flex items-center justify-between py-4"
                    onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
                  >
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
                      {item.label}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.3)', transform: openAccordion === item.id ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.3s ease', display: 'flex' }}>
                      <Plus size={14} strokeWidth={1} />
                    </span>
                  </button>
                  <div className={`accordion-content ${openAccordion === item.id ? 'open' : ''}`}>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 200, lineHeight: 2, color: 'rgba(255,255,255,0.4)', paddingBottom: '16px', letterSpacing: '0.05em' }}>
                      {item.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Complete the Look */}
      <section className="px-8 md:px-16 py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center justify-between mb-12">
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Powered by AI Stylist
            </div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 400, color: '#fff' }}>
              Complete the Look
            </h2>
          </div>
          <div className="flex gap-2">
            <button className="glass-card p-3 text-white/50 hover:text-white transition-colors">
              <ArrowLeft size={16} strokeWidth={1} />
            </button>
            <button className="glass-card p-3 text-white/50 hover:text-white transition-colors">
              <ChevronDown size={16} strokeWidth={1} style={{ transform: 'rotate(-90deg)' }} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {related.map(p => (
            <div key={p.id} className="cursor-pointer" onClick={() => onNavigate('product', p.id)}>
              <div className="img-zoom mb-4" style={{ aspectRatio: '3/4', overflow: 'hidden', background: '#111' }}>
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '4px' }}>
                {p.category}
              </div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 400, color: 'rgba(255,255,255,0.8)', marginBottom: '4px' }}>
                {p.name}
              </div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)' }}>
                €{p.price.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="px-8 md:px-16 py-20" style={{ background: '#0a0a0a' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 400, color: '#fff', marginBottom: '48px' }}>
          Voices of Distinction
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { text: '"The silhouette is unlike anything else in my wardrobe. A true architectural masterpiece."', author: 'Elara Vance', role: 'Fashion Editor', rating: 5 },
            { text: '"Material feel is exceptionally premium. The precision of the cut is remarkable."', author: 'Julian Kross', role: 'Creative Director', rating: 5 },
            { text: '"Impeccable delivery experience. Rare to find a brand at this level of detail."', author: 'Sophia M.', role: 'Collector', rating: 5 },
          ].map((r, i) => (
            <div key={i} className="glass-card p-8">
              <div className="flex gap-0.5 mb-4">
                {[...Array(r.rating)].map((_, j) => (
                  <span key={j} style={{ color: '#b8964e', fontSize: '0.8rem' }}>★</span>
                ))}
              </div>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontStyle: 'italic', fontWeight: 300, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '20px' }}>
                {r.text}
              </p>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', fontWeight: 300, color: '#fff', letterSpacing: '0.08em' }}>{r.author}</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{r.role}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
