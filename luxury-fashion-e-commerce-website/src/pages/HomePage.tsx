import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Play } from 'lucide-react';
import { products, collections, testimonials } from '../data/products';

interface HomePageProps {
  onNavigate: (page: string, productId?: string) => void;
  onAddToCart: (productId: string) => void;
  onAddToWishlist: (productId: string) => void;
  wishlist: string[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

function useScrollReveal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return { ref, inView };
}

// Countdown Timer
function CountdownTimer() {
  const [time, setTime] = useState({ h: 7, m: 43, s: 22 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 7; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex items-center gap-3">
      {[{ label: 'HRS', val: time.h }, { label: 'MIN', val: time.m }, { label: 'SEC', val: time.s }].map(({ label, val }) => (
        <div key={label} className="countdown-box glass-card text-center" style={{ padding: '12px 16px', minWidth: '60px' }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 400, color: '#fff', lineHeight: 1 }}>
            {String(val).padStart(2, '0')}
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

// Product Card
function ProductCard({ product, onNavigate, onAddToCart, onAddToWishlist, wishlist }: {
  product: typeof products[0];
  onNavigate: (page: string, id?: string) => void;
  onAddToCart: (id: string) => void;
  onAddToWishlist: (id: string) => void;
  wishlist: string[];
}) {
  const [hovered, setHovered] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.div
      className="product-card group"
      variants={fadeUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden mb-4" style={{ aspectRatio: '3/4', background: '#111' }}>
        <img
          src={hovered ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-700"
          style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.badge && (
            <span className={product.isSale ? 'badge-sale' : 'badge-new'}>{product.badge}</span>
          )}
        </div>
        {/* Wishlist */}
        <button
          onClick={() => onAddToWishlist(product.id)}
          className="absolute top-3 right-3 transition-all"
          style={{ color: isWishlisted ? '#e53e3e' : 'rgba(255,255,255,0.4)' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? '#e53e3e' : 'none'} stroke="currentColor" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        {/* Quick actions */}
        <div
          className="absolute bottom-0 left-0 right-0 p-3 flex gap-2 transition-all duration-400"
          style={{ transform: hovered ? 'translateY(0)' : 'translateY(100%)', opacity: hovered ? 1 : 0 }}
        >
          <button
            onClick={() => onNavigate('product', product.id)}
            className="flex-1 glass-card-dark text-center py-2.5"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase' }}
          >
            Quick View
          </button>
          <button
            onClick={() => onAddToCart(product.id)}
            className="flex-1 text-center py-2.5"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: '#111', background: '#fff', textTransform: 'uppercase' }}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '6px' }}>
          {product.brand}
        </div>
        <button
          onClick={() => onNavigate('product', product.id)}
          style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem', fontWeight: 400, color: 'rgba(255,255,255,0.9)', letterSpacing: '0.03em', display: 'block', marginBottom: '8px', textAlign: 'left' }}
          className="hover:text-white transition-colors"
        >
          {product.name}
        </button>
        {/* Rating */}
        <div className="flex items-center gap-2 mb-8">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <span key={i} style={{ color: i < product.rating ? '#b8964e' : 'rgba(255,255,255,0.15)', fontSize: '0.7rem' }}>★</span>
            ))}
          </div>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em' }}>({product.reviews})</span>
        </div>
        {/* Price */}
        <div className="flex items-center gap-3">
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 400, color: '#fff' }}>
            €{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.85rem', color: 'rgba(255,255,255,0.25)', textDecoration: 'line-through' }}>
              €{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function HomePage({ onNavigate, onAddToCart, onAddToWishlist, wishlist }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const collectionsReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const brandReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const newsletterReveal = useScrollReveal();

  return (
    <div style={{ background: '#080808' }}>
      {/* HERO */}
      <section ref={heroRef} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img
            src="/images/hero-bg.jpg"
            alt="Hero"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.45)' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,8,8,0.3) 0%, transparent 40%, rgba(8,8,8,0.7) 100%)' }} />
        </motion.div>

        {/* Content */}
        <motion.div
          className="relative z-10 text-center px-6"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', fontWeight: 200, letterSpacing: '0.4em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '24px' }}
          >
            Curated Series 01 — Season Ω
          </motion.div>

          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 1, ease: [0.4, 0, 0.2, 1] }}
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(3rem, 8vw, 7rem)', fontWeight: 600, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              Redefining
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-8">
            <motion.h1
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.05, duration: 1, ease: [0.4, 0, 0.2, 1] }}
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(3rem, 8vw, 7rem)', fontWeight: 600, fontStyle: 'italic', color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              Luxury Fashion
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1rem, 2vw, 1.3rem)', fontWeight: 300, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}
          >
            Crafted for the modern elite. A journey through architectural silhouettes and silent luxury.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex items-center justify-center gap-5 flex-wrap"
          >
            <button className="btn-luxury" onClick={() => onNavigate('products')}>
              <span>Shop Now</span>
            </button>
            <button className="btn-luxury-ghost" onClick={() => onNavigate('collections')}>
              <span>Explore Collection</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 scroll-hint"
        >
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>Scroll</span>
          <ChevronDown size={14} strokeWidth={1} className="text-white/30" />
        </motion.div>
      </section>

      {/* LIMITED EDITION COUNTDOWN */}
      <section style={{ background: '#0d0d0d', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="px-8 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Limited Edition Drop
            </div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 400, color: '#fff', letterSpacing: '0.05em' }}>
              The Monolith Series — 50 Pieces Only
            </div>
          </div>
          <CountdownTimer />
          <button
            onClick={() => onNavigate('products')}
            className="btn-luxury-ghost flex items-center gap-3"
          >
            <span>Reserve Now</span>
            <ArrowRight size={14} strokeWidth={1} />
          </button>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="px-8 md:px-16 py-24">
        <motion.div
          ref={collectionsReveal.ref}
          initial="hidden"
          animate={collectionsReveal.inView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          <div className="flex items-end justify-between mb-16">
            <div>
              <motion.div variants={fadeUp} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '12px' }}>
                Curated Series 01
              </motion.div>
              <motion.h2 variants={fadeUp} style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 500, color: '#fff', lineHeight: 1.1, maxWidth: '400px' }}>
                Collections of Eternal Significance
              </motion.h2>
            </div>
            <motion.button variants={fadeUp} onClick={() => onNavigate('collections')} className="hidden md:flex items-center gap-3 nav-link">
              View All Works <ArrowRight size={14} strokeWidth={1} />
            </motion.button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Large featured card */}
            <motion.div
              variants={fadeUp}
              className="md:row-span-2 img-zoom relative cursor-pointer group"
              style={{ aspectRatio: '3/4', background: '#111', overflow: 'hidden' }}
              onClick={() => onNavigate('collections')}
            >
              <img src={collections[0].image} alt={collections[0].name} className="w-full h-full object-cover" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 30%, transparent 70%)' }} />
              <div className="absolute bottom-6 left-6 right-6">
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Category 01
                </div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', fontWeight: 400, color: '#fff', marginBottom: '8px' }}>
                  {collections[0].name}
                </div>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', fontWeight: 200, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', marginBottom: '16px', lineHeight: 1.7 }}>
                  {collections[0].subtitle}
                </p>
                <div className="flex items-center gap-2 nav-link">
                  <span style={{ fontSize: '0.55rem' }}>Explore</span>
                  <ArrowRight size={12} strokeWidth={1} />
                </div>
              </div>
            </motion.div>

            {/* Right side cards */}
            {collections.slice(1).map((col) => (
              <motion.div
                key={col.id}
                variants={fadeUp}
                className="img-zoom relative cursor-pointer group"
                style={{ aspectRatio: '3/2', background: '#111', overflow: 'hidden' }}
                onClick={() => onNavigate('collections')}
              >
                <img src={col.image} alt={col.name} className="w-full h-full object-cover" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 30%, transparent 70%)' }} />
                <div className="absolute bottom-5 left-5 right-5">
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>
                    {col.name}
                  </div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
                    Discover
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* EDITORIAL BANNER */}
      <section className="relative overflow-hidden" style={{ height: '60vh', minHeight: '400px' }}>
        <img src="/images/brand-story.jpg" alt="Editorial" className="w-full h-full object-cover" style={{ filter: 'brightness(0.35)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(8,8,8,0.8) 0%, transparent 60%)' }} />
        <div className="absolute inset-0 flex items-center px-8 md:px-16">
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '16px' }}>
              The Art of Form
            </div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 600, color: '#fff', lineHeight: 1.1, marginBottom: '24px' }}>
              Beyond the<br />Horizon
            </div>
            <button className="btn-luxury-ghost flex items-center gap-3">
              <Play size={14} strokeWidth={1} />
              <span>Read the Editorial</span>
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-8 md:px-16 py-24">
        <motion.div
          ref={productsReveal.ref}
          initial="hidden"
          animate={productsReveal.inView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          <div className="flex items-end justify-between mb-16">
            <div>
              <motion.div variants={fadeUp} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '12px' }}>
                New Arrivals
              </motion.div>
              <motion.h2 variants={fadeUp} style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, color: '#fff', lineHeight: 1.1 }}>
                The Atelier Edit
              </motion.h2>
            </div>
            <motion.button variants={fadeUp} onClick={() => onNavigate('products')} className="hidden md:flex items-center gap-2 nav-link">
              View All <ArrowRight size={14} strokeWidth={1} />
            </motion.button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {products.slice(0, 6).map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
                wishlist={wishlist}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* AI STYLIST */}
      <section className="px-8 md:px-16 py-20" style={{ background: '#0d0d0d' }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(184,150,78,0.7)', textTransform: 'uppercase', textAlign: 'center', marginBottom: '16px' }}>
            Powered by AI Stylist
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, color: '#fff', textAlign: 'center', marginBottom: '12px' }}>
            Your Personal Style Concierge
          </h2>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 300, color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginBottom: '40px', letterSpacing: '0.05em' }}>
            Describe your occasion and our AI curates a bespoke wardrobe selection for you.
          </p>
          <div className="glass-card p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="e.g. Minimalist business dinner in Milan..."
                className="luxury-input flex-1"
                style={{ fontSize: '0.8rem', textTransform: 'none', letterSpacing: '0.03em', fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
              />
              <button
                className="btn-luxury whitespace-nowrap"
                style={{ minWidth: '140px' }}
              >
                <span>Curate My Look</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              {['Business Meeting', 'Evening Gala', 'Weekend Minimal', 'Art Exhibition', 'Editorial Shoot'].map(tag => (
                <button
                  key={tag}
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', padding: '4px 12px', border: '1px solid rgba(255,255,255,0.08)', textTransform: 'uppercase' }}
                  className="hover:border-white/30 hover:text-white/60 transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="px-8 md:px-16 py-24">
        <motion.div
          ref={brandReveal.ref}
          initial="hidden"
          animate={brandReveal.inView ? 'visible' : 'hidden'}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center"
        >
          <motion.div variants={fadeUp} className="img-zoom" style={{ aspectRatio: '4/5', overflow: 'hidden', background: '#111' }}>
            <img src="/images/brand-story.jpg" alt="Brand Story" className="w-full h-full object-cover" />
          </motion.div>
          <div>
            <motion.div variants={fadeUp} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '20px' }}>
              Our Story
            </motion.div>
            <motion.h2 variants={fadeUp} style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, color: '#fff', lineHeight: 1.15, marginBottom: '24px' }}>
              The Art of<br />Silent Luxury
            </motion.h2>
            <motion.p variants={fadeUp} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', fontWeight: 200, lineHeight: 2, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.05em', marginBottom: '24px' }}>
              AETERNA was founded on the principle that true luxury does not need to shout. It is felt in the weight of the fabric, seen in the precision of the stitch, and experienced through the longevity of the silhouette.
            </motion.p>
            <motion.blockquote variants={fadeUp} style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '20px', marginBottom: '32px' }}>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
                "Luxury is the freedom to focus on the essential." — Atelier Aeterna
              </p>
            </motion.blockquote>
            <motion.div variants={fadeUp} className="flex gap-12">
              {[{ n: '2024', l: 'Established' }, { n: 'MILAN', l: 'Headquarters' }].map(({ n, l }) => (
                <div key={l}>
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 500, color: '#fff', marginBottom: '4px' }}>{n}</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>{l}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <motion.div
          ref={testimonialsReveal.ref}
          initial="hidden"
          animate={testimonialsReveal.inView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 400, color: '#fff', textAlign: 'center', marginBottom: '60px' }}
          >
            Voices of Distinction
          </motion.h2>
          <div className="overflow-hidden">
            <div className="review-track">
              {[...testimonials, ...testimonials].map((t, i) => (
                <div
                  key={i}
                  className="glass-card p-8 flex-shrink-0"
                  style={{ width: '340px', minHeight: '200px' }}
                >
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <span key={j} style={{ color: '#b8964e', fontSize: '0.8rem' }}>★</span>
                    ))}
                  </div>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 300, fontStyle: 'italic', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '24px' }}>
                    {t.text}
                  </p>
                  <div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 300, color: '#fff', letterSpacing: '0.1em' }}>{t.author}</div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{t.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* INSTAGRAM LOOKBOOK */}
      <section className="px-8 md:px-16 py-24">
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', textAlign: 'center', marginBottom: '16px' }}>
          @aeterna.luxury
        </div>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 400, color: '#fff', textAlign: 'center', marginBottom: '40px' }}>
          The Lookbook
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {[
            '/images/hero-bg.jpg',
            '/images/product-blazer.jpg',
            '/images/collection-streetwear.jpg',
            '/images/collection-accessories.jpg',
            '/images/brand-story.jpg',
            '/images/product-coat.jpg',
          ].map((img, i) => (
            <div key={i} className="img-zoom cursor-pointer" style={{ aspectRatio: '1', overflow: 'hidden', background: '#111' }}>
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="px-8 md:px-16 py-24">
        <motion.div
          ref={newsletterReveal.ref}
          initial="hidden"
          animate={newsletterReveal.inView ? 'visible' : 'hidden'}
          variants={stagger}
          className="newsletter-glow glass-card max-w-3xl mx-auto p-12 md:p-16 text-center"
        >
          <motion.div variants={fadeUp} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(184,150,78,0.6)', textTransform: 'uppercase', marginBottom: '16px' }}>
            The Inner Circle
          </motion.div>
          <motion.h2 variants={fadeUp} style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 400, color: '#fff', lineHeight: 1.2, marginBottom: '12px' }}>
            Enter the World of Luxury
          </motion.h2>
          <motion.p variants={fadeUp} style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 300, color: 'rgba(255,255,255,0.4)', marginBottom: '40px', letterSpacing: '0.05em' }}>
            Join our exclusive community for early access to lookbooks, atelier<br />liberations, and private boutique events.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="luxury-input flex-1 text-center md:text-left"
            />
            <button className="btn-luxury">
              <span>Subscribe</span>
            </button>
          </motion.div>
          <motion.p variants={fadeUp} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', marginTop: '16px' }}>
            By subscribing, you agree to our Privacy Policy.
          </motion.p>
        </motion.div>
      </section>

      {/* LIVE CHAT */}
      <div className="chat-bubble">
        <button
          className="glass-card-dark flex items-center gap-3 px-4 py-3"
          style={{ border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px rgba(74,222,128,0.5)' }} />
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>Live Concierge</span>
        </button>
      </div>
    </div>
  );
}
