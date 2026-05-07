import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, X, ArrowRight } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  image: string;
}

interface Props {
  onNavigate: (page: string) => void;
  cartItems: CartItem[];
  onUpdateCart: (items: CartItem[]) => void;
}

export default function CartPage({ onNavigate, cartItems, onUpdateCart }: Props) {
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const taxes = Math.round((subtotal - discount) * 0.2);
  const total = subtotal - discount + taxes;

  const updateQty = (id: string, delta: number) => {
    onUpdateCart(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    onUpdateCart(cartItems.filter(item => item.id !== id));
  };

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'AETERNA10') setCouponApplied(true);
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ background: '#080808', minHeight: '100vh', paddingTop: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '24px' }}>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 400, color: '#fff' }}>Your Bag is Empty</div>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>Discover the collection and add pieces to your bag</p>
        <button className="btn-luxury" onClick={() => onNavigate('products')}>
          <span>Explore the Atelier</span>
        </button>
      </div>
    );
  }

  return (
    <div style={{ background: '#080808', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="px-8 md:px-16 py-16">
        <div className="flex items-end justify-between mb-16">
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, color: '#fff' }}>
            Shopping Bag
          </h1>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>
            {cartItems.length} {cartItems.length === 1 ? 'Piece' : 'Pieces'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {cartItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-6 py-8"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                >
                  {/* Image */}
                  <div
                    className="flex-shrink-0 cursor-pointer img-zoom"
                    style={{ width: '120px', aspectRatio: '3/4', background: '#111', overflow: 'hidden' }}
                    onClick={() => onNavigate('product')}
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>
                          {item.name}
                        </div>
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>
                          Size: {item.size} / Color: {item.color}
                        </div>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-white/20 hover:text-white/60 transition-colors ml-4">
                        <X size={16} strokeWidth={1} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center gap-3 glass-card px-4 py-2">
                        <button onClick={() => updateQty(item.id, -1)} className="text-white/40 hover:text-white transition-colors">
                          <Minus size={12} strokeWidth={1.5} />
                        </button>
                        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 300, color: '#fff', minWidth: '20px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button onClick={() => updateQty(item.id, 1)} className="text-white/40 hover:text-white transition-colors">
                          <Plus size={12} strokeWidth={1.5} />
                        </button>
                      </div>

                      {/* Price */}
                      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontWeight: 400, color: '#fff' }}>
                        €{(item.price * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Coupon */}
            <div className="mt-8 glass-card p-6">
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '12px' }}>
                Promo Code
              </div>
              <div className="flex gap-4">
                <input
                  type="text"
                  value={coupon}
                  onChange={e => setCoupon(e.target.value)}
                  placeholder="AETERNA10"
                  className="luxury-input flex-1"
                  style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
                />
                <button
                  onClick={applyCoupon}
                  className="btn-luxury-ghost px-6"
                  style={{ padding: '10px 24px' }}
                >
                  <span>Apply</span>
                </button>
              </div>
              {couponApplied && (
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', color: '#b8964e', marginTop: '8px', letterSpacing: '0.1em' }}>
                  ✓ Code applied — 10% discount
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass-card p-8 sticky top-24">
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '24px' }}>
                Order Summary
              </div>

              <div className="flex flex-col gap-4 mb-6">
                {[
                  { label: 'Subtotal', val: `€${subtotal.toLocaleString()}` },
                  { label: 'Discount', val: couponApplied ? `-€${discount.toLocaleString()}` : '—' },
                  { label: 'Shipping', val: 'Complimentary' },
                  { label: 'Taxes', val: `€${taxes.toLocaleString()}` },
                ].map(({ label, val }) => (
                  <div key={label} className="flex justify-between">
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
                      {label}
                    </span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 300, color: label === 'Discount' && couponApplied ? '#b8964e' : 'rgba(255,255,255,0.7)' }}>
                      {val}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '8px 0 20px' }} />

              <div className="flex justify-between items-end mb-8">
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Total</span>
                <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 500, color: '#fff' }}>
                  €{total.toLocaleString()}
                </span>
              </div>

              <button
                className="btn-luxury w-full flex items-center justify-center gap-3"
                onClick={() => onNavigate('checkout')}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>

              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginTop: '16px', lineHeight: 1.8 }}>
                🔒 Secure Encrypted Transaction
              </div>

              <button
                onClick={() => onNavigate('products')}
                className="w-full text-center mt-4 nav-link justify-center"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.55rem' }}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
