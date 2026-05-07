import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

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
}

export default function CheckoutPage({ onNavigate, cartItems }: Props) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', postal: '', country: '',
    cardNum: '', expiry: '', cvc: ''
  });

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const taxes = Math.round(subtotal * 0.2);
  const total = subtotal + taxes;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  const paymentOptions = [
    { id: 'card', label: 'Credit Card', icon: '💳' },
    { id: 'apple', label: 'Apple Pay', icon: '' },
    { id: 'paypal', label: 'PayPal', icon: '🅿' },
    { id: 'upi', label: 'UPI', icon: '⚡' },
    { id: 'google', label: 'Google Pay', icon: 'G' },
  ];

  return (
    <div style={{ background: '#080808', minHeight: '100vh', paddingTop: '80px' }}>
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center flex-col gap-8"
            style={{ background: 'rgba(8,8,8,0.98)', backdropFilter: 'blur(20px)' }}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="flex items-center justify-center"
              style={{ width: '80px', height: '80px', borderRadius: '50%', border: '1px solid rgba(184,150,78,0.4)', color: '#b8964e' }}
            >
              <Check size={32} strokeWidth={1} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', fontWeight: 400, color: '#fff', marginBottom: '12px' }}>
                Order Confirmed
              </div>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 300, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em', marginBottom: '8px' }}>
                Your order has been received and is being prepared.
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', marginBottom: '40px' }}>
                Order #AEA{Math.floor(Math.random() * 90000 + 10000)}
              </p>
              <button className="btn-luxury" onClick={() => onNavigate('home')}>
                <span>Return to Atelier</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-8 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit}>
              {/* Shipping */}
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '32px' }}>
                01 Shipping Details
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-6 mb-12">
                {[
                  { label: 'First Name', key: 'firstName', placeholder: 'Jonathan' },
                  { label: 'Last Name', key: 'lastName', placeholder: 'Alexander' },
                  { label: 'Email Address', key: 'email', placeholder: 'j.alexander@maison.fr', colSpan: true },
                  { label: 'Phone', key: 'phone', placeholder: '+33 6 00 00 00 00', colSpan: true },
                  { label: 'Address', key: 'address', placeholder: 'Avenue Montaigne, 30', colSpan: true },
                  { label: 'City', key: 'city', placeholder: 'Paris' },
                  { label: 'Postal Code', key: 'postal', placeholder: '75008' },
                  { label: 'Country', key: 'country', placeholder: 'France', colSpan: true },
                ].map(field => (
                  <div key={field.key} className={field.colSpan ? 'col-span-2' : ''}>
                    <label className="form-label">{field.label}</label>
                    <input
                      type="text"
                      placeholder={field.placeholder}
                      className="luxury-input"
                      value={form[field.key as keyof typeof form]}
                      onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>

              {/* Payment */}
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '24px' }}>
                02 Payment Method
              </div>

              {/* Payment options */}
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-8">
                {paymentOptions.map(opt => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setPaymentMethod(opt.id)}
                    className="glass-card flex flex-col items-center justify-center gap-2 py-4 transition-all"
                    style={{
                      border: paymentMethod === opt.id ? '1px solid rgba(255,255,255,0.4)' : '1px solid rgba(255,255,255,0.06)',
                      minHeight: '70px'
                    }}
                  >
                    <span style={{ fontSize: '1.2rem' }}>{opt.icon}</span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.15em', color: paymentMethod === opt.id ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-2 gap-x-8 gap-y-6 mb-8">
                  <div className="col-span-2">
                    <label className="form-label">Card Number</label>
                    <input type="text" placeholder="0000 0000 0000 0000" className="luxury-input"
                      value={form.cardNum} onChange={e => setForm(p => ({ ...p, cardNum: e.target.value }))} />
                  </div>
                  <div>
                    <label className="form-label">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" className="luxury-input"
                      value={form.expiry} onChange={e => setForm(p => ({ ...p, expiry: e.target.value }))} />
                  </div>
                  <div>
                    <label className="form-label">CVC</label>
                    <input type="text" placeholder="•••" className="luxury-input"
                      value={form.cvc} onChange={e => setForm(p => ({ ...p, cvc: e.target.value }))} />
                  </div>
                </div>
              )}

              {(paymentMethod === 'apple' || paymentMethod === 'google' || paymentMethod === 'paypal' || paymentMethod === 'upi') && (
                <div className="glass-card p-8 text-center mb-8">
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 300, color: 'rgba(255,255,255,0.5)' }}>
                    You will be redirected to {paymentOptions.find(o => o.id === paymentMethod)?.label} to complete payment.
                  </p>
                </div>
              )}

              <button type="submit" className="btn-luxury w-full">
                <span>Place Order & Secure Payment</span>
              </button>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginTop: '12px', textTransform: 'uppercase' }}>
                🔒 Secure Encrypted Transaction by Aeterna Systems
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="glass-card p-8 sticky top-24">
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '24px' }}>
                Shopping Bag ({cartItems.length})
              </div>

              <div className="flex flex-col gap-6 mb-8">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div style={{ width: '64px', aspectRatio: '3/4', overflow: 'hidden', background: '#111', flexShrink: 0 }}>
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', fontWeight: 400, color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>
                        {item.name}
                      </div>
                      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>
                        Size: {item.size} / Color: {item.color}
                      </div>
                      <div className="flex items-center justify-between">
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)' }}>
                          — {item.quantity} +
                        </div>
                        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#fff' }}>
                          €{(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '20px' }} />

              <div className="flex flex-col gap-3 mb-6">
                {[
                  { label: 'Subtotal', val: `€${subtotal.toLocaleString()}` },
                  { label: 'Shipping', val: 'Complimentary' },
                  { label: 'Taxes', val: `€${taxes.toLocaleString()}` },
                ].map(({ label, val }) => (
                  <div key={label} className="flex justify-between">
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>{label}</span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 300, color: 'rgba(255,255,255,0.6)' }}>{val}</span>
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '16px' }} />
              <div className="flex justify-between items-end">
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Total</span>
                <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 500, color: '#fff' }}>
                  €{total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
